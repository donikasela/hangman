interface ResultModalProps {
  isOpen: boolean;
  isWinner: boolean;
  onClose: () => void;
}
export default function ResultModal({
  isOpen,
  isWinner,
  onClose,
}: ResultModalProps) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/20 -translate-y-20">
      <div className="bg-white rounded-2xl p-8 shadow-xl max-w-sm mx-4 text-center border border-gray-100">
        {isWinner ? (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Well Done!
            </h2>
            <p className="text-gray-600 text-sm">You solved it perfectly</p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Try Again
            </h2>
            <p className="text-gray-600 text-sm">
              Don't give up, you've got this
            </p>
          </>
        )}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="hidden lg:inline-block text-xs text-gray-500">
            Press
            <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">
              Enter
            </span>
            to play again
          </p>
          <button
            className="text-xs text-gray-500 px-6 py-2 border-2 border-neutral-950 rounded-lg hover:bg-gray-100 transition cursor-pointer lg:hidden"
            onClick={onClose}
          >
            Play again
          </button>
        </div>
      </div>
    </div>
  );
}
