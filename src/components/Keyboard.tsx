import type { KeyboardProps } from "../types";

const KEYS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];

export function Keyboard({
  activeLetter,
  disabled,
  inactiveLetter,
  addGuessedLetter,
}: KeyboardProps) {
  return (
    <div className="flex flex-col items-center gap-1 sm:gap-2 w-full max-w-2xl mx-auto p-2 sm:p-4">
      {KEYS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex gap-1 sm:gap-2 w-full justify-center"
        >
          {row.map((key) => {
            const isActive = activeLetter.includes(key.toLowerCase());
            const isInactive = inactiveLetter.includes(key.toLowerCase());
            return (
              <button
                key={key}
                className={`
                  bg-[#EBF4F9] 
                  rounded-lg 
                  h-8 sm:h-12 
                  w-7 sm:w-11
                  text-sm sm:text-base
                  font-medium 
                  uppercase 
                  shadow-sm 
                  transition-all 
                  duration-200 
                  text-neutral-950
                  ${
                    isActive
                      ? "text-white bg-emerald-300"
                      : isInactive
                        ? "text-white bg-red-300"
                        : "text-gray-700 hover:bg-gray-200 hover:border-gray-400 hover:shadow-md active:scale-95"
                  }
                  ${
                    disabled && !isActive && !isInactive
                      ? "opacity-50 cursor-not-allowed"
                      : "cursor-pointer"
                  }
                `}
                onClick={() => addGuessedLetter(key.toLowerCase())}
                disabled={isInactive || isActive || disabled}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
