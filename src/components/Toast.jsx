import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ message, visible, onClose }) {
  if (!visible || !message) return null;

  return (
    <div className="toast-notification-container">
      <div className="toast-pill glass">
        <CheckCircle2 size={18} className="text-neon-cyan flex-shrink-0" />
        <span className="toast-message">{message}</span>
        <button className="toast-close-btn" onClick={onClose}>
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
