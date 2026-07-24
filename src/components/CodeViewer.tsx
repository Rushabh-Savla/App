import React, { useState } from 'react';
import { FileCode, Copy, Check, Search, Download, FolderGit2 } from 'lucide-react';
import { PROJECT_SOURCE_FILES, SourceFile } from '../data/initialData';

interface CodeViewerProps {
  studentId: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ studentId }) => {
  const [selectedFile, setSelectedFile] = useState<SourceFile>(PROJECT_SOURCE_FILES[0]);
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Kotlin', 'XML', 'Config'];

  const filteredFiles = PROJECT_SOURCE_FILES.filter(file => {
    const matchesCategory = activeCategory === 'All' || file.category === activeCategory;
    const matchesSearch = file.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          file.purpose.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getUpdatedContent = (content: string) => {
    return content.replace(/STU12345678/g, studentId);
  };

  const handleCopy = () => {
    const code = getUpdatedContent(selectedFile.content);
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[720px] shadow-xl text-slate-200">
      
      {/* Top Header */}
      <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <FolderGit2 className="w-5 h-5 text-blue-400" />
          <div>
            <h3 className="font-bold text-sm text-white">Native Android Source Code Explorer</h3>
            <p className="text-xs text-slate-400">
              Kotlin, XML Layouts, AndroidManifest, Gradle Scripts & Firebase Config
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search files..."
              className="bg-slate-800 text-xs text-white pl-8 pr-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            onClick={handleCopy}
            className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Code!' : 'Copy Selected File'}
          </button>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
        
        {/* Left Sidebar: File Tree List */}
        <div className="md:col-span-4 bg-slate-950/60 border-r border-slate-800 flex flex-col h-full overflow-hidden">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1 p-2 bg-slate-900/80 border-b border-slate-800 overflow-x-auto text-xs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1 rounded-md font-semibold text-xs whitespace-nowrap transition-colors ${
                  activeCategory === cat ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Files List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredFiles.map((file, idx) => {
              const isSelected = selectedFile.path === file.path;
              const fileName = file.path.split('/').pop();
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full text-left p-2.5 rounded-lg transition-all flex items-start gap-2.5 border ${
                    isSelected
                      ? 'bg-blue-950/70 border-blue-600/60 text-white'
                      : 'hover:bg-slate-800/60 border-transparent text-slate-300'
                  }`}
                >
                  <FileCode className={`w-4 h-4 shrink-0 mt-0.5 ${
                    file.category === 'Kotlin' ? 'text-purple-400' :
                    file.category === 'XML' ? 'text-emerald-400' : 'text-amber-400'
                  }`} />
                  <div className="overflow-hidden">
                    <div className="font-bold text-xs truncate text-slate-100">
                      {fileName}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">
                      {file.path}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Code Display Pane */}
        <div className="md:col-span-8 flex flex-col h-full bg-slate-950 overflow-hidden">
          
          {/* File Header Bar */}
          <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
            <div className="font-mono text-blue-400 font-semibold truncate pr-2">
              {selectedFile.path}
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-800 text-slate-300">
              {selectedFile.category}
            </span>
          </div>

          <div className="p-3 bg-slate-900/40 border-b border-slate-800/80 text-xs text-slate-300 italic">
            💡 <span className="font-semibold text-slate-200">Purpose:</span> {selectedFile.purpose}
          </div>

          {/* Code Container */}
          <div className="flex-1 overflow-auto p-4 font-mono text-xs text-slate-200 leading-relaxed bg-slate-950">
            <pre className="whitespace-pre-wrap font-mono">
              <code>{getUpdatedContent(selectedFile.content)}</code>
            </pre>
          </div>
        </div>

      </div>
    </div>
  );
};
