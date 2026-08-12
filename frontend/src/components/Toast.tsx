import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export function Toast({ toasts, onRemove }: ToastProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle className="w-5 h-5 text-emerald-400" />,
          error: <AlertCircle className="w-5 h-5 text-red-400" />,
          info: <Info className="w-5 h-5 text-primary-400" />,
        };

        const bgColors = {
          success: 'bg-dark-800 border-emerald-500/30',
          error: 'bg-dark-800 border-red-500/30',
          info: 'bg-dark-800 border-primary-500/30',
        };

        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${bgColors[toast.type]} animate-in slide-in-from-bottom-2`}
          >
            {icons[toast.type]}
            <span className="text-sm text-dark-200">{toast.message}</span>
            <button
              onClick={() => onRemove(toast.id)}
              className="ml-2 p-1 rounded hover:bg-dark-700 text-dark-400 hover:text-dark-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
