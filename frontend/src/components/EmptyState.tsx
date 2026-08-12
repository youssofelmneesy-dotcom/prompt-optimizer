import { Sparkles, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  onUseExample: () => void;
}

export function EmptyState({ onUseExample }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-20 h-20 rounded-2xl bg-dark-800 border border-dark-700 flex items-center justify-center mb-6">
        <Sparkles className="w-10 h-10 text-primary-400" />
      </div>
      <h2 className="text-2xl font-bold text-dark-100 mb-3">
        Improve your prompts with AI
      </h2>
      <p className="text-dark-400 max-w-lg mb-8 leading-relaxed">
        Enter a prompt above and our AI will analyze it, identify weaknesses, and generate an optimized version with detailed explanations.
      </p>
      <button
        onClick={onUseExample}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium transition-colors"
      >
        Try with an example
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
