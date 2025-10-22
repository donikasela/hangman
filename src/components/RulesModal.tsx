interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export default function RulesModal({ isOpen, onClose }: RulesModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/20">
      <div className="bg-white rounded-2xl p-8 shadow-xl max-w-md mx-4 text-center border border-gray-100">
        <div className="flex justify-center mb-5 text-neutral-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-circle-question-mark"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-neutral-900 mb-3">
          How to Play
        </h2>

        {/* Body */}
        <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
          <p>
            Guess the word by selecting letters with your
            <span className="font-mono bg-neutral-100 px-2 py-0.5 rounded text-xs mx-1">
              Keyboard
            </span>
            or by
            <span className="font-mono bg-neutral-100 px-2 py-0.5 rounded text-xs mx-1">
              Clicking
            </span>
            them on the screen.
          </p>

          <p>
            Each wrong guess adds a piece to the hangman.
            <br />
            You lose when the drawing is complete.
          </p>

          <p>
            You get
            <span className="font-mono bg-neutral-100 px-2 py-0.5 rounded text-xs mx-1">
              6
            </span>
            guesses total.
          </p>

          <p>
            You can reset anytime by pressing{" "}
            <span className="font-mono bg-neutral-100 px-2 py-0.5 rounded text-xs mx-1">
              Enter
            </span>{" "}
            or using the reset icon at the top.
          </p>
        </div>
        <button
          onClick={onClose}
          className="mt-4 px-8 py-2 bg-neutral-950 text-gray-100 rounded-full hover:bg-neutral-800 transition cursor-pointer text-sm"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}
