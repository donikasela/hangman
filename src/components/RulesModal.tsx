interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export default function RulesModal({ isOpen, onClose }: RulesModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/20">
      <div className="bg-white rounded-2xl p-8 shadow-xl max-w-md mx-4 text-center border border-gray-100">
        <div className="flex justify-center mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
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
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Game Rules
        </h2>
        <p className="text-gray-600 text-sm mb-6">
          Guess the word by selecting letters using your
          <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs mx-1">
            Keyboard
          </span>
          or by just
          <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs mx-1">
            Clicking
          </span>
          . Each wrong guess adds a piece to the hangman. You lose when the
          drawing is complete!
        </p>
        <p className="text-gray-600 text-sm mb-6">
          You get
          <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs mx-1">
            6
          </span>
          guesses total!
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2 border-2 border-neutral-950 text-gray-500 rounded-lg hover:bg-gray-100 transition cursor-pointer"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}
