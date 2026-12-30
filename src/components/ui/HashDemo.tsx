import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { createSalt, derive, encode, flippedBits, toBits } from "../../lib/pbkdf2";

const NO_BITS = Array.from({ length: 256 }, () => false);

/** Real PBKDF2 output, one dot per bit, so the avalanche effect is visible. */
export function HashDemo() {
  const { t } = useLanguage();
  const [text, setText] = useState("spoor");
  const [salt] = useState(createSalt);
  const [digest, setDigest] = useState<Uint8Array | null>(null);
  const [flipped, setFlipped] = useState<number | null>(null);
  const previousRef = useRef<Uint8Array | null>(null);

  useEffect(() => {
    let stale = false;
    const timer = window.setTimeout(async () => {
      const next = await derive(text, salt);
      if (stale) return;
      const previous = previousRef.current;
      previousRef.current = next;
      setDigest(next);
      if (previous) setFlipped(flippedBits(previous, next));
    }, 90);
    return () => {
      stale = true;
      window.clearTimeout(timer);
    };
  }, [text, salt]);

  return (
    <div>
      <div className="field">
        <label htmlFor="hash-input">{t("personalProjects.demo.inputLabel")}</label>
        <input
          id="hash-input"
          type="text"
          className="input"
          value={text}
          maxLength={120}
          onChange={(event) => setText(event.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby="hash-note"
        />
      </div>

      <div className="bits" aria-hidden="true">
        {(digest ? toBits(digest) : NO_BITS).map((on, index) => (
          <i key={index} data-hue={Math.floor(index / 8) % 6} className={on ? "on" : undefined} />
        ))}
      </div>

      <p className="mt-4 font-semibold text-(--ink)">
        {flipped === null
          ? t("personalProjects.demo.idle")
          : `${flipped} ${t("personalProjects.demo.changed")}`}
      </p>
      <p className="mt-2 min-h-[6.5rem] font-code text-[0.8125rem] leading-normal break-all sm:min-h-[3.75rem]">
        <span className="sr-only">{t("personalProjects.demo.outputLabel")}: </span>
        {digest && encode(salt, digest)}
      </p>
      <p id="hash-note" className="mt-2 text-[0.9375rem] leading-normal">
        {t("personalProjects.demo.note")}
      </p>
    </div>
  );
}
