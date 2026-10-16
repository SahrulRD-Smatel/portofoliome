"use client";

import { useState, useEffect } from "react";

interface TypewriterProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  className?: string;
}

/** Lightweight typewriter: types, pauses, deletes, cycles. Zero deps. */
export default function Typewriter({
  words,
  typingSpeed = 70,
  deletingSpeed = 40,
  pauseTime = 1600,
  className = "",
}: TypewriterProps) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let delay: number;

    if (!isDeleting) {
      delay = text === current ? pauseTime : typingSpeed;
    } else {
      delay = text === "" ? 400 : deletingSpeed;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (text === current) {
          setIsDeleting(true);
        } else {
          setText(current.slice(0, text.length + 1));
        }
      } else {
        if (text === "") {
          setIsDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        } else {
          setText(current.slice(0, text.length - 1));
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={className}>
      {text}
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}
