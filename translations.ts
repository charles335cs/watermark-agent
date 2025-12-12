import { Language, WatermarkPreset, Intensity } from './types';

interface TranslationSet {
  appTitle: string;
  appSubtitle: string;
  uploadStep: string;
  configureStep: string;
  textContent: string;
  textPlaceholder: string;
  aesthetic: string;
  intensity: string;
  generate: string;
  blending: string;
  canvasReady: string;
  canvasReadyDesc: string;
  canvasReadyDescImage: string;
  crafting: string;
  applying: string;
  styleWith: string;
  intensityLabel: string;
  recentCreations: string;
  clearAll: string;
  clearConfirm: string;
  dragDrop: string;
  dragDropDesc: string;
  originalImage: string;
  aiResult: string;
  download: string;
  switchToOverlay: string;
  switchToSideBySide: string;
  smartWatermarked: string;
  resultView: string;
  errorGeneric: string;
  original: string;
  presets: Record<WatermarkPreset, { label: string; desc: string }>;
  intensities: Record<Intensity, string>;
}

export const translations: Record<Language, TranslationSet> = {
  en: {
    appTitle: "Smart Blend",
    appSubtitle: "AI WATERMARK STUDIO",
    uploadStep: "Upload Source",
    configureStep: "Configure Watermark",
    textContent: "Text Content",
    textPlaceholder: "e.g. © MyBrand",
    aesthetic: "Aesthetic",
    intensity: "Blend Intensity",
    generate: "Generate Watermark",
    blending: "Blending...",
    canvasReady: "Canvas Ready",
    canvasReadyDesc: "Start by uploading an image. The AI will analyze the geometry to place your watermark naturally.",
    canvasReadyDescImage: "Configure your settings on the left and hit generate to see the magic happen.",
    crafting: "Crafting Composition...",
    applying: "Applying",
    styleWith: "style with",
    intensityLabel: "intensity.",
    recentCreations: "Recent Creations",
    clearAll: "Clear All",
    clearConfirm: "Clear all history?",
    dragDrop: "Upload or Drop Image",
    dragDropDesc: "Drag and drop your image here, or click to browse. Supported formats: JPG, PNG, WEBP.",
    originalImage: "Original Image",
    aiResult: "AI Result",
    download: "Download",
    switchToOverlay: "Switch to Overlay",
    switchToSideBySide: "Switch to Side-by-Side",
    smartWatermarked: "Smart Watermarked",
    resultView: "Result View",
    errorGeneric: "Failed to generate watermark. Please try again.",
    original: "Original",
    presets: {
        auto: { label: 'Smart Auto', desc: 'AI adaptation' },
        urban: { label: 'Urban Art', desc: 'Graffiti & Neon' },
        nature: { label: 'Nature', desc: 'Organic blend' },
        minimalist: { label: 'Minimal', desc: 'Clean lines' },
        cyberpunk: { label: 'Cyberpunk', desc: 'Glitch & Glow' },
        embroidery: { label: 'Fabric', desc: 'Stitched look' }
    },
    intensities: {
        subtle: "Subtle",
        balanced: "Balanced",
        bold: "Bold"
    }
  },
  zh: {
    appTitle: "智融水印",
    appSubtitle: "AI 水印工作室",
    uploadStep: "上传原图",
    configureStep: "配置水印",
    textContent: "水印文字",
    textPlaceholder: "例如：© 我的品牌",
    aesthetic: "艺术风格",
    intensity: "融合强度",
    generate: "生成水印",
    blending: "正在融合...",
    canvasReady: "画布就绪",
    canvasReadyDesc: "请先上传一张图片。AI 将分析图像几何结构，自然地植入水印。",
    canvasReadyDescImage: "请在左侧配置参数，点击生成即可见证奇迹。",
    crafting: "正在构思画面...",
    applying: "正在应用",
    styleWith: "风格，",
    intensityLabel: "强度。",
    recentCreations: "最近创作",
    clearAll: "清空",
    clearConfirm: "确定清空所有历史记录吗？",
    dragDrop: "点击上传或拖拽图片",
    dragDropDesc: "支持 JPG, PNG, WEBP 格式",
    originalImage: "原始图片",
    aiResult: "AI 生成结果",
    download: "下载",
    switchToOverlay: "切换至叠加视图",
    switchToSideBySide: "切换至并排视图",
    smartWatermarked: "智能融合水印",
    resultView: "结果视图",
    errorGeneric: "生成水印失败，请重试。",
    original: "原图",
    presets: {
        auto: { label: '智能自动', desc: 'AI 自动适配' },
        urban: { label: '城市艺术', desc: '涂鸦与霓虹' },
        nature: { label: '自然融合', desc: '有机生态' },
        minimalist: { label: '极简主义', desc: '简洁线条' },
        cyberpunk: { label: '赛博朋克', desc: '故障与发光' },
        embroidery: { label: '刺绣织物', desc: '布料质感' }
    },
    intensities: {
        subtle: "微妙",
        balanced: "平衡",
        bold: "醒目"
    }
  }
};