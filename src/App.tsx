import { useState } from "react";
import { HangmanDrawing } from "./components/HangmanDrawing";
import { HangmanWord } from "./components/HangmanWord";
import Header from "./components/Header";
import { Keyboard } from "./components/Keyboard";
import ResultModal from "./components/ResultModal";
import RulesModal from "./components/RulesModal";
import { useHangman } from "./hooks/useHangman";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/react";

function App() {
  const [showRules, setShowRules] = useState(true);
  const {
    isWinner,
    isLoser,
    wordToGuess,
    guessedLetters,
    incorrectLetters,
    addGuessedLetter,
    resetGame,
  } = useHangman(showRules);
  return (
    <div className="max-w-[800px] flex flex-col gap-8 mx-auto items-center">
      <Toaster />
      <Analytics />
      <Header
        onShowRules={() => setShowRules(true)}
        onRestart={() => resetGame()}
      />
      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
      <ResultModal
        isOpen={isWinner || isLoser}
        isWinner={isWinner}
        onClose={resetGame}
      />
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
            wordToGuess.includes(letter),
          )}
          inactiveLetter={incorrectLetters}
          addGuessedLetter={addGuessedLetter}
        />
      </div>
      <Footer />
    </div>
  );
}

export default App;
