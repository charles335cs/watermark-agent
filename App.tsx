import React, { useState, useEffect } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { ComparisonView } from './components/ComparisonView';
import { generateCreativeWatermark } from './services/geminiService';
import { AppState, WatermarkSettings, WatermarkPreset, Intensity, HistoryItem, Language } from './types';
import { Wand2, AlertCircle, Type, Leaf, Building2, Zap, Palette, Minimize2, Sparkles, SlidersHorizontal, Image as ImageIcon, Trash2, History, Globe } from 'lucide-react';
import { translations } from './translations';

// Only store configuration here, labels are pulled from translations
const PRESET_CONFIGS: { id: WatermarkPreset; icon: React.ReactNode }[] = [
  { id: 'auto', icon: <Sparkles size={18} /> },
  { id: 'urban', icon: <Building2 size={18} /> },
  { id: 'nature', icon: <Leaf size={18} /> },
  { id: 'minimalist', icon: <Minimize2 size={18} /> },
  { id: 'cyberpunk', icon: <Zap size={18} /> },
  { id: 'embroidery', icon: <Palette size={18} /> },
];

const INTENSITY_CONFIGS: { id: Intensity }[] = [
  { id: 'subtle' },
  { id: 'balanced' },
  { id: 'bold' },
];

const HISTORY_KEY = 'smart_blend_history';
const LANG_KEY = 'smart_blend_lang';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [lang, setLang] = useState<Language>('en');
  
  const [settings, setSettings] = useState<WatermarkSettings>({
    text: '',
    preset: 'auto',
    intensity: 'balanced'
  });

  const t = translations[lang];

  // Load history and language on mount
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem(HISTORY_KEY);
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
      const savedLang = localStorage.getItem(LANG_KEY) as Language;
      if (savedLang && (savedLang === 'en' || savedLang === 'zh')) {
        setLang(savedLang);
      }
    } catch (e) {
      console.error("Failed to load local storage data:", e);
    }
  }, []);

  const switchLanguage = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem(LANG_KEY, newLang);
  };

  const addToHistory = (original: string, processed: string, cfg: WatermarkSettings) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      originalImage: original,
      processedImage: processed,
      settings: { ...cfg } // copy settings
    };

    setHistory(prev => {
      const updated = [newItem, ...prev].slice(0, 10);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn("Storage full, removing old items");
        let temp = [...updated];
        while (temp.length > 1) {
          temp.pop(); 
          try {
            localStorage.setItem(HISTORY_KEY, JSON.stringify(temp));
            return temp; 
          } catch (err) {
            continue;
          }
        }
      }
      return updated;
    });
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  };

  const restoreHistoryItem = (item: HistoryItem) => {
    setOriginalImage(item.originalImage);
    setProcessedImage(item.processedImage);
    setSettings(item.settings);
    setAppState(AppState.SUCCESS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageSelected = (base64: string) => {
    setOriginalImage(base64);
    setProcessedImage(null);
    setAppState(AppState.IDLE);
    setErrorMsg(null);
  };

  const handleClear = () => {
    setOriginalImage(null);
    setProcessedImage(null);
    setAppState(AppState.IDLE);
    setSettings(prev => ({ ...prev, text: '' }));
    setErrorMsg(null);
  };

  const handleGenerate = async () => {
    if (!originalImage || !settings.text.trim()) return;

    setAppState(AppState.PROCESSING);
    setErrorMsg(null);

    try {
      const result = await generateCreativeWatermark(originalImage, settings);
      setProcessedImage(result);
      setAppState(AppState.SUCCESS);
      addToHistory(originalImage, result, settings);
    } catch (error: any) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMsg(error.message || t.errorGeneric);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-10 flex flex-col items-center">
      
      {/* Navbar / Header */}
      <nav className="w-full max-w-7xl flex items-center justify-between mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
            <Wand2 className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              {t.appTitle}
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">{t.appSubtitle}</p>
          </div>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center bg-slate-900/50 rounded-lg p-1 border border-slate-800">
          <Globe size={14} className="ml-2 mr-1 text-slate-500" />
          <button
            onClick={() => switchLanguage('en')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
              lang === 'en' 
                ? 'bg-slate-700 text-white shadow-sm' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => switchLanguage('zh')}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
              lang === 'zh' 
                ? 'bg-slate-700 text-white shadow-sm' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            中文
          </button>
        </div>
      </nav>

      {/* Main Workspace */}
      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Left Sidebar: Controls */}
        <div className="lg:col-span-4 flex flex-col gap-6 animate-in fade-in slide-in-from-left-4 duration-500 delay-100">
          
          {/* Step 1: Upload */}
          <section className="bg-slate-900/40 backdrop-blur-md border border-slate-800/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="px-5 py-3 border-b border-slate-800/60 flex items-center gap-2 bg-slate-900/50">
              <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-700">1</div>
              <h2 className="text-sm font-semibold text-slate-200">{t.uploadStep}</h2>
            </div>
            <div className="p-5">
              <ImageUploader 
                onImageSelected={handleImageSelected} 
                selectedImage={originalImage}
                onClear={handleClear}
                lang={lang}
              />
            </div>
          </section>

          {/* Step 2: Configuration */}
          <section className={`bg-slate-900/40 backdrop-blur-md border border-slate-800/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative
            ${!originalImage ? 'opacity-60 pointer-events-none grayscale' : 'opacity-100'}`}>
            <div className="px-5 py-3 border-b border-slate-800/60 flex items-center gap-2 bg-slate-900/50">
              <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-700">2</div>
              <h2 className="text-sm font-semibold text-slate-200">{t.configureStep}</h2>
            </div>
            
            <div className="p-5 space-y-6">
              
              {/* Text Input */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Type size={12} /> {t.textContent}
                </label>
                <input
                  type="text"
                  placeholder={t.textPlaceholder}
                  value={settings.text}
                  onChange={(e) => setSettings({...settings, text: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all shadow-inner"
                />
              </div>

              {/* Style Presets Grid */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Palette size={12} /> {t.aesthetic}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {PRESET_CONFIGS.map((config) => (
                    <button
                      key={config.id}
                      onClick={() => setSettings({...settings, preset: config.id})}
                      className={`relative group p-3 rounded-xl text-left transition-all border duration-200
                        ${settings.preset === config.id 
                          ? 'bg-indigo-600/10 border-indigo-500/50 shadow-[0_0_15px_-3px_rgba(99,102,241,0.3)]' 
                          : 'bg-slate-800/30 border-slate-700/30 hover:bg-slate-800/60 hover:border-slate-600'}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`transition-colors duration-200 ${settings.preset === config.id ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                          {config.icon}
                        </div>
                        <span className={`text-sm font-medium ${settings.preset === config.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                          {t.presets[config.id].label}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-tight group-hover:text-slate-400">{t.presets[config.id].desc}</p>
                      
                      {/* Selection Indicator */}
                      {settings.preset === config.id && (
                        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Intensity Slider/Toggle */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <SlidersHorizontal size={12} /> {t.intensity}
                </label>
                <div className="flex bg-slate-950/50 p-1.5 rounded-xl border border-slate-800/50 relative">
                  {INTENSITY_CONFIGS.map((config) => (
                    <button
                      key={config.id}
                      onClick={() => setSettings({...settings, intensity: config.id})}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200
                        ${settings.intensity === config.id 
                          ? 'bg-slate-700 text-white shadow-sm ring-1 ring-white/10' 
                          : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      {t.intensities[config.id]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Action */}
              <div className="pt-2">
                <Button 
                  onClick={handleGenerate} 
                  isLoading={appState === AppState.PROCESSING}
                  disabled={!originalImage || !settings.text.trim()}
                  className="w-full text-base py-3.5 rounded-xl"
                >
                  <Sparkles size={18} className={appState !== AppState.PROCESSING ? "text-indigo-200" : ""} />
                  {appState === AppState.PROCESSING ? t.blending : t.generate}
                </Button>
              </div>

              {appState === AppState.ERROR && (
                <div className="p-3 bg-red-950/30 border border-red-500/20 rounded-xl flex items-start gap-3">
                  <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={16} />
                  <p className="text-xs text-red-200 leading-relaxed">{errorMsg}</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Panel: Preview & History */}
        <div className="lg:col-span-8 flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-500 delay-200">
          
          {/* Main Preview Area */}
          <div className="flex-1 bg-slate-900/40 backdrop-blur-md border border-slate-800/60 rounded-2xl shadow-xl overflow-hidden min-h-[500px] flex flex-col relative">
            
            {/* Toolbar Area */}
            {processedImage && (
              <div className="absolute top-0 left-0 right-0 p-4 flex justify-end z-10 pointer-events-none">
                {/* Actions injected by ComparisonView generally, but we can put global tools here */}
              </div>
            )}

            <div className="flex-1 flex flex-col p-6">
              {!processedImage ? (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-500 space-y-6">
                   {appState === AppState.PROCESSING ? (
                     <div className="text-center space-y-6 max-w-sm">
                       <div className="relative w-24 h-24 mx-auto">
                         <div className="absolute inset-0 border-t-2 border-r-2 border-indigo-500 rounded-full animate-spin"></div>
                         <div className="absolute inset-2 border-t-2 border-l-2 border-purple-500 rounded-full animate-spin direction-reverse"></div>
                         <div className="absolute inset-0 flex items-center justify-center">
                            <Wand2 className="text-indigo-400 animate-pulse" size={32} />
                         </div>
                       </div>
                       <div className="space-y-2">
                         <h3 className="text-xl font-medium text-white">{t.crafting}</h3>
                         <p className="text-slate-400 text-sm">
                           {t.applying} <span className="text-indigo-400">{t.presets[settings.preset].label}</span> {t.styleWith} 
                           <span className="text-indigo-400"> {t.intensities[settings.intensity]}</span> {t.intensityLabel}
                         </p>
                       </div>
                     </div>
                   ) : (
                     <div className="text-center space-y-4 max-w-md">
                        <div className="w-32 h-32 rounded-3xl bg-slate-800/30 border border-slate-800 flex items-center justify-center mx-auto mb-4 rotate-3 transform transition-transform hover:rotate-0">
                          {originalImage ? (
                            <img src={originalImage} className="w-full h-full object-cover rounded-3xl opacity-50 grayscale" alt="preview thumbnail" />
                          ) : (
                            <ImageIcon size={48} className="text-slate-700" />
                          )}
                        </div>
                        <h2 className="text-2xl font-semibold text-white">{t.canvasReady}</h2>
                        <p className="text-slate-400 text-sm leading-relaxed">
                          {originalImage 
                            ? t.canvasReadyDescImage
                            : t.canvasReadyDesc}
                        </p>
                     </div>
                   )}
                </div>
              ) : (
                <div className="h-full flex flex-col">
                  <ComparisonView 
                    originalImage={originalImage!} 
                    processedImage={processedImage} 
                    lang={lang}
                  />
                </div>
              )}
            </div>
          </div>

          {/* History Strip */}
          {history.length > 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-400 flex items-center gap-2 uppercase tracking-wider">
                  <History size={14} />
                  {t.recentCreations}
                </h3>
                <button 
                  onClick={() => {
                      if (confirm(t.clearConfirm)) {
                        setHistory([]);
                        localStorage.removeItem(HISTORY_KEY);
                      }
                  }}
                  className="text-xs text-slate-600 hover:text-red-400 transition-colors"
                >
                  {t.clearAll}
                </button>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {history.map(item => (
                  <div 
                    key={item.id}
                    onClick={() => restoreHistoryItem(item)}
                    className="group relative aspect-square rounded-xl bg-slate-900 border border-slate-800 overflow-hidden cursor-pointer hover:border-indigo-500/50 transition-all shadow-sm hover:shadow-lg hover:shadow-indigo-500/10"
                  >
                    <img 
                      src={item.processedImage} 
                      alt="History" 
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                       <p className="text-xs font-medium text-white truncate">"{item.settings.text}"</p>
                       <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400 capitalize">
                         <span className="truncate">{t.presets[item.settings.preset].label}</span>
                         <span>•</span>
                         <span className="truncate">{t.intensities[item.settings.intensity]}</span>
                       </div>
                    </div>
                    <button
                      onClick={(e) => deleteHistoryItem(item.id, e)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white/70 hover:bg-red-500/80 hover:text-white opacity-0 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100 z-10"
                      title="Delete"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </main>
    </div>
  );
};

export default App;