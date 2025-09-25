export interface GameState {
  wordToGuess: string;
  guessedLetters: string[];
  isWinner: boolean;
  isLoser: boolean;
  incorrectLetters: string[];
}

export interface HangmanWordProps {
  guessedLetters: string[];
  wordToGuess: string;
  reveal?: boolean;
}

export interface HangmanDrawingProps {
  numberOfGuesses: number;
}

export interface KeyboardProps {
  activeLetter: string[];
  disabled?: boolean;
  inactiveLetter: string[];
  addGuessedLetter: (letter: string) => void;
}
