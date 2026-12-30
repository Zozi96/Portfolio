import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { content } from "../../data/content";
import { downloadCvFile } from "../../lib/cvDownload";
import { searchFunctions } from "../graph/model";

interface TerminalLine {
  type: "command" | "output" | "error";
  content: string;
}

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAVIGABLE_SECTIONS: Record<string, string> = {
  home: "home",
  spoor: "spoor",
  "hash forge": "hash-forge",
  "hash-forge": "hash-forge",
  projects: "projects",
  stack: "experience",
  experience: "experience",
  contact: "contact",
};

function scrollToSection(sectionId: string): boolean {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
    return true;
  }
  return false;
}

export function Terminal({ isOpen, onClose }: TerminalProps) {
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: "output", content: "Welcome to the zozi.dev terminal" },
    { type: "output", content: "Type 'help' to see available commands" },
    { type: "output", content: "" },
  ]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const { t, locale } = useLanguage();
  const { theme, setTheme, toggleTheme } = useTheme();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [history]);

  const print = (lines: string[]) =>
    setHistory((prev) => [
      ...prev,
      ...lines.map((line): TerminalLine => ({ type: "output", content: line })),
    ]);

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const args = trimmedCmd.split(" ");
    const command = args[0];

    setHistory((prev) => [...prev, { type: "command", content: `$ ${cmd}` }]);

    switch (command) {
      case "help":
        setHistory((prev) => [
          ...prev,
          { type: "output", content: "" },
          { type: "output", content: "Available commands:" },
          { type: "output", content: "  help              - Show this help message" },
          { type: "output", content: "  about             - About Zozimo Fernández" },
          { type: "output", content: "  contact           - Get contact information" },
          { type: "output", content: "  skills            - List technical skills" },
          { type: "output", content: "  skills --json     - Export skills as JSON" },
          { type: "output", content: "  experience        - Show work experience" },
          { type: "output", content: "  projects          - List client projects" },
          { type: "output", content: "  spoor <text>      - Search the functions of Spoor" },
          { type: "output", content: "  social            - Show social links" },
          { type: "output", content: "  whoami            - Print effective userid" },
          { type: "output", content: "  go to <section>   - Navigate to a section" },
          { type: "output", content: "  download cv       - Download CV as PDF" },
          { type: "output", content: "  theme <dark|light|toggle> - Change theme" },
          { type: "output", content: "  clear             - Clear terminal" },
          { type: "output", content: "  exit              - Close terminal" },
          { type: "output", content: "" },
        ]);
        break;

      case "about":
        setHistory((prev) => [
          ...prev,
          { type: "output", content: "" },
          { type: "output", content: t("hero.name") },
          { type: "output", content: t("hero.card.roleValue") },
          { type: "output", content: "" },
          { type: "output", content: t("hero.subtitle") },
          { type: "output", content: "" },
        ]);
        break;

      case "contact":
        setHistory((prev) => [
          ...prev,
          { type: "output", content: "" },
          { type: "output", content: "Contact Information:" },
          { type: "output", content: `  Email:    ${t("footer.email")}` },
          { type: "output", content: `  GitHub:   https://${t("footer.github")}` },
          { type: "output", content: `  LinkedIn: https://${t("footer.linkedin")}` },
          { type: "output", content: "" },
        ]);
        break;

      case "skills": {
        const { categories } = content[locale].techStack;
        const lines = args.includes("--json")
          ? JSON.stringify(
              Object.fromEntries(categories.map(({ name, items }) => [name, items])),
              null,
              2,
            ).split("\n")
          : categories.flatMap(({ name, items }) => [`${name}:`, `  ${items.join(", ")}`, ""]);
        print(["", ...lines, ""]);
        break;
      }

      case "experience":
        print([
          "",
          ...content[locale].experience.roles.flatMap(({ title, company, period, tools }) => [
            `[${period}] ${title} @ ${company}`,
            `  ${tools.join(", ")}`,
            "",
          ]),
        ]);
        break;

      case "projects":
        print([
          "",
          ...content[locale].projects.items.flatMap(({ title, category, stack }) => [
            `${title} (${category})`,
            `  ${stack.join(", ")}`,
            "",
          ]),
        ]);
        break;

      case "spoor": {
        const query = args.slice(1).join(" ");
        if (!query) {
          print(["Usage: spoor <text>, for example: spoor trigram", ""]);
          break;
        }
        void import("../graph/spoor").then(({ graph, index }) => {
          const hits = searchFunctions(index, query);
          print([
            `${hits.length} of ${graph.count} functions match "${query}"`,
            ...hits.slice(0, 12).map((id) => `  ${graph.labels[id]}`),
            ...(hits.length > 12 ? [`  and ${hits.length - 12} more`] : []),
            "",
          ]);
        });
        break;
      }

      case "social":
        setHistory((prev) => [
          ...prev,
          { type: "output", content: "" },
          { type: "output", content: "Social Links:" },
          { type: "output", content: `  GitHub:   https://${t("footer.github")}` },
          { type: "output", content: `  LinkedIn: https://${t("footer.linkedin")}` },
          { type: "output", content: "" },
        ]);
        break;

      case "whoami":
        setHistory((prev) => [
          ...prev,
          { type: "output", content: "guest" },
        ]);
        break;

      case "clear":
        setHistory([]);
        break;

      case "exit":
        onClose();
        break;

      case "go": {
        // "go to <section>" — rest of args joined after "to"
        const toIndex = args.indexOf("to");
        const target = toIndex !== -1 ? args.slice(toIndex + 1).join(" ") : args.slice(1).join(" ");
        const sectionId = NAVIGABLE_SECTIONS[target];
        if (!sectionId) {
          const available = Object.keys(NAVIGABLE_SECTIONS)
            .filter((k) => !k.includes("-"))
            .join(", ");
          setHistory((prev) => [
            ...prev,
            { type: "error", content: `Unknown section: "${target}". Available: ${available}` },
            { type: "output", content: "" },
          ]);
        } else {
          const found = scrollToSection(sectionId);
          setHistory((prev) => [
            ...prev,
            found
              ? { type: "output", content: `↓ Navigating to #${sectionId}…` }
              : { type: "error", content: `Section #${sectionId} not found in DOM.` },
            { type: "output", content: "" },
          ]);
          if (found) onClose();
        }
        break;
      }

      case "download": {
        const subCmd = args[1];
        if (subCmd !== "cv") {
          setHistory((prev) => [
            ...prev,
            { type: "error", content: `Unknown download target: "${subCmd}". Try 'download cv'.` },
            { type: "output", content: "" },
          ]);
          break;
        }
        setHistory((prev) => [
          ...prev,
          { type: "output", content: "Downloading CV…" },
        ]);
        try {
          downloadCvFile(locale);
          setHistory((prev) => [
            ...prev,
            { type: "output", content: "CV downloaded." },
            { type: "output", content: "" },
          ]);
        } catch (err: unknown) {
          setHistory((prev) => [
            ...prev,
            { type: "error", content: `Failed to download CV: ${String(err)}` },
            { type: "output", content: "" },
          ]);
        }
        break;
      }

      case "theme": {
        const mode = args[1];
        if (mode === "dark") {
          setTheme("dark");
          setHistory((prev) => [
            ...prev,
            { type: "output", content: "Theme set to dark." },
            { type: "output", content: "" },
          ]);
        } else if (mode === "light") {
          setTheme("light");
          setHistory((prev) => [
            ...prev,
            { type: "output", content: "Theme set to light." },
            { type: "output", content: "" },
          ]);
        } else if (mode === "toggle") {
          const nextTheme = theme === "dark" ? "light" : "dark";
          toggleTheme();
          setHistory((prev) => [
            ...prev,
            { type: "output", content: `Theme toggled to ${nextTheme}.` },
            { type: "output", content: "" },
          ]);
        } else {
          setHistory((prev) => [
            ...prev,
            { type: "error", content: `Usage: theme <dark|light|toggle>` },
            { type: "output", content: "" },
          ]);
        }
        break;
      }

      case "":
        break;

      default:
        setHistory((prev) => [
          ...prev,
          {
            type: "error",
            content: `Command not found: ${command}. Type 'help' for available commands.`,
          },
          { type: "output", content: "" },
        ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      executeCommand(input);
      setCommandHistory((prev) => [input, ...prev]);
      setHistoryIndex(-1);
      setInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const prevIndex = historyIndex - 1;
        setHistoryIndex(prevIndex);
        setInput(commandHistory[prevIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="terminal"
      aria-label="Terminal"
      onClose={onClose}
      onClick={(event) => {
        // The dialog itself is only hit when the click lands on its backdrop.
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="flex items-center justify-between border-b border-(--line) py-1 pr-1 pl-4">
        <span>guest@zozi.dev:~</span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-(--surface)"
          aria-label={t("ui.closeTerminal")}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div ref={logRef} role="log" tabIndex={0} className="flex-1 overflow-y-auto p-4 wrap-anywhere">
        {history.map((line, i) => (
          <div
            key={i}
            className={`min-h-[1.55em] whitespace-pre-wrap ${
              line.type === "command" ? "text-(--cream)" : line.type === "error" ? "text-(--error)" : ""
            }`}
          >
            {line.content}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-(--line) px-4 focus-within:border-(--cream)"
      >
        <span className="text-(--cream)" aria-hidden="true">
          $
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="h-13 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-(--ink-2) sm:text-sm"
          placeholder="help"
          aria-label="Command"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
        />
      </form>
    </dialog>
  );
}
