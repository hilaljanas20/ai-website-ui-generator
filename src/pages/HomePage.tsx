import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Check, Code, Zap, Layers, MousePointer2 } from 'lucide-react';
import { Button, Card } from '../components/ui';

export const HomePage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100/50 blur-[120px] rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered UI Generation
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-8">
              Build your next website <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                with a single prompt
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Stop spending hours on boilerplate. Describe your idea, and our AI will generate a complete, 
              responsive UI with React and Tailwind CSS in seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" onClick={() => navigate('/generator')} className="group">
                Start Generating Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                View Showcase
              </Button>
            </div>
          </motion.div>
          
          {/* Preview Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <Card className="shadow-2xl">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="bg-white border border-gray-200 rounded px-3 py-1 text-[10px] text-gray-400 font-mono flex-1 max-w-md mx-auto truncate">
                  https://sitegen-ai.app/generator
                </div>
              </div>
              <div className="aspect-video bg-gray-50 flex items-center justify-center p-8">
                <div className="w-full h-full bg-white rounded-lg shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                  <div className="h-4 w-32 bg-gray-100 rounded" />
                  <div className="h-8 w-64 bg-indigo-50 rounded" />
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="h-32 bg-gray-50 rounded" />
                    <div className="h-32 bg-gray-50 rounded" />
                    <div className="h-32 bg-gray-50 rounded" />
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">UI Generated</p>
                  <p className="text-[10px] text-gray-500">Ready in 2.4s</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">Clean Code</p>
                  <p className="text-[10px] text-gray-500">React + Tailwind</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Everything you need to ship faster</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our AI handles the heavy lifting of UI design and implementation so you can focus on your business.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6 text-yellow-500" />,
                title: "Instant Generation",
                description: "From idea to code in seconds. No more staring at a blank screen."
              },
              {
                icon: <Layers className="w-6 h-6 text-indigo-500" />,
                title: "Modular Sections",
                description: "Generated components are modular and easy to customize for your needs."
              },
              {
                icon: <MousePointer2 className="w-6 h-6 text-purple-500" />,
                title: "Responsive Design",
                description: "All generated code is mobile-first and fully responsive out of the box."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all group">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
