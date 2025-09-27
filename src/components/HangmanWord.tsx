import type { HangmanWordProps } from "../types";

export function HangmanWord({
  guessedLetters,
  wordToGuess,
  reveal,
}: HangmanWordProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: ".25em",
        fontSize: "4.5rem",
        textTransform: "uppercase",
        fontFamily: "monospace",
      }}
    >
      {wordToGuess.split("").map((letter, index) => (
        <span className="border-b-4 border-b-neutral-950" key={index}>
          <span
            className={`
        ${guessedLetters.includes(letter) || reveal ? "visible" : "invisible"}
        ${!guessedLetters.includes(letter) && reveal ? "text-red-300" : "text-neutral-950"}
      `}
          >
            {letter}
          </span>
        </span>
      ))}
    </div>
  );
}
