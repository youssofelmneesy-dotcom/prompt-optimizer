import { Zap, Shield, Cpu, Globe, BookOpen, Code } from 'lucide-react';
import { Layout } from '../components/Layout';

export function About() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-primary-600/20 flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-primary-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">About Prompt Optimizer</h1>
          <p className="text-dark-400">
            An AI-powered tool to help you write better prompts and get better results from LLMs.
          </p>
        </div>

        <div className="space-y-8">
          <section className="bg-dark-900 rounded-2xl border border-dark-800 p-6">
            <h2 className="text-xl font-semibold text-dark-100 mb-3">What is Prompt Optimizer?</h2>
            <p className="text-dark-400 leading-relaxed">
              Prompt Optimizer is a developer tool that analyzes your AI prompts, identifies weaknesses,
              and generates improved versions using Google's Gemini AI. It helps you learn prompt engineering
              by explaining exactly what was changed and why.
            </p>
          </section>

          <section className="bg-dark-900 rounded-2xl border border-dark-800 p-6">
            <h2 className="text-xl font-semibold text-dark-100 mb-4">Key Features</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Cpu, title: 'AI Analysis', desc: 'Deep analysis across 5 dimensions' },
                { icon: Zap, title: 'Instant Optimization', desc: 'Get improved prompts in seconds' },
                { icon: Shield, title: 'Privacy First', desc: 'No data stored on servers' },
                { icon: Globe, title: 'Multiple Styles', desc: 'Professional, creative, concise & more' },
              ].map((feature) => (
                <div key={feature.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-600/20 flex items-center justify-center shrink-0">
                    <feature.icon className="w-4 h-4 text-primary-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-dark-200">{feature.title}</h3>
                    <p className="text-xs text-dark-500 mt-0.5">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-dark-900 rounded-2xl border border-dark-800 p-6">
            <h2 className="text-xl font-semibold text-dark-100 mb-3">How It Works</h2>
            <ol className="space-y-3 text-dark-400 text-sm">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-primary-600/20 text-primary-400 flex items-center justify-center text-xs font-bold shrink-0">1</span>
                Enter your prompt and select category & style
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-primary-600/20 text-primary-400 flex items-center justify-center text-xs font-bold shrink-0">2</span>
                Our AI analyzes clarity, specificity, context, constraints, and output format
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-primary-600/20 text-primary-400 flex items-center justify-center text-xs font-bold shrink-0">3</span>
                Receive an optimized prompt with a quality score and detailed explanations
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-primary-600/20 text-primary-400 flex items-center justify-center text-xs font-bold shrink-0">4</span>
                Copy, download, or save to history for later use
              </li>
            </ol>
          </section>

          <section className="bg-dark-900 rounded-2xl border border-dark-800 p-6">
            <h2 className="text-xl font-semibold text-dark-100 mb-3">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'Python', 'Gemini API'].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-lg bg-dark-800 text-dark-300 text-xs font-medium border border-dark-700">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <div className="text-center pt-4">
            <p className="text-xs text-dark-600">
              Built as a portfolio project. Not affiliated with Google or Gemini.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
