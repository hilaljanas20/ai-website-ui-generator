import React from 'react';
import * as LucideIcons from 'lucide-react';
import { motion } from 'motion/react';

interface PreviewSectionProps {
  code: string;
}

const PreviewSection: React.FC<PreviewSectionProps> = ({ code }) => {
  // This is a simplified preview. In a real app, we might use a more robust
  // runtime compiler or a sandboxed iframe. For this demo, we'll use a 
  // basic approach to render the generated Tailwind code.
  
  // Note: Executing arbitrary code from AI is dangerous in production.
  // Here we are just rendering the HTML/Tailwind part if possible or 
  // simulating the component.
  
  return (
    <div className="w-full border rounded-lg overflow-hidden bg-white shadow-sm">
      <div className="bg-gray-50 px-4 py-2 border-bottom flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="text-xs text-gray-400 font-mono flex-1 text-center">Preview</div>
      </div>
      <div className="p-0 min-h-[200px]">
        {/* We'll render the code as HTML for the preview if it looks like JSX/HTML */}
        <div dangerouslySetInnerHTML={{ __html: extractHtmlFromCode(code) }} />
      </div>
    </div>
  );
};

// Helper to extract something renderable from the generated code
function extractHtmlFromCode(code: string): string {
  // This is a very naive extractor for demo purposes.
  // It tries to find the return statement's content.
  const match = code.match(/return\s*\(\s*([\s\S]*?)\s*\);/);
  if (match && match[1]) {
    let html = match[1].trim();
    // Basic JSX to HTML conversion (className -> class, etc.)
    html = html.replace(/className=/g, 'class=');
    html = html.replace(/\{`([^`]+)`\}/g, '$1');
    html = html.replace(/\{([^}]+)\}/g, '$1');
    return html;
  }
  return `<div class="p-8 text-center text-gray-500">Preview not available for this section format. Check the code tab.</div>`;
}

export default PreviewSection;
