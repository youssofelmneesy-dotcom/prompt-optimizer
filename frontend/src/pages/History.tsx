import { useState } from 'react';
import { Clock, Trash2, X, ChevronRight, Sparkles, Calendar, Tag } from 'lucide-react';
import { Layout } from '../components/Layout';
import { Toast } from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { HistoryItem } from '../types';
import { formatDate, copyToClipboard } from '../utils/helpers';
import { ScoreCard } from '../components/ScoreCard';
import { PromptComparison } from '../components/PromptComparison';
import { ImprovementsList } from '../components/ImprovementsList';

export function History() {
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('prompt-optimizer-history', []);
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const handleDelete = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (selectedItem?.id === id) {
      setSelectedItem(null);
    }
    addToast('Item deleted', 'success');
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      setHistory([]);
      setSelectedItem(null);
      addToast('History cleared', 'success');
    }
  };

  const handleCopy = async (text: string, label: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      addToast(`${label} copied!`, 'success');
    }
  };

  if (selectedItem) {
    return (
      <Layout>
        <Toast toasts={toasts} onRemove={removeToast} />
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelectedItem(null)}
              className="flex items-center gap-2 text-sm text-dark-400 hover:text-dark-200 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              Back to History
            </button>
            <button
              onClick={() => handleDelete(selectedItem.id)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm text-dark-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(selectedItem.timestamp)}
            </span>
            <span className="flex items-center gap-1.5">
              <Tag className="w-4 h-4" />
              {selectedItem.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              {selectedItem.style}
            </span>
          </div>

          <ScoreCard
            score={selectedItem.score}
            analysis={{
              clarity: 'Previously analyzed',
              specificity: 'Previously analyzed',
              context: 'Previously analyzed',
              constraints: 'Previously analyzed',
              output_format: 'Previously analyzed',
            }}
          />

          <PromptComparison
            original={selectedItem.original_prompt}
            optimized={selectedItem.optimized_prompt}
            onCopy={(msg) => addToast(msg, 'success')}
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Toast toasts={toasts} onRemove={removeToast} />
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Prompt History</h1>
            <p className="text-dark-400 text-sm">
              {history.length} {history.length === 1 ? 'optimization' : 'optimizations'} saved
            </p>
          </div>
          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-20">
            <Clock className="w-12 h-12 text-dark-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-dark-300 mb-2">No history yet</h3>
            <p className="text-dark-400 text-sm">
              Your optimized prompts will appear here. Start by optimizing a prompt!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="group bg-dark-900 rounded-2xl border border-dark-800 p-5 hover:border-primary-500/30 transition-all cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-medium ${
                        item.score >= 80
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : item.score >= 60
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-red-500/10 text-red-400'
                      }`}>
                        Score: {item.score}
                      </span>
                      <span className="text-xs text-dark-500">{item.category}</span>
                      <span className="text-xs text-dark-500">{item.style}</span>
                    </div>
                    <p className="text-sm text-dark-300 truncate">
                      {item.original_prompt}
                    </p>
                    <p className="text-xs text-dark-500 mt-1">
                      {formatDate(item.timestamp)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(item.optimized_prompt, 'Optimized prompt');
                      }}
                      className="p-2 rounded-lg bg-dark-800 hover:bg-dark-700 text-dark-400 hover:text-dark-200 transition-colors"
                      title="Copy optimized prompt"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id);
                      }}
                      className="p-2 rounded-lg bg-dark-800 hover:bg-red-500/20 text-dark-400 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <ChevronRight className="w-5 h-5 text-dark-600 group-hover:text-dark-400 transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
