import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wand2, Layout, Eye, Code, Copy, Check, Sparkles, AlertCircle } from 'lucide-react';
import { Button, Card, Textarea } from '../components/ui';
import { generateWebsiteUI } from '../services/geminiService';
import { GeneratedWebsite } from '../types';
import PreviewSection from '../components/PreviewSection';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

export const GeneratorPage = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedWebsite | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    try {
      const data = await generateWebsiteUI(prompt);
      setResult(data);
    } catch (err: any) {
      console.error("Generation failed:", err);
      setError(err.message || "Something went wrong during generation. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(id);
    setTimeout(() => setCopySuccess(null), 2000);
  };

  const examplePrompts = [
    "A modern SaaS landing page for a task management app",
    "A minimalist portfolio for a creative photographer",
    "A vibrant website for a local organic coffee shop",
    "A professional landing page for a law firm"
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Website Generator</h1>
          <p className="text-gray-600">Describe your vision and watch the magic happen.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="p-6">
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">What are you building?</label>
                  <Textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. A sleek landing page for a futuristic electric bike company..."
                    className="h-32"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isGenerating || !prompt.trim()}
                  isLoading={isGenerating}
                  className="w-full"
                >
                  <Wand2 className="w-5 h-5" />
                  Generate UI
                </Button>
              </form>
              
              <div className="mt-8">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Try these examples</p>
                <div className="space-y-2">
                  {examplePrompts.map((ex, i) => (
                    <button
                      key={i}
                      onClick={() => setPrompt(ex)}
                      className="w-full text-left px-4 py-2 rounded-lg text-xs text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors border border-transparent hover:border-indigo-100"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
            
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-3 text-red-600"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Generation Failed</p>
                  <p className="opacity-80">{error}</p>
                </div>
              </motion.div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-indigo-600 p-6 rounded-2xl text-white shadow-xl shadow-indigo-200"
              >
                <h3 className="font-bold text-lg mb-2">Generation Complete!</h3>
                <p className="text-indigo-100 text-sm mb-4">
                  We've generated {result.sections.length} sections for "{result.name}".
                </p>
                <div className="space-y-2">
                  <Button 
                    variant="outline"
                    className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                    onClick={() => {
                      const fullCode = result.sections.map(s => s.code).join('\n\n');
                      copyToClipboard(fullCode, 'full');
                    }}
                  >
                    {copySuccess === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    Copy Full Project Code
                  </Button>
                  <Button 
                    variant="outline"
                    className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                    onClick={() => handleGenerate()}
                    disabled={isGenerating}
                    isLoading={isGenerating}
                  >
                    Regenerate UI
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {!result && !isGenerating ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-[600px] bg-white rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center p-12"
                >
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <Layout className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to build?</h3>
                  <p className="text-gray-500 max-w-xs">
                    Enter a prompt on the left to generate your custom website UI.
                  </p>
                </motion.div>
              ) : isGenerating ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-[600px] bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center p-12"
                >
                  <div className="relative w-24 h-24 mb-8">
                    <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
                    <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">AI is working its magic...</h3>
                  <p className="text-gray-500 max-w-xs text-center">
                    Generating layouts, writing components, and polishing the design.
                  </p>
                  <div className="mt-8 w-full max-w-xs bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-indigo-600"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 15, ease: "linear" }}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm sticky top-20 z-10">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveTab('preview')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'preview' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-500 hover:bg-gray-50'}`}
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                      <button
                        onClick={() => setActiveTab('code')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'code' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-500 hover:bg-gray-50'}`}
                      >
                        <Code className="w-4 h-4" />
                        Code
                      </button>
                    </div>
                    <div className="text-xs text-gray-400 font-medium hidden sm:block">
                      Generated for: <span className="text-gray-900">{result?.name}</span>
                    </div>
                  </div>

                  <div className="space-y-12">
                    {result?.sections.map((section, idx) => (
                      <motion.div
                        key={section.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500">{idx + 1}</span>
                            {section.title}
                          </h4>
                          <button 
                            onClick={() => copyToClipboard(section.code, section.id)}
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5"
                          >
                            {copySuccess === section.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            {copySuccess === section.id ? 'Copied!' : 'Copy Code'}
                          </button>
                        </div>
                        
                        {activeTab === 'preview' ? (
                          <PreviewSection code={section.code} />
                        ) : (
                          <div className="rounded-xl overflow-hidden border border-gray-200 text-sm">
                            <SyntaxHighlighter 
                              language="javascript" 
                              style={atomDark}
                              customStyle={{ margin: 0, borderRadius: '0.75rem' }}
                            >
                              {section.code}
                            </SyntaxHighlighter>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
