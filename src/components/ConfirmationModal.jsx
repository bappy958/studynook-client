export default function ConfirmationModal({ isOpen, onClose, onConfirm, title, content, confirmLabel = 'Confirm', confirmColor = 'text-red-600 hover:bg-red-50' }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface-default rounded-2xl border border-border-default shadow-2xl w-full max-w-md p-6 animate-fade-in">
        <h3 className="font-serif text-lg font-semibold text-ink-default mb-2">{title}</h3>
        <p className="text-sm text-foreground mb-6">{content}</p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-border-default text-sm font-medium text-foreground hover:bg-surface-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${confirmColor}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
