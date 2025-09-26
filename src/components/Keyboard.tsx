import type { KeyboardProps } from "../types";

const KEYS = [
  "q",
  "w",
  "e",
  "r",
  "t",
  "y",
  "u",
  "i",
  "o",
  "p",
  "a",
  "s",
  "d",
  "f",
  "g",
  "h",
  "j",
  "k",
  "l",
  "z",
  "x",
  "c",
  "v",
  "b",
  "n",
  "m",
];

export function Keyboard({
  activeLetter,
  disabled,
  inactiveLetter,
  addGuessedLetter,
}: KeyboardProps) {
  return (
    <div className="flex justify-evenly flex-wrap max-w-2xl mx-auto p-4 gap-2">
      {KEYS.map((key) => {
        const isActive = activeLetter.includes(key);
        const isInactive = inactiveLetter.includes(key);
        return (
          <button
            className={`bg-[#EBF4F9] rounded-lg h-12 w-11 font-medium uppercase shadow-sm transition-all duration-200
            ${isActive ? "bg-emerald-300" : isInactive ? "bg-red-300" : "text-gray-700 hover:bg-gray-200 hover:border-gray-400 hover:shadow-md active:scale-95"}
            ${disabled && !isActive && !isInactive ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={() => addGuessedLetter(key)}
            disabled={isInactive || isActive || disabled}
            key={key}
          >
            {key}
          </button>
        );
      })}
    </div>
  );
}
