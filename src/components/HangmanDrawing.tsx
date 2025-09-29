import type { HangmanDrawingProps } from "../types";
import noose from "../assets/noose.svg";
import platform from "../assets/platform.svg";
import tieNoose from "../assets/tie-noose.svg";
import woodFrame from "../assets/wood-frame.svg";
import bottomDeck from "../assets/bottom-deck.svg";

const HANGMAN_PARTS = [
  <img
    src={bottomDeck}
    alt="bottom deck"
    key="bottomDeck"
    className="absolute top-64 right-0"
  />,
  <img
    src={platform}
    alt="platform"
    key="platform"
    className="absolute top-[10.5rem] -right-1.5"
  />,
  <img
    src={woodFrame}
    alt="wood frame"
    key="woodFrame"
    className="absolute right-9 -top-[5.5rem]"
  />,
  <img
    src={tieNoose}
    alt="tie noose"
    key="tieNoose"
    className="absolute right-[7.5rem] -top-10"
  />,
  <img
    src={noose}
    alt="noose"
    key="noose"
    className="absolute right-28 top-12"
  />,
];

export function HangmanDrawing({ numberOfGuesses }: HangmanDrawingProps) {
  return (
    <div className="relative w-72 h-72">
      {HANGMAN_PARTS.slice(0, numberOfGuesses)}
    </div>
  );
}
