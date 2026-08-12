import { AnalysisResult } from '../types';

interface ScoreCardProps {
  score: number;
  analysis: AnalysisResult;
}

function ScoreRing({ label, value }: { label: string; value: string }) {
  const getScore = (text: string): number => {
    const lower = text.toLowerCase();
    if (lower.includes('excellent') || lower.includes('strong') || lower.includes('good')) return 85;
    if (lower.includes('moderate') || lower.includes('fair') || lower.includes('adequate')) return 60;
    if (lower.includes('poor') || lower.includes('weak') || lower.includes('missing')) return 35;
    return 50;
  };

  const score = getScore(value);
  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return 'text-emerald-400';
    if (s >= 60) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 40 40">
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-dark-800"
          />
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${getColor(score)} transition-all duration-1000 ease-out`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-dark-200">{score}</span>
        </div>
      </div>
      <span className="text-xs font-medium text-dark-400 capitalize">{label}</span>
    </div>
  );
}

export function ScoreCard({ score, analysis }: ScoreCardProps) {
  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-emerald-400';
    if (s >= 60) return 'text-amber-400';
    return 'text-red-400';
  };

  const getScoreBg = (s: number) => {
    if (s >= 80) return 'bg-emerald-500/10 border-emerald-500/20';
    if (s >= 60) return 'bg-amber-500/10 border-amber-500/20';
    return 'bg-red-500/10 border-red-500/20';
  };

  return (
    <div className="bg-dark-900 rounded-2xl border border-dark-800 p-6">
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Overall Score */}
        <div className={`flex flex-col items-center justify-center w-28 h-28 rounded-2xl border-2 ${getScoreBg(score)}`}>
          <span className="text-4xl font-bold ${getScoreColor(score)}">{score}</span>
          <span className="text-xs text-dark-400 mt-1">Overall Score</span>
        </div>

        {/* Category Scores */}
        <div className="flex-1 grid grid-cols-3 sm:grid-cols-5 gap-4">
          <ScoreRing label="Clarity" value={analysis.clarity} />
          <ScoreRing label="Specificity" value={analysis.specificity} />
          <ScoreRing label="Context" value={analysis.context} />
          <ScoreRing label="Constraints" value={analysis.constraints} />
          <ScoreRing label="Output" value={analysis.output_format} />
        </div>
      </div>
    </div>
  );
}
