import { useState, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, Trash2, Type, ChevronDown } from 'lucide-react';
import { optimizePrompt } from '../services/api';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { OptimizeResponse, HistoryItem } from '../types';
import { categories, optimizationStyles } from '../data/templates';
import { estimateTokens, downloadJSONFile } from '../utils/helpers';
import { Layout } from '../components/Layout';
import { Toast } from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { ScoreCard } from '../components/ScoreCard';
import { PromptComparison } from '../components/PromptComparison';
import { ImprovementsList } from '../components/ImprovementsList';
import { LoadingState } from '../components/LoadingState';
import { EmptyState } from '../components/EmptyState';

const EXAMPLE_PROMPT = "Write a blog post about AI";

export function Home() {
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState('General');
  const [style, setStyle] = useState('Professional');
  const [result, setResult] = useState<OptimizeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('prompt-optimizer-history', []);
  const { toasts, addToast, removeToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const handleOptimize = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt to optimize');
      return;
    }
    if (prompt.length > 8000) {
      setError('Prompt is too long (max 8000 characters)');
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    try {
      const response = await optimizePrompt({
        prompt: prompt.trim(),
        category,
        style,
      });

      setResult(response);
      addToast('Prompt optimized successfully!', 'success');

      // Save to history
      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        original_prompt: response.original_prompt,
        optimized_prompt: response.optimized_prompt,
        score: response.score,
        category: response.category,
        style: response.style,
        timestamp: Date.now(),
      };

      setHistory((prev) => [historyItem, ...prev].slice(0, 50));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to optimize prompt';
      setError(message);
      addToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }, [prompt, category, style, addToast, setHistory]);

  const handleClear = () => {
    setPrompt('');
    setResult(null);
    setError('');
  };

  const handleExportJSON = () => {
    if (result) {
      downloadJSONFile('optimized-prompt.json', result);
      addToast('Exported as JSON', 'success');
    }
  };

  // Handle template navigation from Templates page
  useEffect(() => {
    const state = location.state as { templateText?: string; category?: string } | null;
    if (state?.templateText) {
      setPrompt(state.templateText);
      if (state.category) {
        setCategory(state.category);
      }
      // Clear the state so it doesn't reapply on refresh
      navigate('/', { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  const charCount = prompt.length;
  const tokenEstimate = estimateTokens(prompt);

  return (
    <Layout>
      <Toast toasts={toasts} onRemove={removeToast} />

      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Improve your prompts with{' '}
          <span className="text-primary-400">AI</span>
        </h1>
        <p className="text-dark-400 max-w-2xl mx-auto">
          Enter any prompt and our AI will analyze, score, and optimize it for better results.
        </p>
      </div>

      {/* Input Section */}
      <div className="max-w-3xl mx-auto mb-8">
        <div className="bg-dark-900 rounded-2xl border border-dark-800 p-6 space-y-4">
          {/* Category & Style Selectors */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-xs font-medium text-dark-400 mb-1.5">Category</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none bg-dark-800 border border-dark-700 rounded-xl px-4 py-2.5 text-sm text-dark-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500 pointer-events-none" />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-dark-400 mb-1.5">Optimization Style</label>
              <div className="relative">
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full appearance-none bg-dark-800 border border-dark-700 rounded-xl px-4 py-2.5 text-sm text-dark-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                >
                  {optimizationStyles.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Textarea */}
          <div>
            <label className="block text-xs font-medium text-dark-400 mb-1.5">
              Your Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                setError('');
              }}
              placeholder="Enter your prompt here..."
              rows={6}
              className="w-full bg-dark-800 border border-dark-700 rounded-xl px-4 py-3 text-sm text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all resize-none"
            />
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-3 text-xs text-dark-500">
                <span className="flex items-center gap-1">
                  <Type className="w-3.5 h-3.5" />
                  {charCount} chars
                </span>
                <span>~{tokenEstimate} tokens</span>
              </div>
              {charCount > 8000 && (
                <span className="text-xs text-red-400">Maximum 8000 characters</span>
              )}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleOptimize}
              disabled={loading || !prompt.trim()}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-500 disabled:bg-dark-700 disabled:text-dark-500 text-white font-medium transition-all"
            >
              {loading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Optimize Prompt
                </>
              )}
            </button>
            <button
              onClick={handleClear}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-dark-800 hover:bg-dark-700 border border-dark-700 text-dark-300 text-sm font-medium transition-all disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {loading && <LoadingState />}

      {!loading && !result && !error && (
        <EmptyState onUseExample={() => setPrompt(EXAMPLE_PROMPT)} />
      )}

      {result && !loading && (
        <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
          {/* Score */}
          <ScoreCard score={result.score} analysis={result.analysis} />

          {/* Comparison */}
          <PromptComparison
            original={result.original_prompt}
            optimized={result.optimized_prompt}
            onCopy={(msg) => addToast(msg, 'success')}
          />

          {/* Improvements */}
          <ImprovementsList improvements={result.improvements} />

          {/* Export */}
          <div className="flex justify-end">
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-800 hover:bg-dark-700 border border-dark-700 text-dark-300 text-sm font-medium transition-colors"
            >
              Export as JSON
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
