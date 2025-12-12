import React, { useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ComparisonViewProps {
  originalImage: string;
  processedImage: string;
  lang: Language;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ originalImage, processedImage, lang }) => {
  const [viewMode, setViewMode] = useState<'side-by-side' | 'overlay'>('side-by-side');
  const t = translations[lang];

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `smart-watermarked-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-4 w-full animate-in fade-in duration-700">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xl font-semibold text-white flex items-center gap-2">
          <Sparkles className="text-yellow-400" size={20} />
          {t.aiResult}
        </h3>
        <div className="flex gap-2">
           <button 
            onClick={() => setViewMode(viewMode === 'side-by-side' ? 'overlay' : 'side-by-side')}
            className="p-2 text-slate-300 hover:text-white bg-slate-800 rounded-lg border border-slate-700 transition-colors text-xs font-medium"
          >
            {viewMode === 'side-by-side' ? t.switchToOverlay : t.switchToSideBySide}
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20"
          >
            <Download size={16} /> {t.download}
          </button>
        </div>
      </div>

      {viewMode === 'side-by-side' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {/* Original */}
           <div className="relative h-64 md:h-96 bg-slate-900/50 rounded-xl overflow-hidden border border-slate-700 group">
             <img src={originalImage} alt="Original" className="w-full h-full object-contain" />
             <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur text-white text-xs px-2 py-1 rounded">{t.original}</div>
           </div>
           
           {/* Processed */}
           <div className="relative h-64 md:h-96 bg-slate-900/50 rounded-xl overflow-hidden border border-indigo-500/50 shadow-2xl shadow-indigo-900/20 group">
             <img src={processedImage} alt="Processed" className="w-full h-full object-contain" />
             <div className="absolute bottom-3 left-3 bg-indigo-600/90 backdrop-blur text-white text-xs px-2 py-1 rounded font-medium">{t.smartWatermarked}</div>
           </div>
        </div>
      ) : (
        <div className="relative h-96 md:h-[500px] w-full bg-slate-900/50 rounded-xl overflow-hidden border border-slate-700 group">
          <img src={processedImage} alt="Processed" className="w-full h-full object-contain" />
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur px-4 py-2 rounded-full text-sm text-white">
             {t.resultView}
           </div>
        </div>
      )}
    </div>
  );
};