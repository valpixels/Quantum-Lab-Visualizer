import { useRef } from "react";

const MONO = "'JetBrains Mono', 'Fira Mono', Menlo, Consolas, monospace";

/**
 * A plain code box with line numbers. Code is always left-to-right, whatever the app language.
 * Tab inserts four spaces instead of moving focus (Esc then Tab still leaves the box).
 */
export default function CodeEditor({
  value,
  onChange,
  errorLine,
  readOnly = false,
  minRows = 8,
  ariaLabel,
}: {
  value: string;
  onChange?: (v: string) => void;
  errorLine?: number | null;
  readOnly?: boolean;
  minRows?: number;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const lineCount = Math.max(minRows, value.split("\n").length);
  const escHeld = useRef(false);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (readOnly || !onChange) return;
    if (e.key === "Escape") {
      escHeld.current = true;
      return;
    }
    if (e.key === "Tab" && !escHeld.current) {
      e.preventDefault();
      const el = e.currentTarget;
      const { selectionStart: a, selectionEnd: b } = el;
      const next = value.slice(0, a) + "    " + value.slice(b);
      onChange(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = a + 4;
      });
    }
    escHeld.current = false;
  };

  return (
    <div
      dir="ltr"
      className="flex rounded-xl overflow-hidden"
      style={{ background: "#1a0f6e", border: "2px solid #1a0f6e", fontFamily: MONO, fontSize: 13, lineHeight: "20px" }}
    >
      <div
        ref={gutterRef}
        aria-hidden
        className="select-none text-right py-3 px-2 overflow-hidden shrink-0"
        style={{ color: "#7c6fcd", background: "#140b52", minWidth: 36 }}
      >
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i} style={{ color: errorLine === i + 1 ? "#ff8aa8" : undefined, fontWeight: errorLine === i + 1 ? 800 : 400 }}>
            {i + 1}
          </div>
        ))}
      </div>
      <textarea
        ref={ref}
        value={value}
        readOnly={readOnly}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={onKeyDown}
        onScroll={(e) => {
          if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
        }}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={ariaLabel}
        maxLength={5000}
        wrap="off"
        className="flex-1 py-3 px-3 outline-none resize-y overflow-auto"
        style={{
          background: "transparent",
          color: "#d8e8ff",
          fontFamily: MONO,
          fontSize: 13,
          lineHeight: "20px",
          minHeight: minRows * 20 + 24,
          whiteSpace: "pre",
          border: "none",
        }}
      />
    </div>
  );
}
