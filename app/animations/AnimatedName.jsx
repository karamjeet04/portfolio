"use client";

import { useEffect, useState } from "react";

export default function AnimatedName() {
  const text = "Karamjeet Singh";

  const [visibleLetters, setVisibleLetters] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLetters((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return prev;
        }

        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <h1
      style={{
        fontSize: "clamp(1rem, 6vw, 4rem)",
        lineHeight: 1.1,
        fontWeight: "800",
        // color: "white",
        display: "flex",
        flexWrap: "wrap",
      }}
    >
      <span style={{ marginRight: "0.5rem" }}>
        Hi, I'm
      </span>

      {text.split("").map((char, index) => (
        <span
          key={index}
          style={{
            display: "inline-block",
            opacity: index < visibleLetters ? 1 : 0,
            transform:
              index < visibleLetters
                ? "translateY(0px)"
                : "translateY(40px)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
            color: "#06b6d4",
          }}
          
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </h1>
  );
}