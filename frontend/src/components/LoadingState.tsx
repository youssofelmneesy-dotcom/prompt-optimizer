import { Loader2, Sparkles } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-primary-600/20 flex items-center justify-center animate-pulse">
          <Sparkles className="w-8 h-8 text-primary-400" />
        </div>
        <div className="absolute -inset-2 rounded-2xl border-2 border-primary-500/20 animate-ping" />
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-dark-100">Optimizing your prompt...</h3>
        <p className="text-sm text-dark-400 max-w-md">
          Our AI is analyzing clarity, specificity, context, and structure to craft the perfect prompt.
        </p>
      </div>
      <div className="flex items-center gap-2 text-sm text-dark-500">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>This usually takes a few seconds</span>
      </div>
    </div>
  );
}
