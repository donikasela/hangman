import { useCallback, useEffect, useState } from "react";
import words from "../data/wordList.json";
import { toast } from "react-hot-toast";

function getWord() {
  return words[Math.floor(Math.random() * words.length)];
}

export function useHangman(disabled = false) {
  const [wordToGuess, setWordToGuess] = useState(getWord);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const incorrectLetters = guessedLetters.filter(
    (letter) => !wordToGuess.includes(letter),
  );
  const isLoser = incorrectLetters.length >= 6;
  const isWinner = wordToGuess
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const addGuessedLetter = useCallback(
    (letter: string) => {
      if (guessedLetters.includes(letter) || isLoser || isWinner) return;
      setGuessedLetters((currentLetters) => [...currentLetters, letter]);
    },
    [guessedLetters, isLoser, isWinner],
  );
  const resetGame = useCallback(() => {
    setGuessedLetters([]);
    setWordToGuess(getWord());
  }, []);
  useEffect(() => {
    if (disabled) return;
    const handler = (e: KeyboardEvent) => {
      const key: string = e.key.toLowerCase();
      if (key === "enter") {
        return resetGame();
      }
      if (!key.match(/^[a-z]$/)) {
        toast.error("Please press a letter from A-Z.", {
          id: "invalid-key",
          duration: 2000,
          style: { padding: "16px", color: "#6a7282" },
          iconTheme: { primary: "#0a0a0a", secondary: "#FFFAEE" },
        });
        return;
      }

      e.preventDefault();
      addGuessedLetter(key);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [addGuessedLetter, disabled]);
  return {
    wordToGuess,
    guessedLetters,
    incorrectLetters,
    isLoser,
    isWinner,
    addGuessedLetter,
    resetGame,
  };
}
