import { useState } from "react";
import LessonText from "@/components/LessonText";

export default function Reveal({ text, language }: { text: string; language: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4">
      {open ? (
        <LessonText text={text} />
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="px-4 py-2 rounded-xl text-sm font-bold" style={{ background: "#c5b8f5", color: "#1a0f6e" }}>
          {language === "ar" ? "جرّبت؟ أظهر الشرح" : "Done experimenting? Show the explanation"}
        </button>
      )}
    </div>
  );
}
