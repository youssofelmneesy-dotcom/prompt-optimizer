import { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../utils/helpers';

interface PromptComparisonProps {
  original: string;
  optimized: string;
  onCopy: (message: string) => void;
}

function PromptBox({
  title,
  content,
  accentColor,
  onCopy,
  onDownload,
}: {
  title: string;
  content: string;
  accentColor: string;
  onCopy: () => void;
  onDownload: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(content);
    if (success) {
      setCopied(true);
      onCopy();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-[300px]">
      <div className={`flex items-center justify-between px-4 py-3 rounded-t-xl border-t border-x ${accentColor}`}>
        <span className="text-sm font-semibold text-dark-200">{title}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-800 hover:bg-dark-700 text-dark-300 hover:text-dark-100 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={onDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-800 hover:bg-dark-700 text-dark-300 hover:text-dark-100 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </button>
        </div>
      </div>
      <div className="flex-1 p-4 bg-dark-900/50 rounded-b-xl border border-dark-800 overflow-auto">
        <pre className="text-sm text-dark-300 whitespace-pre-wrap font-mono leading-relaxed">
          {content}
        </pre>
      </div>
    </div>
  );
}

export function PromptComparison({ original, optimized, onCopy }: PromptComparisonProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <PromptBox
        title="Original Prompt"
        content={original}
        accentColor="border-dark-700 bg-dark-800/50"
        onCopy={() => onCopy('Original prompt copied!')}
        onDownload={() => downloadTextFile('original-prompt.txt', original)}
      />
      <PromptBox
        title="Optimized Prompt"
        content={optimized}
        accentColor="border-primary-700/50 bg-primary-900/10"
        onCopy={() => onCopy('Optimized prompt copied!')}
        onDownload={() => downloadTextFile('optimized-prompt.txt', optimized)}
      />
    </div>
  );
}
