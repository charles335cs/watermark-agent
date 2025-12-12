import React, { useCallback, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  selectedImage: string | null;
  onClear: () => void;
  lang: Language;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, selectedImage, onClear, lang }) => {
  const [isDragging, setIsDragging] = useState(false);
  const t = translations[lang];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [onImageSelected]);

  if (selectedImage) {
    return (
      <div className="relative group w-full h-64 md:h-96 bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-xl">
        <img 
          src={selectedImage} 
          alt="Original" 
          className="w-full h-full object-contain bg-slate-900/50" 
        />
        <div className="absolute top-2 right-2">
          <button 
            onClick={onClear}
            className="p-2 bg-slate-900/80 text-white rounded-full hover:bg-red-500/80 transition-colors backdrop-blur-sm border border-white/10"
          >
            <X size={20} />
          </button>
        </div>
        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white font-medium border border-white/10">
          {t.originalImage}
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full h-64 md:h-96 rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-6
        ${isDragging 
          ? 'border-indigo-500 bg-indigo-500/10' 
          : 'border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-slate-600'
        }`}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      <div className="bg-slate-700 p-4 rounded-full mb-4 shadow-lg ring-1 ring-white/10">
        <Upload size={32} className="text-indigo-400" />
      </div>
      <p className="text-lg font-medium text-slate-200 mb-2">
        {t.dragDrop}
      </p>
      <p className="text-sm text-slate-400 text-center max-w-xs">
        {t.dragDropDesc}
      </p>
    </div>
  );
};