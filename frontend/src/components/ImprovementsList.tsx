import { CheckCircle2 } from 'lucide-react';

interface ImprovementsListProps {
  improvements: string[];
}

export function ImprovementsList({ improvements }: ImprovementsListProps) {
  return (
    <div className="bg-dark-900 rounded-2xl border border-dark-800 p-6">
      <h3 className="text-lg font-semibold text-dark-100 mb-4">What Changed?</h3>
      <div className="grid gap-3">
        {improvements.map((improvement, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 rounded-xl bg-dark-800/50 border border-dark-700/50 hover:border-dark-600 transition-colors"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
            <span className="text-sm text-dark-300 leading-relaxed">{improvement}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
