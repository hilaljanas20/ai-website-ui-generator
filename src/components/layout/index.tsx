import React from 'react';
import { Link } from 'react-router-dom';
import { Wand2, Menu, Twitter, Github } from 'lucide-react';
import { Button } from '../ui';

export const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Wand2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">SiteGen<span className="text-indigo-600">AI</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Home</Link>
          <Link to="/generator" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Generator</Link>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Showcase</a>
          <Link to="/generator">
            <Button size="sm">Start Generating</Button>
          </Link>
        </div>
        <button className="md:hidden p-2 text-gray-600">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </div>
  </nav>
);

export const Footer = () => (
  <footer className="bg-gray-50 border-t border-gray-100 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Wand2 className="w-6 h-6 text-indigo-600" />
            <span className="font-bold text-xl tracking-tight text-gray-900">SiteGenAI</span>
          </div>
          <p className="text-gray-500 max-w-xs mb-6">
            The world's most advanced AI website UI generator. Build beautiful landing pages in seconds.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
          <ul className="space-y-2">
            <li><Link to="/generator" className="text-gray-500 hover:text-indigo-600 text-sm">Generator</Link></li>
            <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm">Templates</a></li>
            <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm">About</a></li>
            <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm">Blog</a></li>
            <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-200 text-center">
        <p className="text-gray-400 text-sm">© 2026 SiteGenAI. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
