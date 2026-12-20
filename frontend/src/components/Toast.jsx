import { useEffect } from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDismiss, 3200);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const iconMap = {
    success: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
    info: <Info className="h-4 w-4 text-brand-500" />,
    error: <AlertCircle className="h-4 w-4 text-rose-500" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex animate-toast-in items-center gap-3 rounded-2xl border border-zinc-200 bg-white/95 px-4 py-3 text-sm font-medium text-zinc-900 shadow-xl backdrop-blur-xl dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100"
    >
      {iconMap[toast.type] || iconMap.success}
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 rounded-lg p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
