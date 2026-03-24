import { useEffect } from 'react';

const ICONS = {
  success: (
    <svg className="w-5 h-5 text-emerald-400 shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  ),
  error: (
    <svg className="w-5 h-5 text-red-400 shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
    </svg>
  ),
};

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 animate-slide-in"
    >
      <div className={`
        flex items-start gap-3 px-5 py-4 rounded-2xl shadow-2xl
        backdrop-blur-md border max-w-sm
        ${toast.type === 'success'
          ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-100'
          : 'bg-red-950/90 border-red-500/30 text-red-100'}
      `}>
        {ICONS[toast.type]}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm">{toast.type === 'success' ? '¡Éxito!' : 'Error'}</p>
          <p className="text-xs mt-0.5 opacity-80 break-words">{toast.message}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Cerrar notificación"
          className="text-current opacity-50 hover:opacity-100 transition-opacity ml-1 shrink-0"
        >
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}
