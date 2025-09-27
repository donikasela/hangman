import { HangmanDrawing } from "./components/HangmanDrawing";
import { HangmanWord } from "./components/HangmanWord";
import { Keyboard } from "./components/Keyboard";
import { useHangman } from "./hooks/useHangman";

function App() {
  const {
    wordToGuess,
    guessedLetters,
    incorrectLetters,
    isLoser,
    isWinner,
    addGuessedLetter,
  } = useHangman();

  return (
    <div className="max-w-[800px] flex flex-col gap-8 mx-auto items-center">
      <div className="text-2xl text-center">
        {isWinner && "Winner! - Press Enter to play again"}
        {isLoser && "Better Luck Next Time - Press Enter to play again"}
      </div>
      <HangmanDrawing numberOfGuesses={incorrectLetters.length} />
      <HangmanWord
        reveal={isLoser}
        guessedLetters={guessedLetters}
        wordToGuess={wordToGuess}
      />
      <div className="w-full">
        <Keyboard
          disabled={isWinner || isLoser}
          activeLetter={guessedLetters.filter((letter) =>
            wordToGuess.includes(letter)
          )}
          inactiveLetter={incorrectLetters}
          addGuessedLetter={addGuessedLetter}
        />
      </div>
    </div>
  );
}

export default App;
