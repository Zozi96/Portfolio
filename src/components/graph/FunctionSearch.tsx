import { useState } from "react";
import type { Content } from "../../data/content";
import { searchFunctions } from "./model";

const SUGGESTIONS = ["trigram", "daemon", "parse", "rename"];

interface FunctionSearchProps {
  copy: Content["spoor"];
  /** Receives the matching functions, or null when the field is empty. */
  onHits: (ids: number[] | null) => void;
}

/** Searches Spoor's own functions; the graph beside it shows the matches. */
export function FunctionSearch({ copy, onHits }: FunctionSearchProps) {
  const [query, setQuery] = useState("");
  const [count, setCount] = useState<number | null>(null);

  const search = async (next: string) => {
    setQuery(next);
    if (!next.trim()) {
      setCount(null);
      onHits(null);
      return;
    }
    const { index } = await import("./spoor");
    const hits = searchFunctions(index, next);
    setCount(hits.length);
    onHits(hits);
  };

  let status = "";
  if (count === 0) status = copy.matchNone;
  else if (count !== null) status = `${count} ${count === 1 ? copy.matchOne : copy.matchMany}`;

  return (
    <div className="function-search" role="search">
      <label htmlFor="function-search">{copy.searchLabel}</label>
      <input
        id="function-search"
        type="search"
        className="input"
        value={query}
        maxLength={40}
        onChange={(event) => void search(event.target.value)}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="search"
        aria-describedby="function-search-status"
      />
      <div className="function-search-row">
        <div className="flex flex-wrap gap-2" role="group" aria-label={copy.suggestionsLabel}>
          {SUGGESTIONS.map((word) => (
            <button
              key={word}
              type="button"
              className="chip"
              aria-pressed={query === word}
              onClick={() => void search(query === word ? "" : word)}
            >
              {word}
            </button>
          ))}
        </div>
        <p id="function-search-status" role="status">
          {status}
        </p>
      </div>
    </div>
  );
}
