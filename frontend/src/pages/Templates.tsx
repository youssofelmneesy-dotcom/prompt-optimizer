import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight, Search, Tag } from 'lucide-react';
import { Layout } from '../components/Layout';
import { promptTemplates, categories } from '../data/templates';
import { PromptTemplate } from '../types';

export function Templates() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const filteredTemplates = promptTemplates.filter((template) => {
    const matchesSearch =
      template.title.toLowerCase().includes(search.toLowerCase()) ||
      template.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleUseTemplate = (template: PromptTemplate) => {
    navigate('/', { state: { templateText: template.template, category: template.category } });
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-3">Prompt Templates</h1>
          <p className="text-dark-400 max-w-xl mx-auto">
            Browse our collection of professionally crafted prompt templates. Click "Use Template" to optimize it.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates..."
              className="w-full bg-dark-900 border border-dark-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-primary-600 text-white'
                  : 'bg-dark-800 text-dark-400 hover:text-dark-200 border border-dark-700'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-primary-600 text-white'
                    : 'bg-dark-800 text-dark-400 hover:text-dark-200 border border-dark-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-dark-600 mx-auto mb-4" />
            <p className="text-dark-400">No templates found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group bg-dark-900 rounded-2xl border border-dark-800 p-6 hover:border-primary-500/30 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary-600/20 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-primary-400" />
                    </div>
                    <h3 className="text-base font-semibold text-dark-100">{template.title}</h3>
                  </div>
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-dark-800 text-xs text-dark-400">
                    <Tag className="w-3 h-3" />
                    {template.category}
                  </span>
                </div>
                <p className="text-sm text-dark-400 mb-4 leading-relaxed">{template.description}</p>
                <div className="bg-dark-800/50 rounded-xl p-3 mb-4 max-h-32 overflow-auto">
                  <pre className="text-xs text-dark-500 whitespace-pre-wrap font-mono">
                    {template.template}
                  </pre>
                </div>
                <button
                  onClick={() => handleUseTemplate(template)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600/20 hover:bg-primary-600/30 text-primary-400 text-sm font-medium transition-colors group-hover:bg-primary-600 group-hover:text-white"
                >
                  Use Template
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
