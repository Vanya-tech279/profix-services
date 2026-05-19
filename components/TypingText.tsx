"use client";

import { useEffect, useState } from "react";

const words = [
  "Plumbing Services",
  "Electrical Repairs",
  "Maintenance Experts",
];

export default function TypingText() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentWord = words[index];

    if (charIndex < currentWord.length) {
      const timeout = setTimeout(() => {
        setText(currentWord.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 80);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setIndex((prev) => (prev + 1) % words.length);
      }, 1500);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, index]);

  return (
    <span
      className="
        text-blue-600 font-extrabold

        block
        mt-2

        text-3xl
        sm:text-4xl
        md:text-5xl
        lg:text-6xl

        leading-snug
        wrap-break-word
      "
    >
      {text}

      <span className="animate-pulse ml-1 text-blue-400">
        |
      </span>
    </span>
  );
}