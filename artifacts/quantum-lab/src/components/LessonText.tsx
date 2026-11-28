import { Fragment } from "react";

/**
 * Lesson text. Plain paragraphs keep their line breaks; a block between [code] and [/code]
 * is shown as monospaced, left-to-right code with its indentation intact.
 */
export default function LessonText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const parts = text.split(/\[code\]\n?([\s\S]*?)\n?\[\/code\]/);
  return (
    <div className={className} style={style}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <pre
            key={i}
            dir="ltr"
            className="my-3 p-3 rounded-xl overflow-x-auto text-left"
            style={{
              background: "#1a0f6e",
              color: "#d8e8ff",
              fontFamily: "'JetBrains Mono', 'Fira Mono', Menlo, Consolas, monospace",
              fontSize: 13,
              lineHeight: "20px",
              whiteSpace: "pre",
            }}
          >
            {part}
          </pre>
        ) : (
          <Fragment key={i}>
            {part.trim() ? <div className="whitespace-pre-line">{part.replace(/^\n+|\n+$/g, "")}</div> : null}
          </Fragment>
        ),
      )}
    </div>
  );
}
