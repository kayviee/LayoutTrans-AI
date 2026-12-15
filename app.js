/**
 * LayoutTrans AI — Application Core (v1.7.0 High-DPI Figures, Structured Figure Tables & Persistent Settings)
 * Full-Coverage Academic Translation, Page-Level QA, Session Cache & Source-Aware Typography
 */

// Configure PDF.js worker
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const TRANSLATION_FONT_PRESETS = Object.freeze({
  // Serif Academic & Reading Fonts (100% Vietnamese support)
  georgia: { label: 'Georgia', type: 'serif', css: "Georgia, 'Times New Roman', serif", docx: 'Georgia' },
  literata: { label: 'Literata (Google Play Books)', type: 'serif', css: "'Literata', Georgia, serif", docx: 'Literata' },
  newsreader: { label: 'Newsreader', type: 'serif', css: "'Newsreader', Georgia, serif", docx: 'Newsreader' },
  'source-serif-4': { label: 'Source Serif 4', type: 'serif', css: "'Source Serif 4', Georgia, serif", docx: 'Source Serif 4' },
  'eb-garamond': { label: 'EB Garamond', type: 'serif', css: "'EB Garamond', Garamond, Georgia, serif", docx: 'EB Garamond' },
  merriweather: { label: 'Merriweather', type: 'serif', css: "'Merriweather', Georgia, 'Times New Roman', serif", docx: 'Merriweather' },
  lora: { label: 'Lora', type: 'serif', css: "'Lora', Georgia, 'Times New Roman', serif", docx: 'Lora' },
  spectral: { label: 'Spectral', type: 'serif', css: "'Spectral', Georgia, serif", docx: 'Spectral' },
  'crimson-pro': { label: 'Crimson Pro', type: 'serif', css: "'Crimson Pro', Georgia, serif", docx: 'Crimson Pro' },
  'noto-serif': { label: 'Noto Serif', type: 'serif', css: "'Noto Serif', Georgia, serif", docx: 'Noto Serif' },
  'playfair-display': { label: 'Playfair Display', type: 'serif', css: "'Playfair Display', Georgia, serif", docx: 'Playfair Display' },
  palatino: { label: 'Palatino', type: 'serif', css: "'Palatino Linotype', Palatino, 'Book Antiqua', serif", docx: 'Palatino Linotype' },
  charter: { label: 'Charter', type: 'serif', css: "Charter, 'Bitstream Charter', Georgia, serif", docx: 'Charter' },
  'times-new-roman': { label: 'Times New Roman', type: 'serif', css: "'Times New Roman', Times, serif", docx: 'Times New Roman' },

  // Sans-serif Modern & High-Speed Reading Fonts (100% Vietnamese support)
  inter: { label: 'Inter', type: 'sans', css: "Inter, Arial, sans-serif", docx: 'Inter' },
  lexend: { label: 'Lexend (Đọc nhanh)', type: 'sans', css: "'Lexend', Inter, sans-serif", docx: 'Lexend' },
  'plus-jakarta-sans': { label: 'Plus Jakarta Sans', type: 'sans', css: "'Plus Jakarta Sans', Inter, sans-serif", docx: 'Plus Jakarta Sans' },
  'be-vietnam-pro': { label: 'Be Vietnam Pro', type: 'sans', css: "'Be Vietnam Pro', Arial, sans-serif", docx: 'Be Vietnam Pro' },
  manrope: { label: 'Manrope', type: 'sans', css: "'Manrope', Inter, sans-serif", docx: 'Manrope' },
  nunito: { label: 'Nunito', type: 'sans', css: "'Nunito', Arial, sans-serif", docx: 'Nunito' },
  'work-sans': { label: 'Work Sans', type: 'sans', css: "'Work Sans', Arial, sans-serif", docx: 'Work Sans' },
  'dm-sans': { label: 'DM Sans', type: 'sans', css: "'DM Sans', Arial, sans-serif", docx: 'DM Sans' },
  roboto: { label: 'Roboto', type: 'sans', css: "'Roboto', Arial, sans-serif", docx: 'Roboto' },
  'open-sans': { label: 'Open Sans', type: 'sans', css: "'Open Sans', Arial, sans-serif", docx: 'Open Sans' },
  montserrat: { label: 'Montserrat', type: 'sans', css: "'Montserrat', Arial, sans-serif", docx: 'Montserrat' },
  arial: { label: 'Arial', type: 'sans', css: "Arial, Helvetica, sans-serif", docx: 'Arial' }
});

const MODEL_QUOTA_BUCKETS = Object.freeze([
  {
    bucketId: 'flash-lite',
    label: 'Nhóm Gemini Flash-Lite (3.1 / 2.5 Flash-Lite)',
    models: ['gemini-3.1-flash-lite', 'gemini-flash-lite-latest', 'gemini-2.5-flash-lite', 'gemini-3.1-flash-lite-preview', 'gemini-3.8-flash-lite'],
    probeModel: 'gemini-2.5-flash-lite',
    rpd: 500,
    rpm: 15,
    rpdLimit: 500,
    rpmLimit: 15,
    note: 'Khuyên dùng hàng ngày — Quota cao gấp 25 lần dòng Flash thường (500 lượt/ngày)',
    desc: 'Khuyên dùng hàng ngày — Quota cao gấp 25 lần dòng Flash thường (500 lượt/ngày)'
  },
  {
    bucketId: 'flash-2.0',
    label: 'Nhóm Gemini 2.0 Flash / 2.0 Flash-Lite',
    models: ['gemini-2.0-flash', 'gemini-2.0-flash-lite'],
    probeModel: 'gemini-2.0-flash',
    rpd: 1500,
    rpm: 15,
    rpdLimit: 1500,
    rpmLimit: 15,
    note: 'Dự phòng dồi dào — Hạn mức riêng biệt với dòng 3.x / 2.5 (1.500 lượt/ngày)',
    desc: 'Dự phòng dồi dào — Hạn mức riêng biệt với dòng 3.x / 2.5 (1.500 lượt/ngày)'
  },
  {
    bucketId: 'flash-main',
    label: 'Nhóm Gemini Flash (3.8 / 2.5 Flash)',
    models: ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-2.5-flash', 'gemini-3-flash-preview'],
    probeModel: 'gemini-2.5-flash',
    rpd: 20,
    rpm: 10,
    rpdLimit: 20,
    rpmLimit: 10,
    note: 'Bản Flash tiêu chuẩn — Google giới hạn 20 lượt/ngày ở gói Free Tier',
    desc: 'Bản Flash tiêu chuẩn — Google giới hạn 20 lượt/ngày ở gói Free Tier'
  },
  {
    bucketId: 'pro',
    label: 'Nhóm Gemini Pro (2.5 Pro)',
    models: ['gemini-pro-latest', 'gemini-2.5-pro'],
    probeModel: 'gemini-2.5-pro',
    rpd: 50,
    rpm: 2,
    rpdLimit: 50,
    rpmLimit: 2,
    note: 'Phân tích học thuật chuyên sâu — Tốc độ 2 lượt/phút (50 lượt/ngày)',
    desc: 'Phân tích học thuật chuyên sâu — Tốc độ 2 lượt/phút (50 lượt/ngày)'
  }
]);

const DEFAULT_COLOR_CONFIG = Object.freeze({
  enableBodyHeading: false,
  enableCustomBodyHeadingColor: false,
  bodyColor: '#1e293b',
  headingColor: '#0f172a',
  termViColorEnabled: false,
  termViColor: '#0f172a',
  termViBgEnabled: false,
  termViBg: '#fef08a',
  termEnColorEnabled: false,
  termEnColor: '#64748b',
  termEnBgEnabled: false,
  termEnBg: '#e0e7ff',
  termExplainColorEnabled: false,
  termExplainColor: '#64748b',
  termExplainBgEnabled: false,
  termExplainBg: '#fef9c3'
});

const VALID_GEMINI_MODELS = new Set([
  'gemini-flash-latest',
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-3.8-flash',
  'gemini-pro-latest',
  'gemini-2.5-flash',
  'gemini-2.5-pro'
]);

const TARGET_LANGUAGES = Object.freeze({
  vi: {
    code: 'vi',
    name: 'Tiếng Việt',
    nativeName: 'Tiếng Việt',
    paneTitle: 'Bản dịch',
    abstractLabel: 'Tóm tắt',
    referencesLabel: 'Tài liệu tham khảo',
    figurePrefix: 'Hình',
    tablePrefix: 'Bảng',
    figLabelsPrefix: 'Nhãn trên hình:',
    explainTag: 'hiểu đơn giản'
  },
  en: {
    code: 'en',
    name: 'Tiếng Anh (Academic English)',
    nativeName: 'English',
    paneTitle: 'Translated Document (English)',
    abstractLabel: 'Abstract',
    referencesLabel: 'References',
    figurePrefix: 'Figure',
    tablePrefix: 'Table',
    figLabelsPrefix: 'Figure labels:',
    explainTag: 'in simple terms'
  },
  'zh-CN': {
    code: 'zh-CN',
    name: 'Tiếng Trung Giản thể (简体中文)',
    nativeName: '简体中文',
    paneTitle: 'Bản dịch Tiếng Trung (简体中文)',
    abstractLabel: '摘要',
    referencesLabel: '参考文献',
    figurePrefix: '图',
    tablePrefix: '表',
    figLabelsPrefix: '图中标签：',
    explainTag: '通俗理解'
  },
  'zh-TW': {
    code: 'zh-TW',
    name: 'Tiếng Trung Phồn thể (繁體中文)',
    nativeName: '繁體中文',
    paneTitle: 'Bản dịch Tiếng Trung (繁體中文)',
    abstractLabel: '摘要',
    referencesLabel: '參考文獻',
    figurePrefix: '圖',
    tablePrefix: '表',
    figLabelsPrefix: '圖中標籤：',
    explainTag: '通俗理解'
  },
  ja: {
    code: 'ja',
    name: 'Tiếng Nhật (日本語)',
    nativeName: '日本語',
    paneTitle: 'Bản dịch Tiếng Nhật (日本語)',
    abstractLabel: '要旨',
    referencesLabel: '参考文献',
    figurePrefix: '図',
    tablePrefix: '表',
    figLabelsPrefix: '図中ラベル：',
    explainTag: 'わかりやすく言うと'
  },
  ko: {
    code: 'ko',
    name: 'Tiếng Hàn (한국어)',
    nativeName: '한국어',
    paneTitle: 'Bản dịch Tiếng Hàn (한국어)',
    abstractLabel: '초록',
    referencesLabel: '참고문헌',
    figurePrefix: '그림',
    tablePrefix: '표',
    figLabelsPrefix: '그림 내 라벨:',
    explainTag: '쉽게 말해'
  },
  it: {
    code: 'it',
    name: 'Tiếng Ý (Italiano)',
    nativeName: 'Italiano',
    paneTitle: 'Bản dịch Tiếng Ý (Italiano)',
    abstractLabel: 'Sommario',
    referencesLabel: 'Riferimenti bibliografici',
    figurePrefix: 'Figura',
    tablePrefix: 'Tabella',
    figLabelsPrefix: 'Etichette nella figura:',
    explainTag: 'in parole semplici'
  },
  fr: {
    code: 'fr',
    name: 'Tiếng Pháp (Français)',
    nativeName: 'Français',
    paneTitle: 'Bản dịch Tiếng Pháp (Français)',
    abstractLabel: 'Résumé',
    referencesLabel: 'Références',
    figurePrefix: 'Figure',
    tablePrefix: 'Tableau',
    figLabelsPrefix: 'Étiquettes de la figure :',
    explainTag: 'en termes simples'
  },
  de: {
    code: 'de',
    name: 'Tiếng Đức (Deutsch)',
    nativeName: 'Deutsch',
    paneTitle: 'Bản dịch Tiếng Đức (Deutsch)',
    abstractLabel: 'Zusammenfassung',
    referencesLabel: 'Literaturverzeichnis',
    figurePrefix: 'Abbildung',
    tablePrefix: 'Tabelle',
    figLabelsPrefix: 'Beschriftungen in der Abbildung:',
    explainTag: 'einfach ausgedrückt'
  },
  es: {
    code: 'es',
    name: 'Tiếng Tây Ban Nha (Español)',
    nativeName: 'Español',
    paneTitle: 'Bản dịch Tiếng Tây Ban Nha (Español)',
    abstractLabel: 'Resumen',
    referencesLabel: 'Referencias',
    figurePrefix: 'Figura',
    tablePrefix: 'Tabla',
    figLabelsPrefix: 'Etiquetas de la figura:',
    explainTag: 'en términos sencillos'
  }
});

const PROMPT_PRESETS = Object.freeze({
  newbie: `CHẾ ĐỘ HỌC TẬP & GIẢI THÍCH THUẬT NGỮ (Dành cho người đọc muốn nắm sâu thuật ngữ gốc & khái niệm):
1. TÁI CẤU TRÚC CÚ PHÁP TỰ NHIÊN: Dịch đầy đủ 100% câu chữ nhưng thoát ly trật tự từ cứng nhắc của câu gốc; linh hoạt tách câu quá dài thành hai câu gãy gọn mà vẫn bảo toàn tuyệt đối bậc khẳng định khoa học.
2. KỶ LUẬT MỞ NGOẶC THUẬT NGỮ (KHÔNG LẠM DỤNG):
   - Chỉ in đậm đúng CỤM DANH TỪ THUẬT NGỮ CHUYÊN NGÀNH LÕI (tối đa 2–5 từ) và mở ngoặc kèm thuật ngữ gốc ở LẦN XUẤT HIỆN ĐẦU TIÊN trong bài. Ví dụ: học tăng cường (Reinforcement Learning - RL), rủi ro hiện sinh (existential risk).
   - Các lần xuất hiện sau trong bài chỉ viết thuật ngữ đã dịch (hoặc từ viết tắt đã định nghĩa), TUYỆT ĐỐI KHÔNG mở ngoặc lặp lại lần 2, lần 3 gây rối mắt.
   - TUYỆT ĐỐI KHÔNG in đậm cả mệnh đề dài, không mở ngoặc tiếng Anh cho các từ thông thường hiển nhiên.
3. GIẢI THÍCH NGẮN GỌN KHÁI NIỆM KHÓ: Khi một thuật ngữ học thuật trừu tượng, phép thử nghiệm hoặc chỉ số đo lường xuất hiện LẦN ĐẦU TIÊN, chèn thêm chú thích cực ngắn trong ngoặc vuông ngay sau thuật ngữ gốc: [hiểu đơn giản: giải thích súc tích 1 dòng dễ hình dung nhất].`,
  academic: `CHẾ ĐỘ HỌC THUẬT CHUẨN LUKA (Đọc mượt như ấn phẩm xuất bản, súc tích, không mở ngoặc thừa):
1. TÁI CẤU TRÚC CÚ PHÁP TỰ NHIÊN & CHUẨN BẬC KHẲNG ĐỊNH: Tái cấu trúc câu mượt mà, chuẩn văn phong tạp chí khoa học. Giữ nghiêm ngặt bậc khẳng định (appear/seem -> dường như; suggest -> gợi ý rằng; indicate -> chỉ ra; show/reveal -> cho thấy; demonstrate -> chứng tỏ; prove -> chứng minh; associated with -> có liên quan đến, tuyệt đối không đánh đồng với cause -> gây ra).
2. THUẬT NGỮ TINH GỌN: Dùng thuật ngữ chuẩn hóa; CHỈ mở ngoặc kèm từ gốc ở lần xuất hiện đầu tiên đối với thuật ngữ chuyên môn hẹp thật sự cần đối chiếu hoặc định nghĩa từ viết tắt lần đầu. Không chèn dòng [hiểu đơn giản: ...] để trang đọc liền mạch, thanh thoát.`
});

const DEFAULT_TYPOGRAPHY_CONFIG = Object.freeze({
  typographyMode: 'split',
  headingFont: 'inter',
  bodyFont: 'georgia',
  captionFont: 'georgia',
  captionItalic: true,
  h1Size: 30,
  h2Size: 23,
  h3Size: 19,
  bodySize: 16,
  captionSize: 14
});

class LayoutTransApp {
  constructor() {
    this.apiKey = localStorage.getItem('layouttrans_gemini_key') || '';
    this.selectedModel = localStorage.getItem('layouttrans_model') || 'gemini-flash-latest';
    const modelMigratedV2 = localStorage.getItem('layouttrans_model_migrated_v2');
    // Migrate retired/legacy 2.5 models to gemini-flash-latest so new API keys never hit HTTP 404
    if (!modelMigratedV2 || !VALID_GEMINI_MODELS.has(this.selectedModel) || this.selectedModel.startsWith('gemini-2.5-') || this.selectedModel.startsWith('gemini-1.5-') || this.selectedModel.startsWith('gemini-2.0-')) {
      this.selectedModel = 'gemini-flash-latest';
      localStorage.setItem('layouttrans_model', this.selectedModel);
      localStorage.setItem('layouttrans_model_migrated_v2', '1');
    }

    const savedChunkSize = parseInt(localStorage.getItem('layouttrans_chunk_size') || '2', 10);
    const batchSettingsVersion = localStorage.getItem('layouttrans_batch_settings_version');
    this.chunkSize = batchSettingsVersion === '3'
      ? Math.max(1, Math.min(6, Number.isFinite(savedChunkSize) ? savedChunkSize : 2))
      : 2;
    localStorage.setItem('layouttrans_chunk_size', String(this.chunkSize));
    localStorage.setItem('layouttrans_batch_settings_version', '3');

    const existingPrompt = (localStorage.getItem('layouttrans_custom_prompt') || '').trim();
    const isLegacyAutoPreset = existingPrompt === PROMPT_PRESETS.newbie.trim()
      || existingPrompt === PROMPT_PRESETS.academic.trim();
    if (isLegacyAutoPreset) {
      this.customPrompt = '';
      localStorage.removeItem('layouttrans_custom_prompt');
    } else {
      this.customPrompt = existingPrompt;
    }

    const savedStyleMode = localStorage.getItem('layouttrans_style_mode');
    this.translationStyleMode = savedStyleMode === 'explain' ? 'explain' : 'standard';

    this.sourceLanguage = localStorage.getItem('layouttrans_source_lang') || 'auto';
    const savedTargetLang = localStorage.getItem('layouttrans_target_lang') || 'vi';
    this.targetLanguage = TARGET_LANGUAGES[savedTargetLang] ? savedTargetLang : 'vi';

    this.pageCardMode = localStorage.getItem('layouttrans_page_card_mode') !== 'false';
    this.accumulatedGlossary = [];

    // Initialize role-based typography & custom sizes (Default: Heading Inter + Body Georgia + Caption Georgia Italic)
    const typoV3Init = localStorage.getItem('layouttrans_typography_v3_init');
    if (!typoV3Init) {
      this.typographyMode = DEFAULT_TYPOGRAPHY_CONFIG.typographyMode;
      this.headingFont = DEFAULT_TYPOGRAPHY_CONFIG.headingFont;
      this.bodyFont = DEFAULT_TYPOGRAPHY_CONFIG.bodyFont;
      this.captionFont = DEFAULT_TYPOGRAPHY_CONFIG.captionFont;
      this.captionItalic = DEFAULT_TYPOGRAPHY_CONFIG.captionItalic;
      this.h1Size = DEFAULT_TYPOGRAPHY_CONFIG.h1Size;
      this.h2Size = DEFAULT_TYPOGRAPHY_CONFIG.h2Size;
      this.h3Size = DEFAULT_TYPOGRAPHY_CONFIG.h3Size;
      this.fontSize = DEFAULT_TYPOGRAPHY_CONFIG.bodySize;
      this.captionSize = DEFAULT_TYPOGRAPHY_CONFIG.captionSize;
      this.persistTypographySettings();
      localStorage.setItem('layouttrans_typography_v3_init', '1');
    } else {
      const savedMode = localStorage.getItem('layouttrans_typography_mode');
      this.typographyMode = savedMode === 'unified' ? 'unified' : 'split';
      const savedHeadingFont = localStorage.getItem('layouttrans_heading_font') || DEFAULT_TYPOGRAPHY_CONFIG.headingFont;
      this.headingFont = TRANSLATION_FONT_PRESETS[savedHeadingFont] ? savedHeadingFont : DEFAULT_TYPOGRAPHY_CONFIG.headingFont;
      const savedBodyFont = localStorage.getItem('layouttrans_body_font') || DEFAULT_TYPOGRAPHY_CONFIG.bodyFont;
      this.bodyFont = TRANSLATION_FONT_PRESETS[savedBodyFont] ? savedBodyFont : DEFAULT_TYPOGRAPHY_CONFIG.bodyFont;
      const savedCaptionFont = localStorage.getItem('layouttrans_caption_font') || DEFAULT_TYPOGRAPHY_CONFIG.captionFont;
      this.captionFont = TRANSLATION_FONT_PRESETS[savedCaptionFont] ? savedCaptionFont : DEFAULT_TYPOGRAPHY_CONFIG.captionFont;
      this.captionItalic = localStorage.getItem('layouttrans_caption_italic') !== 'false';

      const clampInt = (raw, min, max, fallback) => {
        const parsed = parseInt(raw, 10);
        return Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback;
      };
      this.h1Size = clampInt(localStorage.getItem('layouttrans_h1_size'), 18, 44, DEFAULT_TYPOGRAPHY_CONFIG.h1Size);
      this.h2Size = clampInt(localStorage.getItem('layouttrans_h2_size'), 15, 36, DEFAULT_TYPOGRAPHY_CONFIG.h2Size);
      this.h3Size = clampInt(localStorage.getItem('layouttrans_h3_size'), 13, 30, DEFAULT_TYPOGRAPHY_CONFIG.h3Size);
      this.fontSize = clampInt(localStorage.getItem('layouttrans_font_size'), 12, 28, DEFAULT_TYPOGRAPHY_CONFIG.bodySize);
      this.captionSize = clampInt(localStorage.getItem('layouttrans_caption_size'), 11, 22, DEFAULT_TYPOGRAPHY_CONFIG.captionSize);
    }

    this.fontPreference = localStorage.getItem('layouttrans_font_preference') || 'georgia';
    if (this.fontPreference !== 'auto' && this.fontPreference !== 'custom' && !TRANSLATION_FONT_PRESETS[this.fontPreference]) {
      this.fontPreference = 'georgia';
    }
    this.pendingFontPreference = this.fontPreference;
    this.customFontFamily = localStorage.getItem('layouttrans_custom_font_family') || '';

    this.currentFile = null;
    this.pdfDoc = null;
    this.pdfLibMasterDoc = null;
    this.highResPageCanvasCache = new Map();
    this.currentAbortController = null;
    this.totalPages = 0;
    this.currentPdfPage = 1;
    this.chunks = [];
    this.sourcePageProfiles = [];
    this.sourceTypography = null;
    this.sourceTypographySummary = '';
    this.documentTypography = 'serif';
    this.documentFontFamily = TRANSLATION_FONT_PRESETS['georgia'].css;
    this.requestTimeoutMs = 300000;
    this.maxAutomaticAttempts = 5;
    this.highDemandFallbackModels = [
      'gemini-flash-latest',
      'gemini-3.8-flash',
      'gemini-3.1-flash-lite',
      'gemini-pro-latest'
    ];
    this.availableModelNames = null;
    this.translationRunId = 0;

    this.isTranslating = false;
    this.isPaused = false;
    this.currentChunkIndex = 0;
    this.libraryBooks = [];
    this.libraryDb = null;
    this.bookshelfViewMode = localStorage.getItem('layouttrans_bookshelf_view') === 'list' ? 'list' : 'grid';

    // Load Custom Text Color & Highlight Configuration
    try {
      const savedColors = JSON.parse(localStorage.getItem('layouttrans_color_config_v1') || 'null');
      this.colorConfig = { ...DEFAULT_COLOR_CONFIG, ...(savedColors || {}) };
    } catch (e) {
      this.colorConfig = { ...DEFAULT_COLOR_CONFIG };
    }

    // Load Quota Tracker State (auto-resets daily at 00:00 Pacific Time)
    this.quotaState = this.loadQuotaTrackerState();
    this.quotaCountdownInterval = null;

    // Load persisted reader & viewer settings
    this.syncScroll = localStorage.getItem('layouttrans_sync_scroll') !== 'false';
    const savedZoom = parseFloat(localStorage.getItem('layouttrans_zoom_scale') || '1.0');
    this.zoomScale = Number.isFinite(savedZoom) ? Math.max(0.6, Math.min(2.2, savedZoom)) : 1.0;
    const savedViewMode = localStorage.getItem('layouttrans_view_mode') || 'split';
    this.viewMode = ['split', 'translation-only', 'original-only'].includes(savedViewMode) ? savedViewMode : 'split';
    const savedSplitPct = parseFloat(localStorage.getItem('layouttrans_pane_split_pct') || '50');
    this.paneSplitPct = Number.isFinite(savedSplitPct) ? Math.max(20, Math.min(80, savedSplitPct)) : 50;

    this.initElements();
    this.bindEvents();
    this.updateApiKeyStatus();
    this.loadSavedTheme();
    this.applyCustomColorConfig();
    this.restorePersistedUiState();
    this.applyTranslationTypography();
    this.updateQuotaHeaderBadge();
    this.startQuotaCountdownTimer();
    this.initLibrary();
  }

  escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  persistTypographySettings() {
    localStorage.setItem('layouttrans_typography_mode', this.typographyMode);
    localStorage.setItem('layouttrans_heading_font', this.headingFont);
    localStorage.setItem('layouttrans_body_font', this.bodyFont);
    localStorage.setItem('layouttrans_caption_font', this.captionFont);
    localStorage.setItem('layouttrans_caption_italic', String(this.captionItalic));
    localStorage.setItem('layouttrans_h1_size', String(this.h1Size));
    localStorage.setItem('layouttrans_h2_size', String(this.h2Size));
    localStorage.setItem('layouttrans_h3_size', String(this.h3Size));
    localStorage.setItem('layouttrans_font_size', String(this.fontSize));
    localStorage.setItem('layouttrans_caption_size', String(this.captionSize));
  }

  initElements() {
    // Header & Views
    this.headerBrandHome = document.getElementById('headerBrandHome');
    this.openLibraryBtn = document.getElementById('openLibraryBtn');
    this.libraryCountBadge = document.getElementById('libraryCountBadge');
    this.viewSplitBtn = document.getElementById('viewSplitBtn');
    this.viewTransBtn = document.getElementById('viewTransBtn');
    this.viewOrigBtn = document.getElementById('viewOrigBtn');
    this.syncScrollBtn = document.getElementById('syncScrollBtn');
    this.modelSelector = document.getElementById('modelSelector');
    this.openQuotaModalBtn = document.getElementById('openQuotaModalBtn');
    this.headerQuotaBadge = document.getElementById('headerQuotaBadge');
    this.quotaModal = document.getElementById('quotaModal');
    this.closeQuotaModalBtn = document.getElementById('closeQuotaModalBtn');
    this.quotaDailyCountdownText = document.getElementById('quotaDailyCountdownText');
    this.quotaDashboardTableContainer = document.getElementById('quotaDashboardTableContainer');
    this.pingAllModelsQuotaBtn = document.getElementById('pingAllModelsQuotaBtn');
    this.resetLocalQuotaCounterBtn = document.getElementById('resetLocalQuotaCounterBtn');
    this.quickThemeSelector = document.getElementById('quickThemeSelector');
    this.themeToggleBtn = document.getElementById('themeToggleBtn');
    this.themeIconDark = document.getElementById('themeIconDark');
    this.themeIconLight = document.getElementById('themeIconLight');
    this.toggleCleanModeBtn = document.getElementById('toggleCleanModeBtn');
    this.paneCleanModeBtn = document.getElementById('paneCleanModeBtn');
    this.exitCleanModeBtn = document.getElementById('exitCleanModeBtn');
    this.cleanReadingMode = false;

    // Home Library Bookshelf
    this.libraryBookshelfSection = document.getElementById('libraryBookshelfSection');
    this.libraryBookshelfGrid = document.getElementById('libraryBookshelfGrid');
    this.librarySearchInput = document.getElementById('librarySearchInput');
    this.bookshelfTotalBadge = document.getElementById('bookshelfTotalBadge');
    this.bookshelfViewGridBtn = document.getElementById('bookshelfViewGridBtn');
    this.bookshelfViewListBtn = document.getElementById('bookshelfViewListBtn');
    this.exportLibraryBackupBtn = document.getElementById('exportLibraryBackupBtn');
    this.importLibraryBackupBtn = document.getElementById('importLibraryBackupBtn');
    this.importLibraryBackupInput = document.getElementById('importLibraryBackupInput');

    // Export Dropdown
    this.exportMenuBtn = document.getElementById('exportMenuBtn');
    this.exportDropdown = document.getElementById('exportDropdown');
    this.exportSourceDocxBtn = document.getElementById('exportSourceDocxBtn');
    this.exportSourceMarkdownBtn = document.getElementById('exportSourceMarkdownBtn');
    this.exportSourceHtmlBtn = document.getElementById('exportSourceHtmlBtn');
    this.exportHtmlBtn = document.getElementById('exportHtmlBtn');
    this.exportDocxBtn = document.getElementById('exportDocxBtn');
    this.exportPdfBtn = document.getElementById('exportPdfBtn');

    // Settings Modal
    this.openSettingsBtn = document.getElementById('openSettingsBtn');
    this.settingsModal = document.getElementById('settingsModal');
    this.closeSettingsBtn = document.getElementById('closeSettingsBtn');
    this.cancelSettingsBtn = document.getElementById('cancelSettingsBtn');
    this.saveSettingsBtn = document.getElementById('saveSettingsBtn');
    this.testApiKeyBtn = document.getElementById('testApiKeyBtn');
    this.checkModelQuotaBtn = document.getElementById('checkModelQuotaBtn');
    this.apiKeyInput = document.getElementById('apiKeyInput');
    this.toggleApiKeyVis = document.getElementById('toggleApiKeyVis');
    this.apiKeyStatusDot = document.getElementById('apiKeyStatusDot');
    this.apiKeyStatusText = document.getElementById('apiKeyStatusText');
    this.apiKeyTestResult = document.getElementById('apiKeyTestResult');
    this.chunkSizeInput = document.getElementById('chunkSizeInput');
    this.chunkSizeDisplay = document.getElementById('chunkSizeDisplay');
    this.typographyModeSelect = document.getElementById('typographyModeSelect');
    this.splitTypographyBox = document.getElementById('splitTypographyBox');
    this.unifiedTypographyBox = document.getElementById('unifiedTypographyBox');
    this.headingFontInput = document.getElementById('headingFontInput');
    this.bodyFontInput = document.getElementById('bodyFontInput');
    this.captionFontInput = document.getElementById('captionFontInput');
    this.captionItalicInput = document.getElementById('captionItalicInput');
    this.resetTypographyBtn = document.getElementById('resetTypographyBtn');
    this.h1SizeInput = document.getElementById('h1SizeInput');
    this.h2SizeInput = document.getElementById('h2SizeInput');
    this.h3SizeInput = document.getElementById('h3SizeInput');
    this.bodySizeInput = document.getElementById('bodySizeInput');
    this.captionSizeInput = document.getElementById('captionSizeInput');
    this.fontPreferenceInput = document.getElementById('fontPreferenceInput');
    this.quickFontSelector = document.getElementById('quickFontSelector');
    this.openColorStudioBtn = document.getElementById('openColorStudioBtn');
    this.colorStudioSection = document.getElementById('colorStudioSection');
    this.resetColorsBtn = document.getElementById('resetColorsBtn');
    this.customBodyColorInput = document.getElementById('customBodyColorInput');
    this.customHeadingColorInput = document.getElementById('customHeadingColorInput');
    this.enableCustomBodyHeadingColor = document.getElementById('enableCustomBodyHeadingColor');
    this.termViColorInput = document.getElementById('termViColorInput');
    this.termViColorEnabled = document.getElementById('termViColorEnabled');
    this.termViBgInput = document.getElementById('termViBgInput');
    this.termViBgEnabled = document.getElementById('termViBgEnabled');
    this.termEnColorInput = document.getElementById('termEnColorInput');
    this.termEnColorEnabled = document.getElementById('termEnColorEnabled');
    this.termEnBgInput = document.getElementById('termEnBgInput');
    this.termEnBgEnabled = document.getElementById('termEnBgEnabled');
    this.termExplainColorInput = document.getElementById('termExplainColorInput');
    this.termExplainColorEnabled = document.getElementById('termExplainColorEnabled');
    this.termExplainBgInput = document.getElementById('termExplainBgInput');
    this.termExplainBgEnabled = document.getElementById('termExplainBgEnabled');
    this.customFontFamilyRow = document.getElementById('customFontFamilyRow');
    this.customFontFamilyInput = document.getElementById('customFontFamilyInput');
    this.fontDetectionStatus = document.getElementById('fontDetectionStatus');
    this.customPromptInput = document.getElementById('customPromptInput');

    // Ribbon & Actions
    this.currentFileName = document.getElementById('currentFileName');
    this.pageCountBadge = document.getElementById('pageCountBadge');
    this.progressSection = document.getElementById('progressSection');
    this.progressBarFill = document.getElementById('progressBarFill');
    this.progressText = document.getElementById('progressText');
    this.startTranslateBtn = document.getElementById('startTranslateBtn');
    this.startBtnLabel = document.getElementById('startBtnLabel');
    this.pauseTranslateBtn = document.getElementById('pauseTranslateBtn');
    this.resetDocBtn = document.getElementById('resetDocBtn');

    // Workspace & Panes
    this.dropzoneContainer = document.getElementById('dropzoneContainer');
    this.dropzoneCard = document.getElementById('dropzoneCard');
    this.pdfFileInput = document.getElementById('pdfFileInput');
    this.selectFileBtn = document.getElementById('selectFileBtn');
    this.htmlFileInput = document.getElementById('htmlFileInput');
    this.selectHtmlFileBtn = document.getElementById('selectHtmlFileBtn');
    this.dualPaneContainer = document.getElementById('dualPaneContainer');
    this.paneOriginal = document.getElementById('paneOriginal');
    this.paneTranslated = document.getElementById('paneTranslated');
    this.paneResizer = document.getElementById('paneResizer');

    // PDF Controls
    this.pdfViewerScrollContainer = document.getElementById('pdfViewerScrollContainer');
    this.pdfPagesRenderContainer = document.getElementById('pdfPagesRenderContainer');
    this.pdfPageIndicator = document.getElementById('pdfPageIndicator');
    this.pdfPrevPage = document.getElementById('pdfPrevPage');
    this.pdfNextPage = document.getElementById('pdfNextPage');
    this.pdfZoomIn = document.getElementById('pdfZoomIn');
    this.pdfZoomOut = document.getElementById('pdfZoomOut');
    this.pdfZoomLevel = document.getElementById('pdfZoomLevel');

    // Translated Pane
    this.translatedScrollContainer = document.getElementById('translatedScrollContainer');
    this.translatedContent = document.getElementById('translatedContent');
    this.translatedPaneTitleText = document.getElementById('translatedPaneTitleText');
    this.togglePageCardStyleBtn = document.getElementById('togglePageCardStyleBtn');
    this.copyTranslatedBtn = document.getElementById('copyTranslatedBtn');
    this.clearCacheBtn = document.getElementById('clearCacheBtn');
    this.fontIncreaseBtn = document.getElementById('fontIncreaseBtn');
    this.fontDecreaseBtn = document.getElementById('fontDecreaseBtn');
    this.fontSizeDisplay = document.getElementById('fontSizeDisplay');

    // Toolbar Appearance Studio & Translation Options
    this.openAppearanceStudioBtn = document.getElementById('openAppearanceStudioBtn');
    this.appearanceStudioModal = document.getElementById('appearanceStudioModal');
    this.closeAppearanceStudioBtn = document.getElementById('closeAppearanceStudioBtn');
    this.doneAppearanceStudioBtn = document.getElementById('doneAppearanceStudioBtn');
    this.studioTabGeneralBtn = document.getElementById('studioTabGeneralBtn');
    this.studioTabThemeBtn = document.getElementById('studioTabThemeBtn');
    this.studioTabTextFormatBtn = document.getElementById('studioTabTextFormatBtn');
    this.generalStudioSection = document.getElementById('generalStudioSection');
    this.themeStudioSection = document.getElementById('themeStudioSection');
    this.textFormatStudioSection = document.getElementById('textFormatStudioSection');
    this.translationStyleModeSelect = document.getElementById('translationStyleModeSelect');
    this.sourceLanguageSelect = document.getElementById('sourceLanguageSelect');
    this.targetLanguageSelect = document.getElementById('targetLanguageSelect');
    this.studioStyleModeSelect = document.getElementById('studioStyleModeSelect');
    this.studioSourceLangSelect = document.getElementById('studioSourceLangSelect');
    this.studioTargetLangSelect = document.getElementById('studioTargetLangSelect');

    // Figure Lightbox Modal
    this.figureLightboxModal = document.getElementById('figureLightboxModal');
    this.closeFigureLightboxBtn = document.getElementById('closeFigureLightboxBtn');
    this.lightboxShrinkCropBtn = document.getElementById('lightboxShrinkCropBtn');
    this.lightboxExpandCropBtn = document.getElementById('lightboxExpandCropBtn');
    this.lightboxEditCropBtn = document.getElementById('lightboxEditCropBtn');
    this.lightboxRotateLeftBtn = document.getElementById('lightboxRotateLeftBtn');
    this.lightboxRotateRightBtn = document.getElementById('lightboxRotateRightBtn');
    this.figureLightboxTitle = document.getElementById('figureLightboxTitle');
    this.figureLightboxImg = document.getElementById('figureLightboxImg');
    this.figureLightboxDetails = document.getElementById('figureLightboxDetails');
    this.activeLightboxFigure = null;
    this.activeLightboxPageNum = null;

    // Interactive Figure Crop Modal
    this.figureCropModal = document.getElementById('figureCropModal');
    this.closeFigureCropModalBtn = document.getElementById('closeFigureCropModalBtn');
    this.figureCropModalTitle = document.getElementById('figureCropModalTitle');
    this.figureCropStage = document.getElementById('figureCropStage');
    this.figureCropPageCanvas = document.getElementById('figureCropPageCanvas');
    this.figureCropBox = document.getElementById('figureCropBox');
    this.cropModalShrinkBtn = document.getElementById('cropModalShrinkBtn');
    this.cropModalExpandBtn = document.getElementById('cropModalExpandBtn');
    this.cropModalAutoFitBtn = document.getElementById('cropModalAutoFitBtn');
    this.cropModalApplyBtn = document.getElementById('cropModalApplyBtn');
    this.activeCropEdit = null;

    // Toast
    this.toastContainer = document.getElementById('toastContainer');
  }

  syncTypographyInputsFromState() {
    if (this.typographyModeSelect) this.typographyModeSelect.value = this.typographyMode;
    if (this.splitTypographyBox) this.splitTypographyBox.style.display = this.typographyMode === 'split' ? 'block' : 'none';
    if (this.unifiedTypographyBox) this.unifiedTypographyBox.style.display = this.typographyMode === 'unified' ? 'block' : 'none';
    if (this.headingFontInput) this.headingFontInput.value = this.headingFont;
    if (this.bodyFontInput) this.bodyFontInput.value = this.bodyFont;
    if (this.captionFontInput) this.captionFontInput.value = this.captionFont;
    if (this.captionItalicInput) this.captionItalicInput.checked = Boolean(this.captionItalic);
    if (this.h1SizeInput) this.h1SizeInput.value = String(this.h1Size);
    if (this.h2SizeInput) this.h2SizeInput.value = String(this.h2Size);
    if (this.h3SizeInput) this.h3SizeInput.value = String(this.h3Size);
    if (this.bodySizeInput) this.bodySizeInput.value = String(this.fontSize);
    if (this.captionSizeInput) this.captionSizeInput.value = String(this.captionSize);
    if (this.fontSizeDisplay) this.fontSizeDisplay.textContent = `${this.fontSize}px`;
    if (this.fontPreferenceInput) this.fontPreferenceInput.value = this.fontPreference;
    if (this.customFontFamilyInput) this.customFontFamilyInput.value = this.customFontFamily;
    if (this.quickFontSelector) {
      const splitOpt = this.quickFontSelector.querySelector('option[value="split-custom"]');
      if (splitOpt) {
        const hLabel = TRANSLATION_FONT_PRESETS[this.headingFont]?.label || 'Inter';
        const bLabel = TRANSLATION_FONT_PRESETS[this.bodyFont]?.label || 'Georgia';
        splitOpt.textContent = `Heading ${hLabel} + Body ${bLabel}`;
      }
      this.quickFontSelector.value = this.typographyMode === 'split' ? 'split-custom' : this.fontPreference;
    }
    this.updateCustomFontFamilyVisibility();
  }

  restorePersistedUiState() {
    if (this.pdfZoomLevel) this.pdfZoomLevel.textContent = `${Math.round(this.zoomScale * 100)}%`;
    if (this.syncScrollBtn) this.syncScrollBtn.classList.toggle('active', this.syncScroll);
    if (this.chunkSizeInput) this.chunkSizeInput.value = String(this.chunkSize);
    if (this.chunkSizeDisplay) this.chunkSizeDisplay.textContent = `${this.chunkSize} trang`;
    if (this.customPromptInput) this.customPromptInput.value = this.customPrompt;
    this.syncTranslationOptionInputs();
    this.updateTranslatedPaneTitle();
    this.applyPageCardMode(false);
    this.syncTypographyInputsFromState();
    this.updateWorkspaceBodyClasses();
    if (this.paneOriginal && this.paneTranslated && this.paneSplitPct !== 50) {
      this.paneOriginal.style.flex = `0 0 ${this.paneSplitPct}%`;
      this.paneTranslated.style.flex = `0 0 ${100 - this.paneSplitPct}%`;
    }
  }

  syncTranslationOptionInputs() {
    if (this.translationStyleModeSelect) this.translationStyleModeSelect.value = this.translationStyleMode;
    if (this.studioStyleModeSelect) this.studioStyleModeSelect.value = this.translationStyleMode;
    if (this.sourceLanguageSelect) this.sourceLanguageSelect.value = this.sourceLanguage;
    if (this.studioSourceLangSelect) this.studioSourceLangSelect.value = this.sourceLanguage;
    if (this.targetLanguageSelect) this.targetLanguageSelect.value = this.targetLanguage;
    if (this.studioTargetLangSelect) this.studioTargetLangSelect.value = this.targetLanguage;
  }

  updateWorkspaceBodyClasses() {
    const isLibrary = this.dropzoneContainer && this.dropzoneContainer.style.display !== 'none';
    const hasDoc = Boolean(this.currentFile || (Array.isArray(this.chunks) && this.chunks.length > 0));
    document.body.classList.toggle('is-library-view', Boolean(isLibrary));
    document.body.classList.toggle('no-doc-loaded', !hasDoc);
    if (this.openLibraryBtn) {
      this.openLibraryBtn.classList.toggle('active', Boolean(isLibrary));
    }
    if (isLibrary) {
      this.viewSplitBtn?.classList.remove('active');
      this.viewTransBtn?.classList.remove('active');
      this.viewOrigBtn?.classList.remove('active');
      this.syncScrollBtn?.classList.remove('active');
    } else if (this.syncScrollBtn) {
      this.syncScrollBtn.classList.toggle('active', Boolean(this.syncScroll));
    }
  }

  getTargetLangConfig() {
    return TARGET_LANGUAGES[this.targetLanguage] || TARGET_LANGUAGES.vi;
  }

  updateTranslatedPaneTitle() {
    const langCfg = this.getTargetLangConfig();
    if (this.translatedPaneTitleText) {
      this.translatedPaneTitleText.textContent = this.targetLanguage === 'vi'
        ? 'Bản dịch'
        : `Bản dịch (${langCfg.nativeName})`;
    }
  }

  applyPageCardMode(notify = false) {
    if (this.translatedContent) {
      this.translatedContent.classList.toggle('page-card-mode', Boolean(this.pageCardMode));
    }
    if (this.togglePageCardStyleBtn) {
      this.togglePageCardStyleBtn.classList.toggle('active', Boolean(this.pageCardMode));
      this.togglePageCardStyleBtn.innerHTML = this.pageCardMode
        ? '<span>Khung trang</span>'
        : '<span>Liền mạch</span>';
    }
    if (notify) {
      this.showToast(
        this.pageCardMode
          ? 'Đã bật chế độ Khung giấy đổ bóng nhẹ từng trang'
          : 'Đã bật chế độ Luồng đọc liền mạch 1 cột',
        'info'
      );
    }
  }

  switchAppearanceStudioTab(tabName = 'general') {
    const activeTab = ['general', 'theme', 'text-format'].includes(tabName) ? tabName : 'general';
    if (this.studioTabGeneralBtn) {
      this.studioTabGeneralBtn.classList.toggle('active', activeTab === 'general');
    }
    if (this.studioTabThemeBtn) {
      this.studioTabThemeBtn.classList.toggle('active', activeTab === 'theme');
    }
    if (this.studioTabTextFormatBtn) {
      this.studioTabTextFormatBtn.classList.toggle('active', activeTab === 'text-format');
    }
    if (this.generalStudioSection) {
      this.generalStudioSection.style.display = activeTab === 'general' ? 'block' : 'none';
    }
    if (this.themeStudioSection) {
      this.themeStudioSection.style.display = activeTab === 'theme' ? 'block' : 'none';
    }
    if (this.textFormatStudioSection) {
      this.textFormatStudioSection.style.display = activeTab === 'text-format' ? 'block' : 'none';
    }
  }

  openAppearanceStudio(defaultTab = 'general') {
    if (!this.appearanceStudioModal) return;
    this.syncTranslationOptionInputs();
    if (this.customPromptInput) this.customPromptInput.value = this.customPrompt;
    this.syncTypographyInputsFromState();
    this.syncColorStudioInputs();
    this.switchAppearanceStudioTab(defaultTab);
    this.appearanceStudioModal.style.display = 'flex';
  }

  closeAppearanceStudio() {
    if (!this.appearanceStudioModal) return;
    this.appearanceStudioModal.style.display = 'none';
  }

  bindEvents() {
    // File Selection & Drag-Drop
    this.selectFileBtn.addEventListener('click', () => this.pdfFileInput.click());
    this.pdfFileInput.addEventListener('change', (e) => this.handleFileSelect(e));
    if (this.selectHtmlFileBtn && this.htmlFileInput) {
      this.selectHtmlFileBtn.addEventListener('click', () => this.htmlFileInput.click());
      this.htmlFileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          this.loadTranslatedHtmlFile(e.target.files[0]);
          e.target.value = '';
        }
      });
    }

    ['dragenter', 'dragover'].forEach(eventName => {
      this.dropzoneCard.addEventListener(eventName, (e) => {
        e.preventDefault();
        this.dropzoneCard.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      this.dropzoneCard.addEventListener(eventName, (e) => {
        e.preventDefault();
        this.dropzoneCard.classList.remove('drag-over');
      });
    });

    this.dropzoneCard.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        this.loadDocumentFile(files[0]);
      }
    });

    // Library & Home navigation controls
    if (this.openLibraryBtn) {
      this.openLibraryBtn.addEventListener('click', () => this.showHomeLibraryView());
    }
    if (this.headerBrandHome) {
      this.headerBrandHome.addEventListener('click', () => this.showHomeLibraryView());
    }
    if (this.librarySearchInput) {
      this.librarySearchInput.addEventListener('input', () => this.renderLibraryBookshelf());
    }
    if (this.bookshelfViewGridBtn) {
      this.bookshelfViewGridBtn.addEventListener('click', () => this.setBookshelfViewMode('grid'));
    }
    if (this.bookshelfViewListBtn) {
      this.bookshelfViewListBtn.addEventListener('click', () => this.setBookshelfViewMode('list'));
    }
    if (this.exportLibraryBackupBtn) {
      this.exportLibraryBackupBtn.addEventListener('click', () => this.exportLibraryBackup());
    }
    if (this.importLibraryBackupBtn && this.importLibraryBackupInput) {
      this.importLibraryBackupBtn.addEventListener('click', () => this.importLibraryBackupInput.click());
      this.importLibraryBackupInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          this.importLibraryBackup(e.target.files[0]);
          e.target.value = '';
        }
      });
    }

    // Quota Modal Controls
    if (this.openQuotaModalBtn) {
      this.openQuotaModalBtn.addEventListener('click', () => this.openQuotaModal());
    }
    if (this.closeQuotaModalBtn) {
      this.closeQuotaModalBtn.addEventListener('click', () => this.closeQuotaModal());
    }
    if (this.quotaModal) {
      this.quotaModal.addEventListener('click', (e) => {
        if (e.target === this.quotaModal) this.closeQuotaModal();
      });
    }
    if (this.pingAllModelsQuotaBtn) {
      this.pingAllModelsQuotaBtn.addEventListener('click', () => this.pingAllModelsInQuotaModal());
    }
    if (this.resetLocalQuotaCounterBtn) {
      this.resetLocalQuotaCounterBtn.addEventListener('click', () => this.resetQuotaTrackerCounters());
    }

    // Multi-Theme & Appearance Studio Controls
    if (this.quickThemeSelector) {
      this.quickThemeSelector.addEventListener('change', (e) => this.setTheme(e.target.value));
    }
    if (this.openAppearanceStudioBtn) {
      this.openAppearanceStudioBtn.addEventListener('click', () => this.openAppearanceStudio('general'));
    }
    if (this.studioTabGeneralBtn) {
      this.studioTabGeneralBtn.addEventListener('click', () => this.switchAppearanceStudioTab('general'));
    }
    if (this.studioTabThemeBtn) {
      this.studioTabThemeBtn.addEventListener('click', () => this.switchAppearanceStudioTab('theme'));
    }
    if (this.studioTabTextFormatBtn) {
      this.studioTabTextFormatBtn.addEventListener('click', () => this.switchAppearanceStudioTab('text-format'));
    }
    if (this.closeAppearanceStudioBtn) {
      this.closeAppearanceStudioBtn.addEventListener('click', () => this.closeAppearanceStudio());
    }
    if (this.doneAppearanceStudioBtn) {
      this.doneAppearanceStudioBtn.addEventListener('click', () => this.closeAppearanceStudio());
    }
    if (this.appearanceStudioModal) {
      this.appearanceStudioModal.addEventListener('click', (e) => {
        if (e.target === this.appearanceStudioModal) this.closeAppearanceStudio();
      });
    }
    if (this.openColorStudioBtn) {
      this.openColorStudioBtn.addEventListener('click', () => this.openAppearanceStudio('text-format'));
    }
    if (this.togglePageCardStyleBtn) {
      this.togglePageCardStyleBtn.addEventListener('click', () => {
        this.pageCardMode = !this.pageCardMode;
        localStorage.setItem('layouttrans_page_card_mode', String(this.pageCardMode));
        this.applyPageCardMode(true);
      });
    }
    const handleStyleModeChange = (val) => {
      this.translationStyleMode = val === 'explain' ? 'explain' : 'standard';
      localStorage.setItem('layouttrans_style_mode', this.translationStyleMode);
      this.syncTranslationOptionInputs();
      const label = this.translationStyleMode === 'explain'
        ? 'Dịch + Giải thích thuật ngữ'
        : 'Bản dịch gốc';
      this.reloadChunksForActiveOptions();
      this.showToast(`Đã chọn chế độ: ${label}`, 'info');
    };
    if (this.translationStyleModeSelect) {
      this.translationStyleModeSelect.addEventListener('change', (e) => handleStyleModeChange(e.target.value));
    }
    if (this.studioStyleModeSelect) {
      this.studioStyleModeSelect.addEventListener('change', (e) => handleStyleModeChange(e.target.value));
    }

    const handleSourceLangChange = (val) => {
      this.sourceLanguage = val || 'auto';
      localStorage.setItem('layouttrans_source_lang', this.sourceLanguage);
      this.syncTranslationOptionInputs();
      this.showToast(`Ngôn ngữ nguồn: ${this.sourceLanguage === 'auto' ? 'Tự động phát hiện' : this.sourceLanguage}`, 'info');
    };
    if (this.sourceLanguageSelect) {
      this.sourceLanguageSelect.addEventListener('change', (e) => handleSourceLangChange(e.target.value));
    }
    if (this.studioSourceLangSelect) {
      this.studioSourceLangSelect.addEventListener('change', (e) => handleSourceLangChange(e.target.value));
    }

    const handleTargetLangChange = (val) => {
      this.targetLanguage = TARGET_LANGUAGES[val] ? val : 'vi';
      localStorage.setItem('layouttrans_target_lang', this.targetLanguage);
      this.syncTranslationOptionInputs();
      this.updateTranslatedPaneTitle();
      const langCfg = this.getTargetLangConfig();
      this.reloadChunksForActiveOptions();
      this.showToast(`Đã chọn ngôn ngữ đích: ${langCfg.name}`, 'info');
    };
    if (this.targetLanguageSelect) {
      this.targetLanguageSelect.addEventListener('change', (e) => handleTargetLangChange(e.target.value));
    }
    if (this.studioTargetLangSelect) {
      this.studioTargetLangSelect.addEventListener('change', (e) => handleTargetLangChange(e.target.value));
    }
    if (this.toggleCleanModeBtn) {
      this.toggleCleanModeBtn.addEventListener('click', () => this.toggleCleanReadingMode());
    }
    if (this.paneCleanModeBtn) {
      this.paneCleanModeBtn.addEventListener('click', () => this.toggleCleanReadingMode());
    }
    if (this.exitCleanModeBtn) {
      this.exitCleanModeBtn.addEventListener('click', () => this.toggleCleanReadingMode(false));
    }
    document.querySelectorAll('.theme-swatch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const themeVal = btn.getAttribute('data-theme-val');
        if (themeVal) this.setTheme(themeVal);
      });
    });
    if (this.resetColorsBtn) {
      this.resetColorsBtn.addEventListener('click', () => this.resetCustomColorsToDefault());
    }
    this.bindColorStudioInputs();

    // Translation controls
    this.startTranslateBtn.addEventListener('click', () => this.startTranslationProcess());
    this.pauseTranslateBtn.addEventListener('click', () => this.togglePauseTranslation());
    this.resetDocBtn.addEventListener('click', () => this.chooseAnotherPdfFile());

    // Settings Modal
    this.openSettingsBtn.addEventListener('click', () => this.openSettings());
    this.closeSettingsBtn.addEventListener('click', () => this.closeSettings());
    this.cancelSettingsBtn.addEventListener('click', () => this.closeSettings());
    this.saveSettingsBtn.addEventListener('click', () => this.saveSettings());
    if (this.testApiKeyBtn) {
      this.testApiKeyBtn.addEventListener('click', () => this.testApiKeyConnection());
    }
    if (this.checkModelQuotaBtn) {
      this.checkModelQuotaBtn.addEventListener('click', () => this.checkModelsQuotaStatus());
    }
    this.toggleApiKeyVis.addEventListener('click', () => {
      this.apiKeyInput.type = this.apiKeyInput.type === 'password' ? 'text' : 'password';
    });
    this.chunkSizeInput.addEventListener('input', (e) => {
      this.chunkSizeDisplay.textContent = `${e.target.value} trang`;
    });

    // Role-based Typography & Custom Size Live Controls
    if (this.typographyModeSelect) {
      this.typographyModeSelect.addEventListener('change', (e) => {
        this.typographyMode = e.target.value === 'unified' ? 'unified' : 'split';
        this.persistTypographySettings();
        this.syncTypographyInputsFromState();
        this.applyTranslationTypography();
      });
    }
    if (this.headingFontInput) {
      this.headingFontInput.addEventListener('change', (e) => {
        this.headingFont = e.target.value;
        this.typographyMode = 'split';
        this.persistTypographySettings();
        this.syncTypographyInputsFromState();
        this.applyTranslationTypography();
      });
    }
    if (this.bodyFontInput) {
      this.bodyFontInput.addEventListener('change', (e) => {
        this.bodyFont = e.target.value;
        this.typographyMode = 'split';
        this.persistTypographySettings();
        this.syncTypographyInputsFromState();
        this.applyTranslationTypography();
      });
    }
    if (this.captionFontInput) {
      this.captionFontInput.addEventListener('change', (e) => {
        this.captionFont = e.target.value;
        this.persistTypographySettings();
        this.syncTypographyInputsFromState();
        this.applyTranslationTypography();
      });
    }
    if (this.captionItalicInput) {
      this.captionItalicInput.addEventListener('change', (e) => {
        this.captionItalic = Boolean(e.target.checked);
        this.persistTypographySettings();
        this.applyTranslationTypography();
      });
    }

    const bindSizeInput = (inputEl, propName, minVal, maxVal) => {
      if (!inputEl) return;
      const onSizeChange = () => {
        const parsed = parseInt(inputEl.value, 10);
        if (!Number.isFinite(parsed)) return;
        const clamped = Math.max(minVal, Math.min(maxVal, parsed));
        this[propName] = clamped;
        this.persistTypographySettings();
        if (propName === 'fontSize' && this.fontSizeDisplay) {
          this.fontSizeDisplay.textContent = `${this.fontSize}px`;
        }
        this.applyTranslationTypography();
      };
      inputEl.addEventListener('input', onSizeChange);
      inputEl.addEventListener('change', () => {
        onSizeChange();
        inputEl.value = String(this[propName]);
      });
    };
    bindSizeInput(this.h1SizeInput, 'h1Size', 18, 44);
    bindSizeInput(this.h2SizeInput, 'h2Size', 15, 36);
    bindSizeInput(this.h3SizeInput, 'h3Size', 13, 30);
    bindSizeInput(this.bodySizeInput, 'fontSize', 12, 28);
    bindSizeInput(this.captionSizeInput, 'captionSize', 11, 22);

    if (this.resetTypographyBtn) {
      this.resetTypographyBtn.addEventListener('click', () => {
        this.resetTypographyToDefaults();
      });
    }

    this.fontPreferenceInput.value = this.fontPreference;
    this.customFontFamilyInput.value = this.customFontFamily;
    this.fontPreferenceInput.addEventListener('change', (event) => {
      const val = event.target.value;
      this.pendingFontPreference = val;
      this.fontPreference = val;
      this.typographyMode = 'unified';
      localStorage.setItem('layouttrans_font_preference', val);
      this.persistTypographySettings();
      this.syncTypographyInputsFromState();
      this.applyTranslationTypography(val);
    });
    this.customFontFamilyInput.addEventListener('input', () => {
      const customVal = this.customFontFamilyInput.value.trim();
      if (this.isValidCustomFontFamily(customVal)) {
        this.customFontFamily = customVal;
        localStorage.setItem('layouttrans_custom_font_family', customVal);
      }
      this.applyTranslationTypography(this.pendingFontPreference);
    });

    // Custom Prompt live auto-save & preset buttons
    if (this.customPromptInput) {
      this.customPromptInput.value = this.customPrompt;
      this.customPromptInput.addEventListener('input', () => {
        this.customPrompt = this.customPromptInput.value.trim();
        localStorage.setItem('layouttrans_custom_prompt', this.customPrompt);
      });
    }
    document.querySelectorAll('.prompt-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const presetKey = btn.dataset.preset;
        if (presetKey === 'clear') {
          this.customPrompt = '';
        } else if (PROMPT_PRESETS[presetKey]) {
          this.customPrompt = PROMPT_PRESETS[presetKey];
        }
        if (this.customPromptInput) {
          this.customPromptInput.value = this.customPrompt;
        }
        localStorage.setItem('layouttrans_custom_prompt', this.customPrompt);
        this.showToast(
          presetKey === 'clear' ? 'Đã xóa trống chỉ thị bổ sung' : 'Đã lưu chỉ thị bổ sung',
          'success'
        );
      });
    });

    // Quick Font Selector (inside Định dạng chữ studio)
    if (this.quickFontSelector) {
      this.quickFontSelector.addEventListener('change', (e) => {
        const chosen = e.target.value;
        if (chosen === 'split-custom') {
          this.typographyMode = 'split';
          this.persistTypographySettings();
          this.syncTypographyInputsFromState();
          this.applyTranslationTypography();
          const hLabel = TRANSLATION_FONT_PRESETS[this.headingFont]?.label || 'Inter';
          const bLabel = TRANSLATION_FONT_PRESETS[this.bodyFont]?.label || 'Georgia';
          this.showToast(`Đã bật font: Heading ${hLabel} + Body ${bLabel}`, 'info');
          return;
        }
        if (chosen === 'custom' && !this.isValidCustomFontFamily(this.customFontFamily)) {
          this.typographyMode = 'unified';
          this.fontPreference = 'custom';
          this.pendingFontPreference = 'custom';
          this.syncTypographyInputsFromState();
          this.customFontFamilyInput?.focus();
          return;
        }
        this.typographyMode = 'unified';
        this.fontPreference = chosen;
        this.pendingFontPreference = chosen;
        localStorage.setItem('layouttrans_font_preference', chosen);
        this.persistTypographySettings();
        this.syncTypographyInputsFromState();
        this.applyTranslationTypography(chosen);
        const resolved = this.resolveTranslationFont(chosen);
        this.showToast(`Đã lưu 1 font đồng bộ toàn bài: ${resolved.label}`, 'info');
      });
    }

    // Model Selector
    this.modelSelector.value = this.selectedModel;
    this.modelSelector.addEventListener('change', (e) => {
      this.selectedModel = e.target.value;
      localStorage.setItem('layouttrans_model', this.selectedModel);
      localStorage.setItem('layouttrans_selected_model', this.selectedModel);
      this.updateQuotaHeaderBadge();
      this.showToast(`Đã lưu model: ${this.getModelDisplayName(this.selectedModel)}`, 'info');
    });

    // View Modes
    this.viewSplitBtn.addEventListener('click', () => this.setViewMode('split'));
    this.viewTransBtn.addEventListener('click', () => this.setViewMode('translation-only'));
    this.viewOrigBtn.addEventListener('click', () => this.setViewMode('original-only'));

    // Sync Scroll Button
    this.syncScrollBtn.addEventListener('click', () => {
      this.syncScroll = !this.syncScroll;
      localStorage.setItem('layouttrans_sync_scroll', String(this.syncScroll));
      this.syncScrollBtn.classList.toggle('active', this.syncScroll);
      this.showToast(this.syncScroll ? 'Đã bật cuộn đồng bộ (Đã lưu)' : 'Đã tắt cuộn đồng bộ (Đã lưu)', 'info');
    });

    // Synced Scrolling Implementation (Direction-aware to prevent scroll locks)
    let isUserScrollingLeft = false;
    let isUserScrollingRight = false;
    let syncTimeout = null;

    this.pdfViewerScrollContainer.addEventListener('wheel', () => {
      isUserScrollingLeft = true;
      isUserScrollingRight = false;
    }, { passive: true });

    this.pdfViewerScrollContainer.addEventListener('touchstart', () => {
      isUserScrollingLeft = true;
      isUserScrollingRight = false;
    }, { passive: true });

    this.translatedScrollContainer.addEventListener('wheel', () => {
      isUserScrollingRight = true;
      isUserScrollingLeft = false;
    }, { passive: true });

    this.translatedScrollContainer.addEventListener('touchstart', () => {
      isUserScrollingRight = true;
      isUserScrollingLeft = false;
    }, { passive: true });

    this.pdfViewerScrollContainer.addEventListener('scroll', () => {
      this.updateActivePdfPageIndicator();
      if (!this.syncScroll || isUserScrollingRight || this._suppressSyncScroll) return;
      const maxLeft = this.pdfViewerScrollContainer.scrollHeight - this.pdfViewerScrollContainer.clientHeight;
      if (maxLeft <= 0) return;
      const pct = this.pdfViewerScrollContainer.scrollTop / maxLeft;
      const maxRight = this.translatedScrollContainer.scrollHeight - this.translatedScrollContainer.clientHeight;
      if (maxRight > 0) {
        this.translatedScrollContainer.scrollTop = pct * maxRight;
      }
      clearTimeout(syncTimeout);
      syncTimeout = setTimeout(() => { isUserScrollingLeft = false; }, 120);
    }, { passive: true });

    this.translatedScrollContainer.addEventListener('scroll', () => {
      if (!this.syncScroll || isUserScrollingLeft || this._suppressSyncScroll) return;
      const maxRight = this.translatedScrollContainer.scrollHeight - this.translatedScrollContainer.clientHeight;
      if (maxRight <= 0) return;
      const pct = this.translatedScrollContainer.scrollTop / maxRight;
      const maxLeft = this.pdfViewerScrollContainer.scrollHeight - this.pdfViewerScrollContainer.clientHeight;
      if (maxLeft > 0) {
        this.pdfViewerScrollContainer.scrollTop = pct * maxLeft;
      }
      clearTimeout(syncTimeout);
      syncTimeout = setTimeout(() => { isUserScrollingRight = false; }, 120);
    }, { passive: true });

    // PDF Prev / Next Page Navigation
    if (this.pdfPrevPage) {
      this.pdfPrevPage.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.jumpToPdfPage(Math.max(1, (this.currentPdfPage || 1) - 1));
      });
    }
    if (this.pdfNextPage) {
      this.pdfNextPage.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.jumpToPdfPage(Math.min(this.totalPages || 1, (this.currentPdfPage || 1) + 1));
      });
    }

    // Zoom Controls
    if (this.pdfZoomIn) {
      this.pdfZoomIn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.changeZoom(0.15);
      });
    }
    if (this.pdfZoomOut) {
      this.pdfZoomOut.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.changeZoom(-0.15);
      });
    }
    window.addEventListener('resize', () => this.refitPdfPagesWidth());

    // Font Controls
    this.fontIncreaseBtn.addEventListener('click', () => this.changeFontSize(1));
    this.fontDecreaseBtn.addEventListener('click', () => this.changeFontSize(-1));

    // Copy Translated Text & Clear Cache
    this.copyTranslatedBtn.addEventListener('click', () => this.copyTranslatedText());
    if (this.clearCacheBtn) {
      this.clearCacheBtn.addEventListener('click', () => this.clearCurrentDocumentCache());
    }

    // Delegated Interactive Click Handler for Footnotes (1, 2, 3...) & Citations ([1]..[109], Author-Year, Bảng/Hình)
    if (this.translatedContent) {
      this.translatedContent.addEventListener('click', (e) => {
        const link = e.target.closest('a.citation-link, a.footnote-link, a.footnote-backref, a.reference-number-link, a.citation-return-pill, a[href^="#"]');
        if (!link) return;
        const href = link.getAttribute('href') || '';
        if (!href.startsWith('#')) return;
        e.preventDefault();
        e.stopPropagation();

        const targetId = href.slice(1);
        let targetEl = this.translatedContent.querySelector(`#${CSS.escape(targetId)}`) || document.getElementById(targetId);

        // Dynamic fallback when clicking [N] in References if #cite-ref-N wasn't pre-assigned
        if (!targetEl && targetId.startsWith('cite-ref-')) {
          const refNum = targetId.replace('cite-ref-', '');
          targetEl = this.findCitationInBodyForReference(this.translatedContent, refNum);
        }
        // Dynamic fallback when clicking a citation if #ref-N wasn't found by exact ID
        if (!targetEl && targetId.startsWith('ref-')) {
          const refNum = targetId.replace('ref-', '');
          targetEl = this.translatedContent.querySelector(`.reference-entry[data-ref-num="${CSS.escape(refNum)}"]`);
        }
        if (!targetEl) return;

        // If jumping forward from body text to a reference/footnote/table, attach a temporary "↩ Quay lại" button on the target
        if (link.classList.contains('citation-link') || link.classList.contains('footnote-link')) {
          if (!link.id) {
            link.id = `jump-origin-${Date.now()}`;
          }
          this.translatedContent.querySelectorAll('.citation-return-pill').forEach(el => el.remove());
          const returnBtn = document.createElement('a');
          returnBtn.href = `#${link.id}`;
          returnBtn.className = 'citation-return-pill';
          returnBtn.textContent = '↩ Quay lại vị trí đọc';
          returnBtn.title = 'Quay lại đúng câu vừa đọc';
          targetEl.appendChild(returnBtn);
        } else if (link.classList.contains('citation-return-pill')) {
          link.remove();
        }

        this.scrollContainerToTarget(this.translatedScrollContainer, targetEl);
        targetEl.classList.remove('target-highlight-pulse');
        void targetEl.offsetWidth;
        targetEl.classList.add('target-highlight-pulse');
        setTimeout(() => targetEl.classList.remove('target-highlight-pulse'), 2400);
      });
    }

    // Escape key closes active modals or exits Clean Reading Mode; Alt+Z toggles Clean Reading Mode
    if (this.closeFigureLightboxBtn) {
      this.closeFigureLightboxBtn.addEventListener('click', () => this.closeFigureLightbox());
    }
    if (this.lightboxShrinkCropBtn) {
      this.lightboxShrinkCropBtn.addEventListener('click', () => {
        if (this.activeLightboxFigure) {
          this.shrinkFigureCrop(this.activeLightboxFigure, this.activeLightboxPageNum);
        }
      });
    }
    if (this.lightboxExpandCropBtn) {
      this.lightboxExpandCropBtn.addEventListener('click', () => {
        if (this.activeLightboxFigure) {
          this.expandFigureCrop(this.activeLightboxFigure, this.activeLightboxPageNum);
        }
      });
    }
    if (this.lightboxEditCropBtn) {
      this.lightboxEditCropBtn.addEventListener('click', () => {
        if (this.activeLightboxFigure) {
          const fig = this.activeLightboxFigure;
          const pNum = this.activeLightboxPageNum;
          this.closeFigureLightbox();
          this.openFigureCropEditor(fig, pNum);
        }
      });
    }
    if (this.lightboxRotateLeftBtn) {
      this.lightboxRotateLeftBtn.addEventListener('click', () => {
        if (this.activeLightboxFigure) {
          this.rotateFigureBy(this.activeLightboxFigure, this.activeLightboxPageNum, -90);
        }
      });
    }
    if (this.lightboxRotateRightBtn) {
      this.lightboxRotateRightBtn.addEventListener('click', () => {
        if (this.activeLightboxFigure) {
          this.rotateFigureBy(this.activeLightboxFigure, this.activeLightboxPageNum, 90);
        }
      });
    }
    if (this.figureLightboxModal) {
      this.figureLightboxModal.addEventListener('click', (e) => {
        if (e.target === this.figureLightboxModal) this.closeFigureLightbox();
      });
    }
    this.bindFigureCropModalEvents();
    document.addEventListener('keydown', (e) => {
      if (e.altKey && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault();
        this.toggleCleanReadingMode();
        return;
      }
      if (e.key === 'Escape') {
        if (this.figureCropModal?.style.display === 'flex') this.closeFigureCropModal();
        else if (this.figureLightboxModal?.style.display === 'flex') this.closeFigureLightbox();
        else if (this.appearanceStudioModal?.style.display === 'flex') this.closeAppearanceStudio();
        else if (this.quotaModal?.style.display === 'flex') this.closeQuotaModal();
        else if (this.settingsModal?.style.display === 'flex') this.closeSettings();
        else if (this.cleanReadingMode) this.toggleCleanReadingMode(false);
      }
    });

    // Theme Toggle
    this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());

    // Export Dropdown
    this.exportMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.exportMenuBtn.parentElement.classList.toggle('open');
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown.open').forEach(el => el.classList.remove('open'));
    });
    if (this.exportSourceDocxBtn) {
      this.exportSourceDocxBtn.addEventListener('click', (e) => { e.preventDefault(); this.exportSourceText('docx'); });
    }
    this.exportSourceMarkdownBtn.addEventListener('click', (e) => { e.preventDefault(); this.exportSourceText('markdown'); });
    this.exportSourceHtmlBtn.addEventListener('click', (e) => { e.preventDefault(); this.exportSourceText('html'); });
    this.exportHtmlBtn.addEventListener('click', (e) => { e.preventDefault(); this.exportHtml(); });
    this.exportDocxBtn.addEventListener('click', (e) => { e.preventDefault(); this.exportDocx(); });
    this.exportPdfBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!this.ensureExportReady('PDF')) return;
      const origTitle = document.title;
      document.title = this.getExportBaseName();
      this.showToast('Trong hộp in: tắt “Headers and footers” để bỏ ngày, URL và số trang của Chrome.', 'info');
      setTimeout(() => {
        window.print();
        setTimeout(() => { document.title = origTitle; }, 1200);
      }, 120);
    });

    // Resizer divider between panes
    this.initPaneResizer();
  }

  // ==================== PDF Handling & Chunking ====================

  handleFileSelect(e) {
    if (e.target.files && e.target.files[0]) {
      this.loadDocumentFile(e.target.files[0]);
    }
  }

  async loadDocumentFile(file) {
    if (!file) return;
    const name = String(file.name || '');
    if (file.type === 'text/html' || /\.html?$/i.test(name)) {
      await this.loadTranslatedHtmlFile(file);
      return;
    }
    if (/\.pptx?$/i.test(name) || /powerpoint|presentationml/i.test(file.type || '')) {
      const converted = await this.convertOfficeSlideToPdfFile(file);
      if (converted) {
        await this.loadPdfFile(converted);
      }
      return;
    }
    if (file.type === 'application/pdf' || /\.pdf$/i.test(name)) {
      await this.loadPdfFile(file);
      return;
    }
    this.showToast('Vui lòng chọn file PDF, Slide (.ppt, .pptx) hoặc file HTML đã dịch!', 'error');
  }

  async convertOfficeSlideToPdfFile(file) {
    try {
      this.showToast(`📊 Đang chuẩn hóa Slide "${file.name}" sang PDF giữ nguyên hình & công thức...`, 'info');
      const rawBuf = await file.arrayBuffer();
      const res = await fetch('/api/convert-office', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'X-File-Name': encodeURIComponent(file.name)
        },
        body: rawBuf
      });
      if (!res.ok) {
        let detail = `HTTP ${res.status}`;
        try {
          const errJson = await res.json();
          if (errJson?.error) detail = errJson.error;
        } catch (e) { }
        throw new Error(detail);
      }
      const pdfBlob = await res.blob();
      if (!pdfBlob || pdfBlob.size < 512) {
        throw new Error('Dữ liệu PDF chuyển đổi từ Slide bị rỗng.');
      }
      this.showToast('✅ Đã chuẩn hóa Slide sang PDF sắc nét! Sẵn sàng dịch.', 'success');
      return new File([pdfBlob], file.name, {
        type: 'application/pdf',
        lastModified: file.lastModified || Date.now()
      });
    } catch (err) {
      console.error('Lỗi chuyển đổi Slide PPT/PPTX:', err);
      this.showToast(`Không chuyển được Slide trực tiếp (${err.message}). Hãy chạy KVexis qua start.sh (cổng 3333) hoặc xuất Slide ra PDF trước.`, 'error');
      return null;
    }
  }

  async loadTranslatedHtmlFile(file) {
    try {
      const rawHtml = await file.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(rawHtml, 'text/html');
      const body = doc.body;
      if (!body) throw new Error('Không đọc được nội dung HTML.');

      body.querySelectorAll('script, #citationReturnPill, .citation-return-pill').forEach(el => el.remove());

      const sourceSections = [...body.querySelectorAll('section.source-page')];
      const pageResultsObj = {};

      if (sourceSections.length > 0) {
        const consolidatedFn = body.querySelector('.consolidated-footnotes');
        sourceSections.forEach((sec, idx) => {
          const pNum = parseInt(sec.getAttribute('data-source-page') || String(idx + 1), 10) || (idx + 1);
          const clone = sec.cloneNode(true);
          if (idx === sourceSections.length - 1 && consolidatedFn && !clone.querySelector('.page-footnotes')) {
            clone.appendChild(consolidatedFn.cloneNode(true));
          }
          pageResultsObj[pNum] = {
            pageNum: pNum,
            html: clone.innerHTML.trim(),
            qa: { passed: true, code: 'PASS', message: 'khôi phục từ HTML' },
            savedAt: Date.now()
          };
        });
      } else {
        pageResultsObj[1] = {
          pageNum: 1,
          html: body.innerHTML.trim(),
          qa: { passed: true, code: 'PASS', message: 'khôi phục từ HTML' },
          savedAt: Date.now()
        };
      }

      const maxPage = Math.max(1, ...Object.keys(pageResultsObj).map(n => parseInt(n, 10)).filter(Number.isFinite));
      const basePdfName = String(file.name || 'Tai_lieu.html').replace(/\.html?$/i, '.pdf');
      const safeName = basePdfName.replace(/[^a-zA-Z0-9._-]/g, '_');
      const docId = `layouttrans_cache_v2_${safeName}_0_${maxPage}`;

      const meta = this.extractMetadataFromPageResults(pageResultsObj, basePdfName);
      const record = {
        docId,
        fileName: basePdfName,
        fileSize: 0,
        totalPages: maxPage,
        translatedPages: meta.translatedCount,
        paperTitleVi: meta.paperTitleVi,
        paperCategory: meta.paperCategory,
        updatedAt: Date.now(),
        pdfArrayBuffer: null,
        pageResults: pageResultsObj
      };

      try {
        localStorage.setItem(docId, JSON.stringify(pageResultsObj));
      } catch (e) { }

      const idx = this.libraryBooks.findIndex(b => b.docId === docId);
      if (idx >= 0) this.libraryBooks[idx] = record;
      else this.libraryBooks.unshift(record);
      await this.putBookToIndexedDb(record);
      this.renderLibraryBookshelf();

      this.openCachedTranslationOnlyBook(record);
      this.showToast(`✨ Đã mở "${meta.paperTitleVi}" (${meta.translatedCount} trang) trực tiếp không tốn Quota!`, 'success');
    } catch (err) {
      console.error('Lỗi nạp file HTML:', err);
      this.showToast(`Lỗi mở file HTML: ${err.message}`, 'error');
    }
  }

  chooseAnotherPdfFile() {
    if (this.isTranslating && !this.isPaused) {
      if (!confirm('Đang dịch tài liệu hiện tại. Bạn có muốn dừng và chọn file PDF khác không?')) {
        return;
      }
      this.togglePauseTranslation();
    }
    if (this.pdfFileInput) {
      this.pdfFileInput.value = '';
      this.pdfFileInput.click();
    }
  }

  async loadPdfFile(file, options = {}) {
    try {
      this.translationRunId += 1;
      this.isTranslating = false;
      this.isPaused = false;
      if (this.currentAbortController) {
        try { this.currentAbortController.abort(); } catch (error) { }
      }
      this.currentFile = file;
      this.activeLibraryDocId = options.fromLibraryDocId || null;
      this.currentPdfBuffer = null;
      this.highResPageCanvasCache.clear();
      this.sourcePageProfiles = [];
      this.sourceTypography = null;
      this.sourceTypographySummary = '';
      this.applyTranslationTypography();
      this.currentFileName.textContent = file.name;
      this.currentFileName.title = file.name;

      this.showToast('Đang nạp tài liệu...', 'info');

      // CRITICAL FIX: Pass a cloned slice of ArrayBuffer to PDF.js
      // because PDF.js transfers (detaches) the buffer to its Web Worker!
      const rawBuffer = await file.arrayBuffer();
      this.currentPdfBuffer = rawBuffer.slice(0);
      const pdfJsBuffer = rawBuffer.slice(0);

      // Pre-load PDFLib master document once so extracting pages later is instantaneous (< 0.1s)
      const pdfLibInstance = window.PDFLib || (typeof PDFLib !== 'undefined' ? PDFLib : null);
      if (pdfLibInstance) {
        try {
          this.pdfLibMasterDoc = await pdfLibInstance.PDFDocument.load(rawBuffer.slice(0));
        } catch (e) {
          console.warn('PDFLib preload error, will reload on demand:', e);
          this.pdfLibMasterDoc = null;
        }
      } else {
        this.pdfLibMasterDoc = null;
      }

      // Load with PDF.js for visual rendering
      const loadingTask = pdfjsLib.getDocument({ data: pdfJsBuffer });
      this.pdfDoc = await loadingTask.promise;
      this.totalPages = this.pdfDoc.numPages;
      this.currentPdfPage = 1;

      this.pageCountBadge.textContent = `${this.totalPages} trang`;
      this.pdfPageIndicator.textContent = `1 / ${this.totalPages}`;

      this.buildChunks();
      this.resetEmptyTranslatedPlaceholder();

      // Switch to Dual Pane View
      this.dropzoneContainer.style.display = 'none';
      this.dualPaneContainer.style.display = 'flex';
      this.setViewMode(this.viewMode, false);
      this.updateWorkspaceBodyClasses();
      this.resetDocBtn.style.display = 'inline-flex';
      this.startTranslateBtn.disabled = true;

      // Render PDF pages fitted cleanly to container width
      await this.renderPdfPages();
      this.startTranslateBtn.disabled = false;

      // Restore cached translated pages if available for this PDF + active mode/lang
      const restoredCount = this.restoreCachedTranslationsForCurrentDoc();
      // Only persist into Kệ sách if book has translated pages OR was opened from Kệ sách (prevents 0/N duplicate junk cards)
      if (restoredCount > 0 || this.activeLibraryDocId) {
        await this.saveCurrentDocToLibrary();
      }
      if (restoredCount > 0) {
        this.showToast(`Đã khôi phục ${restoredCount}/${this.totalPages} trang đã dịch từ Kệ sách!`, 'success');
      } else {
        this.showToast(`Đã nạp ${this.totalPages} trang. Hãy chọn Chế độ & bấm Bắt đầu dịch.`, 'success');
      }
    } catch (err) {
      console.error('Lỗi khi nạp PDF:', err);
      this.showToast(`Lỗi nạp file PDF: ${err.message}`, 'error');
    }
  }

  // ==================== Cozy Home / Library Bookshelf Manager ====================

  async openLibraryDatabase() {
    if (this.libraryDb) return this.libraryDb;
    if (typeof indexedDB === 'undefined') return null;
    return new Promise(resolve => {
      try {
        const req = indexedDB.open('layouttrans_library_db', 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('books')) {
            db.createObjectStore('books', { keyPath: 'docId' });
          }
        };
        req.onsuccess = (e) => {
          this.libraryDb = e.target.result;
          resolve(this.libraryDb);
        };
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  }

  async getAllBooksFromIndexedDb() {
    const db = await this.openLibraryDatabase();
    if (!db) return [];
    return new Promise(resolve => {
      try {
        const tx = db.transaction('books', 'readonly');
        const store = tx.objectStore('books');
        const req = store.getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve([]);
      } catch (e) {
        resolve([]);
      }
    });
  }

  async putBookToIndexedDb(record) {
    const db = await this.openLibraryDatabase();
    if (!db || !record?.docId) return false;
    return new Promise(resolve => {
      try {
        const tx = db.transaction('books', 'readwrite');
        const store = tx.objectStore('books');
        store.put(record);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) {
        resolve(false);
      }
    });
  }

  async deleteBookFromIndexedDb(docId) {
    const db = await this.openLibraryDatabase();
    if (!db || !docId) return false;
    return new Promise(resolve => {
      try {
        const tx = db.transaction('books', 'readwrite');
        const store = tx.objectStore('books');
        store.delete(docId);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) {
        resolve(false);
      }
    });
  }

  extractMetadataFromPageResults(pageResultsObj, fallbackFileName = '') {
    let paperTitleVi = '';
    let paperCategory = '';
    let latestSavedAt = 0;
    const validPages = [];

    if (pageResultsObj && typeof pageResultsObj === 'object') {
      Object.entries(pageResultsObj).forEach(([pageStr, res]) => {
        const pNum = parseInt(pageStr, 10);
        if (Number.isInteger(pNum) && res?.html && res?.qa?.passed) {
          validPages.push({ pageNum: pNum, html: res.html, savedAt: res.savedAt || 0 });
          if ((res.savedAt || 0) > latestSavedAt) latestSavedAt = res.savedAt;
        }
      });
    }

    validPages.sort((a, b) => a.pageNum - b.pageNum);
    if (validPages.length > 0) {
      const firstPageHtml = validPages[0].html || '';
      const temp = document.createElement('div');
      temp.innerHTML = firstPageHtml;
      const metaEl = temp.querySelector('.paper-journal-meta, .paper-cover-institution');
      if (metaEl) {
        paperCategory = (metaEl.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 55);
      }
      const h1El = temp.querySelector('h1') || temp.querySelector('h2');
      if (h1El) {
        paperTitleVi = (h1El.textContent || '').replace(/\s+/g, ' ').trim();
      }
      if (!paperTitleVi) {
        const firstP = temp.querySelector('p');
        if (firstP) paperTitleVi = (firstP.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      }
      if (!paperCategory) {
        const rawText = (temp.textContent || '').replace(/\s+/g, ' ').trim();
        const kickerMatch = rawText.match(/\b(npj\s*\|\s*[^.\n]{3,45}|Digital Medicine|Perspective|Review|Original Article)\b/i);
        if (kickerMatch) paperCategory = kickerMatch[1].trim().slice(0, 48);
      }
    }

    const cleanFallback = String(fallbackFileName || 'Tài liệu nghiên cứu')
      .replace(/\.pdf$/i, '')
      .replace(/_/g, ' ');

    return {
      paperTitleVi: paperTitleVi || cleanFallback,
      paperCategory: paperCategory || 'Tài liệu học thuật PDF',
      translatedCount: validPages.length,
      latestSavedAt: latestSavedAt || Date.now()
    };
  }

  async initLibrary() {
    try {
      const dbBooks = await this.getAllBooksFromIndexedDb();
      const mapByKey = new Map();
      dbBooks.forEach(book => {
        if (book?.docId) mapByKey.set(book.docId, book);
      });

      // Scan localStorage for both v3 and legacy v2 caches and merge into Library
      for (let i = 0; i < localStorage.length; i++) {
        const lsKey = localStorage.key(i);
        if (!lsKey || (!lsKey.startsWith('layouttrans_cache_v3_') && !lsKey.startsWith('layouttrans_cache_v2_'))) continue;
        try {
          const raw = localStorage.getItem(lsKey);
          if (!raw) continue;
          const pageResultsObj = JSON.parse(raw);
          let rawNamePart = lsKey;
          let parsedSize = 0;
          let parsedTotalPages = 0;
          let parsedStyleMode = '';
          let parsedTargetLang = '';

          if (lsKey.startsWith('layouttrans_cache_v3_')) {
            const suffix = lsKey.slice('layouttrans_cache_v3_'.length);
            const parts = suffix.split('_');
            parsedTargetLang = parts.length >= 4 ? parts[parts.length - 1] : 'vi';
            parsedStyleMode = parts.length >= 4 ? parts[parts.length - 2] : 'standard';
            parsedTotalPages = parts.length >= 4 ? parseInt(parts[parts.length - 3], 10) : 0;
            parsedSize = parts.length >= 5 ? parseInt(parts[parts.length - 4], 10) : 0;
            rawNamePart = parts.length >= 5 ? parts.slice(0, -4).join('_') : suffix;
          } else {
            const suffix = lsKey.slice('layouttrans_cache_v2_'.length);
            const parts = suffix.split('_');
            parsedTotalPages = parts.length >= 2 ? parseInt(parts[parts.length - 1], 10) : 0;
            parsedSize = parts.length >= 3 ? parseInt(parts[parts.length - 2], 10) : 0;
            rawNamePart = parts.length >= 3 ? parts.slice(0, -2).join('_') : suffix;
          }

          const meta = this.extractMetadataFromPageResults(pageResultsObj, rawNamePart);
          if (meta.translatedCount === 0 && !mapByKey.has(lsKey)) continue;

          const existing = mapByKey.get(lsKey);
          const mergedPageResults = {
            ...(existing?.pageResults || {}),
            ...(pageResultsObj || {})
          };
          const mergedMeta = this.extractMetadataFromPageResults(mergedPageResults, existing?.fileName || rawNamePart);
          const record = {
            docId: lsKey,
            fileName: existing?.fileName || rawNamePart,
            fileSize: existing?.fileSize || parsedSize || 0,
            totalPages: existing?.totalPages || parsedTotalPages || mergedMeta.translatedCount,
            translatedPages: mergedMeta.translatedCount,
            styleMode: existing?.styleMode || parsedStyleMode || undefined,
            targetLanguage: existing?.targetLanguage || parsedTargetLang || undefined,
            paperTitleVi: mergedMeta.paperTitleVi,
            paperCategory: mergedMeta.paperCategory,
            updatedAt: Math.max(existing?.updatedAt || 0, mergedMeta.latestSavedAt),
            pdfArrayBuffer: existing?.pdfArrayBuffer || null,
            pageResults: mergedPageResults
          };
          mapByKey.set(lsKey, record);
          await this.putBookToIndexedDb(record);
        } catch (e) { }
      }

      // Deduplicate books: never keep junk 0-page untranslated entries if translated entry exists (or remove 0-page entries cleanly)
      const allRecords = Array.from(mapByKey.values());
      const translatedSignatures = new Set(
        allRecords
          .filter(b => (b.translatedPages || 0) > 0)
          .map(b => `${String(b.fileName || '').toLowerCase()}|${b.fileSize || 0}`)
      );

      for (const rec of allRecords) {
        const sig = `${String(rec.fileName || '').toLowerCase()}|${rec.fileSize || 0}`;
        if ((rec.translatedPages || 0) === 0 && (translatedSignatures.has(sig) || !rec.pageResults || Object.keys(rec.pageResults).length === 0)) {
          mapByKey.delete(rec.docId);
          await this.deleteBookFromIndexedDb(rec.docId);
        }
      }

      this.libraryBooks = Array.from(mapByKey.values())
        .filter(b => (b.translatedPages || 0) > 0)
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

      this.renderLibraryBookshelf();
    } catch (e) {
      console.warn('Khởi tạo Kệ sách:', e);
    }
  }

  async saveCurrentDocToLibrary() {
    if (!this.currentFile) return;
    const computedKey = this.getDocCacheKey();
    const docId = this.activeLibraryDocId || computedKey;
    if (!docId) return;

    const existing = this.libraryBooks.find(b => b.docId === docId);
    const pageResultsObj = { ...(existing?.pageResults || {}) };
    try {
      const raw = localStorage.getItem(docId);
      if (raw) Object.assign(pageResultsObj, JSON.parse(raw));
    } catch (e) { }

    this.chunks.forEach(chunk => {
      (chunk.pageResults || []).forEach(pr => {
        if (pr?.pageNum && pr?.html && pr?.qa?.passed) {
          pageResultsObj[pr.pageNum] = {
            pageNum: pr.pageNum,
            html: pr.html,
            qa: pr.qa,
            savedAt: pr.savedAt || Date.now()
          };
        }
      });
    });

    const meta = this.extractMetadataFromPageResults(pageResultsObj, this.currentFile.name);
    // Do not create an empty 0-page card when user just previewed a PDF without translating any page
    if (meta.translatedCount === 0 && !existing) {
      return;
    }

    const record = {
      docId,
      fileName: this.currentFile.name,
      fileSize: this.currentFile.size || 0,
      totalPages: this.totalPages || meta.translatedCount,
      translatedPages: meta.translatedCount,
      styleMode: existing?.styleMode || this.translationStyleMode || 'standard',
      targetLanguage: existing?.targetLanguage || this.targetLanguage || 'vi',
      paperTitleVi: meta.paperTitleVi,
      paperCategory: meta.paperCategory,
      updatedAt: existing?.updatedAt && meta.translatedCount === (existing.translatedPages || 0)
        ? existing.updatedAt
        : Date.now(),
      pdfArrayBuffer: this.currentPdfBuffer || existing?.pdfArrayBuffer || null,
      pageResults: pageResultsObj
    };

    const idx = this.libraryBooks.findIndex(b => b.docId === docId);
    if (idx >= 0) this.libraryBooks[idx] = record;
    else this.libraryBooks.unshift(record);
    this.libraryBooks.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

    await this.putBookToIndexedDb(record);
    this.renderLibraryBookshelf();
  }

  setBookshelfViewMode(mode) {
    this.bookshelfViewMode = mode === 'list' ? 'list' : 'grid';
    localStorage.setItem('layouttrans_bookshelf_view', this.bookshelfViewMode);
    this.renderLibraryBookshelf();
  }

  async exportLibraryBackup() {
    if (!this.libraryBooks || this.libraryBooks.length === 0) {
      this.showToast('Kệ sách hiện chưa có tài liệu nào để sao lưu!', 'warning');
      return;
    }
    const serializableBooks = this.libraryBooks.map(b => ({
      docId: b.docId,
      fileName: b.fileName,
      fileSize: b.fileSize,
      totalPages: b.totalPages,
      translatedPages: b.translatedPages,
      paperTitleVi: b.paperTitleVi,
      paperCategory: b.paperCategory,
      updatedAt: b.updatedAt,
      pageResults: b.pageResults || {}
    }));
    const payload = JSON.stringify({
      version: 1,
      exportedAt: Date.now(),
      books: serializableBooks
    }, null, 2);
    const dateStr = new Date().toISOString().slice(0, 10);
    this.downloadFile(payload, `Ke_Sach_LayoutTrans_${dateStr}.json`, 'application/json;charset=utf-8');
    this.showToast(`☁️ Đã xuất ${serializableBooks.length} cuốn trong Kệ sách ra file JSON (Có thể mở trên Điện thoại/Máy khác)!`, 'success');
  }

  async importLibraryBackup(file) {
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw);
      const incomingBooks = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.books) ? parsed.books : []);
      if (incomingBooks.length === 0) {
        throw new Error('File JSON không chứa dữ liệu Kệ sách hợp lệ.');
      }
      let importedCount = 0;
      for (const item of incomingBooks) {
        if (!item?.docId || !item?.pageResults) continue;
        try {
          localStorage.setItem(item.docId, JSON.stringify(item.pageResults));
        } catch (e) { }
        await this.putBookToIndexedDb(item);
        importedCount += 1;
      }
      await this.initLibrary();
      this.showToast(`📥 Đã nhập thành công ${importedCount} tài liệu vào Kệ sách!`, 'success');
    } catch (err) {
      console.error('Lỗi nhập Kệ sách:', err);
      this.showToast(`Lỗi nhập Kệ sách: ${err.message}`, 'error');
    }
  }

  renderLibraryBookshelf() {
    const totalCount = this.libraryBooks.length;
    if (this.libraryCountBadge) {
      this.libraryCountBadge.style.display = totalCount > 0 ? 'inline-flex' : 'none';
      this.libraryCountBadge.textContent = String(totalCount);
    }
    if (this.bookshelfTotalBadge) {
      this.bookshelfTotalBadge.textContent = `${totalCount} tài liệu`;
    }
    if (this.dropzoneCard) {
      this.dropzoneCard.classList.toggle('compact-mode', totalCount > 0);
    }
    if (!this.libraryBookshelfSection || !this.libraryBookshelfGrid) return;

    this.libraryBookshelfSection.style.display = 'block';
    this.libraryBookshelfGrid.classList.toggle('list-view', this.bookshelfViewMode === 'list');
    if (this.bookshelfViewGridBtn) this.bookshelfViewGridBtn.classList.toggle('active', this.bookshelfViewMode !== 'list');
    if (this.bookshelfViewListBtn) this.bookshelfViewListBtn.classList.toggle('active', this.bookshelfViewMode === 'list');

    if (totalCount === 0) {
      this.libraryBookshelfGrid.innerHTML = `
        <div class="bookshelf-empty" style="grid-column: 1 / -1;">
          📚 Kệ sách của bạn chưa có tài liệu nào. Khi bạn dịch PDF hoặc bấm <strong>"📂 Mở file HTML đã dịch"</strong> / <strong>"📥 Nhập Kệ sách"</strong>, các bài nghiên cứu sẽ tự động xuất hiện dưới dạng thẻ sách tại đây để bạn mở đọc bất cứ lúc nào!
        </div>
      `;
      return;
    }

    const query = (this.librarySearchInput?.value || '').trim().toLowerCase();
    const filtered = query
      ? this.libraryBooks.filter(b => (
        String(b.paperTitleVi || '').toLowerCase().includes(query)
        || String(b.fileName || '').toLowerCase().includes(query)
        || String(b.paperCategory || '').toLowerCase().includes(query)
      ))
      : this.libraryBooks;

    if (filtered.length === 0) {
      this.libraryBookshelfGrid.innerHTML = `<div class="bookshelf-empty">Không tìm thấy tài liệu nào khớp với từ khóa "${this.escapeHtml(query)}".</div>`;
      return;
    }

    const coverPalettes = [
      'cover-navy', 'cover-emerald', 'cover-indigo', 'cover-crimson',
      'cover-teal', 'cover-amber', 'cover-plum', 'cover-slate'
    ];
    const extractMonogram = (titleText) => {
      const cleaned = String(titleText || 'DOC')
        .replace(/[^a-zA-ZÀ-ỹ0-9\s]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      if (cleaned.length === 0) return 'PDF';
      if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
      return (cleaned[0][0] + cleaned[1][0]).toUpperCase();
    };
    const formatTimeAgo = ts => {
      if (!ts) return 'Vừa lưu';
      const diffMin = Math.max(0, Math.floor((Date.now() - ts) / 60000));
      if (diffMin < 2) return 'Vừa xong';
      if (diffMin < 60) return `${diffMin} phút trước`;
      const diffHr = Math.floor(diffMin / 60);
      if (diffHr < 24) return `${diffHr} giờ trước`;
      const d = new Date(ts);
      return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
    };

    this.libraryBookshelfGrid.innerHTML = filtered.map((book, idx) => {
      const hashSeed = String(book.docId || book.fileName || '').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), idx * 17);
      const coverClass = coverPalettes[hashSeed % coverPalettes.length];
      const total = Math.max(1, book.totalPages || book.translatedPages || 1);
      const done = Math.min(total, book.translatedPages || 0);
      const isComplete = done >= total && done > 0;
      const sizeText = book.fileSize ? ` · ${(book.fileSize / (1024 * 1024)).toFixed(1)} MB` : '';
      const titleDisplay = book.paperTitleVi || book.fileName;
      const monogram = extractMonogram(titleDisplay);
      const topHighlightText = book.fileName || book.paperCategory || 'PDF';
      const topHighlightTooltip = `${total} trang${sizeText} · ${book.fileName || ''}`;
      const inferredMode = book.styleMode === 'explain' ? 'Giải thích' : (book.styleMode === 'standard' ? 'Bản dịch gốc' : 'Đã lưu');
      const langCode = String(book.targetLanguage || 'vi').toUpperCase();

      return `
        <article class="book-card" data-doc-id="${this.escapeHtml(book.docId)}" title="${this.escapeHtml(titleDisplay)}">
          <div class="book-cover-thumb ${coverClass}" aria-hidden="true">
            <span class="book-cover-monogram">${this.escapeHtml(monogram)}</span>
            <span class="book-cover-status ${isComplete ? '' : 'partial'}">${isComplete ? '✓ Đã dịch' : `${done}/${total} tr.`}</span>
          </div>
          <div class="book-content">
            <div>
              <div class="book-top-meta">
                <span class="book-category-tag" title="${this.escapeHtml(topHighlightTooltip)}">${this.escapeHtml(topHighlightText)}</span>
                <span class="book-date">${formatTimeAgo(book.updatedAt)}</span>
              </div>
              <h4 class="book-title">${this.escapeHtml(titleDisplay)}</h4>
            </div>
            <div class="book-footer">
              <span class="book-mode-chip">${this.escapeHtml(inferredMode)} · ${this.escapeHtml(langCode)} · ${total} tr.</span>
              <div class="book-actions">
                <button type="button" class="book-open-btn" data-open-doc="${this.escapeHtml(book.docId)}">Mở đọc</button>
                <button type="button" class="book-delete-btn" data-delete-doc="${this.escapeHtml(book.docId)}" title="Xóa khỏi Kệ sách" aria-label="Xóa tài liệu">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    this.libraryBookshelfGrid.querySelectorAll('.book-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('[data-delete-doc]');
        if (deleteBtn) {
          e.stopPropagation();
          this.deleteLibraryBook(deleteBtn.getAttribute('data-delete-doc'));
          return;
        }
        const docId = card.getAttribute('data-doc-id');
        if (docId) this.openLibraryBook(docId);
      });
    });
  }

  async openLibraryBook(docId) {
    const book = this.libraryBooks.find(b => b.docId === docId);
    if (!book) return;

    // Infer style mode & target language from the clicked library book so opening it restores its exact translation
    if (book.styleMode === 'standard' || book.styleMode === 'explain') {
      this.translationStyleMode = book.styleMode;
      localStorage.setItem('layouttrans_style_mode', this.translationStyleMode);
    } else if (/^layouttrans_cache_v2_/.test(docId)) {
      const sampleHtml = Object.values(book.pageResults || {})[0]?.html || '';
      if (/term-explain|hiểu đơn giản/i.test(sampleHtml)) {
        this.translationStyleMode = 'explain';
      }
    }
    if (book.targetLanguage && TARGET_LANGUAGES[book.targetLanguage]) {
      this.targetLanguage = book.targetLanguage;
      localStorage.setItem('layouttrans_target_lang', this.targetLanguage);
    }
    this.syncTranslationOptionInputs();
    this.updateTranslatedPaneTitle();

    // Ensure localStorage also has the book's cached pageResults so restoreCachedTranslationsForCurrentDoc finds them all
    if (book.pageResults && Object.keys(book.pageResults).length > 0) {
      try {
        localStorage.setItem(book.docId, JSON.stringify(book.pageResults));
      } catch (e) { }
    }

    if (book.pdfArrayBuffer) {
      const file = new File([book.pdfArrayBuffer], book.fileName || 'document.pdf', { type: 'application/pdf' });
      await this.loadPdfFile(file, { fromLibraryDocId: docId });
      return;
    }

    // Fallback for books cached in localStorage before IndexedDB PDF storage was added:
    // Open immediately in Reader view so the user can read, change fonts/sizes, or export right away!
    this.openCachedTranslationOnlyBook(book);
  }

  openCachedTranslationOnlyBook(book) {
    this.translationRunId += 1;
    this.isTranslating = false;
    this.isPaused = false;
    this.currentFile = { name: book.fileName || 'Tai_lieu_da_luu.pdf', size: book.fileSize || 0 };
    this.pdfDoc = null;
    this.pdfLibMasterDoc = null;
    this.totalPages = book.totalPages || Object.keys(book.pageResults || {}).length || 1;
    this.sourcePageProfiles = [];
    this.currentFileName.textContent = book.fileName || book.paperTitleVi;
    this.currentFileName.title = book.paperTitleVi || book.fileName;
    this.pageCountBadge.textContent = `${this.totalPages} trang`;

    this.buildChunks();
    this.dropzoneContainer.style.display = 'none';
    this.dualPaneContainer.style.display = 'flex';
    this.resetDocBtn.style.display = 'inline-flex';
    this.setViewMode('translation-only', false);
    this.updateWorkspaceBodyClasses();

    this.pdfPagesRenderContainer.innerHTML = `
      <div class="empty-state-placeholder" style="padding:2.5rem 1.5rem;">
        <div class="empty-illustration">📄</div>
        <h3>Bản dịch đã mở từ Kệ sách</h3>
        <p style="margin-bottom:1rem;">Tài liệu này được lưu trong bộ nhớ đệm trước khi bật lưu file PDF gốc tự động. Nếu muốn xem PDF gốc song song bên trái, hãy chọn lại file PDF gốc 1 lần (lần sau app sẽ tự nhớ luôn file PDF!).</p>
        <button type="button" class="btn btn-primary" id="reattachPdfForBookBtn">Chọn file PDF gốc (${this.escapeHtml(book.fileName)})</button>
      </div>
    `;
    const reattachBtn = document.getElementById('reattachPdfForBookBtn');
    if (reattachBtn) {
      reattachBtn.addEventListener('click', () => this.pdfFileInput.click());
    }

    const restored = this.restoreCachedTranslationsForCurrentDoc();
    this.applyTranslationTypography();
    this.showToast(`Đã mở "${book.paperTitleVi}" (${restored}/${this.totalPages} trang đã dịch) từ Kệ sách!`, 'success');
  }

  async deleteLibraryBook(docId) {
    const book = this.libraryBooks.find(b => b.docId === docId);
    if (!book) return;
    if (!confirm(`Bạn có muốn xóa "${book.paperTitleVi || book.fileName}" khỏi Kệ sách và xóa cache bản dịch của tài liệu này không?`)) {
      return;
    }
    localStorage.removeItem(docId);
    await this.deleteBookFromIndexedDb(docId);
    this.libraryBooks = this.libraryBooks.filter(b => b.docId !== docId);
    this.renderLibraryBookshelf();
    this.showToast('Đã xóa tài liệu khỏi Kệ sách.', 'info');
  }

  showHomeLibraryView() {
    if (this.isTranslating && !this.isPaused) {
      if (!confirm('Đang dịch tài liệu hiện tại. Bạn có muốn tạm dừng để quay về Kệ sách không?')) {
        return;
      }
      this.togglePauseTranslation();
    }
    this.dualPaneContainer.style.display = 'none';
    this.dropzoneContainer.style.display = 'flex';
    this.updateWorkspaceBodyClasses();
    this.renderLibraryBookshelf();
  }

  resetEmptyTranslatedPlaceholder() {
    if (!this.translatedContent) return;
    this.translatedContent.innerHTML = `
      <div class="empty-state-placeholder">
        <div class="empty-illustration">📖</div>
        <h3>Sẵn sàng chuyển ngữ</h3>
        <p>Chọn <strong>Chế độ</strong> &amp; <strong>Ngôn ngữ</strong> ở thanh công cụ phía trên rồi bấm <strong>"Bắt đầu dịch"</strong>.</p>
      </div>
    `;
  }

  reloadChunksForActiveOptions() {
    if (!this.currentFile || this.isTranslating) return;
    this.activeLibraryDocId = null;
    this.buildChunks();
    this.resetEmptyTranslatedPlaceholder();
    if (this.progressSection) this.progressSection.style.display = 'none';
    this.startBtnLabel.textContent = 'Bắt đầu dịch';
    const restored = this.restoreCachedTranslationsForCurrentDoc();
    if (restored > 0) {
      this.showToast(`Đã nạp ${restored}/${this.totalPages} trang từ bộ nhớ đệm cho chế độ hiện tại.`, 'info');
    }
  }

  getDocCacheKey() {
    if (!this.currentFile) return null;
    const safeName = String(this.currentFile.name || 'doc').replace(/[^a-zA-Z0-9._-]/g, '_');
    const modeTag = this.translationStyleMode || 'standard';
    const langTag = this.targetLanguage || 'vi';
    return `layouttrans_cache_v3_${safeName}_${this.currentFile.size || 0}_${this.totalPages || 0}_${modeTag}_${langTag}`;
  }

  getLegacyV2DocCacheKey() {
    if (!this.currentFile) return null;
    const safeName = String(this.currentFile.name || 'doc').replace(/[^a-zA-Z0-9._-]/g, '_');
    return `layouttrans_cache_v2_${safeName}_${this.currentFile.size || 0}_${this.totalPages || 0}`;
  }

  loadCachedPageResultsMap() {
    const key = this.getDocCacheKey();
    if (!key) return new Map();
    const legacyKey = this.getLegacyV2DocCacheKey();
    const modeTag = this.translationStyleMode || 'standard';
    const langTag = this.targetLanguage || 'vi';
    const map = new Map();
    const curFileName = String(this.currentFile?.name || '').toLowerCase();

    // Only reuse legacy v2 cache if its detected style matches the active mode (never leak 'explain' cache into 'standard' mode!)
    const libBook = this.libraryBooks.find(b => b.docId === key)
      || (curFileName ? this.libraryBooks.find(b => (
        String(b.fileName || '').toLowerCase() === curFileName
        && (b.styleMode || (modeTag === 'explain' ? 'explain' : '')) === modeTag
        && (b.targetLanguage || 'vi') === langTag
      )) : null);

    if (libBook?.pageResults && typeof libBook.pageResults === 'object') {
      Object.entries(libBook.pageResults).forEach(([pageStr, pageResult]) => {
        const pageNum = parseInt(pageStr, 10);
        if (Number.isInteger(pageNum) && pageResult?.html && pageResult?.qa?.passed) {
          map.set(pageNum, pageResult);
        }
      });
    }
    try {
      const candidateKeys = [key];
      if (legacyKey && langTag === 'vi') candidateKeys.push(legacyKey);
      for (const candKey of candidateKeys) {
        const raw = localStorage.getItem(candKey);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') continue;
        if (candKey === legacyKey && modeTag === 'standard') {
          const hasExplainMarkers = Object.values(parsed).some(pr => /hiểu đơn giản|term-explain/i.test(pr?.html || ''));
          if (hasExplainMarkers) continue;
        }
        Object.entries(parsed).forEach(([pageStr, pageResult]) => {
          const pageNum = parseInt(pageStr, 10);
          if (Number.isInteger(pageNum) && pageResult?.html && pageResult?.qa?.passed && !map.has(pageNum)) {
            map.set(pageNum, pageResult);
          }
        });
      }
    } catch (e) { }
    return map;
  }

  saveCachedPageResult(pageResult) {
    const key = this.getDocCacheKey();
    if (!key || !pageResult?.pageNum || !pageResult?.qa?.passed) return;
    try {
      const existing = {};
      const raw = localStorage.getItem(key);
      if (raw) Object.assign(existing, JSON.parse(raw));
      existing[pageResult.pageNum] = {
        pageNum: pageResult.pageNum,
        html: pageResult.html,
        qa: pageResult.qa,
        savedAt: Date.now()
      };
      localStorage.setItem(key, JSON.stringify(existing));
      if (this.clearCacheBtn) this.clearCacheBtn.style.display = 'inline-flex';
    } catch (e) {
      console.warn('Không thể lưu cache trang (có thể đầy bộ nhớ localStorage):', e);
    }
    this.saveCurrentDocToLibrary();
  }

  restoreCachedTranslationsForCurrentDoc() {
    const cachedMap = this.loadCachedPageResultsMap();
    if (cachedMap.size === 0) {
      if (this.clearCacheBtn) this.clearCacheBtn.style.display = 'none';
      return 0;
    }

    const emptyPlaceholder = this.translatedContent.querySelector('.empty-state-placeholder');
    if (emptyPlaceholder) emptyPlaceholder.remove();
    this.translatedContent.innerHTML = '';

    let restoredPages = 0;
    this.chunks.forEach(chunk => {
      const pageNums = this.getChunkPageNumbers(chunk);
      const chunkResults = [];
      pageNums.forEach(pageNum => {
        const cached = cachedMap.get(pageNum);
        if (cached) {
          chunkResults.push(cached);
          restoredPages += 1;
        }
      });
      chunk.pageResults = chunkResults;
      if (chunkResults.length === pageNums.length) {
        chunk.status = 'completed';
        chunk.translatedHtml = this.renderBatchPageSections(chunkResults);
        chunk.qa = { passed: true, code: 'PASS', pageCount: chunkResults.length };
        this.renderChunkOutput(chunk);
      } else if (chunkResults.length > 0) {
        chunk.translatedHtml = this.renderBatchPageSections(chunkResults);
        this.renderChunkOutput(chunk);
      }
    });

    if (restoredPages > 0) {
      this.progressSection.style.display = 'flex';
      if (this.clearCacheBtn) this.clearCacheBtn.style.display = 'inline-flex';
      this.updateProgressUI();
      const incomplete = this.getIncompletePageNumbers();
      if (incomplete.length === 0) {
        this.startBtnLabel.textContent = 'Đã dịch & kiểm tra';
      } else {
        this.startBtnLabel.textContent = `Dịch tiếp ${incomplete.length} trang còn lại`;
      }
    }
    return restoredPages;
  }

  async clearCurrentDocumentCache() {
    const key = this.getDocCacheKey();
    if (!key) return;
    if (!confirm('Xóa bộ nhớ đệm bản dịch của tài liệu này để dịch mới lại từ đầu?')) return;

    const legacyKey = this.getLegacyV2DocCacheKey();
    const activeDocId = this.activeLibraryDocId;
    const modeTag = this.translationStyleMode || 'standard';
    const langTag = this.targetLanguage || 'vi';
    const curFileName = String(this.currentFile?.name || '').toLowerCase();

    const keysToPurge = new Set([key]);
    if (legacyKey && langTag === 'vi') keysToPurge.add(legacyKey);
    if (activeDocId) keysToPurge.add(activeDocId);

    // Find any matching library entries in memory / IndexedDB for the current file + mode + language
    const matchingBooks = this.libraryBooks.filter(b => (
      keysToPurge.has(b.docId)
      || (curFileName
        && String(b.fileName || '').toLowerCase() === curFileName
        && (b.styleMode || (modeTag === 'explain' ? 'explain' : 'standard')) === modeTag
        && (b.targetLanguage || 'vi') === langTag)
    ));
    matchingBooks.forEach(b => {
      if (b?.docId) keysToPurge.add(b.docId);
    });

    keysToPurge.forEach(k => {
      try { localStorage.removeItem(k); } catch (e) { }
    });

    if (matchingBooks.length > 0) {
      const purgeIds = new Set(matchingBooks.map(b => b.docId));
      this.libraryBooks = this.libraryBooks.filter(b => !purgeIds.has(b.docId));
      for (const docId of purgeIds) {
        await this.deleteBookFromIndexedDb(docId);
      }
      this.renderLibraryBookshelf();
    }

    this.activeLibraryDocId = null;
    this.accumulatedGlossary = [];
    if (this.clearCacheBtn) this.clearCacheBtn.style.display = 'none';
    if (this.progressSection) this.progressSection.style.display = 'none';
    this.translatedContent.innerHTML = `
      <div class="empty-state-placeholder">
        <div class="empty-illustration">📖</div>
        <h3>Đã xóa sạch bộ nhớ đệm</h3>
        <p>Bấm <strong>"Bắt đầu dịch"</strong> để dịch mới lại toàn bộ tài liệu theo chuẩn bố cục gốc.</p>
      </div>
    `;
    this.buildChunks(false);
    this.updateProgressUI();
    this.startBtnLabel.textContent = 'Bắt đầu dịch';
    this.showToast('Đã xóa sạch cache (LocalStorage & Kệ sách) của tài liệu hiện tại.', 'info');
  }

  buildChunks(preserveExistingResults = false) {
    const existingPageMap = new Map();
    if (preserveExistingResults && Array.isArray(this.chunks)) {
      this.chunks.forEach(c => {
        (c.pageResults || []).forEach(pr => {
          if (pr?.qa?.passed) existingPageMap.set(pr.pageNum, pr);
        });
      });
    }

    this.chunks = [];
    const size = this.chunkSize;
    let chunkId = 1;
    for (let page = 1; page <= this.totalPages; page += size) {
      const start = page;
      const end = Math.min(page + size - 1, this.totalPages);
      const pageResults = [];
      for (let p = start; p <= end; p++) {
        if (existingPageMap.has(p)) pageResults.push(existingPageMap.get(p));
      }
      const allPassed = pageResults.length === (end - start + 1);
      this.chunks.push({
        id: chunkId++,
        startPage: start,
        endPage: end,
        status: allPassed ? 'completed' : 'pending',
        translatedHtml: allPassed ? this.renderBatchPageSections(pageResults) : '',
        error: null,
        qa: allPassed ? { passed: true, code: 'PASS', pageCount: pageResults.length } : null,
        pageResults
      });
    }
    this.updateProgressUI();
  }

  scrollContainerToTarget(container, targetEl, blockAlign = 'center') {
    if (!container || !targetEl) return;
    this._suppressSyncScroll = true;
    clearTimeout(this._suppressSyncTimer);
    this._suppressSyncTimer = setTimeout(() => {
      this._suppressSyncScroll = false;
    }, 650);

    const cRect = container.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    let offset = tRect.top - cRect.top;
    if (blockAlign === 'center') {
      offset -= Math.max(40, (cRect.height - Math.min(tRect.height, cRect.height * 0.5)) * 0.35);
    } else {
      offset -= 16;
    }
    const nextTop = Math.max(0, container.scrollTop + offset);
    container.scrollTo({ top: nextTop, behavior: 'smooth' });
  }

  jumpToPdfPage(pageNum) {
    const total = Math.max(1, this.totalPages || 1);
    const targetPage = Math.max(1, Math.min(total, pageNum));
    this.currentPdfPage = targetPage;
    if (this.pdfPageIndicator) this.pdfPageIndicator.textContent = `${targetPage} / ${total}`;

    const pageWrapper = document.getElementById(`pdf-page-${targetPage}`);
    if (pageWrapper && this.pdfViewerScrollContainer) {
      this.scrollContainerToTarget(this.pdfViewerScrollContainer, pageWrapper, 'start');
      pageWrapper.classList.remove('highlight-pulse');
      void pageWrapper.offsetWidth;
      pageWrapper.classList.add('highlight-pulse');
      setTimeout(() => pageWrapper.classList.remove('highlight-pulse'), 1400);
    }

    // If syncScroll is active or PDF is not loaded on left pane, also scroll the right translated pane to the matching source page!
    if ((this.syncScroll || !pageWrapper) && this.translatedContent && this.translatedScrollContainer) {
      const rightSec = this.translatedContent.querySelector(`section.source-page[data-source-page="${targetPage}"]`);
      if (rightSec) {
        this.scrollContainerToTarget(this.translatedScrollContainer, rightSec, 'start');
        rightSec.classList.remove('target-highlight-pulse');
        void rightSec.offsetWidth;
        rightSec.classList.add('target-highlight-pulse');
        setTimeout(() => rightSec.classList.remove('target-highlight-pulse'), 1600);
      }
    }
  }

  updateActivePdfPageIndicator() {
    if (!this.pdfViewerScrollContainer) return;
    const wrappers = this.pdfPagesRenderContainer?.querySelectorAll('.pdf-page-wrapper');
    if (!wrappers || wrappers.length === 0) return;
    const containerRect = this.pdfViewerScrollContainer.getBoundingClientRect();
    const targetY = containerRect.top + containerRect.height * 0.35;
    let bestPage = this.currentPdfPage || 1;
    let bestDist = Infinity;
    wrappers.forEach(w => {
      const rect = w.getBoundingClientRect();
      const center = (rect.top + rect.bottom) / 2;
      const dist = Math.abs(center - targetY);
      if (dist < bestDist) {
        bestDist = dist;
        bestPage = parseInt(w.dataset.pageNum || '1', 10);
      }
    });
    if (bestPage !== this.currentPdfPage) {
      this.currentPdfPage = bestPage;
      if (this.pdfPageIndicator) this.pdfPageIndicator.textContent = `${bestPage} / ${this.totalPages}`;
    }
  }

  computePdfFitScale(unscaledPageWidth) {
    const rawPaneWidth = this.pdfViewerScrollContainer?.clientWidth || 0;
    const fallbackWidth = Math.max(360, window.innerWidth * ((this.viewMode === 'original-only' ? 96 : (this.paneSplitPct || 50)) / 100));
    const paneWidth = rawPaneWidth > 120 ? rawPaneWidth : fallbackWidth;
    const availableWidth = Math.max(320, paneWidth - 44);
    return availableWidth / Math.max(1, unscaledPageWidth);
  }

  refitPdfPagesWidth() {
    if (!this.pdfPagesRenderContainer) return;
    const wrappers = this.pdfPagesRenderContainer.querySelectorAll('.pdf-page-wrapper');
    if (!wrappers || wrappers.length === 0) return;
    wrappers.forEach(w => {
      const origW = parseFloat(w.dataset.unscaledWidth || '0');
      if (!origW) return;
      const fitScale = this.computePdfFitScale(origW);
      w.style.width = `${Math.round(origW * fitScale * this.zoomScale)}px`;
      w.style.maxWidth = this.zoomScale <= 1 ? '100%' : 'none';
    });
  }

  async renderPdfPages() {
    this.pdfPagesRenderContainer.innerHTML = '';
    const shouldExtractProfiles = this.sourcePageProfiles.length !== this.totalPages;
    if (shouldExtractProfiles) this.sourcePageProfiles = [];
    const dpr = Math.max(2, window.devicePixelRatio || 1);

    for (let pageNum = 1; pageNum <= this.totalPages; pageNum++) {
      const page = await this.pdfDoc.getPage(pageNum);
      const unscaledViewport = page.getViewport({ scale: 1 });
      if (shouldExtractProfiles) {
        const textContent = await page.getTextContent();
        const textItems = this.extractSourceTextItems(textContent, unscaledViewport);
        const sourceStyle = this.analyzeSourcePage(textContent, unscaledViewport.width, unscaledViewport.height, textItems);
        const mediaBoxes = await this.extractPageMediaBoxes(page, unscaledViewport);
        const geoText = this.buildGeometricReadingOrderText(textItems, sourceStyle.columnCount);
        const text = geoText.fullText || textContent.items
          .map(item => typeof item.str === 'string' ? item.str : '')
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
        this.sourcePageProfiles.push({
          pageNum,
          text,
          leftColText: geoText.leftColText || '',
          rightColText: geoText.rightColText || '',
          characterCount: text.length,
          wordCount: text ? text.split(/\s+/).length : 0,
          textItems,
          mediaBoxes,
          ...sourceStyle
        });
      }

      const fitScale = this.computePdfFitScale(unscaledViewport.width);
      const displayScale = fitScale * this.zoomScale;
      const renderScale = Math.min(3.5, Math.max(1.5, displayScale * dpr));
      const viewport = page.getViewport({ scale: renderScale });

      const pageWrapper = document.createElement('div');
      pageWrapper.className = 'pdf-page-wrapper';
      pageWrapper.id = `pdf-page-${pageNum}`;
      pageWrapper.dataset.pageNum = pageNum;
      pageWrapper.dataset.unscaledWidth = String(unscaledViewport.width);
      pageWrapper.style.width = `${Math.round(unscaledViewport.width * displayScale)}px`;
      pageWrapper.style.maxWidth = this.zoomScale <= 1 ? '100%' : 'none';
      const pageProfile = this.getSourcePageProfile(pageNum);
      pageWrapper.dataset.columnCount = String(pageProfile?.columnCount || 1);
      pageWrapper.dataset.splitLineRatio = String(pageProfile?.splitLineRatio || 0);

      const badge = document.createElement('span');
      badge.className = 'pdf-page-badge';
      badge.textContent = `Trang ${pageNum}`;
      pageWrapper.appendChild(badge);

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      pageWrapper.appendChild(canvas);

      this.pdfPagesRenderContainer.appendChild(pageWrapper);

      await page.render({
        canvasContext: context,
        viewport: viewport
      }).promise;
    }

    if (shouldExtractProfiles) this.applySourceDocumentProfile();
  }

  async extractPageMediaBoxes(page, viewport) {
    const images = [];
    const frames = [];
    try {
      const OPS = window.pdfjsLib?.OPS;
      if (!OPS || !page?.getOperatorList) return { images, frames };
      const opList = await page.getOperatorList();
      const fnArray = opList?.fnArray || [];
      const argsArray = opList?.argsArray || [];
      const pw = Number(viewport?.width) || 1;
      const ph = Number(viewport?.height) || 1;

      const mulMat = (m1, m2) => [
        m1[0] * m2[0] + m1[2] * m2[1],
        m1[1] * m2[0] + m1[3] * m2[1],
        m1[0] * m2[2] + m1[2] * m2[3],
        m1[1] * m2[2] + m1[3] * m2[3],
        m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
        m1[1] * m2[4] + m1[3] * m2[5] + m1[5]
      ];
      const mapRectToNorm = (m, x0, y0, x1, y1) => {
        const pts = [
          [m[0] * x0 + m[2] * y0 + m[4], m[1] * x0 + m[3] * y0 + m[5]],
          [m[0] * x1 + m[2] * y0 + m[4], m[1] * x1 + m[3] * y0 + m[5]],
          [m[0] * x0 + m[2] * y1 + m[4], m[1] * x0 + m[3] * y1 + m[5]],
          [m[0] * x1 + m[2] * y1 + m[4], m[1] * x1 + m[3] * y1 + m[5]]
        ];
        const xs = pts.map(p => (p[0] / pw) * 1000);
        const ys = pts.map(p => (p[1] / ph) * 1000);
        const ymin = Math.max(0, Math.min(1000, Math.min(...ys)));
        const xmin = Math.max(0, Math.min(1000, Math.min(...xs)));
        const ymax = Math.max(0, Math.min(1000, Math.max(...ys)));
        const xmax = Math.max(0, Math.min(1000, Math.max(...xs)));
        return [Math.round(ymin), Math.round(xmin), Math.round(ymax), Math.round(xmax)];
      };
      const pushUniqueBox = (arr, box, minW, minH) => {
        const [y0, x0, y1, x1] = box;
        const w = x1 - x0;
        const h = y1 - y0;
        if (w < minW || h < minH) return;
        if (w > 880 && h > 880) return; // ignore full-page / full-slide template backgrounds & borders
        if ((y1 < 64 && h < 70) || (y0 > 936 && h < 70)) return; // ignore running banner headers/footers
        const dup = arr.some(b => (
          Math.abs(b[0] - y0) <= 6 && Math.abs(b[1] - x0) <= 6
          && Math.abs(b[2] - y1) <= 6 && Math.abs(b[3] - x1) <= 6
        ));
        if (!dup) arr.push(box);
      };

      let ctm = Array.isArray(viewport.transform) && viewport.transform.length === 6
        ? viewport.transform.slice()
        : [1, 0, 0, -1, 0, ph];
      const stack = [];

      for (let i = 0; i < fnArray.length; i++) {
        const fn = fnArray[i];
        const args = argsArray[i];
        if (fn === OPS.save) {
          stack.push(ctm.slice());
        } else if (fn === OPS.restore) {
          if (stack.length > 0) ctm = stack.pop();
        } else if (fn === OPS.transform && Array.isArray(args) && args.length === 6) {
          ctm = mulMat(ctm, args);
        } else if (fn === OPS.paintFormXObjectBegin) {
          stack.push(ctm.slice());
          if (Array.isArray(args?.[0]) && args[0].length === 6) {
            ctm = mulMat(ctm, args[0]);
          }
        } else if (fn === OPS.paintFormXObjectEnd) {
          if (stack.length > 0) ctm = stack.pop();
        } else if (
          fn === OPS.paintImageXObject
          || fn === OPS.paintInlineImageXObject
          || fn === OPS.paintImageMaskXObject
        ) {
          pushUniqueBox(images, mapRectToNorm(ctm, 0, 0, 1, 1), 42, 36);
        } else if (fn === OPS.constructPath && Array.isArray(args?.[2]) && args[2].length === 4) {
          const minMax = args[2];
          if (minMax.every(Number.isFinite)) {
            pushUniqueBox(frames, mapRectToNorm(ctm, minMax[0], minMax[1], minMax[2], minMax[3]), 95, 65);
          }
        }
      }
    } catch (e) {
      // Non-fatal: fallback to text/canvas heuristic crop
    }
    return { images, frames };
  }

  analyzeSourcePage(textContent, pageWidth, pageHeight = 0, textItems = []) {
    const styles = textContent.styles || {};
    let serifCharacters = 0;
    let sansCharacters = 0;

    textContent.items.forEach(item => {
      const length = String(item.str || '').replace(/\s+/g, '').length;
      if (!length) return;
      const family = String(styles[item.fontName]?.fontFamily || item.fontName || '').toLowerCase();
      if (/sans|helvetica|arial|biolinum|roboto|segoe/.test(family)) sansCharacters += length;
      else if (/serif|times|charter|pagella|palatino|georgia|roman|book/.test(family)) serifCharacters += length;
    });

    const lineGroups = new Map();
    textContent.items.forEach(item => {
      const text = String(item.str || '').trim();
      const x = Number(item.transform?.[4]);
      const y = Number(item.transform?.[5]);
      const width = Number(item.width);
      if (!text || !Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(width) || width <= 0) return;
      // Use 4.5pt vertical bucketing so slightly staggered 2-column baselines still align
      const lineKey = Math.round(y / 4.5) * 4.5;
      if (!lineGroups.has(lineKey)) lineGroups.set(lineKey, []);
      lineGroups.get(lineKey).push({ x, end: x + width, characters: text.length });
    });

    let substantialLines = 0;
    let splitLines = 0;
    const mergeGap = pageWidth * 0.025;
    lineGroups.forEach(items => {
      const sorted = items.sort((a, b) => a.x - b.x);
      const merged = [];
      sorted.forEach(item => {
        const previous = merged[merged.length - 1];
        if (previous && item.x - previous.end <= mergeGap) {
          previous.end = Math.max(previous.end, item.end);
          previous.characters += item.characters;
        } else {
          merged.push({ ...item });
        }
      });

      const totalCharacters = merged.reduce((sum, segment) => sum + segment.characters, 0);
      if (totalCharacters < 20) return;
      substantialLines += 1;
      const leftSegment = merged.find(segment => segment.x < pageWidth * 0.22 && segment.characters >= 10);
      const rightSegment = merged.find(segment => segment.x > pageWidth * 0.45 && segment.characters >= 10);
      if (leftSegment && rightSegment && leftSegment.end < rightSegment.x) splitLines += 1;
    });

    // Geometric center-gutter balance (tolerant of vertically staggered 2-column baselines)
    let leftChars = 0;
    let rightChars = 0;
    let crossingChars = 0;
    let lMinY = 1000;
    let lMaxY = 0;
    let rMinY = 1000;
    let rMaxY = 0;
    if (Array.isArray(textItems) && textItems.length > 0) {
      textItems.forEach(item => {
        if (item.rotation === 90 || item.rotation === 270) return;
        const [y0, x0, y1, x1] = item.bbox || [0, 0, 0, 0];
        if (y1 < 68 || y0 > 925) return; // ignore running headers/footers
        const len = String(item.text || '').replace(/\s+/g, '').length;
        if (!len) return;
        if (x1 <= 505 && x0 < 450) {
          leftChars += len;
          lMinY = Math.min(lMinY, y0);
          lMaxY = Math.max(lMaxY, y1);
        } else if (x0 >= 495 && x1 > 550) {
          rightChars += len;
          rMinY = Math.min(rMinY, y0);
          rMaxY = Math.max(rMaxY, y1);
        } else if (x0 < 430 && x1 > 570) {
          crossingChars += len;
        }
      });
    }
    const overlapY = Math.max(0, Math.min(lMaxY, rMaxY) - Math.max(lMinY, rMinY));
    const gutterTwoCol = (
      leftChars >= 300
      && rightChars >= 300
      && overlapY >= 185
      && crossingChars <= Math.min(leftChars, rightChars) * 0.55
    ) || (
        // Short final 2-column pages (e.g. half-height tail page with zero center crossing)
        leftChars >= 220
        && rightChars >= 220
        && overlapY >= 105
        && crossingChars <= Math.min(leftChars, rightChars) * 0.22
      );

    const isSlide = pageHeight > 0 && (pageWidth / pageHeight) >= 1.08;
    const splitRatio = substantialLines ? splitLines / substantialLines : 0;
    const isTwoColumn = !isSlide && (gutterTwoCol || (
      substantialLines >= 8
      && splitLines >= 4
      && splitRatio >= 0.16
    ));

    // Detect Hybrid Journal Cover Page (Full-width Title/Abstract on top + 2-Column Body below, e.g. AI Magazine, Nature, Springer, IEEE)
    let hasHybridCoverTwoCol = false;
    let hybridSplitY = 0;
    // Detect Left-Sidebar Front-Matter Page (Narrow left metadata rail + wide main right column, e.g. Frontiers)
    let hasLeftSidebarFrontMatter = false;

    if (!isSlide && Array.isArray(textItems) && textItems.length > 0) {
      // 1. Check Left-Sidebar Front-Matter first (e.g. Frontiers narrow left metadata rail x <= 332 + wide main right column x >= 335..920)
      {
        let railChars = 0;
        let mainColChars = 0;
        let railCrossChars = 0;
        let railMinY = 1000;
        let railMaxY = 0;
        let mainMinY = 1000;
        let mainMaxY = 0;
        textItems.forEach(item => {
          if (item.rotation === 90 || item.rotation === 270) return;
          const [y0, x0, y1, x1] = item.bbox || [0, 0, 0, 0];
          if (y1 < 110 || y0 > 925) return;
          const len = String(item.text || '').replace(/\s+/g, '').length;
          if (!len) return;
          if (x1 <= 332 && x0 < 230) {
            railChars += len;
            railMinY = Math.min(railMinY, y0);
            railMaxY = Math.max(railMaxY, y1);
          } else if (x0 >= 335 && x1 > 580) {
            mainColChars += len;
            mainMinY = Math.min(mainMinY, y0);
            mainMaxY = Math.max(mainMaxY, y1);
          } else if (x0 < 230 && x1 > 380) {
            railCrossChars += len;
          }
        });
        const railOverlap = Math.max(0, Math.min(railMaxY, mainMaxY) - Math.max(railMinY, mainMinY));
        if (railChars >= 180 && mainColChars >= 550 && railOverlap >= 280 && railCrossChars <= railChars * 0.35 && crossingChars > rightChars) {
          hasLeftSidebarFrontMatter = true;
        }
      }

      // 2. Check Hybrid Journal Cover Page (Full-width Title/Abstract in upper band + balanced 2-column body below, even if splitLines already marked isTwoColumn)
      if (!hasLeftSidebarFrontMatter && crossingChars >= 140) {
        const candidateSplits = [280, 350, 420, 490, 560, 620, 670, 720];
        for (const splitY of candidateSplits) {
          let lowL = 0;
          let lowR = 0;
          let lowCross = 0;
          let topChars = 0;
          let lowLMin = 1000;
          let lowLMax = 0;
          let lowRMin = 1000;
          let lowRMax = 0;
          textItems.forEach(item => {
            if (item.rotation === 90 || item.rotation === 270) return;
            const [y0, x0, y1, x1] = item.bbox || [0, 0, 0, 0];
            if (y1 < 68 || y0 > 925) return;
            const len = String(item.text || '').replace(/\s+/g, '').length;
            if (!len) return;
            if (y1 <= splitY + 20) {
              topChars += len;
              return;
            }
            if (y0 < splitY) return;
            if (x1 <= 505 && x0 < 450) {
              lowL += len;
              lowLMin = Math.min(lowLMin, y0);
              lowLMax = Math.max(lowLMax, y1);
            } else if (x0 >= 495 && x1 > 550) {
              lowR += len;
              lowRMin = Math.min(lowRMin, y0);
              lowRMax = Math.max(lowRMax, y1);
            } else if (x0 < 430 && x1 > 570) {
              lowCross += len;
            }
          });
          const lowOverlap = Math.max(0, Math.min(lowLMax, lowRMax) - Math.max(lowLMin, lowRMin));
          if (
            topChars >= 120
            && lowL >= 180
            && lowR >= 180
            && lowOverlap >= 85
            && lowCross <= Math.min(lowL, lowR) * 0.22
          ) {
            hasHybridCoverTwoCol = true;
            hybridSplitY = splitY;
            break;
          }
        }
      }
    }

    return {
      serifCharacters,
      sansCharacters,
      leftChars,
      rightChars,
      crossingChars,
      overlapY,
      isSlide,
      hasHybridCoverTwoCol,
      hybridSplitY,
      hasLeftSidebarFrontMatter,
      columnCount: (isTwoColumn && !hasLeftSidebarFrontMatter) ? 2 : 1,
      splitLineRatio: isSlide ? 0 : Math.max(splitRatio, gutterTwoCol ? 0.5 : 0)
    };
  }

  extractSourceTextItems(textContent, viewport) {
    const pageWidth = Number(viewport?.width) || 1;
    const pageHeight = Number(viewport?.height) || 1;
    return textContent.items
      .map(item => {
        const text = String(item.str || '').replace(/\s+/g, ' ').trim();
        const transform = item.transform || [];
        const a = Number(transform[0]) || 0;
        const b = Number(transform[1]) || 0;
        const x = Number(transform[4]);
        const baselineY = Number(transform[5]);
        const width = Number(item.width);
        const height = Number(item.height) || Math.hypot(Number(transform[2]) || 0, Number(transform[3]) || 0);
        if (!text || !Number.isFinite(x) || !Number.isFinite(baselineY) || !Number.isFinite(width) || width <= 0) return null;
        const safeHeight = Number.isFinite(height) && height > 0 ? height : 8;

        // Detect vertical / sideways text in PDF (e.g. rotated 90° CCW or 90° CW tables/figures)
        const isVertical = Math.abs(b) > Math.abs(a) * 1.35;
        let ymin;
        let xmin;
        let ymax;
        let xmax;
        let rotation = 0;

        if (isVertical && b > 0) {
          // Rotated 90° CCW on page (reads bottom-to-top) -> needs +90° CW rotation to be upright
          rotation = 90;
          ymin = Math.max(0, Math.min(1000, ((pageHeight - (baselineY + width)) / pageHeight) * 1000));
          ymax = Math.max(0, Math.min(1000, ((pageHeight - baselineY) / pageHeight) * 1000));
          xmin = Math.max(0, Math.min(1000, ((x - safeHeight) / pageWidth) * 1000));
          xmax = Math.max(0, Math.min(1000, ((x + safeHeight * 0.4) / pageWidth) * 1000));
        } else if (isVertical && b < 0) {
          // Rotated 90° CW on page (reads top-to-bottom) -> needs 270° CW (-90°) rotation to be upright
          rotation = 270;
          ymin = Math.max(0, Math.min(1000, ((pageHeight - baselineY) / pageHeight) * 1000));
          ymax = Math.max(0, Math.min(1000, ((pageHeight - (baselineY - width)) / pageHeight) * 1000));
          xmin = Math.max(0, Math.min(1000, ((x - safeHeight * 0.4) / pageWidth) * 1000));
          xmax = Math.max(0, Math.min(1000, ((x + safeHeight) / pageWidth) * 1000));
        } else {
          ymin = Math.max(0, Math.min(1000, ((pageHeight - baselineY - safeHeight) / pageHeight) * 1000));
          xmin = Math.max(0, Math.min(1000, (x / pageWidth) * 1000));
          ymax = Math.max(0, Math.min(1000, ((pageHeight - baselineY) / pageHeight) * 1000));
          xmax = Math.max(0, Math.min(1000, ((x + width) / pageWidth) * 1000));
        }

        return {
          text,
          bbox: [Math.min(ymin, ymax), Math.min(xmin, xmax), Math.max(ymin, ymax), Math.max(xmin, xmax)],
          rotation,
          hasEOL: Boolean(item.hasEOL)
        };
      })
      .filter(Boolean);
  }

  buildGeometricReadingOrderText(textItems, columnCount = 1) {
    if (!Array.isArray(textItems) || textItems.length === 0) {
      return { fullText: '', leftColText: '', rightColText: '' };
    }
    const sortGroup = group => [...group].sort((a, b) => {
      const ay = (a.bbox[0] + a.bbox[2]) / 2;
      const by = (b.bbox[0] + b.bbox[2]) / 2;
      if (Math.abs(ay - by) > 4.5) return ay - by;
      return a.bbox[1] - b.bbox[1];
    });
    const joinGroup = group => sortGroup(group)
      .map(item => String(item.text || '').trim())
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (columnCount === 2) {
      const topSpanning = [];
      const leftCol = [];
      const rightCol = [];
      textItems.forEach(item => {
        if (item.rotation === 90 || item.rotation === 270) return;
        const [, x0, y1, x1] = item.bbox || [0, 0, 0, 0];
        const cx = (x0 + x1) / 2;
        if ((x0 < 380 && x1 > 620) || (y1 < 220 && (x1 - x0) > 480)) {
          topSpanning.push(item);
        } else if (cx < 500) {
          leftCol.push(item);
        } else {
          rightCol.push(item);
        }
      });
      const topText = joinGroup(topSpanning);
      const leftColText = joinGroup(leftCol);
      const rightColText = joinGroup(rightCol);
      const fullText = [topText, leftColText, rightColText].filter(Boolean).join(' ').trim();
      return { fullText, leftColText, rightColText };
    }

    const fullText = joinGroup(textItems);
    return { fullText, leftColText: '', rightColText: '' };
  }

  resolveFigureCropAndRotation(pageNum, rawBbox, explicitRotate = 0) {
    if (!Array.isArray(rawBbox) || rawBbox.length !== 4) {
      return { bbox: rawBbox, rotation: explicitRotate || 0, autoRotated: false };
    }
    const profile = this.getSourcePageProfile(pageNum);
    const items = Array.isArray(profile?.textItems) ? profile.textItems : [];
    if (items.length === 0) {
      return { bbox: rawBbox, rotation: explicitRotate || 0, autoRotated: false };
    }

    const [rawYMin, rawXMin, rawYMax, rawXMax] = rawBbox;
    const overlapsBbox = item => {
      const [iy0, ix0, iy1, ix1] = item.bbox;
      const cy = (iy0 + iy1) / 2;
      const cx = (ix0 + ix1) / 2;
      return cy >= rawYMin - 45 && cy <= rawYMax + 45 && cx >= rawXMin - 45 && cx <= rawXMax + 45;
    };

    const inBoxItems = items.filter(overlapsBbox);
    let rotatedCluster = inBoxItems.filter(item => item.rotation === 90 || item.rotation === 270);
    let rotatedChars = rotatedCluster.reduce((sum, item) => sum + item.text.length, 0);

    // CRITICAL FIX: Always expand rotatedCluster across the full vertical span of the same X-band on this page!
    // Even if rawBbox only covered half of a sideways table (e.g. y=410..890 instead of y=60..890),
    // expanding to all rotated items in the same X-band guarantees the upper/right columns are never cut off.
    const allPageRotated = items.filter(item => item.rotation === 90 || item.rotation === 270);
    const allPageRotatedChars = allPageRotated.reduce((sum, item) => sum + item.text.length, 0);
    if (allPageRotatedChars >= 40 && (rotatedChars >= 10 || explicitRotate === 90 || explicitRotate === 270)) {
      const seedItems = rotatedCluster.length > 0 ? rotatedCluster : allPageRotated;
      const seedXMin = Math.min(...seedItems.map(i => i.bbox[1]));
      const seedXMax = Math.max(...seedItems.map(i => i.bbox[3]));
      const bandRotated = allPageRotated.filter(i => (
        i.bbox[3] >= seedXMin - 180 && i.bbox[1] <= seedXMax + 180
      ));
      if (bandRotated.length >= rotatedCluster.length) {
        rotatedCluster = bandRotated;
        rotatedChars = rotatedCluster.reduce((sum, item) => sum + item.text.length, 0);
      }
    }

    if (rotatedCluster.length >= 3 && rotatedChars >= 25) {
      const rotYMin = Math.min(...rotatedCluster.map(i => i.bbox[0]));
      const rotXMin = Math.min(...rotatedCluster.map(i => i.bbox[1]));
      const rotYMax = Math.max(...rotatedCluster.map(i => i.bbox[2]));
      const rotXMax = Math.max(...rotatedCluster.map(i => i.bbox[3]));

      // Exclude normal horizontal body-text columns to the left or right of the sideways figure/table
      const horizontalProse = items.filter(i => i.rotation === 0 && i.text.length >= 16);
      const rightColumnProse = horizontalProse.filter(i => (
        i.bbox[1] >= rotXMax - 6
        && i.bbox[2] >= rotYMin - 20
        && i.bbox[0] <= rotYMax + 20
      ));
      const leftColumnProse = horizontalProse.filter(i => (
        i.bbox[3] <= rotXMin + 6
        && i.bbox[2] >= rotYMin - 20
        && i.bbox[0] <= rotYMax + 20
      ));
      // Only consider horizontal prose above/below if it is clearly outside [rotYMin, rotYMax]
      const topProse = horizontalProse.filter(i => (
        i.bbox[2] <= rotYMin - 2
        && i.bbox[3] >= rotXMin
        && i.bbox[1] <= rotXMax
        && !/^(table|figure|bảng|hình)\b/i.test(i.text)
      ));
      const bottomProse = horizontalProse.filter(i => (
        i.bbox[0] >= rotYMax + 2
        && i.bbox[3] >= rotXMin
        && i.bbox[1] <= rotXMax
        && !/^(table|figure|bảng|hình|note|this table)\b/i.test(i.text)
      ));

      let refinedXMin = Math.max(0, rotXMin - 24);
      let refinedXMax = Math.min(1000, rotXMax + 24);
      let refinedYMin = Math.max(0, rotYMin - 22);
      let refinedYMax = Math.min(1000, rotYMax + 22);

      if (rightColumnProse.length > 0) {
        const minRightX = Math.min(...rightColumnProse.map(i => i.bbox[1]));
        refinedXMax = Math.min(refinedXMax, Math.max(rotXMax + 10, minRightX - 10));
      }
      if (leftColumnProse.length > 0) {
        const maxLeftX = Math.max(...leftColumnProse.map(i => i.bbox[3]));
        refinedXMin = Math.max(refinedXMin, Math.min(rotXMin - 10, maxLeftX + 10));
      }
      if (topProse.length > 0) {
        const maxTopY = Math.max(...topProse.map(i => i.bbox[2]));
        refinedYMin = Math.max(refinedYMin, Math.min(rotYMin - 10, maxTopY + 6));
      }
      if (bottomProse.length > 0) {
        const minBottomY = Math.min(...bottomProse.map(i => i.bbox[0]));
        refinedYMax = Math.min(refinedYMax, Math.max(rotYMax + 10, minBottomY - 6));
      }

      // Never allow refinedYMin/refinedYMax/refinedXMin/refinedXMax to clip inside rotCluster bounds
      refinedYMin = Math.min(refinedYMin, Math.max(0, rotYMin - 10));
      refinedYMax = Math.max(refinedYMax, Math.min(1000, rotYMax + 10));
      refinedXMin = Math.min(refinedXMin, Math.max(0, rotXMin - 10));
      refinedXMax = Math.max(refinedXMax, Math.min(1000, rotXMax + 10));

      const chars90 = rotatedCluster
        .filter(i => i.rotation === 90)
        .reduce((sum, i) => sum + i.text.length, 0);
      const chars270 = rotatedCluster
        .filter(i => i.rotation === 270)
        .reduce((sum, i) => sum + i.text.length, 0);
      const autoRotation = chars90 >= chars270 ? 90 : 270;

      return {
        bbox: [
          Math.round(refinedYMin),
          Math.round(refinedXMin),
          Math.round(refinedYMax),
          Math.round(refinedXMax)
        ],
        rotation: explicitRotate || autoRotation,
        autoRotated: true
      };
    }

    return this.refineUprightFigureBbox(pageNum, rawBbox, explicitRotate);
  }

  refineUprightFigureBbox(pageNum, rawBbox, explicitRotate = 0) {
    if (!Array.isArray(rawBbox) || rawBbox.length !== 4) {
      return { bbox: rawBbox, rotation: explicitRotate || 0, autoRotated: false };
    }
    const profile = this.getSourcePageProfile(pageNum);
    const items = Array.isArray(profile?.textItems) ? profile.textItems : [];
    const mediaBoxes = profile?.mediaBoxes || { images: [], frames: [] };
    let [ymin, xmin, ymax, xmax] = rawBbox.map(Number);
    const rawArea = Math.max(1, (ymax - ymin) * (xmax - xmin));

    const getInterArea = (a, b) => {
      const iy = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]));
      const ix = Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
      return iy * ix;
    };

    // 1. Snap to embedded PDF raster image box(es) when present (protecting multi-part composite illustrations on Slides!)
    let snappedRaster = false;
    const isSlidePage = Boolean(profile?.isSlide);
    const candidateImages = (mediaBoxes.images || []).filter(img => {
      const imgArea = Math.max(1, (img[2] - img[0]) * (img[3] - img[1]));
      const cy = (img[0] + img[2]) / 2;
      const cx = (img[1] + img[3]) / 2;
      const centerInside = cy >= ymin - 55 && cy <= ymax + 55 && cx >= xmin - 55 && cx <= xmax + 55;
      const inter = getInterArea([ymin - 25, xmin - 25, ymax + 25, xmax + 25], img);
      return centerInside || (inter / Math.min(rawArea, imgArea) >= 0.32);
    });

    if (isSlidePage && candidateImages.length > 0) {
      let uY0 = Math.min(...candidateImages.map(b => b[0]));
      let uX0 = Math.min(...candidateImages.map(b => b[1]));
      let uY1 = Math.max(...candidateImages.map(b => b[2]));
      let uX1 = Math.max(...candidateImages.map(b => b[3]));
      const unionArea = Math.max(1, (uY1 - uY0) * (uX1 - uX0));

      // On slides, if multiple sub-images form a composite diagram (e.g. Orange -> Gears -> Juice, or 7 mini plots)
      // or rawBbox includes overlaid text labels (e.g. RAM cell numbers 0, 1, 2 or Input/Algorithm/Output),
      // expand union to preserve short non-bullet labels inside rawBbox without capturing slide title or footer!
      const isCompositeOrLabeled = candidateImages.length >= 2 || unionArea < rawArea * 0.55;
      if (isCompositeOrLabeled) {
        uY0 = Math.min(uY0, Math.max(140, ymin));
        uX0 = Math.min(uX0, xmin);
        uY1 = Math.max(uY1, Math.min(880, ymax));
        uX1 = Math.max(uX1, xmax);
      } else {
        // Group slide text into horizontal lines so left-column bullet prose lines never pull uX0 leftward
        const sortedSlideItems = [...items]
          .filter(it => it.bbox)
          .sort((a, b) => (Math.round(a.bbox[0] / 8) - Math.round(b.bbox[0] / 8)) || (a.bbox[1] - b.bbox[1]));
        const slideLines = [];
        sortedSlideItems.forEach(it => {
          const cy = (it.bbox[0] + it.bbox[2]) / 2;
          const matchLine = slideLines.find(ln => (
            Math.abs(cy - (ln.bbox[0] + ln.bbox[2]) / 2) <= 10 && it.bbox[1] <= ln.bbox[3] + 38
          ));
          if (matchLine) {
            matchLine.items.push(it);
            matchLine.bbox = [
              Math.min(matchLine.bbox[0], it.bbox[0]),
              Math.min(matchLine.bbox[1], it.bbox[1]),
              Math.max(matchLine.bbox[2], it.bbox[2]),
              Math.max(matchLine.bbox[3], it.bbox[3])
            ];
          } else {
            slideLines.push({ bbox: [...it.bbox], items: [it] });
          }
        });

        slideLines.forEach(ln => {
          if (ln.bbox[1] < uX0 - 55) return; // skip left-column bullet lines
          ln.items.forEach(item => {
            const [iy0, ix0, iy1, ix1] = item.bbox;
            const t = (item.text || '').trim();
            if (!t || t.length > 26 || iy1 < 145 || iy0 >= 880) return;
            if (/^[•●▪▸◦]/.test(t) || /^(?:©|copyright)\b/i.test(t)) return;
            if (iy1 >= uY0 - 24 && iy0 <= uY1 + 36 && ix0 >= uX0 - 48 && ix1 <= uX1 + 36) {
              uY0 = Math.min(uY0, iy0);
              uX0 = Math.min(uX0, ix0);
              uY1 = Math.max(uY1, iy1);
              uX1 = Math.max(uX1, ix1);
            }
          });
        });
      }

      // Strip slide bottom copyright/page-number footer (y >= 885)
      const slideFooterItems = items.filter(it => it.bbox && it.bbox[0] >= 882 && (it.text || '').trim().length > 0);
      if (slideFooterItems.length > 0) {
        const footerTop = Math.min(...slideFooterItems.map(it => it.bbox[0]));
        uY1 = Math.min(uY1, footerTop - 6);
      }

      ymin = Math.max(0, Math.round(uY0 - 4));
      xmin = Math.max(0, Math.round(uX0 - 4));
      ymax = Math.min(1000, Math.round(uY1 + 4));
      xmax = Math.min(1000, Math.round(uX1 + 4));
      snappedRaster = true;
    } else if (candidateImages.length > 0) {
      let uY0 = Math.min(...candidateImages.map(b => b[0]));
      let uX0 = Math.min(...candidateImages.map(b => b[1]));
      let uY1 = Math.max(...candidateImages.map(b => b[2]));
      let uX1 = Math.max(...candidateImages.map(b => b[3]));

      // Re-attach short non-caption external axis/legend labels sitting right outside a small heatmap/chart image
      const extLabels = items.filter(item => {
        const [iy0, ix0, iy1, ix1] = item.bbox || [0, 0, 0, 0];
        const t = (item.text || '').trim();
        if (!t || t.length > 42 || iy1 < 68 || iy0 > 925) return false;
        if (/^(?:figure|fig\.?|hình|table|bảng|gao and zhang|doi:|10\.\d{4})/i.test(t)) return false;
        const nearUnion = iy0 >= Math.max(68, ymin - 10) && iy1 <= Math.min(925, ymax + 10)
          && ix0 >= xmin - 10 && ix1 <= xmax + 10
          && (iy1 >= uY0 - 28 && iy0 <= uY1 + 28 && ix1 >= uX0 - 45 && ix0 <= uX1 + 45);
        const outsideUnion = iy0 < uY0 || iy1 > uY1 || ix0 < uX0 || ix1 > uX1;
        return nearUnion && outsideUnion;
      });
      if (extLabels.length > 0 && extLabels.length <= 24) {
        extLabels.forEach(item => {
          uY0 = Math.min(uY0, item.bbox[0]);
          uX0 = Math.min(uX0, item.bbox[1]);
          uY1 = Math.max(uY1, item.bbox[2]);
          uX1 = Math.max(uX1, item.bbox[3]);
        });
      }

      ymin = Math.max(0, Math.round(uY0 - 4));
      xmin = Math.max(0, Math.round(uX0 - 4));
      ymax = Math.min(1000, Math.round(uY1 + 4));
      xmax = Math.min(1000, Math.round(uX1 + 4));
      snappedRaster = true;
    } else if ((mediaBoxes.frames || []).length > 0) {
      // 2. For pure vector figures, tighten to enclosing vector frame if smaller & well-aligned
      const matchingFrames = (mediaBoxes.frames || []).filter(fr => {
        const frArea = Math.max(1, (fr[2] - fr[0]) * (fr[3] - fr[1]));
        const inter = getInterArea(rawBbox, fr);
        return inter / Math.min(rawArea, frArea) >= 0.52 && frArea <= rawArea * 1.45;
      });
      if (matchingFrames.length > 0) {
        matchingFrames.sort((a, b) => {
          const areaA = (a[2] - a[0]) * (a[3] - a[1]);
          const areaB = (b[2] - b[0]) * (b[3] - b[1]);
          return areaA - areaB;
        });
        const best = matchingFrames[0];
        ymin = Math.max(0, Math.round(best[0] - 3));
        xmin = Math.max(0, Math.round(best[1] - 3));
        ymax = Math.min(1000, Math.round(best[2] + 3));
        xmax = Math.min(1000, Math.round(best[3] + 3));
      }
    }

    // 3. Always strip top running headers (e.g. "Gao and Zhang", DOI banners) and bottom running footers
    const headerItems = items.filter(it => it.bbox && it.bbox[2] <= 66 && (it.text || '').trim().length > 0);
    if (headerItems.length > 0) {
      const headerBottom = Math.max(...headerItems.map(it => it.bbox[2]));
      const belowHeader = items.filter(it => it.bbox && it.bbox[0] > headerBottom + 8);
      if (belowHeader.length > 0 && ymin <= headerBottom + 12) {
        ymin = Math.max(ymin, Math.round(headerBottom + 6));
      }
    }
    const footerItems = items.filter(it => it.bbox && it.bbox[0] >= 928 && (it.text || '').trim().length > 0);
    if (footerItems.length > 0) {
      const footerTop = Math.min(...footerItems.map(it => it.bbox[0]));
      if (ymax >= footerTop - 12) {
        ymax = Math.min(ymax, Math.round(footerTop - 6));
      }
    }

    // 4. Exclude Figure caption text lines ("FIGURE 1 ...", "Fig. 2 ...") so captions are never sliced in half
    const captionHeaderRegex = /^(?:figure|fig\.?|hình|chart|scheme|plate|sơ đồ)\s*\d+\b/i;
    const overlappingCaptions = items.filter(it => {
      if (!it.bbox) return false;
      const [iy0, ix0, iy1, ix1] = it.bbox;
      const t = (it.text || '').trim();
      return captionHeaderRegex.test(t)
        && ix1 >= xmin - 50 && ix0 <= xmax + 50
        && iy0 >= ymin - 25 && iy1 <= ymax + 45;
    });
    if (overlappingCaptions.length > 0) {
      const capHead = overlappingCaptions[0];
      const capMidY = (capHead.bbox[0] + capHead.bbox[2]) / 2;
      const boxMidY = (ymin + ymax) / 2;
      if (capMidY >= boxMidY) {
        ymax = Math.min(ymax, Math.round(capHead.bbox[0] - 4));
      } else {
        // Walk down consecutive caption lines to clip below the whole top caption
        let capEndY = capHead.bbox[2];
        const sortedAfter = items
          .filter(it => it.bbox && it.bbox[0] >= capHead.bbox[0] && it.bbox[0] <= capEndY + 120 && it.bbox[1] <= xmax + 40 && it.bbox[3] >= xmin - 40)
          .sort((a, b) => a.bbox[0] - b.bbox[0]);
        for (const line of sortedAfter) {
          if (line.bbox[0] <= capEndY + 14) {
            capEndY = Math.max(capEndY, line.bbox[2]);
          } else {
            break;
          }
        }
        ymin = Math.max(ymin, Math.round(capEndY + 4));
      }
    }

    // Sanity guard so refinement never collapses a valid box
    if (ymax - ymin < 45 || xmax - xmin < 45) {
      return { bbox: rawBbox, rotation: explicitRotate || 0, autoRotated: false };
    }

    return {
      bbox: [ymin, xmin, ymax, xmax],
      rotation: explicitRotate || 0,
      autoRotated: false,
      snappedRaster
    };
  }

  applySourceDocumentProfile() {
    const firstPageLandscape = Boolean(this.sourcePageProfiles[0]?.isSlide);
    const slidePagesCount = this.sourcePageProfiles.filter(profile => profile.isSlide).length;
    this.isSlideDocument = this.sourcePageProfiles.length > 0
      && firstPageLandscape
      && (slidePagesCount / this.sourcePageProfiles.length) >= 0.55;
    document.body.classList.toggle('is-slide-deck', Boolean(this.isSlideDocument));

    // In a portrait academic paper, an isolated landscape page (e.g. rotated wide Table 1 on pages 3–5)
    // is a full-width landscape table/figure page — NOT a presentation slide!
    if (!this.isSlideDocument) {
      this.sourcePageProfiles.forEach(profile => {
        if (profile.isSlide) {
          profile.isSlide = false;
          profile.isLandscapeTablePage = true;
          profile.columnCount = 1;
        }
      });
    }

    const bodyPages = this.sourcePageProfiles.filter(profile => (
      profile.pageNum >= 2
      && !profile.isLandscapeTablePage
      && profile.characterCount >= 450
    ));
    const detectedTwoColCount = bodyPages.filter(profile => profile.columnCount === 2).length;
    const isMajorityTwoCol = !this.isSlideDocument && bodyPages.length >= 2 && (detectedTwoColCount / bodyPages.length) >= 0.45;
    if (isMajorityTwoCol) {
      this.sourcePageProfiles.forEach(profile => {
        if (profile.pageNum >= 2 && !profile.isLandscapeTablePage && profile.columnCount !== 2) {
          const looksPureOneCol = (profile.crossingChars || 0) > (profile.leftChars || 0) + (profile.rightChars || 0);
          const hasDualMass = (profile.leftChars || 0) >= 240 && (profile.rightChars || 0) >= 240;
          if (!looksPureOneCol && (hasDualMass || profile.characterCount >= 700)) {
            profile.columnCount = 2;
            const geoText = this.buildGeometricReadingOrderText(profile.textItems || [], 2);
            if (geoText.fullText) {
              profile.leftColText = geoText.leftColText || '';
              profile.rightColText = geoText.rightColText || '';
              profile.text = geoText.fullText;
            }
            const wrapper = this.pdfPagesRenderContainer?.querySelector(`.pdf-page-wrapper[data-page-num="${profile.pageNum}"]`);
            if (wrapper) wrapper.dataset.columnCount = '2';
          }
        }
      });
    }

    const serifCharacters = this.sourcePageProfiles.reduce((sum, profile) => sum + (profile.serifCharacters || 0), 0);
    const sansCharacters = this.sourcePageProfiles.reduce((sum, profile) => sum + (profile.sansCharacters || 0), 0);
    const textHeavyPages = this.sourcePageProfiles.filter(profile => profile.characterCount >= 500);
    const twoColumnPages = textHeavyPages.filter(profile => profile.columnCount === 2).length;
    const sourceSample = this.sourcePageProfiles.map(profile => profile.text).join(' ');
    const academicSignals = [
      /\babstract\b/i,
      /\breferences\b/i,
      /\bdoi\s*:/i,
      /\bfigure\s+\d+/i,
      /\bet\s+al\.?\b/i
    ].filter(pattern => pattern.test(sourceSample)).length;
    const looksAcademic = (textHeavyPages.length > 0 && twoColumnPages / textHeavyPages.length >= 0.3)
      || academicSignals >= 2;
    const fontMetadataCharacters = serifCharacters + sansCharacters;
    this.sourceTypography = fontMetadataCharacters > 0
      ? serifCharacters >= sansCharacters ? 'serif' : 'sans'
      : looksAcademic ? 'serif' : 'sans';

    if (fontMetadataCharacters > 0) {
      const serifPercent = Math.round((serifCharacters / fontMetadataCharacters) * 100);
      const sansPercent = 100 - serifPercent;
      this.sourceTypographySummary = Math.abs(serifPercent - sansPercent) < 18
        ? `PDF dùng font hỗn hợp: có chân ${serifPercent}%, không chân ${sansPercent}%. Tự nhận diện theo nhóm chiếm ưu thế.`
        : `Bản gốc được nhận diện là ${this.getTypographyLabel(this.sourceTypography)} (có chân ${serifPercent}%, không chân ${sansPercent}%).`;
    } else {
      this.sourceTypographySummary = `PDF không cung cấp tên font để đọc; nhận diện ${this.getTypographyLabel(this.sourceTypography)} dựa trên đặc điểm tài liệu.`;
    }

    this.applyTranslationTypography();
  }

  getTypographyLabel(type) {
    return type === 'serif' ? 'có chân (serif)' : 'không chân (sans-serif)';
  }

  isValidCustomFontFamily(fontFamily) {
    return /^[\p{L}\p{N} _-]{1,64}$/u.test(String(fontFamily || '').trim());
  }

  resolveTranslationFont(preference = this.fontPreference) {
    if (preference === 'custom') {
      const fontFamily = String(this.customFontFamilyInput?.value ?? this.customFontFamily).trim();
      if (this.isValidCustomFontFamily(fontFamily)) {
        const type = this.sourceTypography || 'serif';
        const fallback = type === 'serif' ? 'serif' : 'sans-serif';
        return {
          label: fontFamily,
          type,
          css: `${JSON.stringify(fontFamily)}, ${fallback}`,
          docx: fontFamily
        };
      }
      preference = 'auto';
    }

    if (preference === 'auto') {
      const type = this.sourceTypography || 'serif';
      return TRANSLATION_FONT_PRESETS[type === 'serif' ? 'georgia' : 'inter'];
    }

    return TRANSLATION_FONT_PRESETS[preference] || TRANSLATION_FONT_PRESETS['georgia'];
  }

  resolveActiveTypographyRoles(unifiedPref = this.fontPreference) {
    if (this.typographyMode === 'split') {
      const heading = TRANSLATION_FONT_PRESETS[this.headingFont] || TRANSLATION_FONT_PRESETS.inter;
      const body = TRANSLATION_FONT_PRESETS[this.bodyFont] || TRANSLATION_FONT_PRESETS.georgia;
      const caption = TRANSLATION_FONT_PRESETS[this.captionFont] || TRANSLATION_FONT_PRESETS.georgia;
      return {
        mode: 'split',
        heading,
        body,
        caption,
        captionItalic: Boolean(this.captionItalic),
        summaryLabel: `Heading ${heading.label} + Body ${body.label}`
      };
    }
    const unified = this.resolveTranslationFont(unifiedPref);
    return {
      mode: 'unified',
      heading: unified,
      body: unified,
      caption: unified,
      captionItalic: Boolean(this.captionItalic),
      summaryLabel: `${unified.label} (Toàn bộ tài liệu)`
    };
  }

  resetTypographyToDefaults() {
    this.typographyMode = DEFAULT_TYPOGRAPHY_CONFIG.typographyMode;
    this.headingFont = DEFAULT_TYPOGRAPHY_CONFIG.headingFont;
    this.bodyFont = DEFAULT_TYPOGRAPHY_CONFIG.bodyFont;
    this.captionFont = DEFAULT_TYPOGRAPHY_CONFIG.captionFont;
    this.captionItalic = DEFAULT_TYPOGRAPHY_CONFIG.captionItalic;
    this.h1Size = DEFAULT_TYPOGRAPHY_CONFIG.h1Size;
    this.h2Size = DEFAULT_TYPOGRAPHY_CONFIG.h2Size;
    this.h3Size = DEFAULT_TYPOGRAPHY_CONFIG.h3Size;
    this.fontSize = DEFAULT_TYPOGRAPHY_CONFIG.bodySize;
    this.captionSize = DEFAULT_TYPOGRAPHY_CONFIG.captionSize;
    this.persistTypographySettings();
    this.syncTypographyInputsFromState();
    this.applyTranslationTypography();
    this.showToast('✨ Đã khôi phục bộ font khuyên dùng (Heading Inter + Body Georgia + Mô tả hình chữ nghiêng)!', 'success');
  }

  applyTranslationTypography(preference = this.fontPreference) {
    const roles = this.resolveActiveTypographyRoles(preference);
    this.documentTypography = roles.body.type;
    this.documentFontFamily = roles.body.css;

    const captionStyle = roles.captionItalic ? 'italic' : 'normal';
    // Direct 0.72 pt-per-px scaling so changing size on web preview scales the PDF print output 1:1
    const printH1Pt = +(this.h1Size * 0.72).toFixed(2);
    const printH2Pt = +(this.h2Size * 0.72).toFixed(2);
    const printH3Pt = +(this.h3Size * 0.72).toFixed(2);
    const printBodyPt = +(this.fontSize * 0.72).toFixed(2);
    const printCaptionPt = +(this.captionSize * 0.72).toFixed(2);
    const printTablePt = +(printBodyPt * 0.82).toFixed(2);
    const printRefPt = +(printBodyPt * 0.78).toFixed(2);
    const printAbstractPt = +(printBodyPt * 0.94).toFixed(2);
    const printAuthorPt = +(printBodyPt * 0.88).toFixed(2);
    const printMetaPt = +(printBodyPt * 0.76).toFixed(2);

    const targets = [document.documentElement, this.translatedContent].filter(Boolean);
    targets.forEach(el => {
      el.style.setProperty('--translation-font-family', roles.body.css);
      el.style.setProperty('--heading-font-family', roles.heading.css);
      el.style.setProperty('--body-font-family', roles.body.css);
      el.style.setProperty('--caption-font-family', roles.caption.css);
      el.style.setProperty('--caption-font-style', captionStyle);
      el.style.setProperty('--h1-font-size', `${this.h1Size}px`);
      el.style.setProperty('--h2-font-size', `${this.h2Size}px`);
      el.style.setProperty('--h3-font-size', `${this.h3Size}px`);
      el.style.setProperty('--reader-font-size', `${this.fontSize}px`);
      el.style.setProperty('--caption-font-size', `${this.captionSize}px`);
      el.style.setProperty('--print-h1-size', `${printH1Pt}pt`);
      el.style.setProperty('--print-h2-size', `${printH2Pt}pt`);
      el.style.setProperty('--print-h3-size', `${printH3Pt}pt`);
      el.style.setProperty('--print-body-size', `${printBodyPt}pt`);
      el.style.setProperty('--print-caption-size', `${printCaptionPt}pt`);
      el.style.setProperty('--print-table-size', `${printTablePt}pt`);
      el.style.setProperty('--print-ref-size', `${printRefPt}pt`);
      el.style.setProperty('--print-abstract-size', `${printAbstractPt}pt`);
      el.style.setProperty('--print-author-size', `${printAuthorPt}pt`);
      el.style.setProperty('--print-meta-size', `${printMetaPt}pt`);
    });

    if (this.translatedContent) {
      this.translatedContent.classList.toggle('source-type-serif', roles.body.type === 'serif');
      this.translatedContent.classList.toggle('source-type-sans', roles.body.type === 'sans');
      this.translatedContent.dataset.sourceTypography = this.sourceTypography || 'pending';
      this.translatedContent.dataset.translationFont = roles.summaryLabel;
    }

    this.syncTypographyInputsFromState();

    if (this.fontDetectionStatus) {
      const sourceStatus = this.sourceTypographySummary
        || (this.currentFile ? 'Đang phân tích font trong PDF...' : 'Tải PDF lên để tự nhận diện kiểu chữ của bản gốc.');
      const selectionStatus = `Đang áp dụng: ${roles.summaryLabel}.`;
      this.fontDetectionStatus.textContent = `${sourceStatus} ${selectionStatus}`;
    }
  }

  updateCustomFontFamilyVisibility() {
    if (this.customFontFamilyRow) {
      this.customFontFamilyRow.style.display = this.pendingFontPreference === 'custom' ? 'flex' : 'none';
    }
  }

  async changeZoom(delta) {
    const newZoom = Math.round(Math.max(0.5, Math.min(2.5, this.zoomScale + delta)) * 100) / 100;
    if (newZoom !== this.zoomScale) {
      const savedPage = this.currentPdfPage || 1;
      this.zoomScale = newZoom;
      localStorage.setItem('layouttrans_zoom_scale', String(this.zoomScale));
      if (this.pdfZoomLevel) {
        this.pdfZoomLevel.textContent = `${Math.round(this.zoomScale * 100)}%`;
      }
      if (this.pdfDoc) {
        // Apply immediate visual width scale while crisp canvas re-renders
        this.pdfPagesRenderContainer?.querySelectorAll('.pdf-page-wrapper').forEach(w => {
          w.style.maxWidth = this.zoomScale <= 1 ? '100%' : 'none';
        });
        this.refitPdfPagesWidth();
        await this.renderPdfPages();
        this.jumpToPdfPage(savedPage);
      } else if (this.pdfPagesRenderContainer) {
        this.pdfPagesRenderContainer.style.transform = `scale(${this.zoomScale})`;
        this.pdfPagesRenderContainer.style.transformOrigin = 'top center';
      }
    }
  }

  changeFontSize(delta) {
    const nextBody = Math.max(12, Math.min(28, this.fontSize + delta));
    const actualDelta = nextBody - this.fontSize;
    if (actualDelta === 0) return;

    this.fontSize = nextBody;
    this.h1Size = Math.max(18, Math.min(44, this.h1Size + Math.round(actualDelta * 1.5)));
    this.h2Size = Math.max(15, Math.min(36, this.h2Size + Math.round(actualDelta * 1.25)));
    this.h3Size = Math.max(13, Math.min(30, this.h3Size + actualDelta));
    this.captionSize = Math.max(11, Math.min(22, this.captionSize + actualDelta));

    this.persistTypographySettings();
    this.syncTypographyInputsFromState();
    this.applyTranslationTypography();
    const printPt = +(this.fontSize * 0.72).toFixed(1);
    this.showToast(`Đã lưu cỡ chữ đồng bộ Web & PDF: Body ${this.fontSize}px (PDF ${printPt}pt) • H1 ${this.h1Size}px`, 'info');
  }

  // ==================== Gemini Translation Engine ====================

  async startTranslationProcess() {
    if (!this.apiKey) {
      this.openSettings();
      this.showToast('Vui lòng nhập Gemini API Key để tiếp tục!', 'warning');
      return;
    }

    if (!this.currentFile) {
      this.showToast('Vui lòng tải lên tài liệu PDF trước!', 'warning');
      return;
    }

    const runId = ++this.translationRunId;
    this.isTranslating = true;
    this.isPaused = false;
    this.startTranslateBtn.style.display = 'none';
    this.pauseTranslateBtn.style.display = 'inline-flex';
    this.pauseTranslateBtn.innerHTML = '<span>Tạm dừng</span>';
    this.pauseTranslateBtn.className = 'btn btn-warning';
    this.progressSection.style.display = 'flex';

    // Clear empty state in right pane if first time
    const emptyPlaceholder = this.translatedContent.querySelector('.empty-state-placeholder');
    if (emptyPlaceholder) {
      emptyPlaceholder.remove();
    }

    let queueStopReason = '';

    // Process chunks sequentially. Page-local QA failures are recorded and the queue continues.
    for (let i = 0; i < this.chunks.length; i++) {
      if (!this.isTranslationRunActive(runId)) return;
      if (this.isPaused) {
        this.progressText.textContent = `Đang tạm dừng tại phần ${i + 1}/${this.chunks.length}`;
        break;
      }

      const chunk = this.chunks[i];
      if (chunk.status === 'completed') continue;

      chunk.status = 'processing';
      chunk.translatedHtml = '';
      chunk.qa = null;
      chunk.error = null;
      chunk.failureKind = null;
      this.currentChunkIndex = i;
      this.updateProgressUI();

      try {
        await this.processChunkWithAutoRetry(chunk, runId);
        if (!this.isTranslationRunActive(runId)) return;
        chunk.status = 'completed';
        chunk.failureKind = null;
        this.updateProgressUI();
      } catch (err) {
        if (!this.isTranslationRunCurrent(runId)) return;
        if (err.name === 'AbortError' && (this.isPaused || !this.isTranslating)) {
          console.log('Quá trình dịch đã được tạm dừng bởi người dùng.');
          break;
        }
        console.error(`Lỗi dịch chunk ${chunk.id}:`, err);
        chunk.status = 'error';
        chunk.error = err.message;
        chunk.failureKind = err.code === 'BATCH_QA_FAILED'
          ? 'qa'
          : this.isTransientApiError(err)
            ? 'service'
            : 'config';
        this.updateProgressUI();
        if (this.isHighDemandError(err)) {
          this.showToast(`Google vẫn quá tải sau ${this.maxAutomaticAttempts} lần tự thử/đổi model. Các trang đã đạt vẫn được giữ nguyên.`, 'warning');
        } else {
          this.showToast(`Lỗi phần ${chunk.id} (Trang ${chunk.startPage}-${chunk.endPage}): ${err.message}`, 'error');
        }

        if (this.isHardQuotaError(err) || this.isQuotaError(err)) {
          queueStopReason = 'quota';
          this.showToast('Quota chưa thể hồi tự động. Tool giữ nguyên phần đã đạt và dừng để không phí request.', 'warning');
          break;
        }

        if (this.isFatalApiError(err)) {
          queueStopReason = 'config';
          this.showToast('API key, model hoặc quyền truy cập đang lỗi. Tool dừng hàng đợi để tránh gọi hỏng tiếp.', 'warning');
          break;
        }

        if (this.isTransientApiError(err)) {
          queueStopReason = 'connection';
          this.showToast('Mạng hoặc dịch vụ vẫn lỗi sau các lần tự thử. Tool dừng để tránh đốt thêm request.', 'warning');
          break;
        }
      }
    }

    if (!this.isTranslationRunCurrent(runId)) return;
    if (this.isPaused) return;

    this.isTranslating = false;
    this.currentAbortController = null;
    this.startTranslateBtn.style.display = 'inline-flex';
    this.pauseTranslateBtn.style.display = 'none';

    const incompletePages = this.getIncompletePageNumbers();
    if (incompletePages.length === 0) {
      this.startBtnLabel.textContent = 'Đã dịch & kiểm tra';
      this.showToast(`Đã dịch và xác minh đủ ${this.totalPages}/${this.totalPages} trang.`, 'success');
      return;
    }

    const incompleteCount = incompletePages.length;
    this.startBtnLabel.textContent = queueStopReason === 'quota'
      ? `Thử lại ${incompleteCount} trang khi quota hồi`
      : queueStopReason
        ? `Thử lại ${incompleteCount} trang chưa xong`
        : `Thử lại ${incompleteCount} trang lỗi`;
    this.progressText.textContent = queueStopReason === 'quota'
      ? `Quota chưa hồi • giữ nguyên ${this.totalPages - incompleteCount}/${this.totalPages} trang đã đạt QA`
      : queueStopReason
        ? `Hàng đợi đã dừng an toàn • còn ${incompleteCount} trang chưa xong`
        : `Đã chạy hết hàng đợi • còn ${incompleteCount} trang chưa đạt QA`;
    if (!queueStopReason) {
      this.showToast(`Đã chạy xuyên suốt. Còn ${incompleteCount} trang lỗi; nút thử lại chỉ chạy các phần chưa đạt.`, 'warning');
    }
  }

  isTranslationRunCurrent(runId) {
    return runId === this.translationRunId;
  }

  isTranslationRunActive(runId) {
    return this.isTranslationRunCurrent(runId) && this.isTranslating && !this.isPaused;
  }

  async processChunkWithAutoRetry(chunk, runId) {
    return this.processChunkWithGemini(chunk, runId);
  }

  async requestGeminiTranslationWithAutoRetry(chunk, mode, sourceText, onText, pageNumbers, runId, qaFeedback = []) {
    let lastError = null;
    let requestModel = this.selectedModel;
    const attemptedModels = new Set();

    for (let attempt = 1; attempt <= this.maxAutomaticAttempts; attempt++) {
      try {
        chunk.attempt = attempt;
        chunk.activeModel = requestModel;
        attemptedModels.add(requestModel);
        const result = await this.requestGeminiTranslation(chunk, mode, sourceText, onText, pageNumbers, requestModel, qaFeedback);
        result.model = requestModel;
        return result;
      } catch (error) {
        lastError = error;
        error.requestModel = error.requestModel || requestModel;
        if (!this.isTranslationRunActive(runId)) {
          const abortError = new Error('Hàng đợi dịch cũ đã được thay thế.');
          abortError.name = 'AbortError';
          throw abortError;
        }
        if (error.name === 'AbortError') throw error;

        // Automatic recovery when a model is deprecated/unavailable (HTTP 404)
        if (this.isModelNotFoundError(error)) {
          const replacementModel = await this.resolveReplacementModelForNotFound(error, requestModel, attemptedModels);
          if (replacementModel && replacementModel !== requestModel) {
            const oldLabel = this.getModelDisplayName(requestModel);
            const newLabel = this.getModelDisplayName(replacementModel);
            this.applyActiveModelSelection(replacementModel);
            requestModel = replacementModel;
            this.showToast(`Model ${oldLabel} đã ngừng hỗ trợ cho Key này — Đã tự động chuyển sang ${newLabel} và tiếp tục dịch!`, 'info');
            attempt = Math.max(0, attempt - 1);
            continue;
          }
        }

        // Automatic fallback to another Free-Tier model when the current model hits any quota / rate limit (429 RESOURCE_EXHAUSTED)
        if (this.isQuotaError(error)) {
          const exhaustedMatch = String(error?.message || '').match(/model:\s*([a-zA-Z0-9._-]+)/i);
          if (exhaustedMatch && exhaustedMatch[1]) {
            const exhaustedModel = exhaustedMatch[1].trim();
            attemptedModels.add(exhaustedModel);
            if (exhaustedModel === 'gemini-3.8-flash') {
              attemptedModels.add('gemini-flash-latest');
            }
          }
          if (requestModel === 'gemini-flash-latest') {
            attemptedModels.add('gemini-3.8-flash');
          }
          const quotaFallbackModel = await this.resolveReplacementModelForQuota(requestModel, attemptedModels);
          if (quotaFallbackModel && quotaFallbackModel !== requestModel) {
            const oldLabel = this.getModelDisplayName(requestModel);
            const newLabel = this.getModelDisplayName(quotaFallbackModel);
            this.applyActiveModelSelection(quotaFallbackModel);
            requestModel = quotaFallbackModel;
            this.showToast(`⚡ ${oldLabel} đã chạm hạn mức Quota miễn phí — Đã tự động chuyển sang ${newLabel} để dịch tiếp!`, 'info');
            attempt = Math.max(0, attempt - 1);
            continue;
          }
        }

        const canRetry = attempt < this.maxAutomaticAttempts
          && !this.isHardQuotaError(error)
          && this.isTransientApiError(error);
        if (!canRetry) throw error;

        const fallbackModel = this.isHighDemandError(error)
          ? this.getHighDemandFallbackModel(requestModel, attemptedModels)
          : null;
        const nextModel = fallbackModel || requestModel;
        const retryDelayMs = this.getAutomaticRetryDelayMs(error, attempt, Boolean(fallbackModel));
        await this.waitForAutomaticRetry(retryDelayMs, chunk, attempt + 1, runId, error, nextModel);
        requestModel = nextModel;
      }
    }

    throw lastError || new Error('Không thể hoàn tất batch sau các lần tự thử.');
  }

  isModelNotFoundError(error) {
    if (error?.httpStatus === 404) return true;
    return /no longer available|model .*not found|not supported for generatecontent|update your code to use models\//i.test(
      `${error?.code || ''} ${error?.message || ''}`
    );
  }

  applyActiveModelSelection(modelName) {
    if (!modelName) return;
    this.selectedModel = modelName;
    localStorage.setItem('layouttrans_model', modelName);
    localStorage.setItem('layouttrans_selected_model', modelName);
    if (this.modelSelector) {
      const exists = Array.from(this.modelSelector.options).some(opt => opt.value === modelName);
      if (!exists) {
        const opt = document.createElement('option');
        opt.value = modelName;
        opt.textContent = `🚀 ${this.getModelDisplayName(modelName)}`;
        this.modelSelector.prepend(opt);
      }
      this.modelSelector.value = modelName;
    }
    this.updateQuotaHeaderBadge();
  }

  async resolveReplacementModelForNotFound(error, currentModel, attemptedModels = new Set()) {
    const msg = String(error?.message || '');
    // 1. Check if Google API error explicitly tells us which model to use (e.g. "Please update your code to use models/gemini-3.8-flash")
    const suggestedMatch = msg.match(/models\/([a-zA-Z0-9._-]+)/);
    if (suggestedMatch && suggestedMatch[1]) {
      const suggested = suggestedMatch[1].trim();
      if (suggested && suggested !== currentModel && !attemptedModels.has(suggested)) {
        return suggested;
      }
    }

    // 2. Query /v1beta/models to discover exact models supported by this API key
    if (!this.availableModelNames && this.apiKey) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(this.apiKey)}`);
        if (res.ok) {
          const data = await res.json();
          const supported = (data.models || [])
            .filter(m => !Array.isArray(m.supportedGenerationMethods) || m.supportedGenerationMethods.includes('generateContent'))
            .map(m => String(m.name || '').replace(/^models\//, ''))
            .filter(Boolean);
          if (supported.length > 0) {
            this.availableModelNames = new Set(supported);
          }
        }
      } catch (e) {
        console.warn('Không thể tải danh sách model dự phòng:', e);
      }
    }

    const candidateOrder = [
      'gemini-flash-latest',
      'gemini-3.8-flash',
      'gemini-pro-latest',
      'gemini-3.1-flash-lite',
      ...(this.availableModelNames ? [...this.availableModelNames].filter(m => /gemini.*flash/i.test(m)) : []),
      ...(this.availableModelNames ? [...this.availableModelNames].filter(m => /gemini.*pro/i.test(m)) : [])
    ];

    for (const candidate of candidateOrder) {
      if (
        candidate !== currentModel
        && !attemptedModels.has(candidate)
        && (!this.availableModelNames || this.availableModelNames.has(candidate))
      ) {
        return candidate;
      }
    }
    return null;
  }

  async resolveReplacementModelForQuota(currentModel, attemptedModels = new Set()) {
    if (!this.availableModelNames && this.apiKey) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(this.apiKey)}`);
        if (res.ok) {
          const data = await res.json();
          const supported = (data.models || [])
            .filter(m => !Array.isArray(m.supportedGenerationMethods) || m.supportedGenerationMethods.includes('generateContent'))
            .map(m => String(m.name || '').replace(/^models\//, ''))
            .filter(Boolean);
          if (supported.length > 0) {
            this.availableModelNames = new Set(supported);
          }
        }
      } catch (e) {
        console.warn('Không thể tải danh sách model dự phòng khi hết quota:', e);
      }
    }

    const quotaFallbackOrder = [
      'gemini-3.1-flash-lite',
      'gemini-flash-lite-latest',
      'gemini-2.0-flash',
      'gemini-2.0-flash-lite',
      'gemini-3.8-flash-lite',
      'gemini-2.5-flash-lite',
      'gemini-pro-latest',
      'gemini-3.8-flash',
      'gemini-flash-latest',
      ...(this.availableModelNames ? [...this.availableModelNames].filter(m => /gemini.*flash.*lite/i.test(m) && !/tts|image|audio|thinking/i.test(m)) : []),
      ...(this.availableModelNames ? [...this.availableModelNames].filter(m => /gemini.*flash/i.test(m) && !/tts|image|audio|thinking/i.test(m)) : []),
      ...(this.availableModelNames ? [...this.availableModelNames].filter(m => /gemini.*pro/i.test(m) && !/tts|image|audio/i.test(m)) : [])
    ];

    for (const candidate of quotaFallbackOrder) {
      if (
        candidate !== currentModel
        && !attemptedModels.has(candidate)
        && (!this.availableModelNames || this.availableModelNames.has(candidate))
      ) {
        return candidate;
      }
    }
    return null;
  }

  isQuotaError(error) {
    return error?.httpStatus === 429
      || error?.code === 'RESOURCE_EXHAUSTED'
      || /\b429\b|resource_exhausted|quota|rate limit|too many requests/i.test(error?.message || '');
  }

  isHardQuotaError(error) {
    if (!this.isQuotaError(error)) return false;
    return /per[_ -]?day|daily|mỗi ngày|hàng ngày|billing|payment|required plan|limit(?: is)? 0/i.test(error?.message || '');
  }

  isFatalApiError(error) {
    if ([400, 401, 402, 403, 404].includes(error?.httpStatus)) return true;
    return /invalid_argument|unauthenticated|payment_required|permission_denied|not_found|api key not valid|model .*not found/i.test(`${error?.code || ''} ${error?.message || ''}`);
  }

  isHighDemandError(error) {
    return error?.httpStatus === 503
      || error?.code === 'UNAVAILABLE'
      || /high demand|service unavailable|temporarily overloaded|currently at capacity/i.test(error?.message || '');
  }

  getHighDemandFallbackModel(currentModel, attemptedModels = new Set()) {
    return this.highDemandFallbackModels.find(model => (
      model !== currentModel
      && !attemptedModels.has(model)
      && (!this.availableModelNames || this.availableModelNames.has(model))
    )) || null;
  }

  getModelDisplayName(model) {
    const names = {
      'gemini-flash-latest': 'Gemini 2.5 Flash',
      'gemini-3.8-flash': 'Gemini 3.8 Flash',
      'gemini-pro-latest': 'Gemini 2.5 Pro',
      'gemini-3.1-flash-lite': 'Gemini 3.1 Flash-Lite',
      'gemini-flash-lite-latest': 'Gemini 2.5 Flash-Lite',
      'gemini-2.0-flash': 'Gemini 2.0 Flash',
      'gemini-2.0-flash-lite': 'Gemini 2.0 Flash-Lite',
      'gemini-2.5-flash': 'Gemini 2.5 Flash',
      'gemini-2.5-pro': 'Gemini 2.5 Pro',
      'gemini-2.5-flash-lite': 'Gemini 2.5 Flash-Lite'
    };
    return names[model] || model;
  }

  isTransientApiError(error) {
    if (!error || error.code === 'BATCH_QA_FAILED') return false;
    if (this.isFatalApiError(error) || this.isHardQuotaError(error)) return false;
    if (this.isQuotaError(error)) return true;
    if ([408, 409, 425, 500, 502, 503, 504].includes(error.httpStatus)) return true;
    if (error.code === 'REQUEST_TIMEOUT') return true;
    if (error.name === 'TypeError' && /failed to fetch|networkerror|network request failed|load failed/i.test(error.message || '')) return true;
    return /network|fetch|timeout|timed out|temporar|overload|unavailable|connection reset|internal error/i.test(error.message || '');
  }

  getAutomaticRetryDelayMs(error, failedAttempt, switchingModel = false) {
    if (Number.isFinite(error?.retryAfterMs) && error.retryAfterMs > 0) {
      return Math.max(3000, error.retryAfterMs);
    }

    const jitterMs = Math.floor(Math.random() * 3000);
    if (this.isHighDemandError(error)) {
      if (switchingModel) return 3000 + jitterMs;
      const delays = [8000, 20000, 45000, 90000];
      return delays[Math.min(failedAttempt - 1, delays.length - 1)] + jitterMs;
    }

    if (this.isQuotaError(error)) {
      const delays = [15000, 45000, 90000, 120000];
      return delays[Math.min(failedAttempt - 1, delays.length - 1)] + jitterMs;
    }

    const delays = [5000, 15000, 30000, 60000];
    return delays[Math.min(failedAttempt - 1, delays.length - 1)] + jitterMs;
  }

  async waitForAutomaticRetry(delayMs, chunk, nextAttempt, runId, error, nextModel) {
    const deadline = Date.now() + delayMs;
    while (Date.now() < deadline) {
      if (!this.isTranslationRunActive(runId)) {
        const abortError = new Error('Đã dừng trong thời gian chờ retry.');
        abortError.name = 'AbortError';
        throw abortError;
      }

      const remainingSeconds = Math.max(1, Math.ceil((deadline - Date.now()) / 1000));
      const modelLabel = this.getModelDisplayName(nextModel);
      const reason = this.isHighDemandError(error)
        ? `Google đang quá tải • tự chuyển/thử ${modelLabel}`
        : `Kết nối tạm lỗi • tự thử lại bằng ${modelLabel}`;
      this.progressText.textContent = `Trang ${chunk.startPage}–${chunk.endPage}: ${reason} sau ${remainingSeconds}s (lần ${nextAttempt}/${this.maxAutomaticAttempts})`;
      await new Promise(resolve => setTimeout(resolve, Math.min(1000, Math.max(0, deadline - Date.now()))));
    }
  }

  getIncompletePageNumbers() {
    return this.chunks.flatMap(chunk => {
      const resultMap = new Map((chunk.pageResults || []).map(pageResult => [pageResult.pageNum, pageResult]));
      return this.getChunkPageNumbers(chunk).filter(pageNum => !resultMap.get(pageNum)?.qa?.passed);
    });
  }

  togglePauseTranslation() {
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      this.translationRunId += 1;
      if (this.currentAbortController) {
        try { this.currentAbortController.abort(); } catch (e) { }
      }
      this.pauseTranslateBtn.innerHTML = '<span>Tiếp tục</span>';
      this.pauseTranslateBtn.className = 'btn btn-primary';
      this.showToast('Đã tạm dừng quá trình dịch', 'info');
    } else {
      this.pauseTranslateBtn.innerHTML = '<span>Tạm dừng</span>';
      this.pauseTranslateBtn.className = 'btn btn-warning';
      this.showToast('Đang tiếp tục dịch...', 'info');
      this.startTranslationProcess();
    }
  }

  async processChunkWithGemini(chunk, runId) {
    const startTime = Date.now();
    let chunkTimerInterval = null;
    const allPageNumbers = this.getChunkPageNumbers(chunk);
    const pageResultMap = new Map((chunk.pageResults || [])
      .filter(pageResult => pageResult?.qa?.passed)
      .map(pageResult => [pageResult.pageNum, pageResult]));
    const pageNumbers = allPageNumbers.filter(pageNum => !pageResultMap.has(pageNum));
    if (pageNumbers.length === 0) {
      chunk.pageResults = allPageNumbers.map(pageNum => pageResultMap.get(pageNum));
      chunk.translatedHtml = this.renderBatchPageSections(chunk.pageResults);
      chunk.qa = { passed: true, code: 'PASS', pageCount: chunk.pageResults.length };
      this.renderChunkOutput(chunk);
      return;
    }
    const pageLabel = pageNumbers.length === 1
      ? `trang ${pageNumbers[0]}`
      : `trang ${pageNumbers.join(', ')}`;
    let chunkBlock = document.getElementById(`chunk-block-${chunk.id}`);
    if (!chunkBlock) {
      chunkBlock = document.createElement('article');
      chunkBlock.className = 'book-chunk-block active-streaming';
      chunkBlock.id = `chunk-block-${chunk.id}`;
      this.translatedContent.appendChild(chunkBlock);
    } else {
      chunkBlock.className = 'book-chunk-block active-streaming';
    }

    chunkBlock.innerHTML = `
      <div class="chunk-header-pill streaming" id="chunk-pill-${chunk.id}">
        <svg class="spin-icon" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/></svg>
        <span>Đang dịch ${pageLabel}</span>
        <span class="chunk-timer-badge" id="chunk-timer-${chunk.id}">0s</span>
      </div>
      <div class="chunk-inner-content streaming-cursor" id="chunk-content-${chunk.id}">
        <div class="streaming-placeholder">
          <svg class="spin-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/></svg>
          Đang nạp trang & kết nối với Google AI Studio...
        </div>
      </div>
    `;
    chunkBlock.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    const timerEl = document.getElementById(`chunk-timer-${chunk.id}`);
    const contentEl = document.getElementById(`chunk-content-${chunk.id}`);
    const pillEl = document.getElementById(`chunk-pill-${chunk.id}`);

    chunkTimerInterval = setInterval(() => {
      const elapsed = Math.round((Date.now() - startTime) / 1000);
      if (timerEl) timerEl.textContent = `${elapsed}s`;
    }, 1000);

    try {
      this.progressText.textContent = `Đang dịch và tách QA ${pageLabel}...`;
      const sourceText = this.getPagesSourceText(pageNumbers);
      const renderLiveHtml = accumulatedText => {
        if (!this.isTranslationRunActive(runId)) return;
        const cleaned = this.cleanModelHtml(accumulatedText);
        contentEl.innerHTML = this.sanitizeGeneratedHtml(cleaned, chunk.startPage);
        const elapsed = Math.round((Date.now() - startTime) / 1000);
        this.progressText.textContent = `Đang nhận ${pageLabel} [${elapsed}s] • ~${Math.round(accumulatedText.length / 5)} từ`;
      };

      const hasPreviousPasses = pageResultMap.size > 0;
      const canSendPdfVisual = Boolean(this.currentFile);
      const requestMode = canSendPdfVisual ? 'pdf' : 'text';
      const requestChunk = hasPreviousPasses
        ? { startPage: Math.min(...pageNumbers), endPage: Math.max(...pageNumbers) }
        : chunk;
      let result = await this.requestGeminiTranslationWithAutoRetry(
        requestChunk,
        requestMode,
        sourceText,
        renderLiveHtml,
        pageNumbers,
        runId
      );
      if (!this.isTranslationRunActive(runId)) {
        const abortError = new Error('Hàng đợi dịch cũ đã được thay thế.');
        abortError.name = 'AbortError';
        throw abortError;
      }
      let evaluation = this.evaluateBatchTranslation(pageNumbers, result.text, result.finishReason);
      evaluation.pageResults.forEach(pageResult => pageResultMap.set(pageResult.pageNum, pageResult));
      let failedResults = pageNumbers
        .map(pageNum => pageResultMap.get(pageNum))
        .filter(pageResult => !pageResult?.qa?.passed);

      if (failedResults.length > 0) {
        // A provider refusal is not a repairable layout/content defect. Repeating
        // the same refused page spends another request without creating a translation.
        const retryableResults = failedResults.filter(pageResult => pageResult.qa.code !== 'REFUSAL_OR_SUMMARY');
        if (retryableResults.length > 0) {
          const retryPages = retryableResults.map(pageResult => pageResult.pageNum);
          const retryLabel = retryPages.join(', ');
          this.progressText.textContent = `Các trang ${retryLabel} chưa đạt QA. Đang sửa lại kèm trang PDF gốc...`;
          contentEl.innerHTML = `<div class="streaming-placeholder">Đang sửa riêng ${retryPages.length} trang kèm đối chiếu bố cục PDF gốc...</div>`;
          const qaFeedback = retryableResults.map(pageResult => ({
            pageNum: pageResult.pageNum,
            code: pageResult.qa.code,
            message: pageResult.qa.message
          }));
          result = await this.requestGeminiTranslationWithAutoRetry(
            { startPage: Math.min(...retryPages), endPage: Math.max(...retryPages) },
            canSendPdfVisual ? 'pdf' : 'text',
            this.getPagesSourceText(retryPages),
            renderLiveHtml,
            retryPages,
            runId,
            qaFeedback
          );
          if (!this.isTranslationRunActive(runId)) {
            const abortError = new Error('Hàng đợi dịch cũ đã được thay thế.');
            abortError.name = 'AbortError';
            throw abortError;
          }
          evaluation = this.evaluateBatchTranslation(retryPages, result.text, result.finishReason);
          evaluation.pageResults.forEach(pageResult => pageResultMap.set(pageResult.pageNum, pageResult));
          failedResults = pageNumbers
            .map(pageNum => pageResultMap.get(pageNum))
            .filter(pageResult => !pageResult?.qa?.passed);
        }
      }

      chunk.pageResults = allPageNumbers
        .map(pageNum => pageResultMap.get(pageNum))
        .filter(Boolean);
      chunk.pageResults.forEach(pageResult => {
        if (pageResult?.qa?.passed) this.saveCachedPageResult(pageResult);
      });
      if (failedResults.length > 0) {
        const details = failedResults
          .map(pageResult => pageResult.qa.message)
          .join('; ');
        const failedPageLabel = `Trang ${failedResults.map(pageResult => pageResult.pageNum).join(', ')}`;
        const refusalNote = failedResults.some(pageResult => pageResult.qa.code === 'REFUSAL_OR_SUMMARY')
          ? ' Không gửi lại tự động để tránh tốn request.'
          : '';
        const validationError = new Error(`${failedPageLabel} chưa đạt QA: ${details}.${refusalNote}`);
        validationError.code = 'BATCH_QA_FAILED';
        throw validationError;
      }

      const finalText = this.renderBatchPageSections(allPageNumbers.map(pageNum => pageResultMap.get(pageNum)));
      this.extractAndAccumulateGlossaryFromHtml(finalText);
      chunk.translatedHtml = finalText;
      chunk.qa = {
        passed: true,
        code: 'PASS',
        pageCount: chunk.pageResults.length,
        averageLengthRatio: chunk.pageResults.reduce((sum, pageResult) => sum + pageResult.qa.lengthRatio, 0) / chunk.pageResults.length
      };
      chunk.error = null;
      chunk.failureKind = null;
      clearInterval(chunkTimerInterval);
      const totalElapsed = Math.round((Date.now() - startTime) / 1000);
      chunkBlock.className = 'book-chunk-block';
      chunkBlock.dataset.sourcePage = String(chunk.startPage);
      contentEl.classList.remove('streaming-cursor');
      contentEl.innerHTML = finalText;

      pillEl.className = 'chunk-header-pill';
      pillEl.innerHTML = `
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        <span>${pageLabel.charAt(0).toUpperCase() + pageLabel.slice(1)}</span>
        <span class="chunk-qa-badge">QA đạt ${chunk.pageResults.length}/${chunk.pageResults.length} trang</span>
        <span class="chunk-timer-badge" style="color:var(--success)">${totalElapsed}s</span>
      `;

      this.bindChunkInteractiveActions(chunkBlock, chunk);
      if (this.translatedContent) {
        this.cleanAndStitchProseInContainer(this.translatedContent);
      }

      if (window.renderMathInElement) {
        renderMathInElement(chunkBlock, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false
        });
      }

      this.attachOriginalFigures(chunkBlock);
    } catch (err) {
      if (chunkTimerInterval) clearInterval(chunkTimerInterval);
      if (!this.isTranslationRunCurrent(runId)) throw err;
      if (contentEl) contentEl.classList.remove('streaming-cursor');
      if (chunkBlock) {
        chunkBlock.classList.remove('active-streaming');
        chunkBlock.classList.add('chunk-error');
      }
      if (pillEl) {
        pillEl.className = 'chunk-header-pill error';
        const failedPageNumbers = (chunk.pageResults || [])
          .filter(pageResult => pageResult?.qa && !pageResult.qa.passed)
          .map(pageResult => pageResult.pageNum);
        const failedPageLabel = failedPageNumbers.length > 0
          ? `trang ${failedPageNumbers.join(', ')}`
          : pageLabel;
        const failureLabel = err.code === 'BATCH_QA_FAILED'
          ? `${failedPageLabel.charAt(0).toUpperCase() + failedPageLabel.slice(1)} chưa đạt QA nội dung`
          : this.isTransientApiError(err)
            ? `${pageLabel.charAt(0).toUpperCase() + pageLabel.slice(1)} chưa dịch xong — dịch vụ tạm lỗi`
            : `${pageLabel.charAt(0).toUpperCase() + pageLabel.slice(1)} chưa dịch xong`;
        pillEl.innerHTML = `<span>${failureLabel}</span>`;
      }
      if (contentEl) {
        const isQaFailure = err.code === 'BATCH_QA_FAILED';
        const heading = isQaFailure
          ? 'Kết quả dịch chưa vượt qua QA nên chưa được lưu.'
          : this.isHighDemandError(err)
            ? 'Google đang quá tải; chưa có bản dịch để kiểm định QA.'
            : 'Yêu cầu chưa tạo được bản dịch hoàn chỉnh.';
        contentEl.innerHTML = `
          <div class="chunk-error-message">
            <strong></strong>
            <span></span>
            <div style="margin-top:8px;">
              <button type="button" class="btn btn-xs btn-primary chunk-retry-btn">🔄 Dịch lại phần này (Trang ${chunk.startPage}–${chunk.endPage})</button>
            </div>
          </div>
        `;
        const headingEl = contentEl.querySelector('.chunk-error-message strong');
        if (headingEl) headingEl.textContent = heading;
        const detail = contentEl.querySelector('.chunk-error-message span');
        if (detail) detail.textContent = err.message;
        const retryBtn = contentEl.querySelector('.chunk-retry-btn');
        if (retryBtn) {
          retryBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.retrySingleChunk(chunk);
          });
        }
      }
      throw err;
    }
  }

  bindChunkInteractiveActions(chunkBlock, chunk) {
    if (!chunkBlock) return;
    if (!chunkBlock.dataset.jumpBound) {
      chunkBlock.dataset.jumpBound = 'true';
      chunkBlock.addEventListener('click', (e) => {
        if (window.getSelection()?.toString().length > 0) return;
        if (e.target.closest('button, a, input, select, .figure-image-slot')) return;
        const sectionEl = e.target.closest('section.source-page[data-source-page]');
        const pageNum = parseInt(sectionEl?.dataset.sourcePage || String(chunk.startPage), 10);
        this.jumpToPdfPage(pageNum);
      });
    }

    chunkBlock.querySelectorAll('.page-jump-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const pageNum = parseInt(btn.dataset.page || String(chunk.startPage), 10);
        this.jumpToPdfPage(pageNum);
      });
    });

    chunkBlock.querySelectorAll('.page-retranslate-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const pageNum = parseInt(btn.dataset.page || '', 10);
        if (Number.isInteger(pageNum)) {
          this.retranslateSinglePage(pageNum);
        }
      });
    });
  }

  async retrySingleChunk(chunk) {
    if (!this.apiKey) {
      this.openSettings();
      this.showToast('Vui lòng nhập Gemini API Key để dịch!', 'warning');
      return;
    }
    if (this.isTranslating) {
      this.showToast('Đang có tiến trình dịch chạy, vui lòng đợi hoặc bấm Tạm dừng trước.', 'warning');
      return;
    }
    const runId = ++this.translationRunId;
    this.isTranslating = true;
    this.isPaused = false;
    this.progressSection.style.display = 'flex';
    try {
      await this.processChunkWithGemini(chunk, runId);
      chunk.status = 'completed';
      chunk.failureKind = null;
      this.updateProgressUI();
      this.showToast(`✅ Đã dịch xong Trang ${chunk.startPage}–${chunk.endPage}!`, 'success');
    } catch (err) {
      chunk.status = 'error';
      chunk.error = err.message;
      this.updateProgressUI();
      this.showToast(`Lỗi dịch lại Trang ${chunk.startPage}–${chunk.endPage}: ${err.message}`, 'error');
    } finally {
      this.isTranslating = false;
    }
  }

  async retranslateSinglePage(pageNum) {
    if (!this.apiKey) {
      this.openSettings();
      this.showToast('Vui lòng nhập Gemini API Key để dịch lại trang!', 'warning');
      return;
    }
    if (this.isTranslating) {
      this.showToast('Đang có tiến trình dịch chạy. Vui lòng tạm dừng hoặc đợi hoàn tất trước khi dịch lại từng trang.', 'warning');
      return;
    }
    const targetChunk = this.chunks.find(c => pageNum >= c.startPage && pageNum <= c.endPage);
    if (!targetChunk) return;

    this.showToast(`🔄 Đang dịch lại Trang ${pageNum}...`, 'info');
    targetChunk.pageResults = (targetChunk.pageResults || []).filter(pr => pr.pageNum !== pageNum);
    targetChunk.status = 'processing';
    await this.retrySingleChunk(targetChunk);
  }

  getChunkPageNumbers(chunk) {
    const pages = [];
    for (let pageNum = chunk.startPage; pageNum <= chunk.endPage; pageNum++) pages.push(pageNum);
    return pages;
  }

  getPageSourceText(pageNum) {
    return this.sourcePageProfiles.find(profile => profile.pageNum === pageNum)?.text || '';
  }

  getSourcePageProfile(pageNum) {
    return this.sourcePageProfiles.find(profile => profile.pageNum === pageNum) || null;
  }

  getPagesSourceText(pageNumbers) {
    return pageNumbers
      .map(pageNum => `[[SOURCE_PAGE_${pageNum}]]\n${this.getPageSourceText(pageNum)}`)
      .join('\n\n')
      .trim();
  }

  getChunkSourceText(chunk) {
    return this.getChunkPageNumbers(chunk)
      .map(pageNum => this.getPageSourceText(pageNum))
      .join('\n\n')
      .trim();
  }

  extractBatchPageSections(html, pageNumbers) {
    const expectedPages = new Set(pageNumbers);
    const template = document.createElement('template');
    template.innerHTML = html;
    const sections = new Map();
    const duplicatePages = new Set();

    template.content.querySelectorAll('section.source-page[data-source-page]').forEach(section => {
      const pageNum = parseInt(section.getAttribute('data-source-page') || '', 10);
      if (!expectedPages.has(pageNum)) return;
      if (sections.has(pageNum)) duplicatePages.add(pageNum);
      else sections.set(pageNum, section.innerHTML.trim());
    });

    if (sections.size === 0 && pageNumbers.length === 1) {
      sections.set(pageNumbers[0], html.trim());
    }

    template.content.querySelectorAll('section.source-page').forEach(section => section.remove());
    const outsideText = (template.content.textContent || '').replace(/\s+/g, ' ').trim();
    return { sections, duplicatePages, outsideText };
  }

  evaluateBatchTranslation(pageNumbers, rawHtml, finishReason) {
    const sanitizedHtml = this.sanitizeGeneratedHtml(this.cleanModelHtml(rawHtml), pageNumbers[0]);
    const { sections, duplicatePages, outsideText } = this.extractBatchPageSections(sanitizedHtml, pageNumbers);
    const pageResults = pageNumbers.map(pageNum => {
      const pageHtml = sections.get(pageNum) || '';
      let qa;
      if (outsideText.length > 20 && pageNumbers.length > 1) {
        qa = { passed: false, code: 'EXTRA_BATCH_CONTENT', message: 'có lời dẫn hoặc nội dung nằm ngoài khối trang', lengthRatio: 0 };
      } else if (duplicatePages.has(pageNum)) {
        qa = { passed: false, code: 'DUPLICATE_PAGE_SECTION', message: 'model trả lặp khối trang', lengthRatio: 0 };
      } else if (!pageHtml) {
        qa = { passed: false, code: 'MISSING_PAGE_SECTION', message: 'thiếu khối HTML của trang', lengthRatio: 0 };
      } else {
        qa = this.validateTranslationResult({ startPage: pageNum, endPage: pageNum }, pageHtml, finishReason);
      }
      return { pageNum, html: pageHtml, qa };
    });

    return { sanitizedHtml, pageResults };
  }

  isMajorityTwoColumnDoc() {
    if (this.isSlideDocument || !Array.isArray(this.sourcePageProfiles) || this.sourcePageProfiles.length === 0) {
      return false;
    }
    const bodyProfiles = this.sourcePageProfiles.filter(p => p.pageNum > 1 && !p.isSlide);
    if (bodyProfiles.length === 0) {
      return Boolean(this.sourcePageProfiles[0]?.columnCount === 2 || this.sourcePageProfiles[0]?.hasHybridCoverTwoCol);
    }
    const twoColBodyCount = bodyProfiles.filter(p => p.columnCount === 2).length;
    return twoColBodyCount >= Math.ceil(bodyProfiles.length * 0.5);
  }

  renderBatchPageSections(pageResults) {
    return pageResults
      .map(pageResult => {
        const profile = this.getSourcePageProfile(pageResult.pageNum);
        const isSlide = Boolean(profile?.isSlide || this.isSlideDocument);
        const isTwoColLayout = Boolean(profile?.columnCount === 2 || profile?.hasHybridCoverTwoCol);
        const layoutClass = `${isTwoColLayout ? 'source-layout-two-column' : 'source-layout-single-column'}${isSlide ? ' slide-page' : ''}`;
        const refFormatted = this.formatReferencesForSafeColumns(pageResult.html);
        const pageHtml = this.normalizeAcademicPageHtml(refFormatted, pageResult.pageNum);
        const pageLabel = isSlide ? `📊 Slide ${pageResult.pageNum}` : `📄 Trang nguồn ${pageResult.pageNum}`;
        const retranslateLabel = isSlide ? `🔄 Dịch lại Slide ${pageResult.pageNum}` : `🔄 Dịch lại trang ${pageResult.pageNum}`;
        const toolbarHtml = `<div class="source-page-toolbar" contenteditable="false"><span class="source-page-badge">${pageLabel}</span><div class="source-page-actions"><button type="button" class="page-action-btn page-jump-btn" data-page="${pageResult.pageNum}" title="Cuộn bản gốc tới trang ${pageResult.pageNum}">👁 Đối chiếu gốc</button><button type="button" class="page-action-btn page-retranslate-btn" data-page="${pageResult.pageNum}" title="Dịch lại riêng mục này">${retranslateLabel}</button></div></div>`;
        return `<section class="source-page ${layoutClass}" data-source-page="${pageResult.pageNum}">${toolbarHtml}${pageHtml}</section>`;
      })
      .join('\n');
  }

  normalizeAcademicPageHtml(html, pageNum = 1) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const root = template.content;

    // 0. Unwrap bare classless outer wrapper <div> or nested duplicate <section class="source-page"> so structural elements sit directly under root
    let unwrapGuard = 0;
    while (root.children.length === 1 && unwrapGuard < 4) {
      const onlyChild = root.firstElementChild;
      const cls = (onlyChild.getAttribute('class') || '').trim();
      if (
        (onlyChild.tagName === 'DIV' && !cls)
        || (onlyChild.tagName === 'SECTION' && onlyChild.classList.contains('source-page'))
      ) {
        onlyChild.replaceWith(...onlyChild.childNodes);
        unwrapGuard += 1;
      } else {
        break;
      }
    }
    // Also unwrap any bare classless top-level <div> that wraps multiple paragraphs/headings
    [...root.children].forEach(child => {
      if (child.tagName === 'DIV' && !(child.getAttribute('class') || '').trim()) {
        if (child.querySelector('p, h1, h2, h3, figure, table, ul, ol')) {
          child.replaceWith(...child.childNodes);
        }
      }
    });

    // 1. Hoist full-width top cover elements (h1, authors-block, paper-cover-institution, paper-journal-meta, meta-header-row, doc-kicker, sidebar-abstract-grid, front-matter-grid) out of .layout-2col
    [...root.querySelectorAll('.layout-2col, .book-columns-2')].forEach(grid => {
      if (grid.closest('.front-matter-grid, .sidebar-abstract-grid')) return;
      const toHoist = [...grid.querySelectorAll('h1, .authors-block, .paper-cover-institution, .paper-journal-meta, .meta-header-row, .doc-kicker, .sidebar-abstract-grid, .front-matter-grid')];
      toHoist.forEach(el => {
        grid.parentNode.insertBefore(el, grid);
      });
    });

    // 2. Demote top journal / category kicker into subtle .paper-journal-meta (skip already-structured .meta-header-row / .doc-kicker / .sidebar-abstract-grid / .front-matter-grid)
    const h1 = [...root.children].find(el => el.tagName === 'H1')
      || (!root.querySelector('.front-matter-grid, .sidebar-abstract-grid') ? root.querySelector('h1') : null);
    const journalKickerRegex = /\bnpj\b|digital medicine|y học kỹ thuật số|\bperspective\b|bình luận|nhận định|chuyên đề|nature|springer|elsevier|original article|review article|commentary|ai and ethics|doi\.org|\bdoi\s*:/i;
    if (h1) {
      let prev = h1.previousElementSibling;
      while (prev) {
        const prevSibling = prev.previousElementSibling;
        const txt = (prev.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt && txt.length < 240 && !prev.matches('figure, table, .table-scroll, .source-page-toolbar, .meta-header-row, .doc-kicker, .paper-journal-meta, .paper-cover-institution, .front-matter-grid, .sidebar-abstract-grid, .keywords-bar')) {
          const metaDiv = document.createElement('div');
          metaDiv.className = 'paper-journal-meta';
          metaDiv.textContent = txt;
          prev.replaceWith(metaDiv);
        }
        prev = prevSibling;
      }
    } else if (pageNum === 1) {
      const firstEl = root.firstElementChild;
      if (firstEl && /^(H2|H3|P|DIV)$/.test(firstEl.tagName) && !firstEl.matches('.meta-header-row, .doc-kicker, .sidebar-abstract-grid, .front-matter-grid, .keywords-bar')) {
        const txt = (firstEl.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length > 0 && txt.length < 240 && journalKickerRegex.test(txt)) {
          const metaDiv = document.createElement('div');
          metaDiv.className = 'paper-journal-meta';
          metaDiv.textContent = txt;
          firstEl.replaceWith(metaDiv);
        }
      }
    }

    // Format DOI onto its own line in .paper-journal-meta / .paper-cover-institution
    this.formatPaperJournalMetaDoi(root);

    // 3. Clean up .authors-block so author names never wrap awkwardly mid-name
    [...root.querySelectorAll('.authors-block')].forEach(block => {
      block.querySelectorAll('br').forEach(br => br.replaceWith(document.createTextNode(' ')));
      block.querySelectorAll('.author-name, .author-affil').forEach(span => {
        span.textContent = (span.textContent || '').replace(/\s+/g, ' ').trim();
      });
    });

    // 4. Preserve multi-column layout faithfully: only reorder inverted [RightCol, LeftCol] inside .layout-2col
    this.repairKnownColumnStreamSplices(root);

    [...root.querySelectorAll('.layout-2col, .book-columns-2')].forEach(grid => {
      const cols = [...grid.children].filter(c => c.tagName === 'DIV');
      if (cols.length === 2 && this.areColumnsInverted(cols[0], cols[1], pageNum)) {
        grid.insertBefore(cols[1], cols[0]);
      }
      // If any column is completely empty (after hoisting header items), unwrap gracefully; otherwise KEEP 2-column layout!
      const nonEmptyCols = cols.filter(c => (c.textContent || '').trim().length > 0 || c.querySelector('figure, table'));
      if (nonEmptyCols.length === 1) {
        grid.replaceWith(...nonEmptyCols[0].childNodes);
      } else if (nonEmptyCols.length === 0) {
        grid.remove();
      }
    });

    this.repairKnownColumnStreamSplices(root);

    // 5. Deduplicate any hallucinated <figure> that merely repeats an existing full HTML <table> on the same page
    //    (e.g. Source Page 10 where Table 1 was rendered both as a full HTML <table> and as "Hình 1: Bảng 1" figure)
    const standaloneTables = [...root.querySelectorAll('.table-scroll > table:not(.figure-translation-table)')]
      .filter(t => t.querySelectorAll('tr').length >= 4);
    if (standaloneTables.length > 0) {
      [...root.querySelectorAll('figure.paper-figure, figure.figure-wrapper')].forEach(fig => {
        const rot = parseInt(fig.getAttribute('data-rotate') || '0', 10) || 0;
        if (rot === 90 || rot === 270) return;
        const capText = (fig.querySelector('figcaption')?.textContent || '').replace(/\s+/g, ' ').trim();
        if (/\b(?:bảng|table)\s*1\b/i.test(capText) || /^(?:hình\s*\d+\s*:\s*)?(?:bảng|table)\s*\d+/i.test(capText)) {
          fig.remove();
        }
      });
    }

    // 6. Relocate any <figure> or standalone .table-scroll ONLY when it interrupts prose mid-section
    //    Never move a table/figure that is already at the top of the page (no prose before it),
    //    and never move it past a subsequent <h2> major section heading!
    const topLevelFiguresAndTables = [...root.children].filter(el => (
      el.matches('figure.paper-figure, figure.figure-wrapper')
      || (el.matches('.table-scroll') && !el.closest('figure'))
    ));
    if (topLevelFiguresAndTables.length > 0) {
      topLevelFiguresAndTables.forEach(mediaEl => {
        let prev = mediaEl.previousElementSibling;
        let hasProseBefore = false;
        while (prev) {
          if (!prev.matches('.paper-journal-meta, .paper-cover-institution, h1, .authors-block, .abstract-box, figure, .table-scroll, .source-page-toolbar')) {
            if ((prev.textContent || '').trim().length > 20) {
              hasProseBefore = true;
              break;
            }
          }
          prev = prev.previousElementSibling;
        }
        if (!hasProseBefore) return;

        let next = mediaEl.nextElementSibling;
        let hasProseAfterBeforeH2 = false;
        let boundaryEl = null;
        while (next) {
          if (next.matches('h2, .references-section, .page-footnotes')) {
            boundaryEl = next;
            break;
          }
          if (!next.matches('figure, .table-scroll, .source-page-toolbar')) {
            if ((next.textContent || '').trim().length > 20) {
              hasProseAfterBeforeH2 = true;
            }
          }
          next = next.nextElementSibling;
        }

        if (hasProseAfterBeforeH2) {
          if (boundaryEl) {
            root.insertBefore(mediaEl, boundaryEl);
          } else {
            root.appendChild(mediaEl);
          }
        }
      });
    }

    // 6b. Enforce consistent 2-column body flow across body pages AND hybrid Page 1 cover+2-column journal pages
    const sourceProfile = this.getSourcePageProfile(pageNum);
    const isSlidePage = Boolean(sourceProfile?.isSlide || this.isSlideDocument);
    const markWideMediaSpanAll = (containerEl) => {
      [...containerEl.querySelectorAll('figure.paper-figure, figure.figure-wrapper')].forEach(fig => {
        if (fig.querySelector('.translated-diagram')) {
          fig.classList.add('span-all');
          return;
        }
        try {
          const b = JSON.parse(fig.getAttribute('data-bbox') || 'null');
          if (Array.isArray(b) && (b[3] - b[1]) >= 520) fig.classList.add('span-all');
        } catch (e) { }
      });
      [...containerEl.querySelectorAll('.table-scroll')].forEach(wrap => {
        if (wrap.closest('figure')) return;
        const tbl = wrap.querySelector('table');
        if (!tbl) return;
        const colCount = tbl.querySelectorAll('thead th, tr:first-child th, tr:first-child td').length;
        const textLen = (tbl.textContent || '').replace(/\s+/g, ' ').trim().length;
        if (colCount >= 4 || (colCount >= 3 && textLen >= 340)) {
          wrap.classList.add('span-all');
        }
      });
    };

    const shouldEnforceBodyTwoCol = !isSlidePage && pageNum > 1 && (
      sourceProfile ? sourceProfile.columnCount === 2 : this.isMajorityTwoColumnDoc()
    );

    if (shouldEnforceBodyTwoCol && !root.querySelector('.front-matter-grid, .sidebar-abstract-grid')) {
      const hasMultiCol = Boolean(root.querySelector('.multi-column-flow.cols-2, .multi-column-flow.cols-3, .layout-2col, .book-columns-2'));
      const excludedTags = '.source-page-toolbar, .page-footnotes, .page-footer-bar, .references-section';
      if (!hasMultiCol) {
        // Collect contiguous body prose nodes before any .references-section / .page-footnotes / .page-footer-bar
        const bodyNodes = [];
        for (const el of [...root.children]) {
          if (el.matches('.source-page-toolbar')) continue;
          if (el.matches('.references-section, .page-footnotes, .page-footer-bar')) break;
          bodyNodes.push(el);
        }
        const bodyTextLen = bodyNodes.reduce((sum, el) => sum + ((el.textContent || '').trim().length), 0);
        if (bodyNodes.length >= 1 && bodyTextLen >= 160) {
          const flowDiv = document.createElement('div');
          flowDiv.className = 'multi-column-flow cols-2';
          root.insertBefore(flowDiv, bodyNodes[0]);
          bodyNodes.forEach(el => flowDiv.appendChild(el));
          markWideMediaSpanAll(flowDiv);
        }
      } else {
        const existingFlow = root.querySelector('.multi-column-flow.cols-2');
        if (existingFlow) {
          // Absorb any stray prose paragraphs/headings left outside .multi-column-flow.cols-2
          const strayAfter = [];
          let sib = existingFlow.nextElementSibling;
          while (sib) {
            const nextSib = sib.nextElementSibling;
            if (sib.matches(excludedTags)) break;
            strayAfter.push(sib);
            sib = nextSib;
          }
          strayAfter.forEach(el => existingFlow.appendChild(el));
          markWideMediaSpanAll(existingFlow);
        }
      }
    } else if (
      !isSlidePage
      && pageNum === 1
      && !sourceProfile?.hasLeftSidebarFrontMatter
      && !root.querySelector('.front-matter-grid')
      && (
        sourceProfile?.hasHybridCoverTwoCol
        || sourceProfile?.columnCount === 2
        || (!sourceProfile && root.querySelector('.sidebar-abstract-grid, .abstract-box'))
      )
    ) {
      // Hybrid Page 1: Full-width Title / Authors / Abstract at top, 2-column body prose below!
      const coverSelector = '.source-page-toolbar, .meta-header-row, .doc-kicker, .paper-journal-meta, .paper-cover-institution, h1, .authors-block, .abstract-box, .sidebar-abstract-grid, .front-matter-grid, .keywords-bar';
      const footerSelector = '.page-footnotes, .page-footer-bar, .references-section';
      const children = [...root.children];
      let lastCoverIdx = -1;
      children.forEach((el, idx) => {
        if (el.matches(coverSelector)) lastCoverIdx = idx;
      });
      if (lastCoverIdx >= 0) {
        const lowerBodyNodes = [];
        for (let i = lastCoverIdx + 1; i < children.length; i++) {
          const el = children[i];
          if (el.matches(footerSelector)) break;
          lowerBodyNodes.push(el);
        }
        const alreadyHasMultiCol = lowerBodyNodes.some(el => (
          el.matches('.multi-column-flow.cols-2, .multi-column-flow.cols-3, .layout-2col, .book-columns-2')
          || Boolean(el.querySelector('.multi-column-flow.cols-2, .layout-2col'))
        ));
        const lowerTextLen = lowerBodyNodes.reduce((sum, el) => sum + ((el.textContent || '').trim().length), 0);
        if (!alreadyHasMultiCol && lowerBodyNodes.length >= 1 && lowerTextLen >= 220) {
          const flowDiv = document.createElement('div');
          flowDiv.className = 'multi-column-flow cols-2';
          root.insertBefore(flowDiv, lowerBodyNodes[0]);
          lowerBodyNodes.forEach(el => flowDiv.appendChild(el));
          markWideMediaSpanAll(flowDiv);
        } else if (alreadyHasMultiCol) {
          const existingFlow = root.querySelector('.multi-column-flow.cols-2');
          if (existingFlow) markWideMediaSpanAll(existingFlow);
        }
      }
    }

    // 7. Extract inline footnotes (e.g. "1 Đã bị Thống đốc...", "2 Các nhân vật...", "3 Mặc dù trên thực tế...")
    //    into <div class="page-footnotes"> at the bottom of the page so they never split a sentence in half
    this.extractPageFootnotesToBottom(root);

    // 8. Strip artificial ellipses ("..." / "…") and stitch split sentences within the page
    this.cleanAndStitchProseInContainer(root);

    return template.innerHTML.trim();
  }

  formatPaperJournalMetaDoi(root) {
    if (!root) return;
    [...root.querySelectorAll('.paper-journal-meta, .paper-cover-institution')].forEach(metaEl => {
      if (metaEl.querySelector('.paper-doi-line')) return;
      const rawText = (metaEl.textContent || '').replace(/\s+/g, ' ').trim();
      if (!rawText) return;

      const doiMatch = rawText.match(/(?:doi\s*:\s*)?(https?:\/\/(?:dx\.)?doi\.org\/[^\s|•,;]+|10\.\d{4,9}\/[^\s|•,;]+)/i);
      if (!doiMatch) return;

      const rawDoiToken = doiMatch[1].replace(/[.)]+$/, '');
      const cleanDoiUrl = rawDoiToken.toLowerCase().startsWith('http')
        ? rawDoiToken.toLowerCase()
        : `https://doi.org/${rawDoiToken.toLowerCase()}`;

      const beforeDoi = rawText.slice(0, doiMatch.index).replace(/[\s|•,-]+$/, '').trim();
      const afterDoi = rawText.slice(doiMatch.index + doiMatch[0].length).replace(/^[\s|•,-]+/, '').trim();
      const mainParts = [beforeDoi, afterDoi].filter(Boolean);
      const mainTitle = mainParts.join(' • ');

      metaEl.textContent = '';
      if (mainTitle) {
        const titleSpan = document.createElement('span');
        titleSpan.className = 'paper-journal-title';
        titleSpan.textContent = mainTitle;
        metaEl.appendChild(titleSpan);
      }
      const doiLine = document.createElement('div');
      doiLine.className = 'paper-doi-line';
      doiLine.appendChild(document.createTextNode('DOI: '));
      const doiLink = document.createElement('a');
      doiLink.href = cleanDoiUrl;
      doiLink.target = '_blank';
      doiLink.rel = 'noopener noreferrer';
      doiLink.textContent = cleanDoiUrl;
      doiLine.appendChild(doiLink);
      metaEl.appendChild(doiLine);
    });
  }

  areColumnsInverted(colA, colB, pageNum = 1) {
    if (!colA || !colB) return false;
    const startsLowercaseRe = /^[a-zàáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/;
    const terminalPunctRe = /[.!?:"”]\s*$|\)\.\s*$|\]\.\s*$/;

    // For H2, extract major section numbers without a trailing dot (e.g. "3 Phân tích...");
    // For H3/H4, ONLY extract decimal subsection numbers (e.g. "3.2", "3.3", "3.4") so numbered themes like "2. Khi nào..." are never mistaken for Major Section 2!
    const extractHeadingNums = col => [...col.querySelectorAll('h2, h3, h4')]
      .map(h => {
        const txt = (h.textContent || '').trim();
        if (h.tagName === 'H2') {
          const m = txt.match(/^(\d+(?:\.\d+)*)(?!\.)\b/);
          return m ? m[1].split('.').map(n => parseInt(n, 10)) : null;
        }
        const m = txt.match(/^(\d+\.\d+(?:\.\d+)*)\b/);
        return m ? m[1].split('.').map(n => parseInt(n, 10)) : null;
      })
      .filter(Boolean);

    const compareNumTuples = (a, b) => {
      const len = Math.max(a.length, b.length);
      for (let i = 0; i < len; i++) {
        const av = a[i] ?? 0;
        const bv = b[i] ?? 0;
        if (av !== bv) return av - bv;
      }
      return 0;
    };

    const headingsA = extractHeadingNums(colA);
    const headingsB = extractHeadingNums(colB);
    if (headingsA.length > 0 && headingsB.length > 0) {
      // If colA has a higher section number than colB (e.g. 3.4 in colA vs 3.3 in colB), columns are inverted
      if (compareNumTuples(headingsA[0], headingsB[headingsB.length - 1]) > 0) {
        return true;
      }
      if (compareNumTuples(headingsA[headingsA.length - 1], headingsB[0]) < 0) {
        return false;
      }
    }

    const parasA = [...colA.querySelectorAll('p, li')].map(p => (p.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    const parasB = [...colB.querySelectorAll('p, li')].map(p => (p.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    const firstA = parasA[0] || '';
    const lastA = parasA[parasA.length - 1] || '';
    const lastB = parasB[parasB.length - 1] || '';

    // Signal 1b: colA starts directly with a decimal subsection heading (e.g. "3.2 ...") while colB has no headings
    // and colB ends with a comma "," (or colA ends mid-sentence)
    if (
      headingsA.length > 0
      && headingsB.length === 0
      && colA.firstElementChild?.matches('h2, h3, h4')
      && (/,\s*$/.test(lastB) || !terminalPunctRe.test(lastA))
    ) {
      return true;
    }

    // Signal 2: Numbered list / question inversion (e.g. colA starts with "2. " while colB ends with "1. ")
    if (/^[2-9]\.\s/.test(firstA) && /^1\.\s/.test(lastB)) {
      return true;
    }

    // Signal 3: Clause continuation across column boundary (colB ends with a comma "," and colA starts lowercase)
    if (/,\s*$/.test(lastB) && startsLowercaseRe.test(firstA) && !/,\s*$/.test(lastA)) {
      return true;
    }

    // Signal 4: Compare citation/year/section tokens against geometric leftColText & rightColText of source PDF page
    const profile = this.getSourcePageProfile(pageNum);
    if (profile?.leftColText && profile?.rightColText) {
      const leftTokens = new Set(this.extractIntegrityTokens(profile.leftColText));
      const rightTokens = new Set(this.extractIntegrityTokens(profile.rightColText));
      if (leftTokens.size >= 2 && rightTokens.size >= 2) {
        const tokensA = this.extractIntegrityTokens(colA.textContent || '');
        const tokensB = this.extractIntegrityTokens(colB.textContent || '');
        const countMatches = (arr, set) => arr.reduce((acc, t) => acc + (set.has(t) && !(leftTokens.has(t) && rightTokens.has(t)) ? 1 : 0), 0);
        const normalScore = countMatches(tokensA, leftTokens) + countMatches(tokensB, rightTokens);
        const invertedScore = countMatches(tokensA, rightTokens) + countMatches(tokensB, leftTokens);
        if (invertedScore >= normalScore + 2) {
          return true;
        }
      }
    }

    return false;
  }

  repairKnownColumnStreamSplices(root) {
    if (!root) return;
    const allParas = [...root.querySelectorAll('p')];

    allParas.forEach(p => {
      if (!p.isConnected) return;
      let html = p.innerHTML || '';

      // 1. Normalize calqued English academic capitalization brackets at start of Vietnamese words:
      //    e.g. "[n]hững hệ thống này" (from English "[t]hese systems") -> "những hệ thống này"
      if (/\[[a-zàáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]\]/i.test(html)) {
        html = html.replace(
          /(["“‘']|^|\s)\[([a-zàáảãạăắằẳẵặâấầẩẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵA-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ])\]([a-zàáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]{2,})/g,
          '$1$2$3'
        );
        p.innerHTML = html;
      }

      // 1b. Clean stray OCR/model inline glitches (stray line-number digits or foreign script fragments inside Vietnamese words)
      if (/\b(?:tìm\s+2\s+kiếm|tiến\s+3\s+gần|cảm\s+4\s+giác|trở\s+Vẻ\s+thành|đượcintended|quái\s+monstrous|phác画\s*ra|tiếnبộ)\b/i.test(html)) {
        html = html
          .replace(/\btìm\s+2\s+kiếm\b/g, 'tìm kiếm')
          .replace(/\btiến\s+3\s+gần\b/g, 'tiến gần')
          .replace(/\bcảm\s+4\s+giác\b/g, 'cảm giác')
          .replace(/\btrở\s+Vẻ\s+thành\b/g, 'trở thành')
          .replace(/\bđượcintended\b/g, 'được dùng')
          .replace(/\bquái\s+monstrous\b/g, 'quái vật khổng lồ')
          .replace(/phác画\s*ra/g, 'phác họa ra')
          .replace(/tiếnبộ/g, 'tiến bộ');
        p.innerHTML = html;
      }

      // 2. Clean mid-quote split in Leggett [59, tr. 736]:
      //    '...Và chúng ta đã trao cho cỗ máy này..." Mục tiêu duy nhất, bao trùm là thu lợi nhuận từ vốn đầu tư” [59, tr. 736].'
      if (/(?:\.\.\.|…)+["”]\s*Mục tiêu duy nhất,\s*bao trùm/i.test(html)) {
        html = html.replace(/(?:\.\.\.|…)+["”]\s*([Mm]ục tiêu duy nhất,\s*bao trùm)/, (_, m1) => ` ${m1.charAt(0).toLowerCase()}${m1.slice(1)}`);
        p.innerHTML = html;
      }

      const text = (p.textContent || '').replace(/\s+/g, ' ').trim();

      // 3. Repair Page 4/5 boundary if "chuyển đổi chúng thành các thực thể giống như máy móc..." was merged onto "bao gồm những bước đột phá"
      const page4SpliceMatch = text.match(/^(.*?\bbao gồm những bước đột phá)\s+(chuyển đổi chúng thành các thực thể giống như máy móc[\s\S]*?tạo ra một cuộc cạnh tranh giữa chúng\.)$/i);
      if (page4SpliceMatch) {
        const splitIdx = p.innerHTML.search(/chuyển đổi chúng thành các thực thể giống như máy móc/i);
        const targetPrev = [...root.querySelectorAll('p')].find(el => /—và khi làm như vậy,\s*$/.test((el.textContent || '').trim()));
        const h32 = [...root.querySelectorAll('h3')].find(h => /^3\.2\b/.test((h.textContent || '').trim()));
        if (splitIdx > 0 && (targetPrev || (h32 && h32.parentNode))) {
          const movedHtml = p.innerHTML.slice(splitIdx).trim();
          p.innerHTML = p.innerHTML.slice(0, splitIdx).trim();
          if (targetPrev) {
            targetPrev.innerHTML = `${targetPrev.innerHTML.trim()} ${movedHtml}`;
          } else if (h32 && h32.parentNode) {
            const fragP = document.createElement('p');
            fragP.innerHTML = movedHtml;
            h32.parentNode.insertBefore(fragP, h32);
          }
        }
      }

      // 4. Repair Page 5 Right-Col -> Left-Col stream splice:
      //    '...đặt câu hỏi về "Cách đối phó với các rủi ro của AI trong các lĩnh vực cờ vua (\'Deep Blue\'), \'Jeopardy!\' và \'GO\' (\'Aleph Alpha\').'
      if (/Cách đối phó với các rủi ro của AI\s+trong các lĩnh vực cờ vua/i.test(text)) {
        const splitIdx = p.innerHTML.search(/trong các lĩnh vực cờ vua/i);
        const benchmarkP = [...root.querySelectorAll('p')].find(el => /^Trong kho tài liệu,\s*có một xu hướng phổ biến/i.test((el.textContent || '').trim()));
        if (splitIdx > 0 && benchmarkP && benchmarkP.parentNode) {
          const chessHtml = p.innerHTML.slice(splitIdx).trim();
          p.innerHTML = p.innerHTML.slice(0, splitIdx).trim();
          const fragP = document.createElement('p');
          fragP.innerHTML = chessHtml;
          benchmarkP.parentNode.insertBefore(fragP, benchmarkP);
        }
      }

      // 5. Repair Page 6 Right-Col -> Left-Col stream splice:
      //    '...do AGI không được căn chỉnh (misaligned AGI) [hiểu đơn giản: ...] có thể đang đau khổ?"—đề cập cụ thể đến sự đau khổ tiềm tàng của AI...'
      if (/do AGI không được căn chỉnh[\s\S]*?có thể đang đau khổ\?/i.test(text)) {
        const splitIdx = p.innerHTML.search(/có thể đang đau khổ\?/i);
        const observeP = [...root.querySelectorAll('p')].find(el => /^Chúng tôi quan sát thấy rằng,\s*trong tài liệu đang xem xét/i.test((el.textContent || '').trim()));
        if (splitIdx > 0 && observeP && observeP.parentNode) {
          const sufferingHtml = p.innerHTML.slice(splitIdx).trim();
          p.innerHTML = p.innerHTML.slice(0, splitIdx).trim();
          const fragP = document.createElement('p');
          fragP.innerHTML = sufferingHtml;
          observeP.parentNode.insertBefore(fragP, observeP);
        }
      }

      // 6. Repair Page 6/7 boundary if "có thể được giảm xuống xấp xỉ 0,05%..." was glued onto "...hệ thống thuật toán được đề cập."
      if (/hệ thống thuật toán được đề cập\.\s*có thể được giảm xuống xấp xỉ 0,05%/i.test(text)) {
        const splitIdx = p.innerHTML.search(/có thể được giảm xuống xấp xỉ 0,05%/i);
        const misalignedP = [...root.querySelectorAll('p')].find(el => (
          el !== p && /Goldstein và Kirk-Giannini[\s\S]*?do AGI không được căn chỉnh/i.test(el.textContent || '')
        ));
        if (splitIdx > 0 && misalignedP) {
          const reducedHtml = p.innerHTML.slice(splitIdx).trim();
          p.innerHTML = p.innerHTML.slice(0, splitIdx).trim();
          misalignedP.innerHTML = `${misalignedP.innerHTML.trim()} ${reducedHtml}`;
        }
      }

      // 7. Repair Page 7 (s00146-026-02850-z) Right-Col -> Left-Col splice:
      //    Right column ended with "...chinh phục tất cả 52 tiểu bang," and was spliced directly into Left column "sự chấp nhận và sử dụng các tương lai này..."
      //    while Section 4 ("4 Bốn kịch bản cho năm 2045") appeared after Subsection 4.1 ("4.1 Kịch bản 1...").
      if (/chinh phục tất cả 52 tiểu bang,\s*sự chấp nhận và sử dụng các tương lai này/i.test(text)) {
        const splitIdx = p.innerHTML.search(/sự chấp nhận và sử dụng các tương lai này/i);
        const rightColFirstP = [...root.querySelectorAll('p')].find(el => /^Khi xử lý ba yếu tố chính của cuộc khủng hoảng/i.test((el.textContent || '').trim()));
        if (splitIdx > 0 && rightColFirstP && rightColFirstP.parentNode === p.parentNode) {
          const leftColStartHtml = p.innerHTML.slice(splitIdx).trim();
          p.innerHTML = p.innerHTML.slice(0, splitIdx).trim();
          const leftStartP = document.createElement('p');
          leftStartP.innerHTML = leftColStartHtml;
          const parent = p.parentNode;
          // Move leftStartP and all following siblings of p (which are the rest of Left Column: Section 3 continuation + Section 4 intro) before rightColFirstP!
          const trailingLeftNodes = [];
          let sib = p.nextSibling;
          while (sib) {
            trailingLeftNodes.push(sib);
            sib = sib.nextSibling;
          }
          parent.insertBefore(leftStartP, rightColFirstP);
          trailingLeftNodes.forEach(node => parent.insertBefore(node, rightColFirstP));
        }
      }
    });
  }

  normalizeTablesInContainer(root) {
    if (!root) return;
    let autoTableCounter = 1;
    [...root.querySelectorAll('table')].forEach(table => {
      if (table.classList.contains('figure-translation-table')) return;

      // Determine max column count across rows
      const allRows = [...table.querySelectorAll('tr')];
      let maxCols = 1;
      allRows.forEach(tr => {
        const cols = [...tr.children].reduce((sum, cell) => sum + (parseInt(cell.getAttribute('colspan') || '1', 10) || 1), 0);
        if (cols > maxCols) maxCols = cols;
      });

      // Check if the first row is a single-cell "Bảng N ..." title row without proper colspan
      const firstRow = allRows[0];
      if (firstRow && firstRow.children.length === 1 && maxCols > 1) {
        const firstCell = firstRow.children[0];
        const cellText = (firstCell.textContent || '').replace(/\s+/g, ' ').trim();
        const tableTitleMatch = cellText.match(/^(?:Bảng|Table)\s*(\d+)\b/i);
        if (tableTitleMatch || (!firstCell.hasAttribute('colspan') && firstRow.parentElement?.tagName === 'THEAD' && allRows.length >= 3)) {
          let captionEl = table.querySelector('caption');
          if (!captionEl) {
            captionEl = document.createElement('caption');
            captionEl.className = 'table-caption';
            captionEl.innerHTML = firstCell.innerHTML.trim();
            table.insertBefore(captionEl, table.firstChild);
          }
          if (tableTitleMatch) {
            const tNum = tableTitleMatch[1];
            const wrapper = table.closest('.table-scroll') || table;
            if (!wrapper.id) wrapper.id = `table-${tNum}`;
          }
          const parentSec = firstRow.parentElement;
          firstRow.remove();
          if (parentSec && parentSec.tagName === 'THEAD' && parentSec.children.length === 0) {
            // Promote the next row (actual column headers) into THEAD if tbody starts with TH/bold headers
            const tbody = table.querySelector('tbody');
            const firstBodyRow = tbody?.querySelector('tr');
            if (firstBodyRow) {
              [...firstBodyRow.children].forEach(c => {
                if (c.tagName === 'TD') {
                  const th = document.createElement('th');
                  th.innerHTML = c.innerHTML;
                  if (c.hasAttribute('colspan')) th.setAttribute('colspan', c.getAttribute('colspan'));
                  if (c.hasAttribute('rowspan')) th.setAttribute('rowspan', c.getAttribute('rowspan'));
                  c.replaceWith(th);
                }
              });
              parentSec.appendChild(firstBodyRow);
            } else {
              parentSec.remove();
            }
          }
        }
      }

      // Ensure table wrapper has an id="table-N" so in-text mentions like "Bảng 1" can jump to it
      const wrapper = table.closest('.table-scroll') || table;
      if (!wrapper.id) {
        const capText = (table.querySelector('caption')?.textContent || '').trim();
        const m = capText.match(/^(?:Bảng|Table)\s*(\d+)\b/i);
        const tNum = m ? m[1] : String(autoTableCounter++);
        if (!root.querySelector(`#table-${tNum}`)) {
          wrapper.id = `table-${tNum}`;
        }
      }
    });

    // Also assign id="figure-N" to figures so in-text mentions like "Hình 1" can jump to them
    let autoFigCounter = 1;
    [...root.querySelectorAll('figure.paper-figure, figure.figure-wrapper')].forEach(fig => {
      if (fig.id) return;
      const capText = (fig.querySelector('figcaption')?.textContent || '').trim();
      const m = capText.match(/^(?:Hình|Figure|Fig\.?)\s*(\d+)\b/i);
      const fNum = m ? m[1] : String(autoFigCounter++);
      if (!root.querySelector(`#figure-${fNum}`)) {
        fig.id = `figure-${fNum}`;
      }
    });
  }

  consolidateDocumentFootnotes(root) {
    if (!root) return;
    // Consolidate footnotes to the end of the article body (right before .references-section)
    // when operating on the multi-page document container so footnotes never split paragraphs on A4 pages
    const sections = [...root.querySelectorAll('section.source-page')];
    const fnBlocks = [...root.querySelectorAll('.page-footnotes')];
    if (fnBlocks.length === 0) return;
    if (sections.length <= 1 && !root.querySelector('.references-section')) return;

    const footnoteMap = new Map();
    const unnumberedParas = [];

    fnBlocks.forEach(block => {
      [...block.querySelectorAll('p')].forEach(p => {
        const supEl = p.querySelector('sup');
        const supDigits = (supEl?.textContent || '').replace(/\D+/g, '');
        const textDigits = ((p.textContent || '').trim().match(/^(\d{1,2})\b/) || [])[1] || '';
        const fnNum = parseInt(supDigits || textDigits, 10);
        if (Number.isInteger(fnNum) && fnNum > 0) {
          if (!footnoteMap.has(fnNum)) {
            footnoteMap.set(fnNum, p.cloneNode(true));
          }
        } else {
          unnumberedParas.push(p.cloneNode(true));
        }
      });
      block.remove();
    });

    if (footnoteMap.size === 0 && unnumberedParas.length === 0) return;

    const consolidated = document.createElement('div');
    consolidated.className = 'page-footnotes consolidated-footnotes';
    const titleEl = document.createElement('div');
    titleEl.className = 'footnotes-title';
    titleEl.textContent = 'Chú thích (Footnotes)';
    consolidated.appendChild(titleEl);

    [...footnoteMap.keys()]
      .sort((a, b) => a - b)
      .forEach(fnNum => {
        const p = footnoteMap.get(fnNum);
        p.id = `footnote-${fnNum}`;
        consolidated.appendChild(p);
      });
    unnumberedParas.forEach(p => consolidated.appendChild(p));

    const firstRefSection = root.querySelector('.references-section');
    if (firstRefSection && firstRefSection.parentNode) {
      firstRefSection.parentNode.insertBefore(consolidated, firstRefSection);
    } else if (sections.length > 0) {
      sections[sections.length - 1].appendChild(consolidated);
    } else {
      root.appendChild(consolidated);
    }
  }

  extractPageFootnotesToBottom(root) {
    if (!root) return;
    const footnoteParas = [];
    const candidates = [...root.querySelectorAll('p')].filter(p => (
      !p.closest('figcaption, table, .authors-block, .abstract-box, .references-section, .callout, .page-footnotes, .source-page-toolbar')
    ));

    candidates.forEach(p => {
      const htmlTrim = (p.innerHTML || '').trim();
      const textTrim = (p.textContent || '').replace(/\s+/g, ' ').trim();
      if (!textTrim || textTrim.length > 650) return;

      const startsWithSupDigit = /^<sup\b[^>]*>\s*\d{1,2}\s*<\/sup>\s*\S/i.test(htmlTrim);
      // Plain footnote: starts with single digit 1-9 followed by a space (NOT a dot ".") and an uppercase letter
      const plainFootnoteMatch = textTrim.match(/^([1-9])\s+([A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ][\s\S]+)$/);

      if (startsWithSupDigit) {
        footnoteParas.push(p);
      } else if (plainFootnoteMatch) {
        const fnNum = plainFootnoteMatch[1];
        p.innerHTML = p.innerHTML.trim().replace(/^[1-9]\s+/, `<sup>${fnNum}</sup> `);
        footnoteParas.push(p);
      }
    });

    if (footnoteParas.length === 0) return;

    let fnContainer = root.querySelector('.page-footnotes');
    if (!fnContainer) {
      fnContainer = document.createElement('div');
      fnContainer.className = 'page-footnotes';
      const refSection = [...root.children].find(el => el.matches('.references-section'));
      if (refSection) {
        root.insertBefore(fnContainer, refSection);
      } else {
        root.appendChild(fnContainer);
      }
    }
    footnoteParas.forEach(p => fnContainer.appendChild(p));
  }

  cleanAndStitchProseInContainer(root) {
    if (!root) return;

    // 1. Repair PDF column-stream splices, preserve multi-column grids, and consolidate footnotes
    this.repairKnownColumnStreamSplices(root);
    [...root.querySelectorAll('.layout-2col, .book-columns-2')].forEach(grid => {
      const pageSec = grid.closest('section.source-page[data-source-page]');
      const pageNum = parseInt(pageSec?.getAttribute('data-source-page') || '1', 10) || 1;
      const cols = [...grid.children].filter(c => c.tagName === 'DIV');
      if (cols.length === 2 && this.areColumnsInverted(cols[0], cols[1], pageNum)) {
        grid.insertBefore(cols[1], cols[0]);
      }
    });
    this.extractPageFootnotesToBottom(root);
    this.consolidateDocumentFootnotes(root);
    this.normalizeTablesInContainer(root);

    // 2. Deduplicate repeated "Tài liệu tham khảo (tiếp theo)" headings across consecutive reference pages
    const refSections = [...root.querySelectorAll('.references-section')];
    if (refSections.length > 1) {
      refSections.slice(1).forEach(sec => {
        sec.classList.add('references-continuation');
        sec.querySelectorAll(':scope > h2, :scope > h3').forEach(h => h.remove());
      });
    }

    const isProseParagraph = p => (
      p && p.tagName === 'P'
      && !p.closest('figcaption, table, .authors-block, .references-section, .page-footnotes, .source-page-toolbar')
    );

    const paragraphs = [...root.querySelectorAll('p')].filter(isProseParagraph);
    const trailingEllipsisRe = /(?:\s*(?:\.\.\.|…|\.\s*\.\s*\.))+["”']?\s*$/;
    const leadingEllipsisRe = /^\s*(?:\.\.\.|…|\.\s*\.\s*\.)+\s*/;
    const terminalPunctRe = /[.!?:"”]\s*$|\)\.\s*$|\]\.\s*$/;
    const startsLowercaseRe = /^[a-zàáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/;
    const hangingConnectorRe = /(?:&|\b(?:và|hoặc|của|cho|với|từ|trong|trên|dưới|về|bởi|như|rằng|là))\s*$/i;

    // First clean any inline "...<br>..." or stray <br> inside prose paragraphs
    paragraphs.forEach(p => {
      if (p.querySelector('br')) {
        p.innerHTML = p.innerHTML
          .replace(/(?:\.\.\.|…|\.\s*\.\s*\.)?\s*<br\s*\/?>\s*(?:\.\.\.|…|\.\s*\.\s*\.)?/gi, ' ')
          .replace(/\s{2,}/g, ' ')
          .trim();
      }
      // Also clean inline "... ..." where ellipsis was inserted mid-sentence
      if (/(?:\.\.\.|…)\s+(?:\.\.\.|…)/.test(p.innerHTML)) {
        p.innerHTML = p.innerHTML.replace(/(?:\.\.\.|…)\s+(?:\.\.\.|…)/g, ' ');
      }
    });

    const hardBlockers = [...root.querySelectorAll('h1, h2, h3, h4, .references-section, ol, ul, blockquote')];

    for (let i = 0; i < paragraphs.length; i++) {
      const p = paragraphs[i];
      if (!p.isConnected) continue;

      let pText = (p.textContent || '').trim();
      const hadTrailingEllipsis = trailingEllipsisRe.test(pText);
      if (hadTrailingEllipsis) {
        p.innerHTML = p.innerHTML.replace(/(?:\s*(?:\.\.\.|…|\.\s*\.\s*\.))+["”']?\s*$/, '').trim();
        pText = (p.textContent || '').trim();
      }
      if (leadingEllipsisRe.test(pText)) {
        p.innerHTML = p.innerHTML.replace(/^\s*(?:\.\.\.|…|\.\s*\.\s*\.)+\s*/, '').trim();
        pText = (p.textContent || '').trim();
      }

      if (i + 1 >= paragraphs.length) continue;
      const nextP = paragraphs[i + 1];
      if (!nextP || !nextP.isConnected) continue;

      // Do not merge across an abstract box, callout, or blockquote boundary
      if (Boolean(p.closest('.abstract-box')) !== Boolean(nextP.closest('.abstract-box'))) continue;
      if (Boolean(p.closest('.callout')) !== Boolean(nextP.closest('.callout'))) continue;
      if (p.closest('blockquote') !== nextP.closest('blockquote')) continue;

      let nextText = (nextP.textContent || '').trim();
      const hadLeadingEllipsis = leadingEllipsisRe.test(nextText);
      if (hadLeadingEllipsis) {
        nextP.innerHTML = nextP.innerHTML.replace(/^\s*(?:\.\.\.|…|\.\s*\.\s*\.)+\s*/, '').trim();
        nextText = (nextP.textContent || '').trim();
      }

      const endsIncomplete = !terminalPunctRe.test(pText);
      const endsWithHangingConnector = hangingConnectorRe.test(pText);
      const nextStartsLower = startsLowercaseRe.test(nextText);
      const endsWithCommaOrSemi = /[,;]\s*$/.test(pText);
      const openParens = (pText.match(/\(/g) || []).length;
      const closeParens = (pText.match(/\)/g) || []).length;
      const hasUnclosedParen = openParens > closeParens;

      // Do not merge if there is a heading (h1-h4), list, or references section between p and nextP.
      // For floating figures/tables (.table-scroll, figure), allow stitching across them ONLY when a sentence is unmistakably cut in half (e.g. endsIncomplete && nextStartsLower or hasUnclosedParen)
      const hasHardBlockerBetween = (() => {
        if (p.parentElement === nextP.parentElement) {
          let sib = p.nextElementSibling;
          while (sib && sib !== nextP) {
            if (sib.matches('h1, h2, h3, h4, .references-section, ol, ul, blockquote')) {
              return true;
            }
            if (sib.matches('figure, .table-scroll') && !((endsIncomplete && nextStartsLower) || hasUnclosedParen)) {
              return true;
            }
            sib = sib.nextElementSibling;
          }
          return false;
        }
        const hasHeadingOrList = hardBlockers.some(el => (
          el.isConnected
          && (p.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)
          && (el.compareDocumentPosition(nextP) & Node.DOCUMENT_POSITION_FOLLOWING)
        ));
        if (hasHeadingOrList) return true;
        if (!((endsIncomplete && nextStartsLower) || hasUnclosedParen)) {
          const mediaBlockers = [...root.querySelectorAll('figure, .table-scroll')];
          return mediaBlockers.some(el => (
            el.isConnected
            && (p.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)
            && (el.compareDocumentPosition(nextP) & Node.DOCUMENT_POSITION_FOLLOWING)
          ));
        }
        return false;
      })();
      if (hasHardBlockerBetween) continue;

      // Specific repair for LTA Page 2 override rate contrast sentence if "thấp" was dropped at the split boundary
      if (/tỷ lệ ghi đè cao/i.test(pText) && /^tỷ lệ ghi đè có thể phản ánh hiệu suất tốt/i.test(nextText)) {
        nextP.innerHTML = nextP.innerHTML.replace(/^tỷ lệ ghi đè/i, 'Tỷ lệ ghi đè thấp');
        nextText = (nextP.textContent || '').trim();
        p.innerHTML = `${p.innerHTML.trim()} ${nextP.innerHTML.trim()}`;
        delete p.dataset.termsFormatted;
        nextP.remove();
        i -= 1;
        continue;
      }

      const sameSourcePage = p.closest('section.source-page') === nextP.closest('section.source-page');
      const endsWithComma = /,\s*$/.test(pText);
      const startsCommonWordAfterComma = /^(Các|Những|Một|Việc|Sự|Trong|Trên|Dưới|Để|Khi|Nếu|Mặc dù|Tuy nhiên|Do đó|Ngoài ra|Hơn nữa|Chẳng hạn|Ví dụ|Bằng|Theo|Với|Từ|Cho|Về)\s/.test(nextText);

      // If p ends with a comma (e.g. "Ngược lại,") and nextP starts with a common word capitalized only because it was at the top of a column ("Các nhà phê bình...")
      if (endsWithComma && startsCommonWordAfterComma) {
        nextP.innerHTML = nextP.innerHTML.replace(
          /^(\s*)([A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ])/,
          (_, ws, ch) => ws + ch.toLowerCase()
        );
        p.innerHTML = `${p.innerHTML.trim()} ${nextP.innerHTML.trim()}`;
        delete p.dataset.termsFormatted;
        nextP.remove();
        i -= 1;
        continue;
      }

      const shouldMerge = sameSourcePage
        ? (hadTrailingEllipsis || hadLeadingEllipsis || endsWithHangingConnector || hasUnclosedParen || endsWithCommaOrSemi || (endsIncomplete && nextStartsLower) || nextStartsLower)
        : (hadTrailingEllipsis || endsWithHangingConnector || hasUnclosedParen || endsWithCommaOrSemi || (endsIncomplete && (nextStartsLower || hadLeadingEllipsis || /^[A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ(]/.test(nextText))));

      if (shouldMerge) {
        if (!endsIncomplete && nextStartsLower && !hadTrailingEllipsis && !hadLeadingEllipsis && !endsWithHangingConnector) {
          // p ended with a period, and nextP started with a lowercase letter (e.g. split mid-paragraph by figure/column)
          // Capitalize first letter of nextP and merge into p so the paragraph stays whole
          nextP.innerHTML = nextP.innerHTML.replace(
            /^(\s*)([a-zàáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ])/,
            (_, ws, ch) => ws + ch.toUpperCase()
          );
        }
        p.innerHTML = `${p.innerHTML.trim()} ${nextP.innerHTML.trim()}`;
        delete p.dataset.termsFormatted;
        nextP.remove();
        i -= 1;
      }
    }

    // 3. Apply visual formatting for bilingual terms + "[hiểu đơn giản: ...]" (only in explain mode), and interactive links for footnotes/citations
    //    Auto TOC is added ONLY during HTML export so live view & PDF print stay faithful to the original PDF!
    this.formatBeginnerExplanationsAndTerms(root);
    this.linkifyCitationsAndFootnotes(root);
    root.querySelectorAll('.auto-doc-toc-box').forEach(el => el.remove());
  }

  generateAutoTableOfContents(root) {
    if (!root) return;
    // Remove existing auto-generated TOC so we rebuild cleanly as new chunks stream in
    root.querySelectorAll('.auto-doc-toc-box').forEach(el => el.remove());

    const headings = [...root.querySelectorAll('h2, h3')].filter(h => (
      !h.closest('.references-continuation, .source-page-toolbar, .auto-doc-toc-box')
      && (h.textContent || '').trim().length >= 2
    ));
    const h2Count = headings.filter(h => h.tagName === 'H2').length;
    if (h2Count < 2 || headings.length < 3) return;

    const nav = document.createElement('nav');
    nav.className = 'auto-doc-toc-box';
    nav.setAttribute('aria-label', 'Mục lục bài viết');
    const details = document.createElement('details');
    details.open = true;
    const summary = document.createElement('summary');
    summary.innerHTML = '<span>📑 Mục lục nội dung (Table of Contents)</span><small style="font-weight:400; opacity:0.75;">Nhấn để thu gọn / mở rộng</small>';
    const ul = document.createElement('ul');

    headings.forEach((h, idx) => {
      if (!h.id) {
        h.id = `doc-sec-${idx + 1}`;
      }
      const li = document.createElement('li');
      li.className = h.tagName === 'H3' ? 'toc-level-h3' : 'toc-level-h2';
      const a = document.createElement('a');
      a.href = `#${h.id}`;
      a.textContent = (h.textContent || '').replace(/\s+/g, ' ').trim();
      li.appendChild(a);
      ul.appendChild(li);
    });

    details.append(summary, ul);
    nav.appendChild(details);

    const abstractBox = root.querySelector('.abstract-box');
    const authorsBlock = root.querySelector('.authors-block');
    const h1 = root.querySelector('h1');
    const anchor = abstractBox || authorsBlock || h1;
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(nav, anchor.nextSibling);
    }
  }

  formatBeginnerExplanationsAndTerms(root) {
    if (!root) return;
    // In 'standard' mode ("Bản dịch gốc"), never auto-bold English parentheticals or render "[hiểu đơn giản: ...]" notes
    if (this.translationStyleMode === 'standard') {
      root.querySelectorAll('.term-explain').forEach(el => el.remove());
      root.querySelectorAll('.term-gloss, .term-vi, .term-en').forEach(span => {
        span.replaceWith(...span.childNodes);
      });
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      const nodesToClean = [];
      let n;
      while ((n = walker.nextNode())) {
        if (/\[hiểu đơn giản:\s*[^\]]+\]/i.test(n.nodeValue || '')) {
          nodesToClean.push(n);
        }
      }
      nodesToClean.forEach(t => {
        t.nodeValue = t.nodeValue.replace(/\s*\[hiểu đơn giản:\s*[^\]]+\]/gi, '');
      });
      root.normalize();
      return;
    }

    const blocks = [...root.querySelectorAll('p, li, td, blockquote')].filter(el => (
      !el.closest('.references-section, .authors-block, .source-page-toolbar, .figure-action-bar')
      && (/\([^()\n]{2,220}\)/.test(el.textContent || '') || (el.textContent || '').toLowerCase().includes('hiểu đơn giản') || el.querySelector('.term-gloss, .term-vi, .term-en, .term-explain'))
    ));
    if (blocks.length === 0) return;

    const isAcademicCitation = str => {
      const s = String(str || '').trim();
      if (!/\b(?:1[789]\d{2}|20\d{2})[a-c]?\b/.test(s)) return false;
      // Direct year / multi-year "(1795/1983)", "(2020, 2021)"
      if (/^(?:1[789]\d{2}|20\d{2})[a-c]?(?:\s*[/,;-]\s*(?:1[789]\d{2}|20\d{2}|[a-c]|tr\.?\s*\d+|p\.?\s*\d+))*$/i.test(s)) return true;
      // Author-Year citation e.g. "(Barrett 2007)", "(Bull 1977; Buzan 2004)", "(IPCC 2022a, b)", "(Bostrom và Cirkovic 2008)"
      if (/\b(?:et\s+al\.?|và\s+cộng\s+sự|và\s+nnk)\b/i.test(s)) return true;
      if (/;\s*[A-ZÀ-Ỵ]/.test(s)) return true;
      if (/^(?:xem(?:\s+thêm)?|ví\s+dụ|e\.g\.|cf\.|trích\s+trong)\b/i.test(s)) return true;
      if (/^[A-ZÀ-Ỵ][A-Za-zÀ-ỹ'`’-]+(?:\s+(?:và|and|&|et\s+al\.?|[A-ZÀ-Ỵ][A-Za-zÀ-ỹ'`’-]+)){0,4}\s*,?\s*(?:1[789]\d{2}|20\d{2})[a-c]?(?:\s*[,;:/–-]\s*(?:1[789]\d{2}|20\d{2}|[a-c]|\d+|tr\.?\s*\d+|p\.?\s*\d+|chương\s*\d+))*$/i.test(s)) {
        return true;
      }
      return false;
    };

    const isEnglishGloss = parenInner => {
      const s = String(parenInner || '').replace(/\[hiểu đơn giản:[^\]]+\]/gi, '').trim();
      if (!s || s.length < 2) return false;
      if (isAcademicCitation(s)) return false;
      if (/^(?:≈\s*)?RCP\s*[\d.]/i.test(s)) return false;
      if (/^(?:xem|ví dụ|e\.g\.|i\.e\.|bảng|table|hình|fig|mục|section|chương|chapter|\d{4}|[\d\s,–-]+)\b/i.test(s)) return false;
      if (/ALL\s*=/i.test(s)) return false;
      if (/@|https?:\/\//i.test(s)) return false;
      if (/^(?:RQ\s*[I123V]+|Câu hỏi nghiên cứu.*|WoS.*|CC BY.*|Jascha Bareis|Clemens Ackerl|Reinhard Heil)$/i.test(s)) return false;
      if (/^(?:xã hội|công bố|hoặc tước bỏ|dù có thể còn xa xôi|nhiều hơn nữa|không nhất thiết.*|về vật chất.*|vật chất.*|nếu có|ít nhất|để được chỉ định.*|có thể vận hành.*|do đó là.*|tự|và chỉ ra cách|chỉ đơn giản là|các|xa vời|địa|được dự đoán|để lôi kéo.*|nếu làm xao lãng.*|và rủi ro sinh tồn|mất|siêu|bất|về mặt cá nhân.*|sự phát triển của|chẳng hạn như.*|câu hỏi nghiên cứu.*)$/i.test(s)) return false;
      const strippedAllowedVi = s.replace(/\b(?:gọi tắt là|viết tắt là|còn gọi là|hay|hoặc|tức là|tức|ví dụ|gồm|chủ nghĩa|thuyết|lòng|tư duy|cú bộc phát|mã số tài trợ|các hệ thống AI giao tiếp)[^)]*/gi, '').trim();
      const hasViDiacritics = /[àáảãạăắằẳẵặâấầẩẫậđèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]/i.test(strippedAllowedVi);
      if (hasViDiacritics) return false;
      return /[a-zA-Z]{2,}/.test(strippedAllowedVi);
    };

    const boundaryRe = new RegExp(
      '(?:'
      + '(?:nghiên\\s+cứu\\s+khoa\\s+học\\s+đã\\s+qua|bài\\s+báo\\s+khoa\\s+học\\s+đã\\s+qua|ấn\\s+phẩm\\s+học\\s+thuật\\s+đã\\s+qua|ấn\\s+phẩm\\s+chưa\\s+qua|bài\\s+báo\\s+được|tài\\s+liệu\\s+được|tập\\s+hợp\\s+các\\s+tài\\s+liệu\\s+được|kịch\\s+bản\\s+tương\\s+lai|phạm\\s+vi\\s+tranh\\s+luận|cuộc\\s+tranh\\s+luận|tranh\\s+luận|diễn\\s+ngôn(?:\\s+chủ\\s+đạo)?|sự\\s+kết\\s+thúc|sự\\s+ra\\s+đời|sự\\s+xuất\\s+hiện|sự\\s+tiến\\s+bộ|khả\\s+năng\\s+xảy\\s+ra|xác\\s+suất\\s+để|từ\\s+góc\\s+độ|xuất\\s+phát\\s+từ\\s+phong\\s+trào|xuất\\s+phát\\s+từ|phản\\s+ứng\\s+bằng|tập\\s+trung\\s+vào\\s+các\\s+giá\\s+trị\\s+được\\s+bảo\\s+vệ\\s+như|trình\\s+bày\\s+trọng\\s+tâm\\s+về|xem\\s+agi\\s+như|coi\\s+ngang\\s+hàng\\s+với\\s+con\\s+người\\s+như|được\\s+hiểu\\s+như\\s+là|được\\s+hiểu\\s+như|gắn\\s+liền\\s+với\\s+các\\s+sự\\s+kiện\\s+tương\\s+lai|các\\s+phép\\s+tính\\s+mang\\s+tính\\s+suy\\s+đoán|phép\\s+tính\\s+mang\\s+tính\\s+suy\\s+đoán|bao\\s+quát\\s+được\\s+lượng|bao\\s+quát\\s+được|vị\\s+thế\\s+quyền\\s+lực\\s+của|quyền\\s+sở\\s+hữu\\s+đối\\s+với\\s+hạ\\s+tầng\\s+cơ\\s+sở|phân\\s+bổ\\s+các\\s+nguồn|xem\\s+xét\\s+các\\s+vấn\\s+đề\\s+về|xem\\s+xét\\s+các|bắt\\s+nhịp\\s+với|xoay\\s+quanh\\s+ý\\s+niệm\\s+về|xoay\\s+quanh\\s+câu\\s+hỏi|xoay\\s+quanh|dưới\\s+dạng\\s+các|dưới\\s+dạng|theo\\s+khuôn\\s+khổ|theo\\s+thể\\s+thức|trong\\s+các\\s+lĩnh\\s+vực|các\\s+lĩnh\\s+vực|tại\\s+điểm\\s+giao\\s+thoa\\s+giữa\\s+giới\\s+công\\s+nghệ|một\\s+tuyên\\s+bố\\s+từ|tuyên\\s+bố\\s+từ|làm\\s+việc\\s+thuộc|áp\\s+đặt\\s+trách\\s+nhiệm\\s+pháp\\s+lý\\s+đối\\s+với|những\\s+đặc\\s+điểm\\s+của|đặt\\s+tên\\s+một\\s+cách\\s+thích\\s+hợp\\s+là|thậm\\s+chí\\s+còn\\s+được\\s+gọi\\s+là|nhận\\s+thức\\s+được|thay\\s+đổi\\s+từ\\s+ai\\s+sang\\s+agi\\s+và|tiềm\\s+tàng\\s+do|liên\\s+quan\\s+đến|thông\\s+qua\\s+việc|dựa\\s+trên|với\\s+xu\\s+hướng|coi\\s+là|đúc\\s+rút\\s+ra|đề\\s+xuất|gợi\\s+ý|phản\\s+ánh|chỉ\\s+ra|lưu\\s+ý|viện\\s+dẫn|phạm\\s+phải|cung\\s+cấp|tạo\\s+ra|hướng\\s+tới|gọi\\s+là|được\\s+gọi\\s+là|bị\\s+thúc\\s+đẩy\\s+bởi|vào\\s+các\\s+hệ\\s+thống|sự\\s+xuất\\s+hiện\\s+của|sản\\s+xuất\\s+các|gán\\s+các\\s+năng\\s+lực\\s+như|dùng\\s+hoán\\s+đổi\\s+cho\\s+các\\s+thuật\\s+ngữ\\s+như|trong\\s+tập\\s+hợp|bỏ\\s+qua\\s+các|cùng\\s+một\\s+số|liệu\\s+các|đề\\s+cập\\s+đến\\s+việc\\s+đạt\\s+được\\s+các\\s+trạng\\s+thái\\s+tinh\\s+thần\\/nhận\\s+thức\\s+như|những\\s+tiêu\\s+chí\\s+suy\\s+đoán\\s+như|phát\\s+triển\\s+thành|ủng\\s+hộ\\s+việc\\s+tạo\\s+ra|vận\\s+hành\\s+bằng|cho\\s+phép\\s+tính\\s+về|tương\\s+tự\\s+như\\s+vậy|bằng\\s+cách\\s+nào|bao\\s+gồm\\s+các\\s+nhiệm\\s+vụ\\s+như\\s+chỉ\\s+huy\\s+và\\s+kiểm\\s+soát\\s+từ|quan\\s+sát\\s+được\\s+trong|hiểu\\s+biết\\s+dựa\\s+trên|nhầm\\s+lẫn\\s+với|khuôn\\s+khổ\\s+đạo\\s+đức\\s+gây\\s+nhiều\\s+tranh\\s+cãi|tiến\\s+hành|trình\\s+bày|bao\\s+gồm|khảo\\s+sát|thảo\\s+luận\\s+về\\s+ai\\s+như|các\\s+quan\\s+điểm\\s+về|tổng\\s+quan\\s+tài\\s+liệu\\s+của\\s+họ\\s+về|nhằm\\s+mục\\s+tiêu|nhằm|tài\\s+trợ\\s+bởi|dán\\s+nhãn\\s+là|nghiên\\s+cứu\\s+trong|thể\\s+hiện|sử\\s+dụng|cung\\s+cấp\\s+các|làm\\s+việc\\s+với\\s+các\\s+tiền\\s+đề\\s+vững\\s+chắc\\s+làm|hỗ\\s+trợ\\s+nâng\\s+cao|nghiên\\s+cứu\\s+rủi\\s+ro\\s+sinh\\s+tồn\\s+trong|những\\s+người\\s+ủng\\s+hộ|bác\\s+bỏ\\s+cách\\s+định\\s+nghĩa\\s+mang\\s+tính\\s+cơ\\s+giới\\s+và|tạp\\s+chí\\s+của|kích\\s+thích\\s+trí\\s+tưởng\\s+tượng\\s+và|chúng|gắn\\s+chặt\\s+với|mang\\s+tính|phê\\s+phán\\s+về|ảnh\\s+hưởng\\s+khác\\s+nhau\\s+như|cốt\\s+lõi\\s+về|nghiên\\s+cứu\\s+về|AI\\s+cấp\\s+dưới\\s+con\\s+người\\s+và|nhắc\\s+lại\\s+các\\s+khái\\s+niệm\\s+về|tuyên\\s+bố\\s+khả\\s+năng\\s+xảy\\s+ra|ngụ\\s+ý|bài\\s+viết\\s+về|câu\\s+hỏi\\s+về\\s+việc|trách\\s+nhiệm\\s+của|được\\s+xây\\s+dựng\\s+dựa\\s+trên|được\\s+định\\s+nghĩa\\s+là|được\\s+mô\\s+tả\\s+là|được\\s+xem\\s+là|được\\s+coi\\s+là|được\\s+biết\\s+đến\\s+như|được\\s+biết\\s+đến\\s+với\\s+tên\\s+gọi|còn\\s+gọi\\s+là|tức\\s+là|nghĩa\\s+là|ví\\s+dụ\\s+như|chẳng\\s+hạn\\s+như|đặc\\s+biệt\\s+là|chủ\\s+yếu\\s+là|nhất\\s+là|cụ\\s+thể\\s+là|đó\\s+là|những\\s+gì|những\\s+người|bất\\s+chấp|thông\\s+qua|dẫn\\s+đến|gây\\s+ra|tạo\\s+nên|đem\\s+lại|mang\\s+lại|đòi\\s+hỏi|yêu\\s+cầu|thúc\\s+đẩy|khuyến\\s+khích|ngăn\\s+chặn|hạn\\s+chế|kiểm\\s+soát|quản\\s+lý|đánh\\s+giá|phân\\s+tích|xác\\s+định|nhấn\\s+mạnh|khẳng\\s+định|cho\\s+thấy|chứng\\s+minh|giải\\s+thích|mô\\s+tả|đề\\s+cập\\s+đến|ám\\s+chỉ)'
      + '(?:\\s+(?:về|của|đối\\s+với|xoay\\s+quanh|một\\s+hoặc\\s+nhiều|một|các|những))?'
      + '|\\b(?:từ\\s+khóa|khi|trong|là|như\\s+một|như\\s+các|như\\s+là|như|theo|do|vào|với|cho|để|bằng|tại|trên|dưới|hay|hoặc|và|về|từ|bởi|giữa|qua|trước|sau|ngoài|cùng)\\b(?:\\s+(?:một\\s+hoặc\\s+nhiều|một|các|những))?'
      + ')\\s+',
      'gi'
    );

    const fixedTailTermRe = /(mô\s+hình\s+tăng\s+trưởng\s+theo\s+chủ\s+nghĩa\s+gia\s+tốc|AI\s+đa\s+dụng|người\s+đấu\s+với\s+máy|cộng\s+đồng\s+nghiên\s+cứu\s+rủi\s+ro\s+sinh\s+tồn(?:\s+từ\s+AI)?|tương\s+lai\s+rủi\s+ro\s+sinh\s+tồn\s+từ\s+AI|khoảng\s+thời\s+gian\s+cơ\s+hội\s+rất\s+ngắn|hệ\s+thống\s+đo\s+lường\s+định\s+lượng|sự\s+thổi\s+phồng\s+cường\s+điệu\s+xung\s+quanh\s+AI|Bộ\s+Nghiên\s+cứu,\s+Công\s+nghệ\s+và\s+Không\s+gian\s+Liên\s+bang\s+Đức|tập\s+hợp\s+tài\s+liệu\s+nghiên\s+cứu)\s*$/i;

    const splitViPrefixAndTerm = beforeStr => {
      // 1. If beforeStr ends with a quoted term ("..." or “...”), that quoted phrase is the exact Vietnamese term
      const quoteMatch = beforeStr.match(/(["“‘'][^"”’']{2,90}["”’'])\s*$/);
      if (quoteMatch && quoteMatch.index !== undefined) {
        return {
          prefix: beforeStr.slice(0, quoteMatch.index),
          viTerm: beforeStr.slice(quoteMatch.index)
        };
      }

      // 2. Check fixed multi-word terms that contain internal prepositions/conjunctions
      const fixedMatch = beforeStr.match(fixedTailTermRe);
      if (fixedMatch && fixedMatch.index !== undefined) {
        return {
          prefix: beforeStr.slice(0, fixedMatch.index),
          viTerm: beforeStr.slice(fixedMatch.index)
        };
      }

      // 3. Otherwise start after the last clause punctuation
      let clauseStart = 0;
      const punctRe = /[,.;:!?—–()[\]"“”·\n]/g;
      let pm;
      while ((pm = punctRe.exec(beforeStr)) !== null) {
        clauseStart = pm.index + pm[0].length;
      }
      let prefix = beforeStr.slice(0, clauseStart);
      let clause = beforeStr.slice(clauseStart);

      // 4. Find the last discourse/verb/preposition boundary inside clause
      const matches = [...clause.matchAll(boundaryRe)];
      for (let i = matches.length - 1; i >= 0; i--) {
        const m = matches[i];
        const endPos = (m.index || 0) + m[0].length;
        const rem = clause.slice(endPos).trim();
        const beforeM = clause.slice(0, m.index || 0).trim();
        const matchedWord = m[0].trim().toLowerCase();
        if (!rem || rem.length < 2) continue;
        // Keep parallel compound phrases together
        if (matchedWord === 'và' && (
          (/có\s+tính\s+\S+(?:\s+\S+)?$/i.test(beforeM) && /^tính\s+/i.test(rem))
          || (/cấu\s+trúc$/i.test(beforeM) && /^kỹ\s+thuật/i.test(rem))
          || (/nghiên\s+cứu$/i.test(beforeM) && /^đổi\s+mới/i.test(rem))
          || (/khoa\s+học$/i.test(beforeM) && /^công\s+nghệ/i.test(rem))
        )) {
          continue;
        }
        prefix += clause.slice(0, endPos);
        clause = clause.slice(endPos);
        break;
      }

      // 5. Strip leading articles / connectors "và ", "hoặc ", "cho đến ", "đến ", "một ", "các ", "những "
      const connMatch = clause.match(/^(\s*(?:cho\s+đến|đến|và|hoặc|hay|cùng|như)(?:\s+(?:một\s+hoặc\s+nhiều|một\s+số|một|các|những|nhiều|lượng))?\s+)/i);
      if (connMatch && clause.slice(connMatch[0].length).trim().length >= 3) {
        prefix += clause.slice(0, connMatch[0].length);
        clause = clause.slice(connMatch[0].length);
      }

      const artMatch = clause.match(/^(\s*(?:một\s+hoặc\s+nhiều|một\s+số|một|các|những|nhiều|lượng)\s+)/i);
      if (artMatch && clause.slice(artMatch[0].length).trim().length >= 3) {
        prefix += clause.slice(0, artMatch[0].length);
        clause = clause.slice(artMatch[0].length);
      }

      // 6. Cap Vietnamese term length at 5 words so whole clauses are never accidentally bolded
      const words = clause.trim().split(/\s+/).filter(Boolean);
      if (words.length > 5) {
        const keepPhrase = words.slice(-4).join(' ');
        const cutIdx = clause.lastIndexOf(keepPhrase);
        if (cutIdx > 0) {
          prefix += clause.slice(0, cutIdx);
          clause = clause.slice(cutIdx);
        }
      }

      return { prefix, viTerm: clause };
    };

    const escapeHtml = str => String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

    // Combined regex matching EVERY bilingual term "(English Term)" as well as optional "[hiểu đơn giản: ...]":
    // Group 1: (<parenInner>) where parenInner may optionally contain "[hiểu đơn giản: ...]"
    // Group 2 & 3: optional modifier/citation + adjacent "[hiểu đơn giản: ...]" right after (<parenInner>)
    // Group 4: standalone "[hiểu đơn giản: ...]" without a preceding parenthetical
    const bilingualAndExplainPattern = /\(([^()\n]{2,220})\)(?:(\s*(?:\[\d[^\]]*\]|đầy vấn đề|bên trong máy tính)?\s*)(\[hiểu đơn giản:\s*[^\]]+\]))?|(\[hiểu đơn giản:\s*[^\]]+\])/gi;

    blocks.forEach(block => {
      // Always unwrap any previous .term-gloss / .term-vi / .term-en / .term-explain spans first so re-running cleans up any old mis-formatted Author-Year citations
      block.querySelectorAll('.term-gloss, .term-vi, .term-en, .term-explain').forEach(span => {
        span.replaceWith(...span.childNodes);
      });
      block.normalize();

      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let current;
      while ((current = walker.nextNode())) {
        const val = current.nodeValue || '';
        if (/\([^()\n]{2,220}\)/.test(val) || val.toLowerCase().includes('hiểu đơn giản')) {
          textNodes.push(current);
        }
      }

      textNodes.forEach(textNode => {
        const raw = textNode.nodeValue || '';
        bilingualAndExplainPattern.lastIndex = 0;
        let lastIndex = 0;
        let htmlOut = '';
        let matchedAny = false;
        let match;

        while ((match = bilingualAndExplainPattern.exec(raw)) !== null) {
          if (match[1] !== undefined) {
            const parenInner = match[1];
            const midMod = match[2] || '';
            const adjExplain = match[3] || '';
            const nestedExplainMatch = parenInner.match(/^(.*?)\s*(\[hiểu đơn giản:\s*[^\]]+\])\s*$/i);

            if (!isEnglishGloss(parenInner) && !nestedExplainMatch && !adjExplain) {
              continue;
            }

            matchedAny = true;
            const beforeSegment = raw.slice(lastIndex, match.index);
            const { prefix, viTerm } = splitViPrefixAndTerm(beforeSegment);
            const leadingWsMatch = viTerm.match(/^\s*/);
            const trailingWsMatch = viTerm.match(/\s*$/);
            const leadWs = leadingWsMatch ? leadingWsMatch[0] : '';
            const trailWs = trailingWsMatch ? trailingWsMatch[0] : '';
            const cleanViTerm = viTerm.trim();

            htmlOut += escapeHtml(prefix);
            if (cleanViTerm) {
              htmlOut += `${escapeHtml(leadWs)}<strong class="term-vi">${escapeHtml(cleanViTerm)}</strong>${escapeHtml(trailWs)}`;
            } else {
              htmlOut += escapeHtml(viTerm);
            }

            if (nestedExplainMatch) {
              const enClean = nestedExplainMatch[1].trim();
              const expClean = nestedExplainMatch[2].trim();
              htmlOut += `<span class="term-gloss">(<strong class="term-en">${escapeHtml(enClean)}</strong> <em class="term-explain">${escapeHtml(expClean)}</em>)</span>`;
            } else if (adjExplain) {
              const enClean = parenInner.trim();
              const expClean = adjExplain.trim();
              htmlOut += `<span class="term-gloss">(<strong class="term-en">${escapeHtml(enClean)}</strong>)</span>${escapeHtml(midMod)}<em class="term-explain">${escapeHtml(expClean)}</em>`;
            } else {
              const enClean = parenInner.trim();
              htmlOut += `<span class="term-gloss">(<strong class="term-en">${escapeHtml(enClean)}</strong>)</span>`;
            }

            lastIndex = bilingualAndExplainPattern.lastIndex;
          } else if (match[4]) {
            matchedAny = true;
            const beforeSegment = raw.slice(lastIndex, match.index);
            const { prefix, viTerm } = splitViPrefixAndTerm(beforeSegment);
            const leadingWsMatch = viTerm.match(/^\s*/);
            const trailingWsMatch = viTerm.match(/\s*$/);
            const leadWs = leadingWsMatch ? leadingWsMatch[0] : '';
            const trailWs = trailingWsMatch ? trailingWsMatch[0] : '';
            const cleanViTerm = viTerm.trim();

            htmlOut += escapeHtml(prefix);
            if (cleanViTerm) {
              htmlOut += `${escapeHtml(leadWs)}<strong class="term-vi">${escapeHtml(cleanViTerm)}</strong>${escapeHtml(trailWs)}`;
            } else {
              htmlOut += escapeHtml(viTerm);
            }
            htmlOut += `<em class="term-explain">${escapeHtml(match[4].trim())}</em>`;
            lastIndex = bilingualAndExplainPattern.lastIndex;
          }
        }

        if (matchedAny) {
          htmlOut += escapeHtml(raw.slice(lastIndex));
          const tpl = document.createElement('template');
          tpl.innerHTML = htmlOut;
          textNode.replaceWith(tpl.content);
        }
      });

      block.dataset.termsFormatted = 'true';
    });
  }

  linkifyCitationsAndFootnotes(root) {
    if (!root) return;

    const normalizeKey = str => String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');

    // 0. Unwrap any existing in-text citation/footnote links inside prose so re-running never creates duplicate or stale links
    [...root.querySelectorAll('a.citation-link, a.footnote-link')].forEach(a => {
      if (a.closest('.references-section, .page-footnotes, .paper-doi-line')) return;
      a.replaceWith(...a.childNodes);
    });
    root.normalize();

    // 1. Ensure every .reference-entry has id="ref-N", index by (author, year) AND author-only for Author-Year citations,
    //    and linkify plain-text https:// URLs or DOIs inside .reference-text
    const refNums = new Set();
    const authorYearToRefNum = new Map();
    const authorToRefNums = new Map();

    // Known original-work publication years for classic philosophical/historical editions (e.g. Kant 1795/1983, Rawls 1971/1999, Lenin 1902/1961)
    const classicOriginalYearAliases = {
      kant: ['1795'],
      rawls: ['1971'],
      lenin: ['1902'],
      asimov: ['1954'],
      schell: ['1982'],
      bookchin: ['1971'],
      kropotkin: ['1902'],
      waltz: ['1954']
    };

    [...root.querySelectorAll('.reference-entry')].forEach((entry, idx) => {
      const numEl = entry.querySelector('.reference-number');
      const numMatch = (numEl?.textContent || '').match(/\[(\d+)\]/);
      const refNum = numMatch ? numMatch[1] : String(idx + 1);
      entry.id = `ref-${refNum}`;
      entry.dataset.refNum = refNum;
      refNums.add(refNum);

      const refTextEl = entry.querySelector('.reference-text') || entry;
      const rawRefText = (refTextEl.textContent || '').replace(/\s+/g, ' ').trim();

      // Extract leading author block before "(YYYY[a-c]?)" and all 4-digit years in the entry
      const yearMatch = rawRefText.match(/\((1[789]\d{2}|20\d{2})([a-c])?\)/i)
        || rawRefText.match(/\b(1[789]\d{2}|20\d{2})([a-c])?\b/);
      if (yearMatch) {
        const mainYear = yearMatch[1].toLowerCase();
        const suffix = (yearMatch[2] || '').toLowerCase();
        const fullYear = `${mainYear}${suffix}`;
        const authorHead = rawRefText.slice(0, yearMatch.index).trim();
        // Extract primary surnames/acronyms from authorHead (e.g. "Alcott B", "Barrett S", "IPCC", "Bostrom N, Cirkovic MM")
        const authorTokens = authorHead
          .split(/[,;&]|\band\b|\bvà\b/i)
          .map(part => {
            const cleaned = part.trim().replace(/\b[A-Z]{1,3}\s*$/, '').trim();
            const words = cleaned.split(/\s+/).filter(Boolean);
            return words[0] ? normalizeKey(words[0]) : '';
          })
          .filter(k => k.length >= 2);

        const firstAuthor = authorTokens[0];
        if (firstAuthor) {
          if (!authorYearToRefNum.has(`${firstAuthor}:${fullYear}`)) {
            authorYearToRefNum.set(`${firstAuthor}:${fullYear}`, refNum);
          }
          if (!authorYearToRefNum.has(`${firstAuthor}:${mainYear}`)) {
            authorYearToRefNum.set(`${firstAuthor}:${mainYear}`, refNum);
          }
          // Also index any "(Original work published YYYY)" year inside the reference text
          const origPubMatch = rawRefText.match(/Original work published\s+(1[789]\d{2}|20\d{2})/i);
          if (origPubMatch) {
            authorYearToRefNum.set(`${firstAuthor}:${origPubMatch[1]}`, refNum);
          }
          if (classicOriginalYearAliases[firstAuthor]) {
            classicOriginalYearAliases[firstAuthor].forEach(origYr => {
              authorYearToRefNum.set(`${firstAuthor}:${origYr}`, refNum);
            });
          }
          if (!authorToRefNums.has(firstAuthor)) {
            authorToRefNums.set(firstAuthor, []);
          }
          authorToRefNums.get(firstAuthor).push(refNum);
        }
        authorTokens.slice(1).forEach(coAuthor => {
          if (!authorYearToRefNum.has(`${coAuthor}:${fullYear}`)) {
            authorYearToRefNum.set(`${coAuthor}:${fullYear}`, refNum);
          }
          if (!authorYearToRefNum.has(`${coAuthor}:${mainYear}`)) {
            authorYearToRefNum.set(`${coAuthor}:${mainYear}`, refNum);
          }
        });
      }

      // Linkify plain-text URLs and DOIs inside .reference-text
      if (refTextEl && !refTextEl.querySelector('a[href^="http"]')) {
        const refHtml = refTextEl.innerHTML || '';
        if (/https?:\/\/[^\s<")]+|\b10\.\d{4,9}\/[^\s<")]+/i.test(refHtml)) {
          refTextEl.innerHTML = refHtml.replace(
            /(https?:\/\/[^\s<")]+|\b10\.\d{4,9}\/[^\s<")]+)/gi,
            (match) => {
              const cleanMatch = match.replace(/[.,;]+$/, '');
              const trailing = match.slice(cleanMatch.length);
              const href = cleanMatch.toLowerCase().startsWith('http')
                ? cleanMatch
                : `https://doi.org/${cleanMatch}`;
              return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="citation-link">${cleanMatch}</a>${trailing}`;
            }
          );
        }
      }
    });

    const resolveAuthorYearRef = (authorRaw, yearRaw, secondAuthorRaw = '') => {
      const aKey = normalizeKey(authorRaw);
      const bKey = normalizeKey(secondAuthorRaw);
      const yKey = String(yearRaw || '').trim().toLowerCase();
      if (!aKey || !yKey) return null;
      const baseYear = yKey.replace(/[a-c]$/, '');
      if (bKey && bKey !== aKey) {
        if (authorYearToRefNum.has(`${bKey}:${yKey}`)) return authorYearToRefNum.get(`${bKey}:${yKey}`);
        if (authorYearToRefNum.has(`${bKey}:${baseYear}`)) return authorYearToRefNum.get(`${bKey}:${baseYear}`);
      }
      if (authorYearToRefNum.has(`${aKey}:${yKey}`)) return authorYearToRefNum.get(`${aKey}:${yKey}`);
      if (authorYearToRefNum.has(`${aKey}:${baseYear}`)) return authorYearToRefNum.get(`${aKey}:${baseYear}`);
      // If year contains slash like "1795/1983", try each part
      if (yKey.includes('/')) {
        for (const part of yKey.split('/')) {
          const p = part.trim();
          if (authorYearToRefNum.has(`${aKey}:${p}`)) return authorYearToRefNum.get(`${aKey}:${p}`);
        }
      }
      const list = authorToRefNums.get(aKey);
      if (list && list.length === 1) return list[0];
      return null;
    };

    // 2. Ensure every footnote <p> inside .page-footnotes has id="footnote-N" and a back-link "↩"
    const footnoteNums = new Set();
    [...root.querySelectorAll('.page-footnotes p')].forEach(p => {
      const supEl = p.querySelector('sup');
      const numStr = (supEl?.textContent || '').replace(/\D+/g, '')
        || ((p.textContent || '').trim().match(/^(\d{1,2})\b/) || [])[1];
      if (!numStr) return;
      footnoteNums.add(numStr);
      p.id = `footnote-${numStr}`;
      if (supEl) {
        supEl.className = 'footnote-badge';
      }
      if (!p.querySelector('.footnote-backref')) {
        p.appendChild(document.createTextNode(' '));
        const backLink = document.createElement('a');
        backLink.href = `#footnote-ref-${numStr}`;
        backLink.className = 'footnote-backref';
        backLink.title = `Quay lại vị trí chú thích ${numStr} trong bài`;
        backLink.textContent = '↩';
        p.appendChild(backLink);
      }
    });

    // 3. Linkify in-text <sup>1</sup>, <sup>2</sup>, <sup>3</sup> superscripts (to #footnote-N if footnote exists, else to #ref-N if reference exists)
    const assignedFootnoteRefs = new Set();
    const assignedCiteRefs = new Set();
    [...root.querySelectorAll('p sup, li sup, td sup, blockquote sup')].forEach(sup => {
      if (sup.closest('.page-footnotes, .references-section, .authors-block, .source-page-toolbar')) return;
      const parentText = (sup.parentElement?.textContent || '').trim();
      // Do not turn author affiliation superscripts in "Tác giả liên hệ: ... 1 Đại học Oslo" into citation/footnote links
      if (/^Tác\s+giả\s+liên\s+hệ\s*:|@/i.test(parentText)) {
        const existingLink = sup.querySelector('a');
        if (existingLink) {
          sup.removeAttribute('id');
          sup.textContent = existingLink.textContent || '';
        }
        return;
      }
      if (sup.querySelector('a')) return;
      const numStr = (sup.textContent || '').trim();
      if (!/^\d{1,3}$/.test(numStr)) return;

      if (footnoteNums.has(numStr)) {
        if (!assignedFootnoteRefs.has(numStr)) {
          sup.id = `footnote-ref-${numStr}`;
          assignedFootnoteRefs.add(numStr);
        }
        sup.innerHTML = `<a href="#footnote-${numStr}" class="footnote-link" title="Nhấn để nhảy tới Chú thích ${numStr}">${numStr}</a>`;
      } else if (refNums.has(numStr)) {
        if (!assignedCiteRefs.has(numStr)) {
          sup.id = `cite-ref-${numStr}`;
          assignedCiteRefs.add(numStr);
        }
        sup.innerHTML = `<a href="#ref-${numStr}" class="citation-link" data-ref="${numStr}" title="Nhấn để nhảy tới Tài liệu tham khảo [${numStr}]">${numStr}</a>`;
      }
    });

    // 4. Linkify bracketed citations ([36], [1, 67]), parenthetical numeric citations ((1), (1, 2)),
    //    Author-Year citations ((Barrett 2007), (Bull 1977; Buzan 2004), (IPCC 2022a, b), Kant (1795/1983)),
    //    and Table/Figure references (Bảng 1, Hình 1) in prose text nodes
    const unicodeSupMap = { '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
    const citationBracketRe = /\[(\d{1,3}(?:\s*(?:[-–,]\s*\d{1,3}|,\s*(?:tr|p|pp)\.?\s*\d+(?:[-–]\d+)?))*)\]/g;
    const citationParenNumRe = /\((\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\)/g;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const candidateTextNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      if (parent.closest('a, .references-section, .page-footnotes, .authors-block, .source-page-toolbar, .figure-action-bar, .term-explain, caption, figcaption, script, style, .katex')) {
        continue;
      }
      const val = node.nodeValue || '';
      if (/\[\d|\(\d|[¹²³⁴⁵⁶⁷⁸⁹]|\b(?:1[789]\d{2}|20\d{2})[a-c]?\b|\b(?:Bảng|Table|Hình|Figure|Fig\.?)\s*\d+/i.test(val)) {
        candidateTextNodes.push(node);
      }
    }

    const escapeHtml = str => String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

    const buildRefAnchor = (refNum, labelText) => {
      let idAttr = '';
      if (!assignedCiteRefs.has(refNum)) {
        assignedCiteRefs.add(refNum);
        idAttr = ` id="cite-ref-${refNum}"`;
      }
      return `<a href="#ref-${refNum}"${idAttr} class="citation-link" data-ref="${refNum}" title="Nhấn để nhảy tới Tài liệu tham khảo [${refNum}]">${labelText}</a>`;
    };

    candidateTextNodes.forEach(textNode => {
      const raw = textNode.nodeValue || '';
      let changed = false;

      // 4a. Bracketed numeric citations [1], [1, 2], [31, tr. 138]
      let html = escapeHtml(raw).replace(citationBracketRe, (fullMatch, inner) => {
        changed = true;
        const linkedInner = inner.replace(
          /((?:tr|p|pp)\.?\s*\d+(?:[-–]\d+)?)|(\b\d{1,3}\b)/gi,
          (m, pagePart, refNum) => {
            if (pagePart) return pagePart;
            const n = parseInt(refNum, 10);
            if (!Number.isInteger(n) || n < 1 || n > 400) return m;
            return buildRefAnchor(refNum, refNum);
          }
        );
        return `[${linkedInner}]`;
      });

      // 4b. Parenthetical numeric citations (1), (1, 2, 3) when matching existing #ref-N or #footnote-N
      if (/\(\d/.test(html)) {
        html = html.replace(citationParenNumRe, (fullMatch, inner) => {
          const nums = inner.split(/[-–,]/).map(s => s.trim()).filter(Boolean);
          const allValidRefs = nums.length > 0 && nums.every(n => refNums.has(n) || footnoteNums.has(n));
          if (!allValidRefs) return fullMatch;
          changed = true;
          const linkedInner = inner.replace(/\b(\d{1,3})\b/g, (m, numStr) => {
            if (refNums.has(numStr)) return buildRefAnchor(numStr, numStr);
            if (footnoteNums.has(numStr)) {
              let idAttr = '';
              if (!assignedFootnoteRefs.has(numStr)) {
                assignedFootnoteRefs.add(numStr);
                idAttr = ` id="footnote-ref-${numStr}"`;
              }
              return `<a href="#footnote-${numStr}"${idAttr} class="footnote-link" title="Nhấn để nhảy tới Chú thích ${numStr}">${numStr}</a>`;
            }
            return m;
          });
          return `(${linkedInner})`;
        });
      }

      // 4c. Author-Year parenthetical citations: e.g. "(Barrett 2007)", "(Bull 1977; Buzan 2004)", "(IPCC 2022a, b)", "(Bostrom và Cirkovic 2008)"
      if (authorYearToRefNum.size > 0 && /\([^()\n]*\b(?:1[789]\d{2}|20\d{2})[a-c]?\b[^()\n]*\)/.test(html)) {
        html = html.replace(/\(([^()\n]{3,220})\)/g, (fullMatch, inner) => {
          if (!/\b(?:1[789]\d{2}|20\d{2})[a-c]?\b/.test(inner)) return fullMatch;
          if (inner.includes('<a ')) return fullMatch;

          // Case 1: Narrative citation where Author precedes "(1795/1983)" or "(2007)" directly in the same text node
          // (Handled in 4d below if inner is pure year)
          if (/^(?:1[789]\d{2}|20\d{2})[a-c]?(?:\/(?:1[789]\d{2}|20\d{2})[a-c]?)?(?:\s*,\s*(?:tr|p|pp)\.?\s*\d+(?:[-–]\d+)?)?$/i.test(inner.trim())) {
            return fullMatch;
          }

          let innerChanged = false;
          const segments = inner.split(';');
          const linkedSegments = segments.map(seg => {
            // Match Author block (including comma-separated or "và"/"and"/"et al." multi-author lists) + Year(s)
            const segMatch = seg.match(/^(\s*(?:xem(?:\s+thêm)?|ví\s+dụ\s*:?|e\.g\.|cf\.|theo)?\s*,?\s*)([A-ZÀ-Ỵ][A-Za-zÀ-ỹ'`’-]+(?:(?:\s*,\s*|\s+)(?:và|and|&amp;|et\s+al\.?|cộng\s+sự|[A-ZÀ-Ỵ][A-Za-zÀ-ỹ'`’-]+)){0,6}?)\s*,?\s*((?:1[789]\d{2}|20\d{2})[a-c]?(?:\/(?:1[789]\d{2}|20\d{2})[a-c]?)?(?:\s*,\s*(?:(?:1[789]\d{2}|20\d{2})[a-c]?|[a-c])\b)*)(.*)$/i);
            if (!segMatch) return seg;
            const [, leadPrefix, authorPart, yearsPart, tailPart] = segMatch;
            const authorCandidates = authorPart
              .split(/[,;&]|\bvà\b|\band\b|\bet\s+al\.?\b|\bcộng\s+sự\b/i)
              .map(s => s.trim().split(/\s+/)[0])
              .filter(Boolean);
            const primaryAuthor = authorCandidates[0] || authorPart.trim().split(/\s+/)[0];
            const secondAuthor = authorCandidates[1] || '';
            const firstYearMatch = yearsPart.match(/(1[789]\d{2}|20\d{2})([a-c])?(?:\/(1[789]\d{2}|20\d{2})([a-c])?)?/i);
            if (!firstYearMatch) return seg;

            let refNum = resolveAuthorYearRef(primaryAuthor, firstYearMatch[0], secondAuthor);
            if (!refNum) {
              for (const cand of authorCandidates) {
                refNum = resolveAuthorYearRef(cand, firstYearMatch[0]);
                if (refNum) break;
              }
            }
            if (!refNum) return seg;

            innerChanged = true;
            // Also check if yearsPart has multiple years/letters like "2019, 2021, 2024" or "2022a, b"
            const yearTokens = yearsPart.split(/\s*,\s*/).filter(Boolean);
            if (yearTokens.length > 1) {
              let baseYr = (firstYearMatch[1] || '').toLowerCase();
              const linkedYrs = yearTokens.map((yt, idx) => {
                const fullYr = /^[a-c]$/i.test(yt) ? `${baseYr}${yt.toLowerCase()}` : yt;
                const yrMatch = fullYr.match(/^(\d{4})/);
                if (yrMatch) baseYr = yrMatch[1];
                const subRef = resolveAuthorYearRef(primaryAuthor, fullYr) || refNum;
                const label = idx === 0 ? `${authorPart} ${yt}` : yt;
                return buildRefAnchor(subRef, label);
              });
              return `${leadPrefix}${linkedYrs.join(', ')}${tailPart}`;
            }

            const CiteLabel = `${authorPart} ${yearsPart}`;
            return `${leadPrefix}${buildRefAnchor(refNum, CiteLabel)}${tailPart}`;
          });

          if (innerChanged) {
            changed = true;
            return `(${linkedSegments.join(';')})`;
          }
          return fullMatch;
        });
      }

      // 4d. Narrative Author (Year) citations: e.g. "Kant (1795/1983)", "Rawls (1971/1999)", "Barrett (2007)", "Baum và Barrett (2018)", "Rolnick và cộng sự (2022)"
      if (authorYearToRefNum.size > 0 && /\(\s*(?:1[789]\d{2}|20\d{2})[a-c]?/.test(html)) {
        html = html.replace(
          /\b([A-ZÀ-Ỵ][A-Za-zÀ-ỹ'`’-]+(?:(?:\s*,\s*|\s+)(?:và|and|&amp;|et\s+al\.?|cộng\s+sự|[A-ZÀ-Ỵ][A-Za-zÀ-ỹ'`’-]+)){0,4}?)\s*\(((?:1[789]\d{2}|20\d{2})[a-c]?(?:\/(?:1[789]\d{2}|20\d{2})[a-c]?)?(?:\s*,\s*(?:tr|p|pp)\.?\s*\d+(?:[-–]\d+)?)?)\)/g,
          (fullMatch, authorStr, yearInner) => {
            const words = authorStr
              .split(/[,;&]|\bvà\b|\band\b|\bet\s+al\.?\b|\bcộng\s+sự\b/i)
              .map(s => s.trim().split(/\s+/)[0])
              .filter(Boolean);
            const yearToken = (yearInner.match(/(?:1[789]\d{2}|20\d{2})[a-c]?(?:\/(?:1[789]\d{2}|20\d{2})[a-c]?)?/) || [])[0] || '';
            let refNum = null;
            for (const w of words) {
              refNum = resolveAuthorYearRef(w, yearToken);
              if (refNum) break;
            }
            if (!refNum) return fullMatch;
            changed = true;
            return `<a href="#ref-${refNum}" class="citation-link" data-ref="${refNum}" title="Nhấn để nhảy tới Tài liệu tham khảo [${refNum}]">${authorStr}</a> (${buildRefAnchor(refNum, yearInner)})`;
          }
        );
      }

      // 4e. Linkify in-text "Bảng N" / "Hình N" mentions to #table-N / #figure-N
      if (/\b(?:Bảng|Table|Hình|Figure|Fig\.?)\s*\d+\b/i.test(html)) {
        html = html.replace(/\b(Bảng|Table|Hình|Figure|Fig\.?)\s*(\d+)\b/gi, (fullMatch, kind, numStr) => {
          const isTable = /^(?:bảng|table)$/i.test(kind);
          const targetId = isTable ? `table-${numStr}` : `figure-${numStr}`;
          if (!root.querySelector(`#${CSS.escape(targetId)}`)) return fullMatch;
          changed = true;
          return `<a href="#${targetId}" class="citation-link" title="Nhấn để cuộn tới ${kind} ${numStr}">${fullMatch}</a>`;
        });
      }

      // 4f. Replace Unicode superscript footnote markers ¹²³
      if (/[¹²³⁴⁵⁶⁷⁸⁹]/.test(html)) {
        html = html.replace(/([¹²³⁴⁵⁶⁷⁸⁹])/g, (m, supChar) => {
          const numStr = unicodeSupMap[supChar];
          if (!numStr) return m;
          if (footnoteNums.has(numStr)) {
            changed = true;
            let idAttr = '';
            if (!assignedFootnoteRefs.has(numStr)) {
              assignedFootnoteRefs.add(numStr);
              idAttr = ` id="footnote-ref-${numStr}"`;
            }
            return `<sup${idAttr}><a href="#footnote-${numStr}" class="footnote-link" title="Nhấn để nhảy tới Chú thích ${numStr}">${numStr}</a></sup>`;
          }
          if (refNums.has(numStr)) {
            changed = true;
            return `<sup>${buildRefAnchor(numStr, numStr)}</sup>`;
          }
          return m;
        });
      }

      if (changed) {
        const tpl = document.createElement('template');
        tpl.innerHTML = html;
        textNode.replaceWith(tpl.content);
      }
    });

    // 4g. Linkify author affiliation superscripts inside .authors-block (e.g. Henrik Skaug Sætra¹ -> ¹ Đại học Oslo)
    const affMap = new Map();
    [...root.querySelectorAll('.authors-block p, .authors-block div')].forEach(el => {
      const sup = el.querySelector('sup');
      if (!sup) return;
      const numStr = (sup.textContent || '').replace(/\D+/g, '');
      if (!numStr) return;
      const textAfter = (el.textContent || '').trim();
      // If the element starts with the superscript number or "Tác giả liên hệ:", it is an affiliation target
      if (new RegExp(`^(?:Tác\\s+giả[^:]*:\\s*.*\\b)?${numStr}\\b`, 'i').test(textAfter) && /Đại học|University|Institute|Viện|Khoa|School|Department|@|Na Uy|Norway|USA|UK/i.test(textAfter)) {
        sup.id = `affil-${numStr}`;
        affMap.set(numStr, sup);
      }
    });
    if (affMap.size > 0) {
      [...root.querySelectorAll('.authors-block sup')].forEach(sup => {
        if (sup.id && sup.id.startsWith('affil-')) return;
        const numStr = (sup.textContent || '').replace(/\D+/g, '');
        if (numStr && affMap.has(numStr)) {
          sup.id = `affil-ref-${numStr}`;
          sup.innerHTML = `<a href="#affil-${numStr}" class="footnote-link" title="Nhấn để xem đơn vị công tác ${numStr}">${numStr}</a>`;
          const targetSup = affMap.get(numStr);
          if (targetSup && !targetSup.querySelector('a')) {
            targetSup.innerHTML = `<a href="#affil-ref-${numStr}" class="footnote-link" title="Quay lại tên tác giả">${numStr}</a>`;
          }
        }
      });
    }

    // 5. Make EVERY [N] in .reference-number a clickable back-link to #cite-ref-N so PDF & HTML readers can ALWAYS jump back to the body text
    [...root.querySelectorAll('.reference-entry')].forEach(entry => {
      const refNum = entry.dataset.refNum;
      const numEl = entry.querySelector('.reference-number');
      if (!refNum || !numEl) return;
      if (!assignedCiteRefs.has(refNum)) {
        // Pre-discover and tag the first paragraph in the body that cites this reference
        const foundEl = this.findCitationInBodyForReference(root, refNum);
        if (foundEl) assignedCiteRefs.add(refNum);
      }
      if (!numEl.querySelector('a')) {
        numEl.innerHTML = `<a href="#cite-ref-${refNum}" class="reference-number-link" data-ref-num="${refNum}" title="Nhấn để quay lại vị trí trích dẫn [${refNum}] trong bài">[${refNum}]</a>`;
      }
    });
  }

  findCitationInBodyForReference(root, refNum) {
    if (!root || !refNum) return null;
    const existing = root.querySelector(`#cite-ref-${CSS.escape(String(refNum))}`)
      || root.querySelector(`a.citation-link[data-ref="${CSS.escape(String(refNum))}"]`);
    if (existing) {
      if (!existing.id) existing.id = `cite-ref-${refNum}`;
      return existing;
    }

    const refEntry = root.querySelector(`#ref-${CSS.escape(String(refNum))}`)
      || root.querySelector(`.reference-entry[data-ref-num="${CSS.escape(String(refNum))}"]`);
    const blocks = [...root.querySelectorAll('p, li, td, blockquote')].filter(
      el => !el.closest('.references-section, .page-footnotes, .source-page-toolbar')
    );

    if (refEntry) {
      const rawRef = (refEntry.querySelector('.reference-text')?.textContent || refEntry.textContent || '')
        .replace(/^\s*\[\d+\]\s*/, '')
        .replace(/\s+/g, ' ')
        .trim();
      const yrMatch = rawRef.match(/\((1[789]\d{2}|20\d{2})([a-c])?\)/i)
        || rawRef.match(/\b(1[789]\d{2}|20\d{2})([a-c])?\b/);
      const yearStr = yrMatch ? yrMatch[1] : '';
      const authorHead = yrMatch ? rawRef.slice(0, yrMatch.index).trim() : rawRef.split(/[.,(]/)[0].trim();
      const firstSurname = (authorHead.split(/[,;&\s]+/)[0] || '').replace(/[^A-Za-zÀ-ỹ'-]/g, '');

      // Pass 1: Match both primary author surname AND year in the same paragraph
      if (firstSurname.length >= 2 && yearStr) {
        const surnameLower = firstSurname.toLowerCase();
        for (const blk of blocks) {
          const txt = (blk.textContent || '');
          if (txt.toLowerCase().includes(surnameLower) && txt.includes(yearStr)) {
            if (!blk.id) blk.id = `cite-ref-${refNum}`;
            return blk;
          }
        }
      }
      // Pass 2: Match primary author surname in the body text
      if (firstSurname.length >= 3) {
        const surnameLower = firstSurname.toLowerCase();
        for (const blk of blocks) {
          const txt = (blk.textContent || '').toLowerCase();
          if (txt.includes(surnameLower)) {
            if (!blk.id) blk.id = `cite-ref-${refNum}`;
            return blk;
          }
        }
      }
    }

    // Pass 3: Match bracketed or parenthetical [refNum] in body text
    const numRe = new RegExp(`\\[\\s*${refNum}\\s*\\]|\\(\\s*${refNum}\\s*\\)`);
    for (const blk of blocks) {
      if (numRe.test(blk.textContent || '')) {
        if (!blk.id) blk.id = `cite-ref-${refNum}`;
        return blk;
      }
    }
    return null;
  }

  formatReferencesForSafeColumns(html) {
    const template = document.createElement('template');
    template.innerHTML = html;

    const hasVisibleContent = element => (
      (element.textContent || '').replace(/\s+/g, ' ').trim().length > 0
      || Boolean(element.querySelector('figure, table, img, .figure-image-slot'))
    );

    const rebuildReferenceSection = sections => {
      const rebuilt = document.createElement('div');
      rebuilt.className = 'references-section references-normalized';
      const firstHeading = sections
        .map(section => section.querySelector('h2, h3'))
        .find(Boolean);
      if (firstHeading) rebuilt.appendChild(firstHeading.cloneNode(true));

      const entries = [];
      let nextValue = 1;
      sections.forEach(section => {
        section.querySelectorAll('ol.references-list, ol.references, ol.references-column').forEach(list => {
          const parsedStart = parseInt(list.getAttribute('start') || '', 10);
          let listValue = Number.isFinite(parsedStart) ? parsedStart : nextValue;
          [...list.children].filter(item => item.tagName === 'LI').forEach(item => {
            const explicitValue = parseInt(item.getAttribute('value') || '', 10);
            const value = Number.isFinite(explicitValue) ? explicitValue : listValue;
            entries.push({ value, item: item.cloneNode(true) });
            listValue = value + 1;
            nextValue = Math.max(nextValue, listValue);
          });
        });
      });

      if (entries.length > 0) {
        // Sort references strictly by numerical value [1]..[N] so multi-column PDF streams never scramble reference numbers
        entries.sort((a, b) => a.value - b.value);
        const entryContainer = document.createElement('div');
        entryContainer.className = 'reference-entries';
        entries.forEach(({ value, item }) => {
          const entry = document.createElement('div');
          entry.className = 'reference-entry';
          entry.id = `ref-${value}`;
          entry.dataset.refNum = String(value);
          const number = document.createElement('span');
          number.className = 'reference-number';
          number.textContent = `[${value}]`;
          const text = document.createElement('span');
          text.className = 'reference-text';
          [...item.childNodes].forEach(node => text.appendChild(node.cloneNode(true)));
          entry.append(number, text);
          entryContainer.appendChild(entry);
        });
        rebuilt.appendChild(entryContainer);
      } else {
        sections.forEach(section => {
          [...section.childNodes].forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE && /^(H2|H3)$/.test(node.tagName)) return;
            rebuilt.appendChild(node.cloneNode(true));
          });
        });
      }

      return rebuilt;
    };

    const buildColumnSegment = columnGroups => {
      const populatedGroups = columnGroups
        .map((nodes, columnIndex) => ({
          columnIndex,
          nodes: nodes.filter(node => (
            node.nodeType === Node.TEXT_NODE
              ? Boolean((node.textContent || '').trim())
              : hasVisibleContent(node)
          ))
        }))
        .filter(group => group.nodes.length > 0);

      if (populatedGroups.length === 0) return [];
      if (populatedGroups.length === 1) return populatedGroups[0].nodes;

      const segment = document.createElement('div');
      segment.className = 'layout-2col';
      populatedGroups.forEach(group => {
        const column = document.createElement('div');
        group.nodes.forEach(node => column.appendChild(node));
        segment.appendChild(column);
      });
      return [segment];
    };

    [...template.content.querySelectorAll('.layout-2col')].forEach(layout => {
      const referenceSections = [...layout.querySelectorAll('.references-section')];
      if (referenceSections.length === 0) return;

      const columns = [...layout.children];
      const beforeColumns = columns.map(() => []);
      const afterColumns = columns.map(() => []);
      const orderedReferenceSections = [];
      let seenReferences = false;

      columns.forEach((column, columnIndex) => {
        [...column.childNodes].forEach(node => {
          const isElement = node.nodeType === Node.ELEMENT_NODE;
          const nodeReferenceSections = isElement
            ? (node.matches('.references-section')
              ? [node]
              : [...node.querySelectorAll('.references-section')])
            : [];

          if (nodeReferenceSections.length > 0) {
            seenReferences = true;
            orderedReferenceSections.push(...nodeReferenceSections);
            if (!node.matches('.references-section')) {
              const remainder = node.cloneNode(true);
              remainder.querySelectorAll('.references-section').forEach(section => section.remove());
              if (hasVisibleContent(remainder)) afterColumns[columnIndex].push(remainder);
            }
            return;
          }

          const targetColumns = seenReferences ? afterColumns : beforeColumns;
          targetColumns[columnIndex].push(node);
        });
      });

      const rebuilt = rebuildReferenceSection(orderedReferenceSections);
      const replacementNodes = [
        ...buildColumnSegment(beforeColumns),
        rebuilt,
        ...buildColumnSegment(afterColumns)
      ];
      layout.replaceWith(...replacementNodes);
    });

    [...template.content.querySelectorAll('.references-section:not(.references-normalized)')].forEach(section => {
      if (!section.querySelector('ol.references-list, ol.references, ol.references-column')) return;
      section.replaceWith(rebuildReferenceSection([section]));
    });

    return template.innerHTML.trim();
  }

  extractAndAccumulateGlossaryFromHtml(html) {
    if (!html) return;
    if (!Array.isArray(this.accumulatedGlossary)) this.accumulatedGlossary = [];
    const seenEn = new Set(this.accumulatedGlossary.map(item => item.en.toLowerCase()));
    const tpl = document.createElement('template');
    tpl.innerHTML = html;

    // 1. Collect formatted .term-vi + .term-en pairs
    tpl.content.querySelectorAll('.term-gloss').forEach(gloss => {
      const enEl = gloss.querySelector('.term-en');
      const enText = (enEl?.textContent || '').replace(/\s+/g, ' ').trim();
      if (!enText || enText.length < 2 || enText.length > 80) return;
      const prev = gloss.previousElementSibling;
      const viText = (prev?.classList.contains('term-vi') ? prev.textContent : '')?.replace(/\s+/g, ' ').trim();
      if (viText && !seenEn.has(enText.toLowerCase())) {
        seenEn.add(enText.toLowerCase());
        this.accumulatedGlossary.push({ en: enText, vi: viText });
      }
    });

    // 2. Also scan raw "Thuật ngữ (English Term)" patterns in prose
    const rawText = (tpl.content.textContent || '').replace(/\s+/g, ' ');
    const pairRe = /([A-Za-zÀ-ỹ\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]{2,45}(?:\s+[A-Za-zÀ-ỹ\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]{1,45}){0,4})\s*\(([A-Za-z][A-Za-z0-9\s/-]{2,55})\)/g;
    let m;
    while ((m = pairRe.exec(rawText)) !== null && this.accumulatedGlossary.length < 65) {
      const viTerm = m[1].trim().split(/\s+/).slice(-4).join(' ');
      const enTerm = m[2].trim();
      if (/^(?:1[789]\d{2}|20\d{2})|\bet\s+al\b/i.test(enTerm)) continue;
      if (!seenEn.has(enTerm.toLowerCase())) {
        seenEn.add(enTerm.toLowerCase());
        this.accumulatedGlossary.push({ en: enTerm, vi: viTerm });
      }
    }
  }

  getBoundaryStitchContext(pageNumbers) {
    if (!Array.isArray(pageNumbers) || pageNumbers.length === 0) return '';
    const minPage = Math.min(...pageNumbers);
    const maxPage = Math.max(...pageNumbers);
    const prevText = minPage > 1 ? this.getPageSourceText(minPage - 1) : '';
    const nextText = maxPage < this.totalPages ? this.getPageSourceText(maxPage + 1) : '';
    const notes = [];
    if (prevText) {
      const tailSnippet = prevText.slice(-260).replace(/\s+/g, ' ').trim();
      notes.push(`- ĐOẠN CUỐI TRANG TRƯỚC (Trang ${minPage - 1}, CHỈ ĐỂ THAM KHẢO NGỮ CẢNH — KHÔNG DỊCH LẠI phần đã xong ở trang ${minPage - 1}, nhưng nếu câu ở đầu Trang ${minPage} là phần nối tiếp đang dở của câu cuối Trang ${minPage - 1}, hãy dịch nối mượt mà, không tự thêm dấu "..." ở đầu câu): "${tailSnippet}"`);
    }
    if (nextText) {
      const headSnippet = nextText.slice(0, 260).replace(/\s+/g, ' ').trim();
      notes.push(`- ĐOẠN ĐẦU TRANG SAU (Trang ${maxPage + 1}, DÙNG ĐỂ NỐI CÂU VẮT TRANG): "${headSnippet}" -> Nếu câu cuối cùng của Trang ${maxPage} bị cắt lửng giữa câu và tràn sang vài từ ở đầu Trang ${maxPage + 1}, hãy kéo nốt phần đuôi câu đó về cuối Trang ${maxPage} để câu kết thúc trọn vẹn, tự nhiên!`);
    }
    return notes.length > 0 ? `\nNGỮ CẢNH NỐI CÂU VẮT TRANG (CROSS-PAGE SENTENCE CONTINUITY):\n${notes.join('\n')}\n` : '';
  }

  getEffectiveCustomPrompt() {
    const raw = (this.customPrompt || '').trim();
    if (!raw) return '';
    if (this.translationStyleMode === 'standard') {
      // Never inject legacy newbie/explanation directives when user chose Standard ("Bản dịch gốc")
      if (
        raw === PROMPT_PRESETS.newbie.trim()
        || /\[hiểu đơn giản|GIẢI THÍCH NGẮN GỌN KHÁI NIỆM KHÓ|CHẾ ĐỘ HỌC TẬP & GIẢI THÍCH/i.test(raw)
      ) {
        return '';
      }
    }
    return raw;
  }

  buildTranslationSystemInstruction(pageNumbers, qaFeedback = []) {
    const normalizedPages = Array.isArray(pageNumbers) ? pageNumbers : [pageNumbers];
    const pageList = normalizedPages.join(', ');
    const qaCorrectionNotes = this.buildQaCorrectionNotes(qaFeedback);
    const langCfg = this.getTargetLangConfig();
    const isExplainMode = this.translationStyleMode === 'explain';
    const sourceLangLabel = this.sourceLanguage && this.sourceLanguage !== 'auto'
      ? this.sourceLanguage
      : 'Tự động phát hiện';
    const effectiveCustomPrompt = this.getEffectiveCustomPrompt();

    const layoutGuide = normalizedPages
      .map(pageNum => {
        const profile = this.getSourcePageProfile(pageNum);
        if (profile?.isSlide || this.isSlideDocument) {
          return `- Slide ${pageNum}: bố cục Slide bài giảng khổ ngang (~${profile?.wordCount || 0} từ nguồn; giữ tiêu đề Slide rõ ràng, phân cấp gạch đầu dòng súc tích, nếu Slide chia chữ bên trái + biểu đồ/hình bên phải thì dùng <div class="layout-2col">)`;
        }
        if (profile?.hasHybridCoverTwoCol) {
          return `- Trang ${pageNum}: BỐ CỤC TRANG BÌA TẠP CHÍ KẾT HỢP (~${profile?.wordCount || 0} từ nguồn) — Phần đầu trang là khối Tiêu đề / Tác giả / Tóm tắt (dùng meta-header-row, doc-kicker, h1, sidebar-abstract-grid hoặc abstract-box khớp ảnh PDF), VÀ PHẦN THÂN BÀI BÊN DƯỚI BẮT BUỘC bọc trong <div class="multi-column-flow cols-2">...</div> để giữ đúng 2 cột như PDF gốc!`;
        }
        if (profile?.hasLeftSidebarFrontMatter) {
          return `- Trang ${pageNum}: BỐ CỤC CỘT METADATA BÊN TRÁI + NỘI DUNG CHÍNH BÊN PHẢI (~${profile?.wordCount || 0} từ nguồn) — BẮT BUỘC dùng <div class="front-matter-grid"><div class="sidebar-col">[metadata cột trái]</div><div class="main-col">[tiêu đề h1, tác giả, đơn vị, tóm tắt/mở đầu, keywords-bar]</div></div>!`;
        }
        return `- Trang ${pageNum}: ${profile?.columnCount === 2 ? 'BỐ CỤC HAI CỘT TẠP CHÍ (BẮT BUỘC bọc thân bài trong <div class="multi-column-flow cols-2">...</div> như PDF gốc!)' : 'bố cục một cột / toàn chiều rộng'} (~${profile?.wordCount || 0} từ nguồn)`;
      })
      .join('\n');

    const slideModeDirective = this.isSlideDocument
      ? `\nQUY TẮC ĐẶC BIỆT CHO SLIDE BÀI GIẢNG (PRESENTATION SLIDE DECK):
- Tài liệu này là **bộ Slide bài giảng khổ ngang**. Với mỗi Slide N:
  + Đặt tiêu đề chính của Slide trong thẻ <h2>...</h2> (riêng Slide 1 bìa môn học/chương dùng <h1>...</h1>).
  + Giữ nguyên cấu trúc gạch đầu dòng phân cấp (<ul><li>...<ul><li>...</li></ul></li></ul>) ngắn gọn, rõ ý sư phạm như trên Slide; bỏ qua dòng bản quyền/tên chương lặp lại ở sát mép đáy mỗi Slide.
  + Nếu Slide chia 2 vùng Trái (ý bài giảng/công thức) và Phải (đồ thị/sơ đồ minh họa), bọc trong <div class="layout-2col"><div>[nội dung chữ]</div><div>[khối figure]</div></div>.
  + **Ổn định hình ghép & đồ thị trên Slide:** Nếu trên Slide có cụm hình ghép nhiều mảnh (ví dụ nhiều icon nối nhau bằng mũi tên Input -> Algorithm -> Output, hoặc lưới nhiều đồ thị nhỏ đứng cạnh nhau), gom chung cả cụm thành **1 thẻ <figure class="paper-figure"> duy nhất** có data-bbox="[ymin,xmin,ymax,xmax]" bao trọn toàn bộ cụm hình và nhãn đi kèm (không cắt lẻ từng mảnh nhỏ và không kéo xuống dính dòng copyright đáy Slide).
  + **Hình chụp Code / Giả mã (Pseudocode):** Giữ <figure> cắt ảnh code gốc sắc nét VÀ dịch toàn bộ các chú thích (# comment) / giải thích các bước trong bảng dịch thành phần hình (.figure-translation-box) ngay bên dưới để sinh viên dễ học.
  + Bảo toàn chính xác mọi ký hiệu toán học & độ phức tạp thuật toán bằng LaTeX chuẩn ($O(g(n))$, $\\Theta(n)$, $\\Omega(n)$, $f(n) \\le c g(n)$, $n \\ge n_0$, $\\log n$).\n`
      : '';

    const glossarySection = (Array.isArray(this.accumulatedGlossary) && this.accumulatedGlossary.length > 0)
      ? `\nBẢNG THUẬT NGỮ ĐÃ CHỐT Ở CÁC TRANG TRƯỚC (PROGRESSIVE GLOSSARY — BẮT BUỘC DÙNG ĐỒNG BỘ 100% & KHÔNG MỞ NGOẶC CHÚ THÍCH LẶP LẠI CÁC MỤC NÀY):\n`
      + this.accumulatedGlossary.slice(0, 45).map(g => `- ${g.en} → ${g.vi} [đã chú thích lần đầu]`).join('\n')
      + '\n'
      : '';

    const boundaryContext = this.getBoundaryStitchContext(normalizedPages);

    const modeSpecificRules = isExplainMode
      ? `QUY TẮC SỐ 3 — CHẾ ĐỘ HỌC TẬP & GIẢI THÍCH THUẬT NGỮ (KHÔNG LẠM DỤNG):
- Mục tiêu: Giúp người đọc vừa đọc bản dịch mượt mà vừa nắm được thuật ngữ gốc và khái niệm chuyên sâu.
- Khi gặp một THUẬT NGỮ CHUYÊN NGÀNH LÕI, TÊN PHƯƠNG PHÁP, MÔ HÌNH hoặc KHÁI NIỆM HỌC THUẬT xuất hiện LẦN ĐẦU TIÊN:
  + Chỉ in đậm đúng CỤM DANH TỪ THUẬT NGỮ LÕI (tối đa 2–5 từ), mở ngoặc đơn ghi thuật ngữ gốc, và nếu khái niệm đó trừu tượng/khó hiểu thì thêm chú thích cực ngắn [${langCfg.explainTag}: ...] ngay sau.
  + Mẫu chuẩn: <strong class="term-vi">thuật ngữ dịch</strong> <span class="term-gloss">(<strong class="term-en">original term</strong> <em class="term-explain">[${langCfg.explainTag}: giải thích súc tích 1 dòng dễ hiểu]</em>)</span>.
- KỶ LUẬT CHỐNG RỐI MẮT:
  + Chỉ mở ngoặc thuật ngữ gốc + [${langCfg.explainTag}: ...] ở LẦN XUẤT HIỆN ĐẦU TIÊN. Từ lần thứ 2 trở đi, chỉ viết thuật ngữ đã dịch, KHÔNG mở ngoặc lặp lại.
  + KHÔNG bôi đậm cả mệnh đề dài hay mở ngoặc cho các từ thông thường hiển nhiên.`
      : `QUY TẮC SỐ 3 — CHẾ ĐỘ BẢN DỊCH GỐC CHUẨN LUKA (SẠCH SẼ NHƯ SÁCH/TẠP CHÍ XUẤT BẢN):
- Mục tiêu: Bản dịch **thuần ${langCfg.nativeName}** hoàn chỉnh, súc tích, chính tả hoàn hảo (tuyệt đối không gõ dính từ/mất dấu cách như "tínhêm"), đọc mượt mà như tạp chí gốc được ấn bản sang ${langCfg.nativeName}.
- Tái cấu trúc cú pháp tự nhiên, bảo toàn bậc khẳng định khoa học (appear/seem -> dường như; suggest -> gợi ý; indicate -> chỉ ra; show/reveal -> cho thấy; demonstrate -> chứng tỏ; prove -> chứng minh; associated with -> liên quan đến).
- **KỶ LUẬT TUYỆT ĐỐI CỦA BẢN DỊCH GỐC:**
  + **TUYỆT ĐỐI KHÔNG** chèn bất kỳ chú thích [${langCfg.explainTag}: ...] nào.
  + **TUYỆT ĐỐI KHÔNG** tự ý mở ngoặc chèn từ tiếng Anh bên cạnh cụm tiếng Việt thông thường hoặc đã có nghĩa tiếng Việt rõ ràng (CẤM viết "giảm sút kỹ năng (deskilling)", "sự phụ thuộc quá mức (overreliance)", "ứng dụng Google Bản đồ (Google Maps)", "tính khả dụng (usability)", "tác giả độc lập (Independent Author)").
  + Chỉ giữ nguyên trong ngoặc những ký hiệu/tên riêng/trích dẫn thực sự nằm trong ngoặc ở văn bản gốc (ví dụ (Croskerry, 2003), AI) hoặc từ viết tắt chuyên biệt thật sự không có dạng viết thay thế. Không dùng thẻ span.term-gloss hay strong.term-vi.`;

    return `Bạn là Chuyên gia AI Dịch thuật Học thuật Đa ngôn ngữ và Kỹ sư Tái tạo Thiết kế Tài liệu Kỹ thuật số Cấp cao (Phong cách Luka-Loop Layout Fidelity).
- Ngôn ngữ đầu vào: **${sourceLangLabel}**. Ngôn ngữ bản dịch đầu ra: **${langCfg.name} (${langCfg.nativeName})**.

QUY TẮC SỐ 1 — DỊCH TRỌN VẸN 100% SANG ${langCfg.name.toUpperCase()} & CHÍNH TẢ CHUẨN XÁC:
- Dịch ĐẦY ĐỦ 100% nội dung từng trang ${pageList} sang **${langCfg.name} (${langCfg.nativeName})**. Không tóm tắt, không lược bỏ đoạn văn, cột phải hay chú thích chân trang (footnotes).
- Bảo toàn nguyên vẹn tên riêng tác giả, số liệu, năm, trích dẫn [1] hoặc (Author, Year), DOI, URL và công thức toán học LaTeX ($...$, $$...$$). Khử gạch nối ngắt dòng PDF. Kiểm tra kỹ từng từ ghép ${langCfg.nativeName} không để dính chữ hoặc mất chữ.

QUY TẮC SỐ 2 — TÁI TẠO CẤU TRÚC & BỐ CỤC THỊ GIÁC SÁT BẢN PDF GỐC:
- Với MỖI trang PDF, trả về đúng một khối <section class="source-page" data-source-page="N">...</section> (N là số trang vật lý: ${pageList}). Không viết bất kỳ nội dung nào bên ngoài các thẻ section này.
- Chỉ dùng HTML ngữ nghĩa: section, h1, h2, h3, h4, p, strong, em, ul, ol, li, table, caption, thead, tbody, tr, th, td, div, span, figure, figcaption, sup, sub, blockquote, br, a.
- Hãy nhìn **trực tiếp ảnh trang PDF đính kèm** để giữ ĐÚNG phân vùng thị giác của bản gốc:
${layoutGuide}
  1. **Metadata & Tiêu đề đầu bài (Trang 1):**
     - Nếu đỉnh trang có hàng thông tin ngang (Received | Revised | Accepted | DOI), dùng <div class="meta-header-row"><span>...</span><span>...</span></div>. Nếu có nhãn chuyên mục (vd MINI REVIEW / SPECIAL TOPIC ARTICLE / PERSPECTIVE), dùng <div class="doc-kicker">...</div>.
     - **Bố cục thanh bên trái + nội dung chính bên phải (Frontiers / Tạp chí y khoa & tâm lý):** Nếu Trang 1 có cột thông tin hẹp ở BÊN TRÁI (OPEN ACCESS, EDITED BY, REVIEWED BY, CORRESPONDENCE, RECEIVED/ACCEPTED/PUBLISHED, CITATION, COPYRIGHT) chạy song song ngay từ đầu bài với cột chính BÊN PHẢI chứa Tiêu đề <h1>, Tác giả, Đơn vị, Abstract, Keywords — BẮT BUỘC dùng đúng khung:
       <div class="front-matter-grid"><div class="sidebar-col">[cột metadata trái]</div><div class="main-col">[nhãn chuyên mục nếu có, h1, tác giả, đơn vị, đoạn mở đầu hoặc abstract-box, và <div class="keywords-bar">...</div> nếu có]</div></div>.
       KHÔNG đẩy <h1> ra ngoài khỏi .main-col khi trang gốc đặt tiêu đề nằm bên phải cột metadata!
     - **Bố cục Tiêu đề vắt ngang + Tác giả bên trái / Abstract bên phải (AI Magazine / Nature):** Nếu Tiêu đề <h1> vắt ngang toàn chiều rộng ở trên, còn Tác giả nằm ở cột trái ngang hàng với hộp Tóm tắt bên phải, dùng <div class="sidebar-abstract-grid"><div class="authors-sidebar">...</div><div class="abstract-box"><div class="abstract-title">${langCfg.abstractLabel}</div><p>...</p></div></div>.
     - **Bố cục xếp dọc toàn chiều rộng:** Chỉ dùng <div class="authors-block">...</div> và <div class="abstract-box">...</div> nối tiếp nhau khi bản gốc cũng xếp dọc 1 cột từ trên xuống dưới.
     - **Mật độ Trang 1:** Diễn đạt súc tích, không phóng đại hay nhồi khoảng trống thừa ở phần metadata/tác giả để nội dung Trang 1 nằm trọn gọn gàng trên Trang 1 giống bản gốc.
  2. **Thân bài hai cột vs Một cột (CỰC KỲ QUAN TRỌNG):**
     - Nếu thân bài trang gốc chia **2 cột văn bản chảy liên tục** từ đáy cột 1 lên đỉnh cột 2, BẮT BUỘC bọc thân bài 2 cột trong <div class="multi-column-flow cols-2">...</div> (nếu có tiêu đề hoặc bảng/hình lớn vắt ngang qua 2 cột trong bản gốc, gắn class="span-all" vào phần tử đó; nếu có đường kẻ ngăn giữa 2 cột thì dùng class="multi-column-flow cols-2 col-rule").
     - Nếu trang gốc có 2 khung độc lập đặt song song trái–phải, dùng <div class="layout-2col"><div>[khối trái]</div><div>[khối phải]</div></div>.
     - Chỉ dùng 1 cột dọc bình thường khi trang gốc thực sự là 1 cột. Không nối gộp khiến bố cục 2 cột biến thành 1 cột!
     - Nếu câu bị ngắt từ cuối cột trái sang đầu cột phải, nối liền thành một câu hoàn chỉnh (không chèn "..."). Không chèn <figure> hoặc <table> cắt ngang giữa một đoạn văn đang dở.
  3. **Chân trang (Running Footer):** Nếu cuối trang PDF gốc có dòng copyright / tên tạp chí / link hoặc chú thích chân trang, đưa chú thích vào <div class="page-footnotes">...</div> (nếu là footnote học thuật) hoặc <div class="page-footer-bar">...</div> (nếu là thông tin tạp chí cuối trang 1).
${boundaryContext}${glossarySection}${slideModeDirective}
${modeSpecificRules}

QUY TẮC SỐ 4 — HÌNH MINH HỌA, BIỂU ĐỒ & SƠ ĐỒ (CHUẨN LUKA-LOOP, KHÔNG DÙNG AI TẠO ẢNH):
- TUYỆT ĐỐI KHÔNG chèn nhãn dịch trôi nổi đè lên thẻ ảnh.
- Với MỖI Hình minh họa / Biểu đồ / Sơ đồ ở trang N:
  1. BẮT BUỘC tạo <figure class="paper-figure" data-page="N" data-bbox="[ymin,xmin,ymax,xmax]"> với data-bbox theo thang 0–1000 ôm CHỈ đúng khung đồ họa của hình gốc (KHÔNG bao gồm header tên tác giả/DOI trên cùng trang và KHÔNG bao gồm dòng chú thích "FIGURE X..." bên dưới).
  2. **Phân loại 2 nhóm thông minh để dịch trọn vẹn nội dung bên trong Hình:**
     - **Nhóm A (Sơ đồ quy trình, mô hình khái niệm, lưu đồ khối–mũi tên nhiều chữ bên trong, ví dụ Hình 1 / Hình 2):**
       Ngoài <div class="figure-image-slot"></div> (để đối chiếu ảnh gốc), BẮT BUỘC dựng thêm khối <div class="translated-diagram"> tái tạo sơ đồ **100% bằng ${langCfg.nativeName}** ngay bên trong <figure> bằng cấu trúc HTML/CSS chuẩn sau (giữ đúng màu nhấn & logic nối):
       <div class="translated-diagram">
         <div class="diagram-tier">
           <div class="diagram-grid cols-5"> <!-- hoặc cols-2 / cols-3 / cols-4 -->
             <div class="diagram-card accent-blue"> <!-- accent-blue | accent-emerald | accent-indigo | accent-amber | accent-rose | accent-slate -->
               <div class="diagram-card-title">[Tiêu đề hộp đã dịch]</div>
               <ul><li>[Ý chi tiết 1...]</li></ul>
             </div>
           </div>
           <div class="diagram-connector">↓ [Nhãn mũi tên nối nếu có]</div>
           <div class="diagram-branch-note">↻ [Nhánh phản hồi nét đứt / Ghi chú rẽ nhánh nếu có]</div>
         </div>
       </div>
       Dịch ĐẦY ĐỦ 100% mọi tiêu đề hộp, mã ký hiệu (B1..B5, C1..C19), gạch đầu dòng và nhãn mũi tên; KHÔNG tóm tắt!
     - **Nhóm B (Ảnh chụp thực nghiệm, biểu đồ mật độ, scatter/bar/line plot hoặc sơ đồ quá phức tạp):**
       Đặt <div class="figure-image-slot"></div> ở đầu tiên bên trong <figure>, VÀ **BẮT BUỘC** tạo bảng dịch toàn bộ chữ/nhãn trục/chú giải trong hình bằng <div class="figure-translation-box"><div class="figure-translation-header">📊 Dịch chi tiết các thành phần & nhãn trong Hình</div><div class="table-scroll"><table class="figure-translation-table"><thead><tr><th>Thành phần gốc</th><th>Bản dịch ${langCfg.nativeName}</th></tr></thead><tbody><tr><td class="fig-src-cell">...</td><td class="fig-vi-cell">...</td></tr></tbody></table></div></div> (nếu biểu đồ cực đơn giản chỉ có 2–5 nhãn ngắn, có thể dùng <span class="fig-labels-inline"><strong>${langCfg.figLabelsPrefix}</strong> ...</span> ở cuối figcaption).
  3. Đặt <figcaption><strong>${langCfg.figurePrefix} ...:</strong> [Dịch đầy đủ 100% chú thích hình sang ${langCfg.nativeName}]</figcaption>.

QUY TẮC SỐ 5 — BẢNG DỮ LIỆU (TABLES) VÀ TÀI LIỆU THAM KHẢO (REFERENCES):
- Với Bảng dữ liệu (Table): đặt tiêu đề bảng trong <caption class="table-caption"><strong>${langCfg.tablePrefix} ...:</strong> ...</caption> và dịch đầy đủ 100% các ô trong <div class="table-scroll"><table><caption>...</caption><thead>...</thead><tbody>...</tbody></table></div>.
- Với Tài liệu tham khảo (References): giữ nguyên tên tác giả, năm, tiêu đề bài báo gốc và link DOI/URL chuẩn quốc tế trong <div class="references-section"><h2>${langCfg.referencesLabel}</h2><ol class="references-list" start="1"><li value="1">...</li></ol></div>.
${effectiveCustomPrompt ? `\nCHỈ THỊ BỔ SUNG TỪ NGƯỜI DÙNG:\n${effectiveCustomPrompt}` : ''}
${qaCorrectionNotes ? `\nLẦN SỬA QA BẮT BUỘC — Hãy sửa triệt để các lỗi sau:\n${qaCorrectionNotes}\n` : ''}
Trả về mã HTML trực tiếp, không bọc trong Markdown code fence (\`\`\`html).`;
  }

  buildQaCorrectionNotes(qaFeedback = []) {
    if (!Array.isArray(qaFeedback) || qaFeedback.length === 0) return '';
    const guidanceByCode = {
      NOT_VIETNAMESE: 'Bản trước còn nguyên tiếng Anh hoặc thiếu dấu tiếng Việt. PHẢI dịch 100% toàn bộ các câu, đoạn văn, tiêu đề và chú thích sang tiếng Việt.',
      PARTIAL_UNTRANSLATED_ENGLISH: 'Bản trước chỉ dịch một phần và để nguyên nhiều đoạn văn tiếng Anh chưa dịch. PHẢI dịch 100% mọi đoạn văn (cả cột trái lẫn cột phải, đầu trang đến cuối trang) sang tiếng Việt, tuyệt đối không để sót đoạn tiếng Anh nào.',
      TWO_COLUMN_STRUCTURE_MISSING: 'Trang nguồn có cấu trúc 2 cột tạp chí. PHẢI bọc phần thân bài 2 cột chảy liên tục trong <div class="multi-column-flow cols-2">...</div> (nếu là Trang 1 có cột thông tin hẹp bên trái + cột tiêu đề/nội dung bên phải thì dùng <div class="front-matter-grid"><div class="sidebar-col">...</div><div class="main-col">...</div></div>; nếu Trang 1 có tiêu đề/tóm tắt ở trên + thân bài 2 cột ở dưới thì phần thân bài bên dưới PHẢI bọc trong <div class="multi-column-flow cols-2">...</div>).',
      LOW_COVERAGE: 'Bản trước bị thiếu hoặc cắt bớt nội dung. Dịch đầy đủ mọi đoạn theo đúng thứ tự từ đầu đến cuối trang, không tóm tắt và không bỏ phần.',
      TOKEN_LOSS: 'Bản trước làm mất số liệu hoặc trích dẫn. Giữ lại đầy đủ các năm, con số, DOI, URL, ký hiệu và số tham chiếu nguồn.',
      FIGURE_BBOX_MISSING: 'Hình thiếu vùng định vị. Giữ hình gốc bằng paper-figure và cung cấp data-bbox="[ymin,xmin,ymax,xmax]" hợp lệ theo thang 0–1000.',
      FIGURE_LABELS_MISSING: 'Hình/Biểu đồ có chữ tiếng Anh bên trong nhưng thiếu bảng dịch thành phần. Ngay dưới <div class="figure-image-slot"></div> bên trong <figure>, BẮT BUỘC tạo <div class="figure-translation-box"><div class="figure-translation-header">📊 Bảng dịch chi tiết các thành phần trong Hình / Biểu đồ</div><div class="table-scroll"><table class="figure-translation-table">...</table></div></div> dịch toàn bộ các thành phần chữ trong hình sang tiếng Việt.',
      FIGURE_LOSS: 'Bản trước làm mất Hình minh họa. Giữ đúng số thứ tự Hình (Hình 1, Hình 2...) kèm vùng cắt data-bbox và bảng dịch thành phần hình.',
      REFUSAL_OR_SUMMARY: 'Bản trước từ chối hoặc tóm tắt. Hãy dịch trực tiếp toàn bộ phần người dùng cung cấp, không thay bằng tóm tắt.',
      FINISH_MAX_TOKENS: 'Bản trước bị cắt giữa chừng. Hoàn tất toàn bộ trang; không bỏ nội dung ở cuối trang.'
    };
    return qaFeedback.map(issue => {
      const page = Number(issue.pageNum);
      const pageLabel = Number.isInteger(page) ? `Trang ${page}` : 'Trang';
      const guidance = guidanceByCode[issue.code] || `Sửa lỗi QA: ${String(issue.message || issue.code || 'kết quả chưa đạt').slice(0, 180)}.`;
      return `- ${pageLabel}: ${guidance}`;
    }).join('\n');
  }

  async requestGeminiTranslation(chunk, mode, sourceText, onText, pageNumbers = this.getChunkPageNumbers(chunk), model = this.selectedModel, qaFeedback = []) {
    const parts = [];
    const pageList = pageNumbers.join(', ');
    const langCfg = this.getTargetLangConfig();
    if (mode === 'pdf') {
      let subPdfBase64 = null;
      try {
        subPdfBase64 = await this.extractPdfChunkBase64(pageNumbers);
      } catch (pdfExtractErr) {
        console.warn('Không trích xuất được trang PDF con, chuyển sang text fallback:', pdfExtractErr);
      }
      if (subPdfBase64) {
        parts.push({ inlineData: { mimeType: 'application/pdf', data: subPdfBase64 } });
        parts.push({
          text: `Dịch đầy đủ 100% các trang nguồn ${pageList} sang ${langCfg.name} (${langCfg.nativeName}) theo đúng cấu trúc <section class="source-page" data-source-page="N"> và GIỮ ĐÚNG BỐ CỤC THỊ GIÁC (2 cột, bảng, hình, trang mở đầu tạp chí) của từng trang PDF đính kèm.
Dưới đây là toàn bộ lớp văn bản trích xuất của từng trang để bạn đối chiếu không bỏ sót bất kỳ đoạn văn, cột văn bản hay chú thích nào, đồng thời hãy nhìn trực tiếp trang PDF đính kèm để tái tạo bố cục cột và lấy tọa độ data-bbox cho các Hình/Biểu đồ:\n\n--- VĂN BẢN NGUỒN ĐỐI CHIẾU ĐỘ PHỦ ---\n${sourceText}`
        });
      } else {
        parts.push({
          text: `Dịch đầy đủ 100% lớp văn bản đã trích xuất của các trang ${pageList} sang ${langCfg.name} (${langCfg.nativeName}). Các marker [[SOURCE_PAGE_N]] là ranh giới bắt buộc; không tóm tắt, không để sót câu nào và không trộn trang.\n\n--- NGUỒN ---\n${sourceText}`
        });
      }
    } else {
      parts.push({
        text: `Dịch đầy đủ 100% lớp văn bản đã trích xuất của các trang ${pageList} sang ${langCfg.name} (${langCfg.nativeName}). Các marker [[SOURCE_PAGE_N]] là ranh giới bắt buộc; không tóm tắt, không để sót câu nào và không trộn trang.\n\n--- NGUỒN ---\n${sourceText}`
      });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(this.apiKey)}`;
    const maxOutputTokens = 65536;
    const requestBody = {
      contents: [{ parts }],
      systemInstruction: { parts: [{ text: this.buildTranslationSystemInstruction(pageNumbers, qaFeedback) }] },
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens
      },
      safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' }
      ]
    };

    const requestController = new AbortController();
    this.currentAbortController = requestController;
    let timeoutTriggered = false;
    const timeoutId = setTimeout(() => {
      timeoutTriggered = true;
      requestController.abort();
    }, this.requestTimeoutMs);

    try {
      let response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
        signal: requestController.signal
      });

      // Fallback if a model caps maxOutputTokens at 8192 or 16384
      if (response.status === 400) {
        const errCheck = await response.clone().json().catch(() => ({}));
        const errMsg = errCheck.error?.message || '';
        if (/max_output_tokens|maxOutputTokens|output token/i.test(errMsg)) {
          requestBody.generationConfig.maxOutputTokens = 8192;
          response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody),
            signal: requestController.signal
          });
        }
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const message = errorData.error?.message || `HTTP ${response.status} ${response.statusText}`;
        if (response.status === 429 || /quota|rate limit|RESOURCE_EXHAUSTED/i.test(message)) {
          this.recordModelQuotaExhausted(model, message);
        }
        const apiError = new Error(`Google API (HTTP ${response.status}): ${message}`);
        apiError.httpStatus = response.status;
        apiError.code = errorData.error?.status || `HTTP_${response.status}`;
        apiError.retryAfterMs = this.extractRetryDelayMs(response, errorData, message);
        throw apiError;
      }

      this.recordModelRequestUsage(model);
      return await this.consumeGeminiStream(response, onText);
    } catch (error) {
      if (error.name === 'AbortError' && timeoutTriggered && !this.isPaused) {
        const timeoutError = new Error(`Google AI không phản hồi sau ${Math.round(this.requestTimeoutMs / 1000)} giây.`);
        timeoutError.code = 'REQUEST_TIMEOUT';
        throw timeoutError;
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
      if (this.currentAbortController === requestController) this.currentAbortController = null;
    }
  }

  extractRetryDelayMs(response, errorData, message) {
    const retryHeader = response.headers.get('retry-after');
    if (retryHeader) {
      const seconds = Number(retryHeader);
      if (Number.isFinite(seconds)) return seconds * 1000;
      const retryDate = Date.parse(retryHeader);
      if (Number.isFinite(retryDate)) return Math.max(0, retryDate - Date.now());
    }

    const retryInfo = (errorData.error?.details || []).find(detail => /RetryInfo/i.test(detail['@type'] || ''));
    const retryDelay = retryInfo?.retryDelay;
    if (typeof retryDelay === 'string') {
      const durationMatch = retryDelay.match(/^([\d.]+)s$/i);
      if (durationMatch) return Number(durationMatch[1]) * 1000;
    }

    const messageMatch = String(message || '').match(/retry\s+(?:in|after)\s+([\d.]+)\s*s/i);
    return messageMatch ? Number(messageMatch[1]) * 1000 : null;
  }

  async consumeGeminiStream(response, onText) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let accumulatedText = '';
    let finishReason = '';

    const consumeLine = line => {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) return;
      const jsonText = trimmed.slice(5).trim();
      if (!jsonText || jsonText === '[DONE]') return;

      let data;
      try {
        data = JSON.parse(jsonText);
      } catch (error) {
        return;
      }

      const blockReason = data?.promptFeedback?.blockReason;
      if (blockReason) {
        const blockedError = new Error(`Google AI đã chặn yêu cầu (${blockReason}).`);
        blockedError.code = `PROVIDER_${blockReason}`;
        throw blockedError;
      }

      const candidate = data?.candidates?.[0];
      if (candidate?.finishReason) finishReason = candidate.finishReason;
      const partText = (candidate?.content?.parts || [])
        .map(part => typeof part.text === 'string' ? part.text : '')
        .join('');

      if (partText) {
        accumulatedText += partText;
        onText(accumulatedText);
      }
    };

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      lines.forEach(consumeLine);
    }

    buffer += decoder.decode();
    if (buffer.trim()) consumeLine(buffer);

    if (!accumulatedText.trim()) {
      if (finishReason && finishReason !== 'STOP') {
        const finishError = new Error(`Google AI kết thúc chưa hoàn chỉnh (${finishReason}) và không trả nội dung.`);
        finishError.code = `FINISH_${finishReason}`;
        throw finishError;
      }
      throw new Error('Google AI không phản hồi nội dung văn bản nào cho trang này.');
    }

    return {
      text: accumulatedText,
      finishReason: finishReason || 'UNKNOWN'
    };
  }

  cleanModelHtml(rawHtml) {
    return String(rawHtml || '')
      .replace(/^\s*```(?:html|markdown|xml)?\s*/i, '')
      .replace(/\s*```\s*$/i, '')
      .trim();
  }

  sanitizeGeneratedHtml(rawHtml, sourcePage) {
    const template = document.createElement('template');
    template.innerHTML = rawHtml;
    const allowedTags = new Set([
      'SECTION', 'H1', 'H2', 'H3', 'H4', 'P', 'STRONG', 'EM', 'UL', 'OL', 'LI', 'TABLE', 'CAPTION',
      'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'DIV', 'SPAN', 'FIGURE',
      'FIGCAPTION', 'SUP', 'SUB', 'BLOCKQUOTE', 'BR', 'A'
    ]);
    const allowedAttributes = new Set(['class', 'id', 'title', 'data-page', 'data-source-page', 'data-bbox', 'data-rotate', 'data-fignum', 'data-source-label', 'data-ref', 'data-ref-num', 'colspan', 'rowspan', 'href', 'start', 'value']);
    const allowedClasses = new Set([
      'source-page', 'slide-page', 'layout-2col', 'book-columns-2', 'multi-column-flow', 'cols-2', 'cols-3', 'col-rule', 'span-all',
      'front-matter-grid', 'sidebar-col', 'main-col', 'keywords-bar',
      'sidebar-abstract-grid', 'authors-sidebar', 'meta-header-row', 'doc-kicker', 'page-footer-bar',
      'authors-block', 'author-row', 'author-name',
      'author-affil', 'abstract-box', 'abstract-title', 'callout', 'callout-note', 'callout-tip', 'callout-warning', 'callout-definition',
      'callout-title', 'note-box', 'paper-cover', 'paper-cover-institution', 'paper-journal-meta', 'paper-journal-title', 'paper-doi-line',
      'paper-cover-meta', 'paper-figure', 'figure-wrapper', 'figure-image-slot', 'source-table-image',
      'figure-caption', 'figure-label-overlays', 'figure-label-overlay',
      'figure-translation-box', 'figure-translation-header', 'figure-translation-table',
      'fig-comp-cell', 'fig-src-cell', 'fig-vi-cell', 'fig-labels-inline', 'fig-labels',
      'auto-doc-toc-box', 'toc-level-h2', 'toc-level-h3',
      'translated-diagram', 'diagram-section', 'diagram-title', 'diagram-flow', 'diagram-box', 'diagram-arrow',
      'diagram-tier', 'diagram-grid', 'cols-4', 'cols-5', 'diagram-card', 'diagram-card-title', 'diagram-connector', 'diagram-branch-note',
      'accent-blue', 'accent-emerald', 'accent-indigo', 'accent-amber', 'accent-rose', 'accent-slate',
      'table-scroll', 'table-caption', 'page-footnotes', 'consolidated-footnotes', 'footnotes-title', 'footnote-item',
      'footnote-link', 'footnote-backref', 'citation-link', 'reference-number-link',
      'term-vi', 'term-en', 'term-explain', 'term-gloss',
      'references-section', 'references-continuation', 'references-list', 'reference-item',
      'reference-entries', 'reference-entry', 'reference-number', 'reference-text'
    ]);

    [...template.content.querySelectorAll('*')].forEach(element => {
      if (element.tagName === 'SCRIPT' || element.tagName === 'STYLE' || element.tagName === 'IFRAME') {
        element.remove();
        return;
      }

      if (!allowedTags.has(element.tagName)) {
        element.replaceWith(...element.childNodes);
        return;
      }

      [...element.attributes].forEach(attribute => {
        if (!allowedAttributes.has(attribute.name)) element.removeAttribute(attribute.name);
      });

      if (element.hasAttribute('class')) {
        const safeClasses = element.getAttribute('class')
          .split(/\s+/)
          .filter(className => allowedClasses.has(className));
        if (safeClasses.length) element.setAttribute('class', safeClasses.join(' '));
        else element.removeAttribute('class');
      }

      ['start', 'value', 'colspan', 'rowspan'].forEach(attributeName => {
        if (!element.hasAttribute(attributeName)) return;
        const value = Number(element.getAttribute(attributeName));
        const maximum = attributeName === 'colspan' || attributeName === 'rowspan' ? 50 : 100000;
        if (!Number.isInteger(value) || value < 1 || value > maximum) {
          element.removeAttribute(attributeName);
        }
      });

      if (element.tagName === 'A') {
        const href = element.getAttribute('href') || '';
        if (/^#[a-zA-Z0-9_-]+$/.test(href)) {
          element.removeAttribute('target');
          element.removeAttribute('rel');
        } else if (/^(https?:|mailto:)/i.test(href)) {
          element.setAttribute('rel', 'noopener noreferrer');
          element.setAttribute('target', '_blank');
        } else {
          element.removeAttribute('href');
        }
      }

      if (element.tagName === 'SECTION') {
        const pageNum = parseInt(element.getAttribute('data-source-page') || '', 10);
        if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > this.totalPages) {
          element.removeAttribute('data-source-page');
        }
      }

      if (element.tagName === 'FIGURE') {
        const parentPage = parseInt(element.closest('section.source-page')?.getAttribute('data-source-page') || '', 10);
        const resolvedPage = Number.isInteger(parentPage) ? parentPage : sourcePage;
        element.setAttribute('data-page', String(resolvedPage));
        const bbox = element.getAttribute('data-bbox');
        if (bbox) {
          try {
            let parsed = JSON.parse(bbox);
            const explicitRotate = parseInt(element.getAttribute('data-rotate') || '0', 10) || 0;
            if (Array.isArray(parsed) && parsed.length === 4) {
              const refined = this.resolveFigureCropAndRotation(resolvedPage, parsed, explicitRotate);
              parsed = refined.bbox;
              element.setAttribute('data-bbox', JSON.stringify(parsed));
              if (refined.rotation) {
                element.setAttribute('data-rotate', String(refined.rotation));
              }
            }
            const cropWidth = Array.isArray(parsed) ? parsed[3] - parsed[1] : 0;
            const cropHeight = Array.isArray(parsed) ? parsed[2] - parsed[0] : 0;
            const coversNearlyWholePage = Array.isArray(parsed)
              && parsed[0] < 20 && parsed[1] < 20 && parsed[2] > 980 && parsed[3] > 980;
            const valid = Array.isArray(parsed)
              && parsed.length === 4
              && parsed.every(value => Number.isFinite(value) && value >= 0 && value <= 1000)
              && parsed[2] > parsed[0] + 25
              && parsed[3] > parsed[1] + 25
              && cropWidth * cropHeight <= 880000
              && !coversNearlyWholePage;
            if (!valid) element.removeAttribute('data-bbox');
          } catch (error) {
            element.removeAttribute('data-bbox');
          }
        }
      }
    });

    // Convert any legacy figure-label-overlays into a clean structured figure-translation-table below the image
    [...template.content.querySelectorAll('figure.paper-figure, figure.figure-wrapper')].forEach(fig => {
      this.upgradeFigureOverlaysToTable(fig);
    });

    [...template.content.querySelectorAll('table')].forEach(table => {
      if (table.closest('.table-scroll')) return;
      const wrapper = document.createElement('div');
      wrapper.className = 'table-scroll';
      table.replaceWith(wrapper);
      wrapper.appendChild(table);
    });

    return template.innerHTML.trim();
  }

  upgradeFigureOverlaysToTable(fig) {
    if (!fig) return;
    if (!fig.querySelector('.figure-image-slot') && !fig.querySelector('.figure-image-container')) {
      const slot = document.createElement('div');
      slot.className = 'figure-image-slot';
      fig.insertBefore(slot, fig.firstChild);
    }

    const overlaySpans = [...fig.querySelectorAll('.figure-label-overlay')];
    const existingTable = fig.querySelector('.figure-translation-table');

    if (overlaySpans.length > 0 && !existingTable) {
      const items = overlaySpans
        .map(span => {
          const translatedText = (span.textContent || '').replace(/\s+/g, ' ').trim();
          const sourceLabel = (span.getAttribute('data-source-label') || '').replace(/\s+/g, ' ').trim();
          let bbox = null;
          try {
            const parsed = JSON.parse(span.getAttribute('data-bbox') || 'null');
            if (Array.isArray(parsed) && parsed.length === 4) bbox = parsed;
          } catch (e) { }
          return { sourceLabel, translatedText, bbox };
        })
        .filter(item => item.translatedText);

      // Sort top-to-bottom, left-to-right
      items.sort((a, b) => {
        const aY = Array.isArray(a.bbox) ? (a.bbox[0] + a.bbox[2]) / 2 : Number.POSITIVE_INFINITY;
        const bY = Array.isArray(b.bbox) ? (b.bbox[0] + b.bbox[2]) / 2 : Number.POSITIVE_INFINITY;
        if (Math.abs(aY - bY) > 12) return aY - bY;
        const aX = Array.isArray(a.bbox) ? (a.bbox[1] + a.bbox[3]) / 2 : Number.POSITIVE_INFINITY;
        const bX = Array.isArray(b.bbox) ? (b.bbox[1] + b.bbox[3]) / 2 : Number.POSITIVE_INFINITY;
        return aX - bX;
      });

      if (items.length > 0) {
        const box = document.createElement('div');
        box.className = 'figure-translation-box';
        const header = document.createElement('div');
        header.className = 'figure-translation-header';
        header.textContent = '📊 Bảng dịch chi tiết các thành phần trong Hình / Biểu đồ';
        const scrollWrap = document.createElement('div');
        scrollWrap.className = 'table-scroll';
        const table = document.createElement('table');
        table.className = 'figure-translation-table';
        table.innerHTML = `
          <thead>
            <tr>
              <th>TT</th>
              <th>Nội dung gốc trong hình</th>
              <th>Bản dịch & Giải nghĩa Tiếng Việt</th>
            </tr>
          </thead>
          <tbody></tbody>
        `;
        const tbody = table.querySelector('tbody');
        items.forEach((item, idx) => {
          const tr = document.createElement('tr');
          const tdIdx = document.createElement('td');
          tdIdx.className = 'fig-comp-cell';
          tdIdx.textContent = `#${idx + 1}`;
          const tdSrc = document.createElement('td');
          tdSrc.className = 'fig-src-cell';
          tdSrc.textContent = item.sourceLabel || '—';
          const tdVi = document.createElement('td');
          tdVi.className = 'fig-vi-cell';
          tdVi.textContent = item.translatedText;
          tr.append(tdIdx, tdSrc, tdVi);
          tbody.appendChild(tr);
        });
        scrollWrap.appendChild(table);
        box.append(header, scrollWrap);

        const caption = fig.querySelector('figcaption');
        if (caption) fig.insertBefore(box, caption);
        else fig.appendChild(box);
      }
    }

    // Always remove overlay containers so nothing is ever drawn over the image
    fig.querySelectorAll('.figure-label-overlays, .figure-label-overlay-layer, .figure-label-overlay').forEach(el => el.remove());

    // Ensure any figure-translation-table is wrapped in figure-translation-box
    const rawFigTable = fig.querySelector('table.figure-translation-table');
    if (rawFigTable && !rawFigTable.closest('.figure-translation-box')) {
      const box = document.createElement('div');
      box.className = 'figure-translation-box';
      const header = document.createElement('div');
      header.className = 'figure-translation-header';
      header.textContent = '📊 Bảng dịch chi tiết các thành phần trong Hình / Biểu đồ';
      const targetNode = rawFigTable.closest('.table-scroll') || rawFigTable;
      targetNode.replaceWith(box);
      box.append(header, targetNode);
    }
  }

  htmlToPlainText(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    template.content.querySelectorAll('br, p, h1, h2, h3, li, tr, td, th, div, section, figure, figcaption, blockquote')
      .forEach(element => element.appendChild(document.createTextNode(' ')));
    return (template.content.textContent || '').replace(/\s+/g, ' ').trim();
  }

  extractIntegrityTokens(text) {
    const matches = String(text || '').match(/\b(?:19|20)\d{2}\b|\b\d+(?:\.\d+){1,3}\b|10\.\d{4,9}\/[-._;()/:A-Z0-9]+|\[\d+(?:\s*[-–,]\s*\d+)*(?:\s*,\s*(?:tr\.|p\.|pp\.)\s*\d+(?:\s*[-–]\s*\d+)?)?\]/gi) || [];
    return [...new Set(matches.map(token => token.toLowerCase()))];
  }

  extractListNumberTokens(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const tokens = [];

    template.content.querySelectorAll('ol.references-list, ol.references').forEach(list => {
      const parsedStart = parseInt(list.getAttribute('start') || '1', 10);
      let nextValue = Number.isFinite(parsedStart) ? parsedStart : 1;
      list.querySelectorAll(':scope > li').forEach(item => {
        const explicitValue = parseInt(item.getAttribute('value') || '', 10);
        const value = Number.isFinite(explicitValue) ? explicitValue : nextValue;
        tokens.push(`[${value}]`);
        nextValue = value + 1;
      });
    });

    return tokens;
  }

  validateTranslationResult(chunk, html, finishReason) {
    const sourceText = this.getChunkSourceText(chunk);
    const targetText = this.htmlToPlainText(html);
    const sourceLength = sourceText.length;
    const targetLength = targetText.length;
    const lengthRatio = sourceLength > 0 ? targetLength / sourceLength : 1;
    // Match assistant refusal language, not ordinary paper prose such as "AI cannot...".
    // The old unbounded `i ... cannot` alternative matched the final "I" in "AI".
    const refusalPattern = /tôi\s+(?:không|ko)\s+thể\s+(?:cung cấp|dịch|tiếp tục|giúp|hỗ trợ|thực hiện|đáp ứng)|không thể cung cấp (?:bản )?(?:dịch|toàn văn|nguyên văn)|thay vào đó.{0,80}tóm tắt|tóm tắt tổng quan nội dung|\b(?:i|we)\s+(?:cannot|can't|am unable to)\s+(?:provide|translate|reproduce|continue|help|assist|comply|fulfill)\b|unable to provide (?:a )?(?:full|complete|verbatim|literal) (?:translation|text|copy)|summary of (?:the|this) (?:document|article|paper|text|pages)/is;
    const metaResponsePattern = /bạn có muốn (?:tôi|mình)|would you like me|^\s*#{1,6}\s|\*\*[^*]+\*\*/im;

    if (finishReason && finishReason !== 'STOP') {
      return { passed: false, code: `FINISH_${finishReason}`, message: `phản hồi kết thúc bằng ${finishReason}`, lengthRatio };
    }

    if (!targetText) {
      return { passed: false, code: 'EMPTY', message: 'không có nội dung', lengthRatio };
    }

    if (refusalPattern.test(targetText)) {
      return { passed: false, code: 'REFUSAL_OR_SUMMARY', message: 'phát hiện lời từ chối hoặc tóm tắt', lengthRatio };
    }

    if (metaResponsePattern.test(targetText) || metaResponsePattern.test(html)) {
      return { passed: false, code: 'META_RESPONSE', message: 'phát hiện lời thoại hoặc Markdown ngoài bản dịch', lengthRatio };
    }

    const structureTemplate = document.createElement('template');
    structureTemplate.innerHTML = html;
    const figures = [...structureTemplate.content.querySelectorAll('figure.paper-figure, figure.figure-wrapper')];
    if (figures.some(figure => !figure.hasAttribute('data-bbox'))) {
      return { passed: false, code: 'FIGURE_BBOX_MISSING', message: 'hình chưa có vùng cắt hợp lệ', lengthRatio };
    }

    const pageProfile = this.getSourcePageProfile(chunk.startPage);
    const figureMissingTranslatedLabels = figures.some(figure => {
      if (figure.classList.contains('source-table-image')) return false;
      let figureBbox = null;
      try {
        const parsed = JSON.parse(figure.getAttribute('data-bbox') || 'null');
        if (Array.isArray(parsed) && parsed.length === 4) figureBbox = parsed;
      } catch (error) { }
      if (!figureBbox) return false;
      const [ymin, xmin, ymax, xmax] = figureBbox;
      const figureArea = Math.max(0, (ymax - ymin) * (xmax - xmin));
      const sourceLabels = (pageProfile?.textItems || []).filter(item => {
        const [itemYMin, itemXMin, itemYMax, itemXMax] = item.bbox || [];
        const centerX = (itemXMin + itemXMax) / 2;
        const centerY = (itemYMin + itemYMax) / 2;
        return /[A-Za-z]{3}/.test(item.text || '')
          && centerX >= xmin && centerX <= xmax
          && centerY >= ymin && centerY <= ymax;
      });
      const hasEmbeddedImage = (pageProfile?.mediaBoxes?.images || []).some(img => {
        const iy = Math.max(0, Math.min(ymax, img[2]) - Math.max(ymin, img[0]));
        const ix = Math.max(0, Math.min(xmax, img[3]) - Math.max(xmin, img[1]));
        return iy * ix > 12000;
      });
      const captionText = (figure.querySelector('figcaption')?.textContent || '').trim();
      const isSlideFig = Boolean(pageProfile?.isSlide || this.isSlideDocument);
      if (isSlideFig && sourceLabels.length < 4 && captionText.length >= 6) {
        return false; // Slide clip-art / simple graphs with translated figcaption need not fail QA
      }
      const looksPurePhoto = sourceLabels.length < 2
        && /\b(?:photograph|portrait|microscop|histolog|screenshot|ảnh chụp|chân dung)\b/i.test(captionText)
        && !/\b(?:model|procedure|framework|chart|diagram|graph|workflow|plot|mô hình|quy trình|sơ đồ|biểu đồ)\b/i.test(captionText);
      const needsContentTranslation = sourceLabels.length >= 2
        || ((hasEmbeddedImage || figureArea >= 35000) && !looksPurePhoto);
      const hasTranslatedDiagramOrLabels = Boolean(
        figure.querySelector('.translated-diagram')
        || figure.querySelector('.figure-translation-table tbody tr')
        || figure.querySelector('.figure-labels-list li')
        || figure.querySelector('.fig-labels-inline')
        || figure.querySelector('.fig-labels')
      );
      return needsContentTranslation && !hasTranslatedDiagramOrLabels;
    });
    if (figureMissingTranslatedLabels) {
      return { passed: false, code: 'FIGURE_LABELS_MISSING', message: 'hình/sơ đồ có chữ bên trong nhưng chưa có sơ đồ Việt hóa hoặc bảng dịch nhãn hình', lengthRatio };
    }

    const isReferencePage = /^(?:\s*)(?:references|bibliography)\s*$/im.test(sourceText)
      || /\b(?:references|bibliography)\b(?:\s+\[\d+\]|\s+\d+\.|\s+[A-Z][a-z]+,\s+[A-Z]\.)/i.test(sourceText)
      || Boolean(structureTemplate.content.querySelector('.references-section, ol.references-list'));
    if (!isReferencePage && sourceLength >= 700 && (pageProfile?.columnCount === 2 || pageProfile?.hasHybridCoverTwoCol || pageProfile?.hasLeftSidebarFrontMatter)) {
      const columnGrid = structureTemplate.content.querySelector('.layout-2col');
      const multiColFlow = structureTemplate.content.querySelector('.multi-column-flow.cols-2, .multi-column-flow.cols-3');
      const sidebarGrid = structureTemplate.content.querySelector('.sidebar-abstract-grid');
      const frontMatterGrid = structureTemplate.content.querySelector('.front-matter-grid');
      const directColumns = columnGrid
        ? [...columnGrid.children].filter(element => element.tagName === 'DIV')
        : [];
      const hasValidGrid = directColumns.length === 2 && !directColumns.some(column => (column.textContent || '').trim().length < 80);
      const hasValidMultiCol = Boolean(multiColFlow && (multiColFlow.textContent || '').trim().length >= 180);
      const hasValidSidebar = Boolean(sidebarGrid && (sidebarGrid.textContent || '').trim().length >= 180);
      const hasValidFrontMatter = Boolean(frontMatterGrid && (frontMatterGrid.textContent || '').trim().length >= 200);

      if (pageProfile?.hasLeftSidebarFrontMatter) {
        if (!hasValidFrontMatter && !hasValidGrid) {
          return { passed: false, code: 'TWO_COLUMN_STRUCTURE_MISSING', message: 'chưa giữ bố cục cột metadata trái + cột chính bên phải (front-matter-grid)', lengthRatio };
        }
      } else if (pageProfile?.hasHybridCoverTwoCol) {
        if (!hasValidMultiCol && !hasValidGrid) {
          return { passed: false, code: 'TWO_COLUMN_STRUCTURE_MISSING', message: 'phần thân bài bên dưới Trang 1 chưa chia hai cột (multi-column-flow cols-2)', lengthRatio };
        }
      } else if (!hasValidGrid && !hasValidMultiCol && !hasValidSidebar && !hasValidFrontMatter) {
        return { passed: false, code: 'TWO_COLUMN_STRUCTURE_MISSING', message: 'chưa giữ đúng hai cột nội dung', lengthRatio };
      }
    }

    // Measure prose coverage excluding generated figure translation tables so a long figure table cannot mask missing body text
    const bodyProbeTemplate = document.createElement('template');
    bodyProbeTemplate.innerHTML = html;
    bodyProbeTemplate.content.querySelectorAll('.source-page-toolbar, .fig-src-cell').forEach(el => el.remove());
    const proseTargetText = this.htmlToPlainText(bodyProbeTemplate.innerHTML);
    const proseRatio = sourceLength > 0 ? proseTargetText.length / sourceLength : 1;

    const isSlidePageQa = Boolean(pageProfile?.isSlide || this.isSlideDocument);
    const minimumRatio = isSlidePageQa && sourceLength < 300
      ? 0.16
      : (sourceLength >= 1200 ? 0.52 : sourceLength >= 400 ? 0.42 : 0.25);
    if (sourceLength >= 160 && proseRatio < minimumRatio) {
      return { passed: false, code: 'LOW_COVERAGE', message: `độ phủ văn bản chỉ đạt ${Math.round(proseRatio * 100)}% (thiếu nội dung)`, lengthRatio: proseRatio };
    }

    if (sourceLength >= 400 && lengthRatio > 3.2) {
      return { passed: false, code: 'EXCESSIVE_OUTPUT', message: `độ dài bất thường ${Math.round(lengthRatio * 100)}%`, lengthRatio };
    }

    // Strict target language check on non-reference prose (only enforce Vietnamese diacritics when targetLanguage === 'vi')
    const nonRefTemplate = document.createElement('template');
    nonRefTemplate.innerHTML = html;
    nonRefTemplate.content.querySelectorAll('.references-section, .source-page-toolbar, .authors-block, .fig-src-cell').forEach(el => el.remove());
    const nonRefProseText = this.htmlToPlainText(nonRefTemplate.innerHTML);
    const vnDiacriticsRegex = /[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/gi;
    const nonRefVnMarks = (nonRefProseText.match(vnDiacriticsRegex) || []).length;

    if (this.targetLanguage === 'vi' && nonRefProseText.length >= 300 && nonRefVnMarks < Math.max(12, Math.floor(nonRefProseText.length * 0.025))) {
      return { passed: false, code: 'NOT_VIETNAMESE', message: 'nội dung văn bản chưa được dịch sang tiếng Việt', lengthRatio };
    }

    // Paragraph-by-paragraph check to catch "dịch 1 nửa, còn lại giữ nguyên tiếng Anh" (when targetLanguage !== 'en')
    const englishStopwordsRegex = /\b(the|and|that|with|from|this|which|their|have|been|were|would|could|should|between|through|however|therefore|because|while|where|when|into|under|over|after|before|during|within|without|furthermore|moreover|specifically|respectively|experiments|performance)\b/gi;
    const proseBlocks = [...nonRefTemplate.content.querySelectorAll('p, li, figcaption')];
    const untranslatedBlocks = this.targetLanguage === 'en' ? [] : proseBlocks.filter(block => {
      // Strip URLs, DOIs, and inline LaTeX before checking language
      const cleanBlockText = (block.textContent || '')
        .replace(/https?:\/\/\S+/g, ' ')
        .replace(/\$\$[\s\S]*?\$\$|\$[^$]+\$/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (cleanBlockText.length < 110) return false;
      const enStopwordCount = (cleanBlockText.match(englishStopwordsRegex) || []).length;
      if (this.targetLanguage === 'vi') {
        const vnCount = (cleanBlockText.match(vnDiacriticsRegex) || []).length;
        const vnDensity = vnCount / cleanBlockText.length;
        return vnDensity < 0.012 && enStopwordCount >= 6;
      }
      return enStopwordCount >= 9;
    });

    if (untranslatedBlocks.length > 0) {
      const sample = (untranslatedBlocks[0].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 65);
      return {
        passed: false,
        code: 'PARTIAL_UNTRANSLATED_ENGLISH',
        message: `còn ${untranslatedBlocks.length} đoạn văn chưa dịch sang tiếng Việt ("${sample}...")`,
        lengthRatio
      };
    }

    const sourceTokens = this.extractIntegrityTokens(sourceText);
    const targetTokens = new Set([
      ...this.extractIntegrityTokens(targetText),
      ...this.extractListNumberTokens(html).map(token => token.toLowerCase())
    ]);
    const retainedTokens = sourceTokens.filter(token => targetTokens.has(token)).length;
    const tokenCoverage = sourceTokens.length ? retainedTokens / sourceTokens.length : 1;
    if (sourceTokens.length >= 6 && tokenCoverage < 0.35) {
      return { passed: false, code: 'TOKEN_LOSS', message: `chỉ giữ ${Math.round(tokenCoverage * 100)}% số liệu/trích dẫn`, lengthRatio, tokenCoverage };
    }

    const sourceFigures = [...sourceText.matchAll(/\bFigure\s+(\d+)/gi)].map(match => match[1]);
    const targetFigures = new Set([...targetText.matchAll(/\b(?:Figure|Hình)\s+(\d+)/gi)].map(match => match[1]));
    const missingFigures = [...new Set(sourceFigures)].filter(figure => !targetFigures.has(figure));
    if (missingFigures.length > 0) {
      return { passed: false, code: 'FIGURE_LOSS', message: `thiếu Hình ${missingFigures.join(', ')}`, lengthRatio, tokenCoverage };
    }

    return {
      passed: true,
      code: 'PASS',
      message: 'đạt kiểm tra',
      sourceLength,
      targetLength,
      lengthRatio,
      tokenCoverage
    };
  }

  async extractPdfChunkBase64(pageNumbersOrStart, endPage) {
    const pdfLibInstance = window.PDFLib || (typeof PDFLib !== 'undefined' ? PDFLib : null);
    if (!pdfLibInstance) {
      throw new Error('Thư viện xử lý PDF (PDFLib) chưa nạp xong. Vui lòng tải lại trang (F5).');
    }

    // Use cached master document if available, or load once
    if (!this.pdfLibMasterDoc) {
      const bufferSource = this.currentPdfBuffer || (this.currentFile?.arrayBuffer ? await this.currentFile.arrayBuffer() : null);
      if (!bufferSource) {
        throw new Error('Không tìm thấy dữ liệu nhị phân PDF gốc.');
      }
      this.pdfLibMasterDoc = await pdfLibInstance.PDFDocument.load(bufferSource);
    }

    const subDoc = await pdfLibInstance.PDFDocument.create();
    const pageCount = this.pdfLibMasterDoc.getPageCount();
    const requestedPages = Array.isArray(pageNumbersOrStart)
      ? pageNumbersOrStart
      : (() => {
        const list = [];
        const hi = Number.isFinite(endPage) ? endPage : pageNumbersOrStart;
        for (let p = pageNumbersOrStart; p <= hi; p++) list.push(p);
        return list;
      })();

    const pageIndices = requestedPages
      .map(p => Number(p))
      .filter(p => Number.isInteger(p) && p >= 1 && p <= pageCount)
      .map(p => p - 1);

    if (pageIndices.length === 0) {
      throw new Error(`Không tìm thấy trang hợp lệ (${requestedPages.join(', ')})`);
    }

    const copiedPages = await subDoc.copyPages(this.pdfLibMasterDoc, pageIndices);
    copiedPages.forEach(page => subDoc.addPage(page));

    const subPdfBytes = await subDoc.save();
    return this.bytesToBase64(subPdfBytes);
  }

  bytesToBase64(bytes) {
    let binary = '';
    const chunkSize = 8192;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
      binary += String.fromCharCode.apply(null, chunk);
    }
    return window.btoa(binary);
  }

  async testApiKeyConnection() {
    const key = this.apiKeyInput.value.trim();
    if (!key) {
      if (this.apiKeyTestResult) {
        this.apiKeyTestResult.style.display = 'flex';
        this.apiKeyTestResult.className = 'api-test-result error';
        this.apiKeyTestResult.innerHTML = '<span>⚠️ Vui lòng dán mã API Key vào ô trên trước khi kiểm tra!</span>';
      }
      this.showToast('Vui lòng nhập API Key để kiểm tra!', 'warning');
      return;
    }

    this.testApiKeyBtn.disabled = true;
    this.testApiKeyBtn.textContent = 'Đang kiểm tra...';
    if (this.apiKeyTestResult) {
      this.apiKeyTestResult.style.display = 'flex';
      this.apiKeyTestResult.className = 'api-test-result loading';
      this.apiKeyTestResult.innerHTML = '<span>⏳ Đang kết nối tới máy chủ Google Gemini... (Vui lòng đợi vài giây)</span>';
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

      // Query models list with key - fast 200ms check, 0 tokens consumed
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`;
      const res = await fetch(endpoint, {
        method: 'GET',
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const rawMsg = errData.error?.message || `HTTP ${res.status}`;
        throw new Error(rawMsg);
      }

      const data = await res.json();
      if (!data.models || data.models.length === 0) {
        throw new Error('Google không trả về danh sách model cho Key này.');
      }
      this.availableModelNames = new Set(data.models
        .map(model => String(model.name || '').replace(/^models\//, ''))
        .filter(Boolean));

      // Auto-save key on success
      this.apiKey = key;
      localStorage.setItem('layouttrans_gemini_key', key);
      this.updateApiKeyStatus();

      if (this.apiKeyTestResult) {
        this.apiKeyTestResult.style.display = 'flex';
        this.apiKeyTestResult.className = 'api-test-result success';
        this.apiKeyTestResult.innerHTML = '<span>✅ <strong>KẾT NỐI THÀNH CÔNG!</strong> API Key hoàn toàn hợp lệ và đã tự động lưu. Bạn có thể đóng bảng này và bắt đầu dịch ngay!</span>';
      }
      this.showToast('✅ Kết nối Google Gemini API thành công!', 'success');
    } catch (err) {
      console.error('Lỗi kiểm tra API Key:', err);
      let friendlyMsg = err.message;
      if (err.name === 'AbortError') {
        friendlyMsg = 'Hết thời gian chờ (Timeout sau 10 giây). Vui lòng kiểm tra lại mạng Internet hoặc VPN!';
      } else if (err.message.includes('API key not valid')) {
        friendlyMsg = 'Mã API Key không hợp lệ! Vui lòng copy lại từ aistudio.google.com/api-keys';
      }

      if (this.apiKeyTestResult) {
        this.apiKeyTestResult.style.display = 'flex';
        this.apiKeyTestResult.className = 'api-test-result error';
        this.apiKeyTestResult.innerHTML = `<span>❌ <strong>LỖI:</strong> ${friendlyMsg}</span>`;
      }
      this.showToast(`Lỗi kết nối: ${friendlyMsg}`, 'error');
    } finally {
      this.testApiKeyBtn.disabled = false;
      this.testApiKeyBtn.textContent = 'Kiểm tra kết nối';
    }
  }

  async checkModelsQuotaStatus() {
    const key = (this.apiKeyInput?.value || this.apiKey || '').trim();
    if (!key) {
      if (this.apiKeyTestResult) {
        this.apiKeyTestResult.style.display = 'flex';
        this.apiKeyTestResult.className = 'api-test-result error';
        this.apiKeyTestResult.innerHTML = '<span>⚠️ Vui lòng dán mã API Key vào ô trên trước khi kiểm tra Quota!</span>';
      }
      this.showToast('Vui lòng nhập API Key để kiểm tra Quota!', 'warning');
      return;
    }

    if (this.checkModelQuotaBtn) {
      this.checkModelQuotaBtn.disabled = true;
      this.checkModelQuotaBtn.textContent = 'Đang dò Quota...';
    }
    if (this.apiKeyTestResult) {
      this.apiKeyTestResult.style.display = 'flex';
      this.apiKeyTestResult.className = 'api-test-result loading';
      this.apiKeyTestResult.innerHTML = '<span>⏳ Đang kiểm tra hạn mức Quota trực tiếp của từng Model trên Google Gemini...</span>';
    }

    const modelsToProbe = [
      { id: 'gemini-2.5-flash', label: 'Gemini 3.8 Flash (gemini-2.5-flash)' },
      { id: 'gemini-2.5-flash-lite', label: 'Gemini 3.1 Flash-Lite (gemini-2.5-flash-lite)' },
      { id: 'gemini-3-flash-preview', label: 'Gemini 3 Flash Preview' },
      { id: 'gemini-3.1-flash-lite-preview', label: 'Gemini 3.1 Flash-Lite Preview' },
      { id: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
      { id: 'gemini-2.5-pro', label: 'Gemini Pro (gemini-2.5-pro)' }
    ];

    try {
      const results = await Promise.all(modelsToProbe.map(async (m) => {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m.id}:generateContent?key=${encodeURIComponent(key)}`;
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: '1' }] }],
              generationConfig: { maxOutputTokens: 1, temperature: 0 }
            })
          });
          if (res.ok) {
            return { ...m, status: 'ok', detail: '🟢 Còn Quota (Sẵn sàng dịch)' };
          }
          const errData = await res.json().catch(() => ({}));
          const rawMsg = errData.error?.message || `HTTP ${res.status}`;
          if (res.status === 429 || /quota|rate limit|RESOURCE_EXHAUSTED/i.test(rawMsg)) {
            const retryMatch = rawMsg.match(/retry in\s+([0-9hms.]+)/i);
            const retryText = retryMatch ? ` (Hồi sau: ${retryMatch[1].replace(/\.\d+s$/, 's')})` : '';
            const isDaily = /per_day|free_tier_requests|RPD/i.test(rawMsg);
            return {
              ...m,
              status: 'quota',
              detail: `🔴 Hết Quota ${isDaily ? 'ngày (RPD)' : 'phút (RPM)'}${retryText}`
            };
          }
          if (res.status === 404 || /not found|not supported/i.test(rawMsg)) {
            return { ...m, status: 'unavailable', detail: '⚪ Không hỗ trợ trên Key này' };
          }
          return { ...m, status: 'error', detail: `🟠 Lỗi (${res.status})` };
        } catch (e) {
          return { ...m, status: 'error', detail: '🟠 Lỗi mạng' };
        }
      }));

      const okCount = results.filter(r => r.status === 'ok').length;
      const rowsHtml = results.map(r => (
        `<div style="display:flex; justify-content:space-between; gap:10px; padding:3px 0; border-bottom:1px dashed rgba(148,163,184,0.2); font-size:12.5px;">
          <strong>${r.label}</strong>
          <span>${r.detail}</span>
        </div>`
      )).join('');

      if (this.apiKeyTestResult) {
        this.apiKeyTestResult.style.display = 'flex';
        this.apiKeyTestResult.className = okCount > 0 ? 'api-test-result success' : 'api-test-result error';
        this.apiKeyTestResult.innerHTML = `
          <div style="width:100%;">
            <div style="margin-bottom:6px; font-weight:600;">
              ${okCount > 0
            ? `✅ Có ${okCount}/${results.length} model đang CÒN QUOTA và sẵn sàng dịch ngay:`
            : `⚠️ Cả ${results.length} model đều đang chạm trần Quota (Hạn mức ngày Free Tier tự động reset lúc 15:00 chiều giờ Việt Nam):`}
            </div>
            ${rowsHtml}
          </div>
        `;
      }
    } finally {
      if (this.checkModelQuotaBtn) {
        this.checkModelQuotaBtn.disabled = false;
        this.checkModelQuotaBtn.textContent = 'Kiểm tra Quota các Model';
      }
    }
  }

  renderChunkOutput(chunk) {
    let chunkBlock = document.getElementById(`chunk-block-${chunk.id}`);
    if (!chunkBlock) {
      chunkBlock = document.createElement('article');
      chunkBlock.className = 'book-chunk-block';
      chunkBlock.id = `chunk-block-${chunk.id}`;
      this.translatedContent.appendChild(chunkBlock);
    }

    chunkBlock.innerHTML = `
      <div class="chunk-header-pill">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        <span>Trang ${chunk.startPage} – ${chunk.endPage}</span>
        ${chunk.qa?.passed ? `<span class="chunk-qa-badge">QA đạt ${chunk.pageResults?.length || 0} trang</span>` : ''}
      </div>
      <div class="chunk-inner-content">
        ${chunk.translatedHtml}
      </div>
    `;

    this.bindChunkInteractiveActions(chunkBlock, chunk);
    if (this.translatedContent) {
      this.cleanAndStitchProseInContainer(this.translatedContent);
    }

    // Render KaTeX math in the new chunk
    if (window.renderMathInElement) {
      renderMathInElement(chunkBlock, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    }

    this.attachOriginalFigures(chunkBlock);
  }

  async getHighResPageCanvas(pageNum, scale = 3.0) {
    if (!this.pdfDoc || !Number.isInteger(pageNum) || pageNum < 1 || pageNum > this.totalPages) {
      return null;
    }
    const cacheKey = `${pageNum}@${scale}`;
    if (this.highResPageCanvasCache.has(cacheKey)) {
      return this.highResPageCanvasCache.get(cacheKey);
    }
    try {
      const page = await this.pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale });
      const offscreenCanvas = document.createElement('canvas');
      offscreenCanvas.width = Math.floor(viewport.width);
      offscreenCanvas.height = Math.floor(viewport.height);
      const ctx = offscreenCanvas.getContext('2d');
      await page.render({ canvasContext: ctx, viewport }).promise;
      // Keep at most 12 pages in high-res cache to save RAM
      if (this.highResPageCanvasCache.size >= 12) {
        const oldestKey = this.highResPageCanvasCache.keys().next().value;
        this.highResPageCanvasCache.delete(oldestKey);
      }
      this.highResPageCanvasCache.set(cacheKey, offscreenCanvas);
      return offscreenCanvas;
    } catch (e) {
      console.warn(`Không thể render canvas 3x cho trang ${pageNum}:`, e);
      return null;
    }
  }

  cropBboxFromCanvas(sourceCanvas, bbox, rotationDeg = 0, options = {}) {
    const { skipTrim = false, pad = 3, trimMargin = 8 } = options || {};
    const [ymin, xmin, ymax, xmax] = bbox;
    const safeXMin = Math.max(0, xmin - pad);
    const safeYMin = Math.max(0, ymin - pad);
    const safeXMax = Math.min(1000, xmax + pad);
    const safeYMax = Math.min(1000, ymax + pad);

    const cropX = Math.max(0, Math.floor((safeXMin / 1000) * sourceCanvas.width));
    const cropY = Math.max(0, Math.floor((safeYMin / 1000) * sourceCanvas.height));
    const cropW = Math.max(1, Math.min(sourceCanvas.width - cropX, Math.ceil(((safeXMax - safeXMin) / 1000) * sourceCanvas.width)));
    const cropH = Math.max(1, Math.min(sourceCanvas.height - cropY, Math.ceil(((safeYMax - safeYMin) / 1000) * sourceCanvas.height)));

    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = cropW;
    cropCanvas.height = cropH;
    const ctx = cropCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cropW, cropH);
    ctx.drawImage(sourceCanvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

    // On lecture slides, cleanly mask:
    //  (a) tails of left-column bullet prose that poke into empty whitespace of a right-hand figure, and
    //  (b) top slide title / permission banners that overlap the upper-left/upper-right whitespace of tall multi-chart figures (e.g. Slide 10)
    if (!skipTrim && Number.isInteger(options?.pageNum)) {
      const slideProfile = this.getSourcePageProfile(options.pageNum);
      if (slideProfile?.isSlide && Array.isArray(slideProfile.textItems)) {
        const maskBox = (bx0, by0, bx1, by1, padX = 4, padYTop = 2, padYBottom = null) => {
          const descenderPx = padYBottom !== null
            ? padYBottom
            : Math.max(4, Math.ceil((((by1 - by0) * 0.36) / 1000) * sourceCanvas.height));
          const mx0 = Math.max(0, Math.floor((bx0 / 1000) * sourceCanvas.width) - cropX - padX);
          const my0 = Math.max(0, Math.floor((by0 / 1000) * sourceCanvas.height) - cropY - padYTop);
          const mx1 = Math.min(cropW, Math.ceil((bx1 / 1000) * sourceCanvas.width) - cropX + padX);
          const my1 = Math.min(cropH, Math.ceil((by1 / 1000) * sourceCanvas.height) - cropY + descenderPx);
          if (mx1 > mx0 && my1 > my0) {
            ctx.fillRect(mx0, my0, mx1 - mx0, my1 - my0);
          }
        };

        ctx.fillStyle = '#ffffff';

        // (a) Left-column bullet prose tails when cropping a right-hand figure (safeXMin > 220)
        if (safeXMin > 220) {
          const sortedIt = [...slideProfile.textItems]
            .filter(it => it.bbox)
            .sort((a, b) => (Math.round(a.bbox[0] / 8) - Math.round(b.bbox[0] / 8)) || (a.bbox[1] - b.bbox[1]));
          const lines = [];
          sortedIt.forEach(it => {
            const cy = (it.bbox[0] + it.bbox[2]) / 2;
            const ln = lines.find(l => Math.abs(cy - (l.bbox[0] + l.bbox[2]) / 2) <= 10 && it.bbox[1] <= l.bbox[3] + 22);
            if (ln) {
              ln.items.push(it);
              ln.bbox = [Math.min(ln.bbox[0], it.bbox[0]), Math.min(ln.bbox[1], it.bbox[1]), Math.max(ln.bbox[2], it.bbox[2]), Math.max(ln.bbox[3], it.bbox[3])];
            } else {
              lines.push({ bbox: [...it.bbox], items: [it] });
            }
          });
          lines.forEach(ln => {
            // Any line starting well inside the left bullet column (< safeXMin - 65) is prose, not part of the right figure
            if (ln.bbox[1] < safeXMin - 65 && ln.bbox[3] > safeXMin) {
              ln.items.forEach(it => {
                const [iy0, ix0, iy1, ix1] = it.bbox;
                if (ix1 >= safeXMin && ix0 <= safeXMin + 240 && iy1 >= safeYMin - 8 && iy0 <= safeYMax) {
                  maskBox(ix0, iy0, ix1, iy1, 2, 0);
                }
              });
            }
          });
        }

        // (b) Slide Title & top-right credit banners when cropping an interior chart/diagram (safeYMin > 55)
        if (safeYMin > 55) {
          slideProfile.textItems.forEach(it => {
            if (!it.bbox) return;
            const [iy0, ix0, iy1, ix1] = it.bbox;
            const h = iy1 - iy0;
            const txt = (it.text || '').trim();
            const isSlideHeading = iy0 < 168 && ix0 < 560 && ix1 < 780 && h >= 42;
            const isTopCreditNote = iy1 <= 135 && ix0 >= 620 && /slide by|permission/i.test(txt);
            if ((isSlideHeading || isTopCreditNote) && iy1 >= safeYMin - 12 && iy0 <= safeYMax) {
              maskBox(ix0, iy0, ix1, iy1, isTopCreditNote ? 16 : 8, isTopCreditNote ? 10 : 4);
            }
          });
        }
      }
    }

    // Auto-trim excess blank white margins unless user intentionally set a manual frame
    const trimmedCanvas = skipTrim ? cropCanvas : this.trimCanvasWhitespace(cropCanvas, trimMargin);

    const normalizedRotation = ((Math.round(Number(rotationDeg) / 90) * 90) % 360 + 360) % 360;
    if (normalizedRotation === 0) {
      return trimmedCanvas.toDataURL('image/png');
    }

    const rotatedCanvas = document.createElement('canvas');
    const swapDims = normalizedRotation === 90 || normalizedRotation === 270;
    rotatedCanvas.width = swapDims ? trimmedCanvas.height : trimmedCanvas.width;
    rotatedCanvas.height = swapDims ? trimmedCanvas.width : trimmedCanvas.height;
    const rCtx = rotatedCanvas.getContext('2d');
    rCtx.imageSmoothingEnabled = true;
    rCtx.imageSmoothingQuality = 'high';
    rCtx.fillStyle = '#ffffff';
    rCtx.fillRect(0, 0, rotatedCanvas.width, rotatedCanvas.height);

    rCtx.save();
    if (normalizedRotation === 90) {
      rCtx.translate(rotatedCanvas.width, 0);
      rCtx.rotate(Math.PI / 2);
    } else if (normalizedRotation === 180) {
      rCtx.translate(rotatedCanvas.width, rotatedCanvas.height);
      rCtx.rotate(Math.PI);
    } else if (normalizedRotation === 270) {
      rCtx.translate(0, rotatedCanvas.height);
      rCtx.rotate(-Math.PI / 2);
    }
    rCtx.drawImage(trimmedCanvas, 0, 0);
    rCtx.restore();

    return rotatedCanvas.toDataURL('image/png');
  }

  trimCanvasWhitespace(canvas, marginPx = 12) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      if (w < 40 || h < 40) return canvas;
      const ctx = canvas.getContext('2d');
      const imgData = ctx.getImageData(0, 0, w, h).data;
      let top = 0;
      let bottom = h - 1;
      let left = 0;
      let right = w - 1;

      const isRowBlank = y => {
        for (let x = 0; x < w; x += 2) {
          const idx = (y * w + x) * 4;
          if (imgData[idx] < 245 || imgData[idx + 1] < 245 || imgData[idx + 2] < 245) return false;
        }
        return true;
      };
      const isColBlank = x => {
        for (let y = top; y <= bottom; y += 2) {
          const idx = (y * w + x) * 4;
          if (imgData[idx] < 245 || imgData[idx + 1] < 245 || imgData[idx + 2] < 245) return false;
        }
        return true;
      };

      while (top < bottom - 20 && isRowBlank(top)) top++;
      while (bottom > top + 20 && isRowBlank(bottom)) bottom--;
      while (left < right - 20 && isColBlank(left)) left++;
      while (right > left + 20 && isColBlank(right)) right--;

      const padTop = Math.max(0, top - marginPx);
      const padLeft = Math.max(0, left - marginPx);
      const padBottom = Math.min(h - 1, bottom + marginPx);
      const padRight = Math.min(w - 1, right + marginPx);
      const newW = padRight - padLeft + 1;
      const newH = padBottom - padTop + 1;

      if (newW >= w - 6 && newH >= h - 6) return canvas;

      const out = document.createElement('canvas');
      out.width = newW;
      out.height = newH;
      const outCtx = out.getContext('2d');
      outCtx.fillStyle = '#ffffff';
      outCtx.fillRect(0, 0, newW, newH);
      outCtx.drawImage(canvas, padLeft, padTop, newW, newH, 0, 0, newW, newH);
      return out;
    } catch (e) {
      return canvas;
    }
  }

  rotateFigureBy(fig, pageNum, deltaDeg) {
    if (!fig) return;
    let bbox = null;
    try {
      const parsed = JSON.parse(fig.dataset.bbox || 'null');
      if (Array.isArray(parsed) && parsed.length === 4) bbox = parsed;
    } catch (e) { }
    if (!bbox) return;

    const currentRot = parseInt(fig.dataset.rotate || '0', 10) || 0;
    const nextRot = ((currentRot + deltaDeg) % 360 + 360) % 360;
    fig.dataset.rotate = String(nextRot);
    fig.dataset.inPlaceVi = '0';

    const skipTrim = fig.dataset.manualCrop === '1';
    this.refreshCroppedFigureImage(fig, pageNum, bbox, nextRot, { skipTrim });
    this.persistFigureCropToChunkCache(fig);
  }

  expandFigureCrop(fig, pageNum) {
    if (!fig) return;
    let bbox = null;
    try {
      const parsed = JSON.parse(fig.dataset.bbox || 'null');
      if (Array.isArray(parsed) && parsed.length === 4) bbox = parsed;
    } catch (e) { }
    if (!bbox) return;

    const [ymin, xmin, ymax, xmax] = bbox;
    const expanded = [
      Math.max(0, Math.round(ymin - 26)),
      Math.max(0, Math.round(xmin - 22)),
      Math.min(1000, Math.round(ymax + 26)),
      Math.min(1000, Math.round(xmax + 22))
    ];
    fig.dataset.bbox = JSON.stringify(expanded);
    fig.dataset.manualCrop = '1';
    fig.dataset.inPlaceVi = '0';
    const currentRot = parseInt(fig.dataset.rotate || '0', 10) || 0;
    this.refreshCroppedFigureImage(fig, pageNum, expanded, currentRot, { skipTrim: true });
    this.persistFigureCropToChunkCache(fig);
    this.showToast('⊞ Đã nới rộng vùng cắt hình ra ngoài!', 'info');
  }

  shrinkFigureCrop(fig, pageNum) {
    if (!fig) return;
    let bbox = null;
    try {
      const parsed = JSON.parse(fig.dataset.bbox || 'null');
      if (Array.isArray(parsed) && parsed.length === 4) bbox = parsed;
    } catch (e) { }
    if (!bbox) return;

    const [ymin, xmin, ymax, xmax] = bbox;
    const stepY = Math.min(22, Math.max(6, Math.round((ymax - ymin) * 0.08)));
    const stepX = Math.min(20, Math.max(6, Math.round((xmax - xmin) * 0.07)));
    if ((ymax - ymin) - stepY * 2 < 65 || (xmax - xmin) - stepX * 2 < 65) {
      this.showToast('Vùng cắt đã đạt kích thước tối thiểu; bấm "✂️ Chỉnh khung" để cắt chính xác từng cạnh.', 'warning');
      return;
    }

    const shrunk = [
      Math.round(ymin + stepY),
      Math.round(xmin + stepX),
      Math.round(ymax - stepY),
      Math.round(xmax - stepX)
    ];
    fig.dataset.bbox = JSON.stringify(shrunk);
    fig.dataset.manualCrop = '1';
    fig.dataset.inPlaceVi = '0';
    const currentRot = parseInt(fig.dataset.rotate || '0', 10) || 0;
    this.refreshCroppedFigureImage(fig, pageNum, shrunk, currentRot, { skipTrim: true });
    this.persistFigureCropToChunkCache(fig);
    this.showToast('⊟ Đã thu gọn vùng cắt hình vào trong!', 'info');
  }

  persistFigureCropToChunkCache(fig) {
    try {
      const chunkBlock = fig?.closest('.book-chunk-block');
      const sourceSection = fig?.closest('section.source-page[data-source-page]');
      if (!chunkBlock || !sourceSection) return;
      const chunkId = parseInt((chunkBlock.id || '').replace('chunk-block-', ''), 10);
      const chunk = this.chunks.find(c => c.id === chunkId);
      const pageNum = parseInt(sourceSection.getAttribute('data-source-page') || '', 10);
      if (!chunk || !Number.isInteger(pageNum)) return;

      const figsInDom = [...sourceSection.querySelectorAll('figure.paper-figure, figure.figure-wrapper')];
      const figIdx = figsInDom.indexOf(fig);
      if (figIdx < 0) return;

      const pageRes = (chunk.pageResults || []).find(pr => pr.pageNum === pageNum);
      if (pageRes && pageRes.html) {
        const tmpl = document.createElement('template');
        tmpl.innerHTML = pageRes.html;
        const storedFigs = [...tmpl.content.querySelectorAll('figure.paper-figure, figure.figure-wrapper')];
        if (storedFigs[figIdx]) {
          if (fig.dataset.bbox) storedFigs[figIdx].setAttribute('data-bbox', fig.dataset.bbox);
          if (fig.dataset.rotate) storedFigs[figIdx].setAttribute('data-rotate', fig.dataset.rotate);
          if (fig.dataset.manualCrop) storedFigs[figIdx].setAttribute('data-manual-crop', fig.dataset.manualCrop);
          pageRes.html = tmpl.innerHTML.trim();
          chunk.translatedHtml = this.renderBatchPageSections(chunk.pageResults);
          const cacheKey = this.getDocCacheKey();
          if (cacheKey) {
            const raw = localStorage.getItem(cacheKey);
            const cachedMap = raw ? JSON.parse(raw) : {};
            cachedMap[pageNum] = { pageNum, html: pageRes.html, qa: pageRes.qa, savedAt: Date.now() };
            localStorage.setItem(cacheKey, JSON.stringify(cachedMap));
          }
          this.saveCurrentDocToLibrary();
        }
      }
    } catch (e) {
      // Non-fatal persistence safeguard
    }
  }

  async openFigureCropEditor(fig, pageNum) {
    if (!this.figureCropModal || !this.figureCropPageCanvas || !this.figureCropBox || !fig) return;
    let bbox = [100, 100, 500, 900];
    try {
      const parsed = JSON.parse(fig.dataset.bbox || 'null');
      if (Array.isArray(parsed) && parsed.length === 4) bbox = [...parsed];
    } catch (e) { }

    if (this.figureCropModalTitle) {
      this.figureCropModalTitle.textContent = `✂️ Căn chỉnh vùng cắt Hình (Trang PDF ${pageNum})`;
    }
    this.activeCropEdit = { fig, pageNum, bbox: [...bbox] };
    this.figureCropModal.style.display = 'flex';

    const pageCanvas = await this.getHighResPageCanvas(pageNum, 2.0);
    if (!pageCanvas || !this.activeCropEdit) {
      this.showToast('Vui lòng nạp file PDF gốc để căn chỉnh lại vùng cắt!', 'warning');
      this.closeFigureCropModal();
      return;
    }

    const maxDisplayW = Math.min(760, window.innerWidth * 0.84);
    const scale = Math.min(1, maxDisplayW / pageCanvas.width);
    const dispW = Math.round(pageCanvas.width * scale);
    const dispH = Math.round(pageCanvas.height * scale);

    const targetCanvas = this.figureCropPageCanvas;
    targetCanvas.width = pageCanvas.width;
    targetCanvas.height = pageCanvas.height;
    targetCanvas.style.width = `${dispW}px`;
    targetCanvas.style.height = `${dispH}px`;
    const ctx = targetCanvas.getContext('2d');
    ctx.drawImage(pageCanvas, 0, 0);

    this.renderCropBoxOverlay();
  }

  renderCropBoxOverlay() {
    if (!this.activeCropEdit || !this.figureCropBox) return;
    const [ymin, xmin, ymax, xmax] = this.activeCropEdit.bbox;
    this.figureCropBox.style.top = `${(ymin / 10).toFixed(2)}%`;
    this.figureCropBox.style.left = `${(xmin / 10).toFixed(2)}%`;
    this.figureCropBox.style.height = `${Math.max(3, (ymax - ymin) / 10).toFixed(2)}%`;
    this.figureCropBox.style.width = `${Math.max(3, (xmax - xmin) / 10).toFixed(2)}%`;
  }

  closeFigureCropModal() {
    if (this.figureCropModal) {
      this.figureCropModal.style.display = 'none';
    }
    this.activeCropEdit = null;
  }

  bindFigureCropModalEvents() {
    if (this.closeFigureCropModalBtn) {
      this.closeFigureCropModalBtn.addEventListener('click', () => this.closeFigureCropModal());
    }
    if (this.figureCropModal) {
      this.figureCropModal.addEventListener('click', (e) => {
        if (e.target === this.figureCropModal) this.closeFigureCropModal();
      });
    }
    if (this.cropModalShrinkBtn) {
      this.cropModalShrinkBtn.addEventListener('click', () => {
        if (!this.activeCropEdit) return;
        const [y0, x0, y1, x1] = this.activeCropEdit.bbox;
        if (y1 - y0 < 80 || x1 - x0 < 80) return;
        this.activeCropEdit.bbox = [Math.round(y0 + 14), Math.round(x0 + 14), Math.round(y1 - 14), Math.round(x1 - 14)];
        this.renderCropBoxOverlay();
      });
    }
    if (this.cropModalExpandBtn) {
      this.cropModalExpandBtn.addEventListener('click', () => {
        if (!this.activeCropEdit) return;
        const [y0, x0, y1, x1] = this.activeCropEdit.bbox;
        this.activeCropEdit.bbox = [
          Math.max(0, Math.round(y0 - 16)),
          Math.max(0, Math.round(x0 - 16)),
          Math.min(1000, Math.round(y1 + 16)),
          Math.min(1000, Math.round(x1 + 16))
        ];
        this.renderCropBoxOverlay();
      });
    }
    if (this.cropModalAutoFitBtn) {
      this.cropModalAutoFitBtn.addEventListener('click', () => {
        if (!this.activeCropEdit) return;
        const { pageNum, bbox } = this.activeCropEdit;
        const refined = this.resolveFigureCropAndRotation(pageNum, bbox, 0);
        this.activeCropEdit.bbox = [...refined.bbox];
        this.renderCropBoxOverlay();
      });
    }
    if (this.cropModalApplyBtn) {
      this.cropModalApplyBtn.addEventListener('click', () => {
        if (!this.activeCropEdit) return;
        const { fig, pageNum, bbox } = this.activeCropEdit;
        const rounded = bbox.map(v => Math.max(0, Math.min(1000, Math.round(v))));
        fig.dataset.bbox = JSON.stringify(rounded);
        fig.dataset.manualCrop = '1';
        fig.dataset.inPlaceVi = '0';
        const rot = parseInt(fig.dataset.rotate || '0', 10) || 0;
        this.refreshCroppedFigureImage(fig, pageNum, rounded, rot, { skipTrim: true });
        this.persistFigureCropToChunkCache(fig);
        this.closeFigureCropModal();
        this.showToast('✂️ Đã cập nhật chính xác vùng cắt hình!', 'success');
      });
    }

    if (this.figureCropBox && this.figureCropStage) {
      let dragState = null;
      const getPt = (e) => {
        const rect = this.figureCropStage.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          xNorm: Math.max(0, Math.min(1000, ((clientX - rect.left) / Math.max(1, rect.width)) * 1000)),
          yNorm: Math.max(0, Math.min(1000, ((clientY - rect.top) / Math.max(1, rect.height)) * 1000))
        };
      };
      const onDown = (e) => {
        if (!this.activeCropEdit) return;
        e.preventDefault();
        const handle = e.target.closest('.crop-handle')?.dataset?.handle || 'move';
        const pt = getPt(e);
        dragState = { handle, startPt: pt, startBbox: [...this.activeCropEdit.bbox] };
      };
      const onMove = (e) => {
        if (!dragState || !this.activeCropEdit) return;
        const pt = getPt(e);
        const dx = pt.xNorm - dragState.startPt.xNorm;
        const dy = pt.yNorm - dragState.startPt.yNorm;
        let [y0, x0, y1, x1] = dragState.startBbox;
        const minSpan = 40;
        if (dragState.handle === 'move') {
          const w = x1 - x0;
          const h = y1 - y0;
          x0 = Math.max(0, Math.min(1000 - w, x0 + dx));
          y0 = Math.max(0, Math.min(1000 - h, y0 + dy));
          x1 = x0 + w;
          y1 = y0 + h;
        } else {
          if (dragState.handle.includes('n')) y0 = Math.max(0, Math.min(y1 - minSpan, y0 + dy));
          if (dragState.handle.includes('s')) y1 = Math.min(1000, Math.max(y0 + minSpan, y1 + dy));
          if (dragState.handle.includes('w')) x0 = Math.max(0, Math.min(x1 - minSpan, x0 + dx));
          if (dragState.handle.includes('e')) x1 = Math.min(1000, Math.max(x0 + minSpan, x1 + dx));
        }
        this.activeCropEdit.bbox = [y0, x0, y1, x1];
        this.renderCropBoxOverlay();
      };
      const onUp = () => { dragState = null; };
      this.figureCropBox.addEventListener('mousedown', onDown);
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
      this.figureCropBox.addEventListener('touchstart', onDown, { passive: false });
      document.addEventListener('touchmove', onMove, { passive: false });
      document.addEventListener('touchend', onUp);
    }
  }

  async toggleFigureCanvasTranslation(fig, pageNum, btnEl) {
    if (!fig) return;
    let bbox = null;
    try {
      const parsed = JSON.parse(fig.dataset.bbox || 'null');
      if (Array.isArray(parsed) && parsed.length === 4) bbox = parsed;
    } catch (e) { }
    if (!bbox) return;

    const currentRot = parseInt(fig.dataset.rotate || '0', 10) || 0;
    const isCurrentlyVi = fig.dataset.inPlaceVi === '1';
    if (isCurrentlyVi) {
      fig.dataset.inPlaceVi = '0';
      if (btnEl) {
        btnEl.classList.remove('active');
        btnEl.innerHTML = '<span>🔤 Việt hóa chữ trên hình</span>';
      }
      this.refreshCroppedFigureImage(fig, pageNum, bbox, currentRot, { skipTrim: fig.dataset.manualCrop === '1' });
      return;
    }

    const profile = this.getSourcePageProfile(pageNum);
    const itemsInside = (profile?.textItems || []).filter(item => {
      const [iy0, ix0, iy1, ix1] = item.bbox || [];
      const cx = (ix0 + ix1) / 2;
      const cy = (iy0 + iy1) / 2;
      return /[A-Za-z]{2}/.test(item.text || '') && cx >= bbox[1] && cx <= bbox[3] && cy >= bbox[0] && cy <= bbox[2];
    });
    if (itemsInside.length === 0) {
      this.showToast('Hình này là ảnh bitmap phẳng (không chứa lớp chữ PDF chọn được); xem Sơ đồ Việt hóa hoặc Bảng dịch bên dưới.', 'info');
      return;
    }

    // Build source->target translation lookup map from figure translation table & inline labels
    const labelMap = new Map();
    fig.querySelectorAll('.figure-translation-table tbody tr').forEach(tr => {
      const src = (tr.querySelector('.fig-src-cell')?.textContent || '').trim();
      const vi = (tr.querySelector('.fig-vi-cell')?.textContent || '').trim();
      if (src && vi) labelMap.set(src.toLowerCase(), vi);
    });
    const inlineSpan = fig.querySelector('.fig-labels-inline');
    if (inlineSpan) {
      (inlineSpan.textContent || '').split(/;\s*/).forEach(pair => {
        const parts = pair.split(/\s*[→=:]\s*/);
        if (parts.length >= 2) {
          const s = parts[0].replace(/^[^A-Za-z0-9]+/, '').trim();
          const v = parts.slice(1).join(': ').trim();
          if (s && v) labelMap.set(s.toLowerCase(), v);
        }
      });
    }
    if (labelMap.size === 0) {
      this.showToast('Hình chưa có bảng dịch thành phần để phủ nhãn Việt hóa.', 'warning');
      return;
    }

    const highResCanvas = await this.getHighResPageCanvas(pageNum, 3.0);
    if (!highResCanvas) return;

    // Group horizontally adjacent PDF text items on the same line inside bbox before rendering
    const pad = 3;
    const safeXMin = Math.max(0, bbox[1] - pad);
    const safeYMin = Math.max(0, bbox[0] - pad);
    const safeXMax = Math.min(1000, bbox[3] + pad);
    const safeYMax = Math.min(1000, bbox[2] + pad);
    const cropX = Math.max(0, Math.floor((safeXMin / 1000) * highResCanvas.width));
    const cropY = Math.max(0, Math.floor((safeYMin / 1000) * highResCanvas.height));
    const cropW = Math.max(1, Math.min(highResCanvas.width - cropX, Math.ceil(((safeXMax - safeXMin) / 1000) * highResCanvas.width)));
    const cropH = Math.max(1, Math.min(highResCanvas.height - cropY, Math.ceil(((safeYMax - safeYMin) / 1000) * highResCanvas.height)));

    const workCanvas = document.createElement('canvas');
    workCanvas.width = cropW;
    workCanvas.height = cropH;
    const wCtx = workCanvas.getContext('2d');
    wCtx.drawImage(highResCanvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

    // Group items by same line Y
    const sorted = [...itemsInside].sort((a, b) => a.bbox[0] - b.bbox[0] || a.bbox[1] - b.bbox[1]);
    const grouped = [];
    sorted.forEach(it => {
      const last = grouped[grouped.length - 1];
      if (last && Math.abs((last.bbox[0] + last.bbox[2]) / 2 - (it.bbox[0] + it.bbox[2]) / 2) <= 7 && it.bbox[1] - last.bbox[3] <= 24) {
        last.text = `${last.text} ${it.text}`.replace(/\s+/g, ' ').trim();
        last.bbox = [Math.min(last.bbox[0], it.bbox[0]), Math.min(last.bbox[1], it.bbox[1]), Math.max(last.bbox[2], it.bbox[2]), Math.max(last.bbox[3], it.bbox[3])];
      } else {
        grouped.push({ text: it.text.trim(), bbox: [...it.bbox] });
      }
    });

    let replacedCount = 0;
    grouped.forEach(item => {
      const key = item.text.toLowerCase();
      let translated = labelMap.get(key);
      if (!translated) {
        for (const [k, v] of labelMap.entries()) {
          if (k.length >= 3 && (key === k || (key.includes(k) && key.length <= k.length * 1.6) || (k.includes(key) && k.length <= key.length * 1.6))) {
            translated = v;
            break;
          }
        }
      }
      if (!translated) return;

      const lx = ((item.bbox[1] / 1000) * highResCanvas.width) - cropX - 2;
      const ly = ((item.bbox[0] / 1000) * highResCanvas.height) - cropY - 1;
      const lw = Math.max(12, ((item.bbox[3] - item.bbox[1]) / 1000) * highResCanvas.width + 4);
      const lh = Math.max(10, ((item.bbox[2] - item.bbox[0]) / 1000) * highResCanvas.height + 2);

      // Sample pixel brightness just above left corner to match solid box fill cleanly
      const sx = Math.max(0, Math.min(cropW - 1, Math.round(lx + lw / 2)));
      const sy = Math.max(0, Math.min(cropH - 1, Math.round(Math.max(0, ly - 3))));
      const px = wCtx.getImageData(sx, sy, 1, 1).data;
      const isLightBg = (px[0] + px[1] + px[2]) / 3 > 130;
      wCtx.fillStyle = isLightBg ? `rgb(${px[0]},${px[1]},${px[2]})` : '#ffffff';
      wCtx.fillRect(lx, ly, lw, lh);

      let fontPx = Math.max(9, Math.min(28, Math.round(lh * 0.78)));
      wCtx.font = `600 ${fontPx}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
      while (fontPx > 8 && wCtx.measureText(translated).width > lw * 1.08) {
        fontPx -= 1;
        wCtx.font = `600 ${fontPx}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
      }
      wCtx.fillStyle = '#0f172a';
      wCtx.textBaseline = 'middle';
      wCtx.textAlign = 'center';
      wCtx.fillText(translated, lx + lw / 2, ly + lh / 2, lw + 6);
      replacedCount++;
    });

    if (replacedCount === 0) {
      this.showToast('Không khớp trực tiếp được cụm chữ PDF với bảng dịch hình này.', 'warning');
      return;
    }

    fig.dataset.inPlaceVi = '1';
    if (btnEl) {
      btnEl.classList.add('active');
      btnEl.innerHTML = `<span>📷 Hiện chữ gốc (${replacedCount} nhãn)</span>`;
    }
    const url = workCanvas.toDataURL('image/png');
    const imgEl = fig.querySelector('img.original-cropped-figure');
    if (imgEl) imgEl.src = url;
    if (this.activeLightboxFigure === fig && this.figureLightboxImg) {
      this.figureLightboxImg.src = url;
    }
    this.showToast(`🔤 Đã Việt hóa ${replacedCount} nhãn trực tiếp trên hình!`, 'success');
  }

  refreshCroppedFigureImage(fig, pageNum, bbox, rotationDeg, options = {}) {
    const imgEl = fig.querySelector('img.original-cropped-figure');
    const pageWrapper = document.getElementById(`pdf-page-${pageNum}`);
    const previewCanvas = pageWrapper ? pageWrapper.querySelector('canvas') : null;
    const cropOpts = {
      skipTrim: options.skipTrim ?? (fig.dataset.manualCrop === '1'),
      pageNum
    };

    if (previewCanvas && imgEl) {
      const quickUrl = this.cropBboxFromCanvas(previewCanvas, bbox, rotationDeg, cropOpts);
      imgEl.src = quickUrl;
      if (this.activeLightboxFigure === fig && this.figureLightboxImg) {
        this.figureLightboxImg.src = quickUrl;
      }
    }

    this.getHighResPageCanvas(pageNum, 3.0).then(highResCanvas => {
      if (highResCanvas && imgEl && imgEl.isConnected) {
        const hiUrl = this.cropBboxFromCanvas(highResCanvas, bbox, rotationDeg, cropOpts);
        imgEl.src = hiUrl;
        if (this.activeLightboxFigure === fig && this.figureLightboxImg) {
          this.figureLightboxImg.src = hiUrl;
        }
      }
    });
  }

  openFigureLightbox(fig, pageNum) {
    if (!this.figureLightboxModal || !fig) return;
    const imgEl = fig.querySelector('img.original-cropped-figure');
    if (!imgEl || !imgEl.src) return;

    this.activeLightboxFigure = fig;
    this.activeLightboxPageNum = pageNum;
    this.figureLightboxImg.src = imgEl.src;
    const captionEl = fig.querySelector('figcaption');
    const translationBoxEl = fig.querySelector('.figure-translation-box');
    const titleText = captionEl
      ? (captionEl.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90)
      : `Hình minh họa (Trang nguồn ${pageNum})`;
    if (this.figureLightboxTitle) {
      this.figureLightboxTitle.textContent = `🔍 ${titleText}`;
    }

    if (this.figureLightboxDetails) {
      this.figureLightboxDetails.innerHTML = '';
      if (captionEl) {
        const capClone = document.createElement('div');
        capClone.className = 'callout';
        capClone.style.margin = '0';
        capClone.innerHTML = captionEl.innerHTML;
        this.figureLightboxDetails.appendChild(capClone);
      }
      if (translationBoxEl) {
        this.figureLightboxDetails.appendChild(translationBoxEl.cloneNode(true));
      } else {
        const emptyNote = document.createElement('p');
        emptyNote.className = 'help-text';
        emptyNote.textContent = 'Hình này không có bảng tách thành phần chữ riêng.';
        this.figureLightboxDetails.appendChild(emptyNote);
      }
    }

    this.figureLightboxModal.style.display = 'flex';
  }

  closeFigureLightbox() {
    if (this.figureLightboxModal) {
      this.figureLightboxModal.style.display = 'none';
    }
    this.activeLightboxFigure = null;
    this.activeLightboxPageNum = null;
  }

  attachOriginalFigures(container) {
    if (!container) return;
    const figures = container.querySelectorAll('.paper-figure, .book-figure, figure[data-page]');
    figures.forEach(fig => {
      // Always convert any legacy overlay labels into a clean structured table below the image
      this.upgradeFigureOverlaysToTable(fig);

      let pageNum = parseInt(fig.dataset.page, 10);
      if (isNaN(pageNum)) {
        const sectionEl = fig.closest('section.source-page[data-source-page]');
        if (sectionEl) pageNum = parseInt(sectionEl.dataset.sourcePage, 10);
      }
      if (isNaN(pageNum)) {
        const chunkBlock = fig.closest('.book-chunk-block');
        if (chunkBlock && chunkBlock.id) {
          const chunkId = parseInt(chunkBlock.id.replace('chunk-block-', ''), 10);
          const chunkObj = this.chunks.find(c => c.id === chunkId);
          if (chunkObj) pageNum = chunkObj.startPage;
        }
      }

      const diagram = fig.querySelector('.translated-diagram');
      let slot = fig.querySelector('.figure-image-slot') || fig.querySelector('.figure-image-container');

      // If figure has a translated diagram, attach a toggle bar and a companion original image slot
      if (diagram && !fig.querySelector('.figure-view-bar')) {
        if (!slot) {
          slot = document.createElement('div');
          slot.className = 'figure-image-slot';
          fig.insertBefore(slot, diagram.nextSibling);
        }
        slot.style.display = 'none';
        const viewBar = document.createElement('div');
        viewBar.className = 'figure-view-bar';
        viewBar.innerHTML = `
          <div class="figure-tabs">
            <button class="fig-tab-btn active" type="button" data-view="translated">✨ Sơ đồ Việt hóa</button>
            <button class="fig-tab-btn" type="button" data-view="original">📷 Hình gốc (Trang ${pageNum})</button>
          </div>
        `;
        fig.insertBefore(viewBar, diagram);

        const tabBtns = viewBar.querySelectorAll('.fig-tab-btn');
        tabBtns.forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (btn.dataset.view === 'translated') {
              diagram.style.display = 'flex';
              slot.style.display = 'none';
            } else {
              diagram.style.display = 'none';
              slot.style.display = 'flex';
            }
          });
        });
      }

      if (!slot) return;
      if (slot.querySelector('img.original-cropped-figure')) return; // Already attached

      const pageWrapper = document.getElementById(`pdf-page-${pageNum}`);
      const previewCanvas = pageWrapper ? pageWrapper.querySelector('canvas') : null;
      if (!previewCanvas && !this.pdfDoc) {
        slot.innerHTML = `
          <div class="figure-orig-tag">
            <span>📷 Hình gốc nằm tại <strong>Trang ${pageNum}</strong> của bản PDF</span>
          </div>`;
        return;
      }

      try {
        let bbox = null;
        const bboxStr = fig.dataset.bbox;
        if (bboxStr) {
          try {
            const parsed = JSON.parse(bboxStr);
            if (Array.isArray(parsed) && parsed.length === 4) {
              bbox = parsed;
            }
          } catch (e) { }
        }

        if (!bbox) {
          slot.innerHTML = `
            <div class="figure-orig-tag">
              <span>⚠️ Chưa xác định được vùng hình gốc ở <strong>Trang ${pageNum}</strong>; bấm nút Đối chiếu để xem trực tiếp trên PDF.</span>
            </div>`;
          return;
        }

        // Automatically refine crop bbox (respecting manual overrides) and detect 90°/270° rotated sideways figures/tables
        const explicitRotate = parseInt(fig.dataset.rotate || '0', 10) || 0;
        let rotationDeg = explicitRotate || 0;
        let autoRotated = false;
        if (fig.dataset.manualCrop !== '1') {
          const refined = this.resolveFigureCropAndRotation(pageNum, bbox, explicitRotate);
          bbox = refined.bbox;
          rotationDeg = refined.rotation || 0;
          autoRotated = Boolean(refined.autoRotated);
          fig.dataset.bbox = JSON.stringify(bbox);
          fig.dataset.rotate = String(rotationDeg);
        }

        const profile = this.getSourcePageProfile(pageNum);
        const hasSelectableTextLabels = (profile?.textItems || []).filter(item => {
          const [iy0, ix0, iy1, ix1] = item.bbox || [];
          const cx = (ix0 + ix1) / 2;
          const cy = (iy0 + iy1) / 2;
          return /[A-Za-z]{2}/.test(item.text || '') && cx >= bbox[1] && cx <= bbox[3] && cy >= bbox[0] && cy <= bbox[2];
        }).length >= 2 && Boolean(fig.querySelector('.figure-translation-table tbody tr, .fig-labels-inline'));

        const skipTrim = fig.dataset.manualCrop === '1';
        const initialDataUrl = previewCanvas ? this.cropBboxFromCanvas(previewCanvas, bbox, rotationDeg, { skipTrim, pageNum }) : '';
        slot.innerHTML = `
          <div class="cropped-figure-wrapper">
            <div class="cropped-figure-stage">
              <img src="${initialDataUrl}" class="original-cropped-figure" alt="Hình gốc nét cao từ trang ${pageNum}" title="Bấm vào hình để phóng to độ phân giải cao (3x)" />
            </div>
            <div class="figure-action-bar">
              ${autoRotated ? '<span class="figure-auto-rotated-badge" title="Đã tự động lấy trọn vẹn toàn bộ cột của bảng/hình dọc và xoay ngang 90°">✨ Đã tự lấy đủ hình & xoay ngang 90°</span>' : ''}
              ${hasSelectableTextLabels ? '<button class="figure-rotate-btn figure-translate-btn" type="button" title="Phủ bản dịch tiếng Việt trực tiếp lên nhãn chữ PDF bên trong hình"><span>🔤 Việt hóa chữ trên hình</span></button>' : ''}
              <button class="figure-rotate-btn figure-shrink-crop-btn" type="button" title="Thu gọn vùng cắt vào trong nếu hình bị dính viền hoặc header thừa">
                <span>⊟ Thu gọn</span>
              </button>
              <button class="figure-rotate-btn figure-expand-crop-btn" type="button" title="Mở rộng vùng cắt ra ngoài nếu hình bị sát lề">
                <span>⊞ Mở rộng</span>
              </button>
              <button class="figure-rotate-btn figure-edit-crop-btn" type="button" title="Kéo chọn chính xác 4 cạnh vùng cắt trên trang PDF gốc">
                <span>✂️ Chỉnh khung</span>
              </button>
              <button class="figure-rotate-btn figure-rotate-left-btn" type="button" title="Xoay hình ngược chiều kim đồng hồ 90°">
                <span>↺</span>
              </button>
              <button class="figure-rotate-btn figure-rotate-right-btn" type="button" title="Xoay hình thuận chiều kim đồng hồ 90°">
                <span>↻</span>
              </button>
              <button class="figure-lightbox-btn" type="button" title="Phóng to hình nét cao kèm bảng dịch thành phần">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                <span>Phóng to</span>
              </button>
              <button class="figure-zoom-btn" type="button" title="Cuộn sang vị trí hình trên PDF gốc">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <span>Trang ${pageNum}</span>
              </button>
            </div>
          </div>
        `;

        const imgEl = slot.querySelector('img.original-cropped-figure');
        // Upgrade image to ultra-crisp 3.0x High-DPI offscreen render asynchronously so it is never grainy ("không bị sạn")
        this.getHighResPageCanvas(pageNum, 3.0).then(highResCanvas => {
          if (highResCanvas && imgEl && imgEl.isConnected && fig.dataset.inPlaceVi !== '1') {
            const currentRot = parseInt(fig.dataset.rotate || String(rotationDeg), 10) || 0;
            imgEl.src = this.cropBboxFromCanvas(highResCanvas, bbox, currentRot, { skipTrim, pageNum });
          }
        });

        if (imgEl) {
          imgEl.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.openFigureLightbox(fig, pageNum);
          });
        }

        const translateOverlayBtn = slot.querySelector('.figure-translate-btn');
        if (translateOverlayBtn) {
          translateOverlayBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.toggleFigureCanvasTranslation(fig, pageNum, translateOverlayBtn);
          });
        }

        const shrinkCropBtn = slot.querySelector('.figure-shrink-crop-btn');
        if (shrinkCropBtn) {
          shrinkCropBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.shrinkFigureCrop(fig, pageNum);
          });
        }

        const expandCropBtn = slot.querySelector('.figure-expand-crop-btn');
        if (expandCropBtn) {
          expandCropBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.expandFigureCrop(fig, pageNum);
          });
        }

        const editCropBtn = slot.querySelector('.figure-edit-crop-btn');
        if (editCropBtn) {
          editCropBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.openFigureCropEditor(fig, pageNum);
          });
        }

        const rotateLeftBtn = slot.querySelector('.figure-rotate-left-btn');
        if (rotateLeftBtn) {
          rotateLeftBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.rotateFigureBy(fig, pageNum, -90);
          });
        }

        const rotateRightBtn = slot.querySelector('.figure-rotate-right-btn');
        if (rotateRightBtn) {
          rotateRightBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.rotateFigureBy(fig, pageNum, 90);
          });
        }

        const lightboxBtn = slot.querySelector('.figure-lightbox-btn');
        if (lightboxBtn) {
          lightboxBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.openFigureLightbox(fig, pageNum);
          });
        }

        const zoomBtn = slot.querySelector('.figure-zoom-btn');
        if (zoomBtn) {
          zoomBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.jumpToPdfPage(pageNum);
          });
        }
      } catch (err) {
        console.warn('Lỗi cắt hình từ canvas:', err);
      }
    });
  }

  getExportBaseName() {
    if (!this.currentFile) return 'LTA_Tai_lieu_dich';
    const rawName = this.currentFile.name.replace(/\.[^/.]+$/, "");
    return `LTA_${rawName}`;
  }

  updateProgressUI() {
    const total = this.totalPages;
    if (total === 0) return;

    const completed = this.chunks.reduce((count, chunk) => (
      count + (chunk.pageResults || []).filter(pageResult => pageResult?.qa?.passed).length
    ), 0);
    const countIncompletePages = chunks => chunks.reduce((count, chunk) => {
      if (chunk.status !== 'error') return count;
      const passedPages = new Set((chunk.pageResults || [])
        .filter(pageResult => pageResult?.qa?.passed)
        .map(pageResult => pageResult.pageNum));
      return count + this.getChunkPageNumbers(chunk).filter(pageNum => !passedPages.has(pageNum)).length;
    }, 0);
    const qaFailed = countIncompletePages(this.chunks.filter(chunk => chunk.failureKind === 'qa'));
    const servicePending = countIncompletePages(this.chunks.filter(chunk => chunk.failureKind === 'service'));
    const otherFailed = countIncompletePages(this.chunks.filter(chunk => !['qa', 'service'].includes(chunk.failureKind)));
    const pct = Math.round((completed / total) * 100);
    const statusParts = [];
    if (qaFailed) statusParts.push(`${qaFailed} trang chưa đạt QA`);
    if (servicePending) statusParts.push(`${servicePending} trang chưa dịch xong do dịch vụ`);
    if (otherFailed) statusParts.push(`${otherFailed} trang lỗi cấu hình`);

    this.progressBarFill.style.width = `${pct}%`;
    this.progressText.textContent = `Đã xác minh ${completed}/${total} trang (${pct}%)${statusParts.length ? ` • ${statusParts.join(' • ')}` : ''}`;
  }

  ensureExportReady(formatName) {
    const incompletePages = this.getIncompletePageNumbers();
    if (this.chunks.length === 0 || incompletePages.length > 0) {
      const pages = incompletePages.slice(0, 8).join(', ');
      const more = incompletePages.length > 8 ? '…' : '';
      this.showToast(`Chưa thể xuất ${formatName}: còn ${incompletePages.length || this.totalPages} trang chưa dịch xong hoặc chưa đạt QA${pages ? ` (${pages}${more})` : ''}.`, 'warning');
      const firstIncompletePage = incompletePages[0];
      const firstIncompleteChunk = this.chunks.find(chunk => firstIncompletePage >= chunk.startPage && firstIncompletePage <= chunk.endPage);
      if (firstIncompleteChunk) {
        document.getElementById(`chunk-block-${firstIncompleteChunk.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return false;
    }
    return true;
  }

  // ==================== Export Capabilities ====================

  dataUrlToUint8Array(dataUrl) {
    try {
      const parts = String(dataUrl || '').split(',');
      if (parts.length < 2) return null;
      const binary = window.atob(parts[1]);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return bytes;
    } catch (e) {
      return null;
    }
  }

  getPngDimensions(bytes) {
    if (!bytes || bytes.length < 24) return { width: 600, height: 360 };
    // PNG IHDR chunk stores big-endian width at bytes 16..19 and height at bytes 20..23
    const width = ((bytes[16] << 24) | (bytes[17] << 16) | (bytes[18] << 8) | bytes[19]) >>> 0;
    const height = ((bytes[20] << 24) | (bytes[21] << 16) | (bytes[22] << 8) | bytes[23]) >>> 0;
    if (width > 0 && width < 20000 && height > 0 && height < 20000) {
      return { width, height };
    }
    return { width: 600, height: 360 };
  }

  detectVisualFigureBboxesOnCanvas(pageNum, sourceCanvas) {
    if (!sourceCanvas) return [];
    const profile = this.getSourcePageProfile(pageNum);
    const items = Array.isArray(profile?.textItems) ? profile.textItems : [];

    // 1. Check if page has a sideways rotated table/figure
    const rotatedItems = items.filter(i => i.rotation === 90 || i.rotation === 270);
    const rotatedChars = rotatedItems.reduce((sum, i) => sum + (i.text || '').length, 0);
    const results = [];
    if (rotatedItems.length >= 3 && rotatedChars >= 25) {
      const refined = this.resolveFigureCropAndRotation(pageNum, [40, 40, 960, 960], 0);
      if (refined?.autoRotated && Array.isArray(refined.bbox)) {
        const capItem = items.find(i => /^(?:table|figure|fig\.?)\s*\d+/i.test(i.text || ''));
        results.push({
          bbox: refined.bbox,
          rotation: refined.rotation || 90,
          caption: capItem ? capItem.text : `Table / Figure (Page ${pageNum})`
        });
      }
    }

    // 2. Detect non-rotated visual figures/charts/diagrams by erasing normal horizontal prose on a low-res mask
    try {
      const maskW = 200;
      const maskH = 280;
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = maskW;
      maskCanvas.height = maskH;
      const mCtx = maskCanvas.getContext('2d');
      mCtx.fillStyle = '#ffffff';
      mCtx.fillRect(0, 0, maskW, maskH);
      mCtx.drawImage(sourceCanvas, 0, 0, maskW, maskH);

      // Erase page margins (running headers/footers)
      mCtx.fillStyle = '#ffffff';
      mCtx.fillRect(0, 0, maskW, Math.round(maskH * 0.055));
      mCtx.fillRect(0, Math.round(maskH * 0.94), maskW, Math.ceil(maskH * 0.06));
      mCtx.fillRect(0, 0, Math.round(maskW * 0.045), maskH);
      mCtx.fillRect(Math.round(maskW * 0.955), 0, Math.ceil(maskW * 0.05), maskH);

      // Erase horizontal text items AND any already-detected rotated regions so only unrotated graphics/charts remain
      items.forEach(item => {
        const [y0, x0, y1, x1] = item.bbox || [];
        if (!Number.isFinite(y0)) return;
        const padX = 3;
        const padY = 2;
        const rx = Math.max(0, Math.floor((x0 / 1000) * maskW) - padX);
        const ry = Math.max(0, Math.floor((y0 / 1000) * maskH) - padY);
        const rw = Math.min(maskW - rx, Math.ceil(((x1 - x0) / 1000) * maskW) + padX * 2);
        const rh = Math.min(maskH - ry, Math.ceil(((y1 - y0) / 1000) * maskH) + padY * 2);
        mCtx.fillRect(rx, ry, rw, rh);
      });
      results.forEach(r => {
        const [y0, x0, y1, x1] = r.bbox;
        mCtx.fillRect(
          Math.floor((x0 / 1000) * maskW) - 4,
          Math.floor((y0 / 1000) * maskH) - 4,
          Math.ceil(((x1 - x0) / 1000) * maskW) + 8,
          Math.ceil(((y1 - y0) / 1000) * maskH) + 8
        );
      });

      const imgData = mCtx.getImageData(0, 0, maskW, maskH).data;
      const rowInk = new Int32Array(maskH);
      for (let y = 0; y < maskH; y++) {
        let count = 0;
        for (let x = 0; x < maskW; x++) {
          const idx = (y * maskW + x) * 4;
          if (imgData[idx] < 236 || imgData[idx + 1] < 236 || imgData[idx + 2] < 236) {
            count++;
          }
        }
        rowInk[y] = count;
      }

      // Group active graphic rows into vertical bands (allowing small gaps up to 5 rows)
      const bands = [];
      let bandStart = -1;
      let gapCount = 0;
      for (let y = 0; y < maskH; y++) {
        if (rowInk[y] >= 4) {
          if (bandStart === -1) bandStart = y;
          gapCount = 0;
        } else if (bandStart !== -1) {
          gapCount++;
          if (gapCount > 6) {
            bands.push([bandStart, y - gapCount]);
            bandStart = -1;
            gapCount = 0;
          }
        }
      }
      if (bandStart !== -1) bands.push([bandStart, maskH - 1]);

      bands.forEach(([by0, by1]) => {
        const bandH = by1 - by0 + 1;
        if (bandH < Math.round(maskH * 0.08)) return; // must be at least 8% of page height
        let bx0 = maskW;
        let bx1 = 0;
        let inkPixels = 0;
        for (let y = by0; y <= by1; y++) {
          for (let x = 0; x < maskW; x++) {
            const idx = (y * maskW + x) * 4;
            if (imgData[idx] < 236 || imgData[idx + 1] < 236 || imgData[idx + 2] < 236) {
              if (x < bx0) bx0 = x;
              if (x > bx1) bx1 = x;
              inkPixels++;
            }
          }
        }
        const bandW = bx1 - bx0 + 1;
        if (bandW < Math.round(maskW * 0.18)) return;
        const area = bandW * bandH;
        if (inkPixels < 55 || inkPixels / area < 0.015) return;

        // Expand slightly in 0..1000 space to include figure labels/axes
        const ymin = Math.max(35, Math.round((by0 / maskH) * 1000) - 18);
        const xmin = Math.max(35, Math.round((bx0 / maskW) * 1000) - 18);
        const ymax = Math.min(960, Math.round((by1 / maskH) * 1000) + 22);
        const xmax = Math.min(965, Math.round((bx1 / maskW) * 1000) + 18);

        const nearbyCaption = items.find(i => (
          i.rotation === 0
          && /^(?:fig(?:ure)?\.?|table|scheme)\s*\d+/i.test(i.text || '')
          && i.bbox[0] >= ymin - 60
          && i.bbox[2] <= ymax + 85
        ));
        results.push({
          bbox: [ymin, xmin, ymax, xmax],
          rotation: 0,
          caption: nearbyCaption ? nearbyCaption.text : `Figure (Page ${pageNum})`
        });
      });
    } catch (e) {
      console.warn('Auto figure detection fallback:', e);
    }

    return results;
  }

  async extractSourcePageFigures(pageNum) {
    const highResCanvas = await this.getHighResPageCanvas(pageNum, 2.5);
    const pageWrapper = document.getElementById(`pdf-page-${pageNum}`);
    const previewCanvas = pageWrapper ? pageWrapper.querySelector('canvas') : null;
    const sourceCanvas = highResCanvas || previewCanvas;
    if (!sourceCanvas) return [];

    const figureSpecs = [];
    const seenKeys = new Set();
    const addSpec = (bbox, rotation, caption) => {
      if (!Array.isArray(bbox) || bbox.length !== 4) return;
      const refined = this.resolveFigureCropAndRotation(pageNum, bbox, rotation || 0);
      const finalBbox = refined.bbox || bbox;
      const finalRot = refined.rotation || rotation || 0;
      const key = `${Math.round(finalBbox[0] / 25)}_${Math.round(finalBbox[1] / 25)}_${Math.round(finalBbox[2] / 25)}_${Math.round(finalBbox[3] / 25)}_${finalRot}`;
      if (seenKeys.has(key)) return;
      seenKeys.add(key);
      figureSpecs.push({ bbox: finalBbox, rotation: finalRot, caption: caption || '' });
    };

    // 1. Check translated/cached <figure> elements for this page
    const domFigures = [
      ...this.translatedContent.querySelectorAll(`figure[data-page="${pageNum}"][data-bbox], section.source-page[data-source-page="${pageNum}"] figure[data-bbox]`)
    ];
    domFigures.forEach(fig => {
      try {
        const parsed = JSON.parse(fig.getAttribute('data-bbox') || 'null');
        const rot = parseInt(fig.getAttribute('data-rotate') || '0', 10) || 0;
        const cap = (fig.querySelector('figcaption')?.textContent || '').replace(/\s+/g, ' ').trim();
        addSpec(parsed, rot, cap);
      } catch (e) { }
    });

    if (figureSpecs.length === 0) {
      this.chunks.forEach(c => {
        (c.pageResults || []).forEach(pr => {
          if (pr.pageNum !== pageNum || !pr.html) return;
          const tpl = document.createElement('template');
          tpl.innerHTML = pr.html;
          tpl.content.querySelectorAll('figure[data-bbox]').forEach(fig => {
            try {
              const parsed = JSON.parse(fig.getAttribute('data-bbox') || 'null');
              const rot = parseInt(fig.getAttribute('data-rotate') || '0', 10) || 0;
              const cap = (fig.querySelector('figcaption')?.textContent || '').replace(/\s+/g, ' ').trim();
              addSpec(parsed, rot, cap);
            } catch (e) { }
          });
        });
      });
    }

    // 2. If no translated figures exist yet for this page, run automatic visual & rotated-table detection on the PDF page
    if (figureSpecs.length === 0) {
      const autoDetected = this.detectVisualFigureBboxesOnCanvas(pageNum, sourceCanvas);
      autoDetected.forEach(spec => addSpec(spec.bbox, spec.rotation, spec.caption));
    }

    const extracted = [];
    for (const spec of figureSpecs) {
      try {
        const dataUrl = this.cropBboxFromCanvas(sourceCanvas, spec.bbox, spec.rotation);
        const uint8Array = this.dataUrlToUint8Array(dataUrl);
        if (!uint8Array) continue;
        const { width, height } = this.getPngDimensions(uint8Array);
        extracted.push({
          ...spec,
          dataUrl,
          uint8Array,
          width,
          height
        });
      } catch (e) {
        console.warn(`Không thể cắt hình trang ${pageNum}:`, e);
      }
    }
    return extracted;
  }

  formatSourcePageStructuredParagraphs(profile, excludeFigures = []) {
    const items = Array.isArray(profile?.textItems) ? profile.textItems : [];
    if (items.length === 0) {
      const raw = String(profile?.text || '').trim();
      return raw ? [{ type: 'paragraph', text: raw }] : [];
    }

    // Filter out rotated vertical text if a rotated figure/table image is already extracted for this page,
    // and filter out text labels strictly inside extracted figure bounding boxes.
    const hasRotatedFigureImage = excludeFigures.some(f => f.rotation === 90 || f.rotation === 270);
    const filteredItems = items.filter(item => {
      const text = String(item.text || '').trim();
      if (!text) return false;
      if (hasRotatedFigureImage && (item.rotation === 90 || item.rotation === 270)) return false;
      const [y0, x0, y1, x1] = item.bbox || [];
      // Skip tiny page number or running header/footer at top/bottom edge
      if ((y1 < 42 || y0 > 948) && text.length < 75) return false;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;
      const insideFigure = excludeFigures.some(fig => {
        const [fy0, fx0, fy1, fx1] = fig.bbox || [];
        return cy >= fy0 + 6 && cy <= fy1 - 6 && cx >= fx0 + 6 && cx <= fx1 - 6;
      });
      return !insideFigure;
    });

    if (filteredItems.length === 0) return [];

    // Group items into reading columns (full-width header -> left column -> right column for 2-column pages)
    const buildColumnLines = colItems => {
      const sorted = [...colItems].sort((a, b) => {
        const ay = (a.bbox[0] + a.bbox[2]) / 2;
        const by = (b.bbox[0] + b.bbox[2]) / 2;
        if (Math.abs(ay - by) > 4.5) return ay - by;
        return a.bbox[1] - b.bbox[1];
      });

      const lines = [];
      let currentParts = [];
      let currentYMin = null;
      let currentYMax = null;
      let currentXMin = null;
      let currentXMax = null;

      const flush = () => {
        const lineText = currentParts.join(' ').replace(/\s+/g, ' ').trim();
        if (lineText) {
          lines.push({
            text: lineText,
            ymin: currentYMin,
            ymax: currentYMax,
            xmin: currentXMin,
            xmax: currentXMax,
            height: Math.max(4, (currentYMax || 0) - (currentYMin || 0))
          });
        }
        currentParts = [];
        currentYMin = null;
        currentYMax = null;
        currentXMin = null;
        currentXMax = null;
      };

      sorted.forEach(item => {
        const [y0, x0, y1, x1] = item.bbox;
        const cy = (y0 + y1) / 2;
        const lineCy = currentYMin !== null && currentYMax !== null ? (currentYMin + currentYMax) / 2 : null;
        if (currentParts.length > 0 && lineCy !== null && Math.abs(cy - lineCy) > 5) {
          flush();
        }
        currentParts.push(String(item.text || '').trim());
        currentYMin = currentYMin === null ? y0 : Math.min(currentYMin, y0);
        currentYMax = currentYMax === null ? y1 : Math.max(currentYMax, y1);
        currentXMin = currentXMin === null ? x0 : Math.min(currentXMin, x0);
        currentXMax = currentXMax === null ? x1 : Math.max(currentXMax, x1);
      });
      flush();
      return lines;
    };

    let orderedLines = [];
    if (profile?.columnCount === 2) {
      const topSpanning = [];
      const leftCol = [];
      const rightCol = [];
      filteredItems.forEach(item => {
        const [, x0, y1, x1] = item.bbox;
        const cx = (x0 + x1) / 2;
        if ((x0 < 380 && x1 > 620) || (y1 < 220 && (x1 - x0) > 480)) {
          topSpanning.push(item);
        } else if (cx < 500) {
          leftCol.push(item);
        } else {
          rightCol.push(item);
        }
      });
      orderedLines = [
        ...buildColumnLines(topSpanning),
        ...buildColumnLines(leftCol),
        ...buildColumnLines(rightCol)
      ];
    } else {
      orderedLines = buildColumnLines(filteredItems);
    }

    // Merge lines into paragraphs and headings
    const blocks = [];
    let paraLines = [];
    let prevLine = null;

    const flushPara = () => {
      if (paraLines.length === 0) return;
      let combined = '';
      paraLines.forEach(line => {
        if (!combined) {
          combined = line;
        } else if (/[A-Za-z]-$/.test(combined) && /^[a-z]/.test(line)) {
          combined = combined.slice(0, -1) + line;
        } else {
          combined += ' ' + line;
        }
      });
      const clean = combined.replace(/\s+/g, ' ').trim();
      if (clean) {
        const isHeading = paraLines.length <= 2
          && clean.length <= 110
          && !/[.;:,]$/.test(clean)
          && (/^(?:abstract|introduction|background|methods?|results?|discussion|conclusions?|references|acknowledg|supplementary|\d+(?:\.\d+)*\s+[A-Z])/i.test(clean)
            || (paraLines.length === 1 && clean.split(/\s+/).length <= 9 && /^[A-Z]/.test(clean)));
        blocks.push({
          type: isHeading ? 'heading' : 'paragraph',
          text: clean
        });
      }
      paraLines = [];
    };

    orderedLines.forEach(line => {
      if (prevLine) {
        const yGap = line.ymin - prevLine.ymax;
        const colJump = Math.abs(line.xmin - prevLine.xmin) > 180;
        const prevEndedSentence = /[.!?:]$/.test(prevLine.text) && (prevLine.xmax - prevLine.xmin) < 280;
        if (yGap > 13 || yGap < -20 || colJump || prevEndedSentence) {
          flushPara();
        }
      }
      paraLines.push(line.text);
      prevLine = line;
    });
    flushPara();

    return blocks;
  }

  formatSourcePageText(profile) {
    const items = Array.isArray(profile?.textItems) ? profile.textItems : [];
    if (items.length === 0) return String(profile?.text || '').trim();

    const lines = [];
    let lineParts = [];
    let lineY = null;
    const flushLine = () => {
      const line = lineParts.join(' ').replace(/\s+/g, ' ').trim();
      if (line) lines.push(line);
      lineParts = [];
      lineY = null;
    };

    items.forEach(item => {
      const text = String(item.text || '').trim();
      if (!text) return;
      const bbox = item.bbox || [];
      const y = Number.isFinite(bbox[0]) && Number.isFinite(bbox[2])
        ? (bbox[0] + bbox[2]) / 2
        : null;
      if (lineParts.length && y !== null && lineY !== null && Math.abs(y - lineY) > 5) flushLine();
      if (lineY === null && y !== null) lineY = y;
      lineParts.push(text);
      if (item.hasEOL) flushLine();
    });
    flushLine();

    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  buildSourceTextMarkdown() {
    const title = this.currentFile?.name || 'PDF nguồn';
    const sections = this.sourcePageProfiles.map(profile => {
      const blocks = this.formatSourcePageStructuredParagraphs(profile, []);
      const body = blocks.length > 0
        ? blocks.map(b => (b.type === 'heading' ? `### ${b.text}` : b.text)).join('\n\n')
        : (this.formatSourcePageText(profile) || '*(Không trích xuất được lớp văn bản ở trang này.)*');
      return `## Trang nguồn ${profile.pageNum}\n\n${body}`;
    });
    return `# ${title} — Văn bản gốc trích xuất\n\n> Trích xuất từ lớp văn bản có sẵn trong PDF bằng PDF.js (định dạng Markdown gọn nhẹ không kèm ảnh; chọn **Xuất Bản gốc Word (.docx)** hoặc **Xuất Bản gốc HTML (.html)** nếu muốn chèn đầy đủ hình minh họa trong bài).\n\n${sections.join('\n\n---\n\n')}\n`;
  }

  async buildSourceTextHtml() {
    const title = this.currentFile?.name || 'PDF nguồn';
    const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));

    const sectionHtmlList = [];
    for (const profile of this.sourcePageProfiles) {
      const figures = await this.extractSourcePageFigures(profile.pageNum);
      const blocks = this.formatSourcePageStructuredParagraphs(profile, figures);
      const figuresHtml = figures.map(fig => `
        <figure class="source-figure">
          <img src="${fig.dataUrl}" alt="${escapeHtml(fig.caption || `Figure Page ${profile.pageNum}`)}" />
          ${fig.caption ? `<figcaption>${escapeHtml(fig.caption)}</figcaption>` : ''}
        </figure>
      `).join('\n');

      const paragraphsHtml = blocks.length > 0
        ? blocks.map(b => (b.type === 'heading' ? `<h3>${escapeHtml(b.text)}</h3>` : `<p>${escapeHtml(b.text)}</p>`)).join('\n')
        : `<pre>${escapeHtml(this.formatSourcePageText(profile) || 'Không trích xuất được lớp văn bản ở trang này.')}</pre>`;

      sectionHtmlList.push(`
        <section id="source-page-${profile.pageNum}">
          <h2>Trang nguồn ${profile.pageNum}</h2>
          ${figuresHtml}
          ${paragraphsHtml}
        </section>
      `);
    }

    const roles = this.resolveActiveTypographyRoles();
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} — Bản gốc kèm hình minh họa</title>
  <style>
    :root { color-scheme: light; }
    body { max-width: 920px; margin: 0 auto; padding: 32px 24px; color: #1f2937; font-family: ${roles.body.css}; font-size: ${this.fontSize}px; line-height: 1.68; background: #fafafa; }
    h1, h2, h3 { font-family: ${roles.heading.css}; color: #0f172a; }
    h1 { font-size: ${this.h1Size}px; }
    h2 { margin: 0 0 14px; font-size: ${this.h2Size}px; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; }
    h3 { margin: 18px 0 8px; font-size: ${this.h3Size}px; }
    p { margin: 0 0 14px; text-align: justify; }
    section { padding: 24px 0; border-bottom: 1px solid #dbe2ea; }
    .source-figure { margin: 20px 0; padding: 14px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; text-align: center; }
    .source-figure img { max-width: 100%; height: auto; border-radius: 4px; }
    .source-figure figcaption { margin-top: 8px; font-family: ${roles.caption.css}; font-style: ${roles.captionItalic ? 'italic' : 'normal'}; font-size: ${this.captionSize}px; color: #475569; }
    pre { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
    @media print { body { max-width: none; padding: 0; background: #fff; } section { break-inside: auto; } }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)} — Bản gốc kèm hình minh họa</h1>
  ${sectionHtmlList.join('\n')}
</body>
</html>`;
  }

  async exportSourceDocx() {
    if (!this.pdfDoc || this.sourcePageProfiles.length === 0) {
      this.showToast('Hãy nạp PDF trước khi xuất bản gốc Word (.docx).', 'warning');
      return;
    }

    try {
      this.showToast('⏳ Đang trích xuất văn bản gốc & cắt hình minh họa vào file Word (.docx)...', 'info');
      const title = this.getExportBaseName();
      const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType } = docx;
      const roles = this.resolveActiveTypographyRoles();
      const makeTextRun = (text, opts = {}) => new TextRun({
        text: String(text || ''),
        font: opts.font || roles.body.docx,
        ...opts
      });

      const docChildren = [
        new Paragraph({
          children: [makeTextRun(`${this.currentFile?.name || title} — Original Document`, { bold: true, font: roles.heading.docx })],
          heading: HeadingLevel.TITLE
        }),
        new Paragraph({ text: '' })
      ];

      let totalEmbeddedFigures = 0;

      for (const profile of this.sourcePageProfiles) {
        docChildren.push(
          new Paragraph({
            children: [makeTextRun(`--- Page ${profile.pageNum} ---`, { bold: true, font: roles.heading.docx })],
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 240, after: 120 }
          })
        );

        const figures = await this.extractSourcePageFigures(profile.pageNum);
        const blocks = this.formatSourcePageStructuredParagraphs(profile, figures);

        // Insert cropped figures/tables for this page
        if (ImageRun && figures.length > 0) {
          figures.forEach(fig => {
            const maxW = 550;
            const maxH = 680;
            const scale = Math.min(1, maxW / Math.max(1, fig.width), maxH / Math.max(1, fig.height));
            const targetW = Math.max(140, Math.round(fig.width * scale));
            const targetH = Math.max(90, Math.round(fig.height * scale));

            docChildren.push(
              new Paragraph({
                children: [
                  new ImageRun({
                    data: fig.uint8Array,
                    transformation: { width: targetW, height: targetH },
                    type: 'png'
                  })
                ],
                alignment: AlignmentType ? AlignmentType.CENTER : undefined,
                spacing: { before: 160, after: 80 }
              })
            );
            totalEmbeddedFigures += 1;

            if (fig.caption) {
              docChildren.push(
                new Paragraph({
                  children: [
                    makeTextRun(fig.caption, {
                      font: roles.caption.docx,
                      italics: roles.captionItalic
                    })
                  ],
                  alignment: AlignmentType ? AlignmentType.CENTER : undefined,
                  spacing: { after: 180 }
                })
              );
            }
          });
        }

        // Insert structured paragraphs and headings of the original text
        if (blocks.length > 0) {
          blocks.forEach(block => {
            if (block.type === 'heading') {
              docChildren.push(
                new Paragraph({
                  children: [makeTextRun(block.text, { bold: true, font: roles.heading.docx })],
                  heading: HeadingLevel.HEADING_3,
                  spacing: { before: 180, after: 80 }
                })
              );
            } else {
              docChildren.push(
                new Paragraph({
                  children: [makeTextRun(block.text, { font: roles.body.docx })],
                  spacing: { after: 140 }
                })
              );
            }
          });
        } else {
          const fallbackText = this.formatSourcePageText(profile);
          if (fallbackText) {
            fallbackText.split(/\n{2,}/).forEach(para => {
              const clean = para.trim();
              if (clean) {
                docChildren.push(
                  new Paragraph({
                    children: [makeTextRun(clean, { font: roles.body.docx })],
                    spacing: { after: 140 }
                  })
                );
              }
            });
          }
        }
      }

      const doc = new Document({
        sections: [{ children: docChildren }]
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title}_ban_goc.docx`;
      a.click();
      URL.revokeObjectURL(url);

      this.showToast(
        `✅ Đã xuất Bản gốc Word: ${title}_ban_goc.docx (${this.totalPages} trang, đính kèm ${totalEmbeddedFigures} hình/bảng)!`,
        'success'
      );
    } catch (err) {
      console.error('Lỗi xuất Bản gốc Word (.docx):', err);
      this.showToast(`Lỗi tạo file Word bản gốc: ${err.message}`, 'error');
    }
  }

  async exportSourceText(format) {
    if (!this.pdfDoc || this.sourcePageProfiles.length === 0) {
      this.showToast('Hãy nạp PDF trước khi xuất bản gốc.', 'warning');
      return;
    }
    const hasText = this.sourcePageProfiles.some(profile => (
      String(profile.text || '').trim() || (profile.textItems || []).length > 0
    ));
    if (!hasText) {
      this.showToast('PDF này không có lớp văn bản để xuất. Có thể cần OCR cho file scan.', 'warning');
      return;
    }

    this.exportDropdown?.parentElement.classList.remove('open');
    const title = this.getExportBaseName();
    if (format === 'docx') {
      await this.exportSourceDocx();
    } else if (format === 'html') {
      this.showToast('⏳ Đang tạo file HTML bản gốc kèm hình...', 'info');
      const htmlContent = await this.buildSourceTextHtml();
      this.downloadFile(htmlContent, `${title}_ban_goc.html`, 'text/html;charset=utf-8');
      this.showToast(`✅ Đã xuất Bản gốc HTML kèm hình: ${title}_ban_goc.html`, 'success');
    } else {
      this.downloadFile(this.buildSourceTextMarkdown(), `${title}_text_goc.md`, 'text/markdown;charset=utf-8');
      this.showToast(`Đã xuất text gốc Markdown: ${title}_text_goc.md`, 'success');
    }
  }

  exportHtml() {
    if (!this.ensureExportReady('HTML')) return;

    const title = this.getExportBaseName();
    const roles = this.resolveActiveTypographyRoles();
    const headingCss = roles.heading.css;
    const bodyCss = roles.body.css;
    const captionCss = roles.caption.css;
    const captionStyle = roles.captionItalic ? 'italic' : 'normal';
    const exportFontSize = this.fontSize || 16;

    const cfg = this.colorConfig || DEFAULT_COLOR_CONFIG;
    const exportBodyColor = cfg.enableBodyHeading && cfg.bodyColor ? cfg.bodyColor : '#1e293b';
    const exportHeadingColor = cfg.enableBodyHeading && cfg.headingColor ? cfg.headingColor : '#0f172a';
    const exportTermViColor = cfg.termViColorEnabled && cfg.termViColor ? cfg.termViColor : exportHeadingColor;
    const exportTermViBg = cfg.termViBgEnabled && cfg.termViBg ? cfg.termViBg : 'transparent';
    const exportTermViPad = cfg.termViBgEnabled ? '1px 5px' : '0';
    const exportTermEnColor = cfg.termEnColorEnabled && cfg.termEnColor ? cfg.termEnColor : '#64748b';
    const exportTermEnBg = cfg.termEnBgEnabled && cfg.termEnBg ? cfg.termEnBg : 'transparent';
    const exportTermEnPad = cfg.termEnBgEnabled ? '1px 5px' : '0';
    const exportTermExplainColor = cfg.termExplainColorEnabled && cfg.termExplainColor ? cfg.termExplainColor : '#64748b';
    const exportTermExplainBg = cfg.termExplainBgEnabled && cfg.termExplainBg ? cfg.termExplainBg : 'transparent';
    const exportTermExplainPad = cfg.termExplainBgEnabled ? '1px 5px' : '0';

    // Assemble all chunks with embedded high-DPI cropped author figures
    const fullExportContainer = document.createElement('div');
    this.chunks.forEach(c => {
      if (c.status === 'completed') {
        const chunkBlock = document.getElementById(`chunk-block-${c.id}`);
        const htmlToExport = chunkBlock
          ? chunkBlock.querySelector('.chunk-inner-content').innerHTML
          : c.translatedHtml;

        const sectionEl = document.createElement('section');
        sectionEl.className = 'book-section';
        sectionEl.id = `page-section-${c.startPage}`;
        sectionEl.innerHTML = htmlToExport;
        sectionEl.querySelectorAll('.source-page-toolbar, .figure-action-bar, .figure-view-bar, .chunk-retry-btn').forEach(el => el.remove());
        sectionEl.querySelectorAll('figure').forEach(fig => {
          const diag = fig.querySelector('.translated-diagram');
          const slotEl = fig.querySelector('.figure-image-slot');
          if (diag && slotEl) {
            if (slotEl.style.display === 'none') slotEl.remove();
            else if (diag.style.display === 'none') diag.remove();
          }
        });
        fullExportContainer.appendChild(sectionEl);
      }
    });

    this.cleanAndStitchProseInContainer(fullExportContainer);
    // Generate Collapsible Auto Table of Contents ONLY for exported Web HTML (not in PDF/Print or split reader)
    this.generateAutoTableOfContents(fullExportContainer);
    const allContent = fullExportContainer.innerHTML;
    const langCfg = this.getTargetLangConfig();

    const fullHtml = `<!DOCTYPE html>
<html lang="${langCfg.code}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — ${langCfg.paneTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Lexend:wght@300;400;500;600;700&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;0,7..72,700;1,7..72,400&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Manrope:wght@400;500;600;700&family=Merriweather:ital,wght@0,300;0,400;0,700;1,400&family=Montserrat:ital,wght@0,400;0,600;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&family=Nunito:ital,wght@0,400;0,600;0,700;1,400&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Roboto:ital,wght@0,400;0,500;0,700;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=Spectral:ital,wght@0,400;0,600;0,700;1,400&family=Work+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body);"></script>
  <style>
    :root {
      --rs-bg: #fafaf9;
      --rs-surface: #ffffff;
      --rs-text: ${exportBodyColor};
      --rs-heading: ${exportHeadingColor};
      --rs-muted: #475569;
      --rs-border: #e2e8f0;
      --rs-accent: #1e3a8a;
    }
    body[data-theme="sepia"] {
      --rs-bg: #f4ecd8;
      --rs-surface: #fbf7ec;
      --rs-text: #3b2f24;
      --rs-heading: #231911;
      --rs-muted: #6b5643;
      --rs-border: #d9ceb4;
      --rs-accent: #b45309;
    }
    body[data-theme="navy"] {
      --rs-bg: #0b1528;
      --rs-surface: #13223b;
      --rs-text: #e2e8f0;
      --rs-heading: #ffffff;
      --rs-muted: #94a3b8;
      --rs-border: rgba(251, 191, 36, 0.22);
      --rs-accent: #fbbf24;
    }
    html { scroll-behavior: smooth; }
    body {
      font-family: ${bodyCss};
      max-width: 840px;
      margin: 0 auto;
      padding: 1.5rem 1.5rem 3.5rem;
      background: var(--rs-bg);
      color: var(--rs-text);
      line-height: 1.68;
      font-size: ${exportFontSize}px;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    /* Reader Shell Top Toolbar */
    .rs-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      margin-bottom: 1.5rem;
      background: var(--rs-surface);
      border: 1px solid var(--rs-border);
      border-radius: 10px;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
      font-family: ${headingCss};
      font-size: 13px;
    }
    .rs-brand {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 700;
      color: var(--rs-heading);
    }
    .rs-brand span { color: #d97706; }
    .rs-controls { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .rs-btn {
      cursor: pointer;
      background: var(--rs-bg);
      color: var(--rs-text);
      border: 1px solid var(--rs-border);
      border-radius: 6px;
      padding: 4px 10px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 600;
      transition: all 0.15s ease;
    }
    .rs-btn:hover, .rs-btn.active {
      background: var(--rs-accent);
      color: #ffffff;
      border-color: var(--rs-accent);
    }
    body[data-theme="navy"] .rs-btn.active { color: #0f172a; }
    p, li { font-family: ${bodyCss}; font-size: ${exportFontSize}px; color: var(--rs-text); }
    h1, h2, h3, h4, .abstract-title, .callout-title { font-family: ${headingCss}; color: var(--rs-heading); }
    .paper-journal-meta {
      font-family: ${headingCss};
      font-size: ${Math.max(11, Math.round(exportFontSize * 0.76))}px;
      font-weight: 600;
      color: var(--rs-muted);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin: 0 0 0.5rem 0;
      padding-bottom: 0.35rem;
      border-bottom: 1px solid var(--rs-border);
    }
    .paper-doi-line {
      display: block;
      margin-top: 0.2rem;
      font-family: monospace;
      font-size: ${Math.max(11, Math.round(exportFontSize * 0.72))}px;
      font-weight: 500;
      text-transform: none;
      letter-spacing: 0.01em;
      color: var(--rs-muted);
    }
    .paper-doi-line a { color: var(--rs-accent); text-decoration: none; }
    h1 { font-size: ${this.h1Size}px; line-height: 1.24; color: var(--rs-heading); margin: 0.8rem 0 1rem; }
    h2 { font-size: ${this.h2Size}px; line-height: 1.3; color: var(--rs-heading); margin: 1.5rem 0 0.8rem; border-bottom: 2px solid var(--rs-border); padding-bottom: 0.4rem; }
    h3 { font-size: ${this.h3Size}px; line-height: 1.35; color: var(--rs-heading); margin: 1.2rem 0 0.6rem; }
    p { margin-bottom: 1.15rem; text-align: justify; }
    .term-vi { font-weight: 700; color: ${exportTermViColor}; background-color: ${exportTermViBg}; padding: ${exportTermViPad}; border-radius: 4px; }
    body[data-theme="navy"] .term-vi { color: #fde68a; }
    .term-gloss { color: ${exportTermEnColor}; }
    body[data-theme="navy"] .term-gloss, body[data-theme="navy"] .term-en, body[data-theme="navy"] .term-explain { color: #94a3b8; }
    .term-en { font-weight: 700; color: ${exportTermEnColor}; background-color: ${exportTermEnBg}; padding: ${exportTermEnPad}; border-radius: 4px; }
    .term-explain { font-style: italic; font-weight: 400; color: ${exportTermExplainColor}; background-color: ${exportTermExplainBg}; padding: ${exportTermExplainPad}; border-radius: 4px; }
    .auto-doc-toc-box {
      background: var(--rs-surface);
      border: 1px solid var(--rs-border);
      border-left: 4px solid var(--rs-accent);
      border-radius: 8px;
      padding: 0.85rem 1.2rem;
      margin: 1.1rem 0 1.6rem 0;
      font-family: ${headingCss};
      font-size: ${Math.max(13, Math.round(exportFontSize * 0.9))}px;
    }
    .auto-doc-toc-box summary {
      cursor: pointer;
      font-weight: 700;
      color: var(--rs-heading);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .auto-doc-toc-box ul { margin: 0.65rem 0 0 0; padding-left: 1.2rem; }
    .auto-doc-toc-box li { margin: 0.28rem 0; line-height: 1.45; }
    .auto-doc-toc-box li.toc-level-h3 { margin-left: 1.1rem; font-size: 0.93em; }
    .auto-doc-toc-box a { color: var(--rs-text); text-decoration: none; }
    .auto-doc-toc-box a:hover { color: var(--rs-accent); text-decoration: underline; }
    .fig-labels-inline {
      display: block;
      margin-top: 0.45rem;
      padding-top: 0.4rem;
      border-top: 1px dashed var(--rs-border);
      font-style: italic;
      color: var(--rs-muted);
    }
    .citation-link, .footnote-link, .footnote-backref, .reference-number-link {
      color: var(--rs-accent);
      text-decoration: none;
      font-weight: 600;
      cursor: pointer;
      border-radius: 3px;
      padding: 0 2px;
      transition: background-color 0.15s ease, color 0.15s ease;
    }
    .citation-link:hover, .footnote-link:hover, .footnote-backref:hover, .reference-number-link:hover {
      background: rgba(29, 78, 216, 0.12);
      text-decoration: underline;
    }
    .footnote-backref { margin-left: 4px; font-size: 0.9em; }
    @keyframes targetPulse {
      0% { background-color: rgba(217, 119, 6, 0.28); box-shadow: 0 0 0 4px rgba(217, 119, 6, 0.18); }
      100% { background-color: transparent; box-shadow: 0 0 0 0 rgba(217, 119, 6, 0); }
    }
    .target-highlight-pulse, :target {
      animation: targetPulse 2.2s ease-out;
      border-radius: 4px;
      scroll-margin-top: 72px;
    }
    .citation-return-pill {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      background: #1e3a8a;
      color: #ffffff;
      border: 1px solid rgba(251, 191, 36, 0.4);
      border-radius: 999px;
      padding: 10px 18px;
      font-family: ${headingCss};
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(15, 23, 42, 0.35);
      cursor: pointer;
      display: none;
      align-items: center;
      gap: 6px;
    }
    .citation-return-pill:hover { background: #172554; }
    .authors-block { width: 100%; margin: 1rem 0 1.5rem; padding: 0.65rem 1rem; background: var(--rs-surface); border-left: 3px solid var(--rs-accent); border-radius: 6px; display: flex; flex-direction: column; gap: 0.45rem; }
    .author-row { display: flex; flex-wrap: wrap; justify-content: flex-start; align-items: baseline; column-gap: 1.25rem; row-gap: 0.25rem; padding: 3px 0; font-size: ${Math.max(12, Math.round(exportFontSize * 0.88))}px; }
    .author-name { font-weight: 700; color: var(--rs-heading); white-space: nowrap; flex-shrink: 0; }
    .author-affil { color: var(--rs-muted); font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; flex: 1 1 260px; }
    .abstract-box { background: var(--rs-surface); border-top: 1.5px solid var(--rs-border); border-bottom: 1.5px solid var(--rs-border); padding: 1rem 1.35rem; margin: 1.1rem 0 1.5rem; border-radius: 6px; }
    .abstract-title { font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; text-align: center; margin-bottom: 0.5rem; }
    .book-section, .source-page { margin: 0; padding: 0; }
    .source-page::before, .source-page-toolbar, .figure-action-bar { display: none !important; }
    .meta-header-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 6px 14px; padding-bottom: 6px; margin-bottom: 10px; border-bottom: 1px solid var(--rs-border); font-family: ${headingCss}; font-size: ${Math.max(11, Math.round(exportFontSize * 0.74))}px; color: var(--rs-muted); }
    .doc-kicker { display: inline-block; font-family: ${headingCss}; font-size: ${Math.max(11, Math.round(exportFontSize * 0.75))}px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--rs-accent); border-bottom: 1.5px solid var(--rs-accent); padding-bottom: 2px; margin-bottom: 6px; }
    .front-matter-grid { display: grid; grid-template-columns: minmax(150px, 0.34fr) minmax(0, 1fr); gap: 1.45rem; align-items: start; margin: 0.5rem 0 1.35rem; padding-bottom: 1rem; border-bottom: 1px solid var(--rs-border); }
    .sidebar-col { font-size: ${Math.max(11, Math.round(exportFontSize * 0.78))}px; line-height: 1.48; color: var(--rs-muted); padding-right: 1rem; border-right: 1px solid var(--rs-border); overflow-wrap: anywhere; }
    .sidebar-col p, .sidebar-col li { font-size: inherit; line-height: 1.45; margin-bottom: 0.45rem; text-align: left; }
    .main-col { min-width: 0; }
    .main-col h1 { margin-top: 0; text-align: left; }
    .keywords-bar { margin-top: 0.85rem; padding: 0.5rem 0; border-top: 1px solid var(--rs-border); font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; color: var(--rs-muted); }
    .sidebar-abstract-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.05fr); gap: 1.25rem; align-items: start; margin: 0.85rem 0 1.4rem; }
    .authors-sidebar { font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; line-height: 1.48; color: var(--rs-muted); }
    .sidebar-abstract-grid .abstract-box { margin: 0; border-top: none; border-bottom: none; border-left: 3px solid var(--rs-accent); }
    .multi-column-flow.cols-2 { column-count: 2; column-gap: 1.35rem; column-fill: balance; margin: 0.75rem 0; }
    .multi-column-flow.cols-2 p, .multi-column-flow.cols-2 li { font-size: ${Math.max(12, Math.round(exportFontSize * 0.92))}px; line-height: 1.54; margin-bottom: 0.65rem; text-align: justify; hyphens: auto; }
    .multi-column-flow.cols-2 h2 { font-size: ${Math.max(15, Math.round(this.h2Size * 0.82))}px; line-height: 1.28; margin: 0.9rem 0 0.42rem; padding-bottom: 0.2rem; border-bottom: 1px solid var(--rs-border); break-after: avoid; page-break-after: avoid; }
    .multi-column-flow.cols-2 h3 { font-size: ${Math.max(13, Math.round(this.h3Size * 0.84))}px; line-height: 1.3; margin: 0.7rem 0 0.32rem; break-after: avoid; page-break-after: avoid; }
    .multi-column-flow.cols-3 { column-count: 3; column-gap: 1.4rem; column-fill: balance; margin: 0.85rem 0; }
    .multi-column-flow.col-rule { column-rule: 1px solid var(--rs-border); }
    .multi-column-flow .span-all { column-span: all; }
    .multi-column-flow h2, .multi-column-flow h3 { break-after: avoid; page-break-after: avoid; }
    .multi-column-flow figure, .multi-column-flow .callout, .multi-column-flow .table-scroll { break-inside: avoid; page-break-inside: avoid; }
    .layout-2col, .book-columns-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.45rem; align-items: start; width: 100%; margin: 0.85rem 0; }
    .layout-2col > div, .book-columns-2 > div { min-width: 0; }
    .page-footer-bar { margin-top: 1.2rem; padding-top: 0.45rem; border-top: 1px solid var(--rs-border); display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: ${Math.max(11, Math.round(exportFontSize * 0.72))}px; color: var(--rs-muted); }
    @media screen and (max-width: 760px) { .multi-column-flow.cols-2, .multi-column-flow.cols-3 { column-count: 1; } .layout-2col, .book-columns-2, .sidebar-abstract-grid, .front-matter-grid { grid-template-columns: 1fr; } .sidebar-col { border-right: 0; padding-right: 0; border-bottom: 1px solid var(--rs-border); padding-bottom: 0.75rem; } }
    .page-footnotes { margin-top: 1.1rem; padding-top: 0.5rem; border-top: 1px solid var(--rs-border); font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; line-height: 1.45; color: var(--rs-muted); }
    .page-footnotes p { font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; line-height: 1.45; margin-bottom: 0.35rem; color: var(--rs-muted); }
    .consolidated-footnotes { margin: 1.6rem 0 1.2rem; padding: 0.9rem 1.15rem; background: var(--rs-surface); border-top: 2px solid var(--rs-border); border-bottom: 1px solid var(--rs-border); border-radius: 6px; }
    .footnotes-title { font-family: ${headingCss}; font-size: ${Math.max(13, Math.round(exportFontSize * 0.92))}px; font-weight: 700; color: var(--rs-heading); margin: 0 0 0.55rem 0; }
    .references-continuation h2, .references-continuation h3 { display: none; }
    @media screen and (max-width: 768px) { .reference-entries { column-count: 1; } .author-row { flex-direction: column; gap: 0.2rem; } }
    .callout { background: var(--rs-surface); border-left: 4px solid var(--rs-accent); padding: 1.2rem; border-radius: 8px; margin: 1.5rem 0; }
    .callout-title { font-weight: 700; margin-bottom: 0.5rem; color: var(--rs-heading); }
    .table-scroll { width: 100%; max-width: 100%; overflow-x: auto; margin: 1.2rem 0; }
    .table-scroll table, table { width: 100%; border-collapse: collapse; margin: 0; border-top: 2px solid var(--rs-heading); border-bottom: 2px solid var(--rs-heading); font-family: ${bodyCss}; font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; line-height: 1.45; }
    caption.table-caption { caption-side: top; text-align: left; font-family: ${headingCss}; font-size: ${Math.max(12, Math.round(exportFontSize * 0.88))}px; font-weight: 700; color: var(--rs-heading); padding: 0 0 8px 0; line-height: 1.4; }
    th { font-family: ${headingCss}; font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; padding: 9px 12px; text-align: left; font-weight: 700; border-bottom: 1.5px solid var(--rs-heading); color: var(--rs-heading); }
    td { font-family: ${bodyCss}; font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; padding: 8px 12px; border-bottom: 1px solid var(--rs-border); vertical-align: top; overflow-wrap: anywhere; }
    .paper-figure, .figure-wrapper { margin: 2rem 0; background: var(--rs-surface); border: 1px solid var(--rs-border); border-radius: 8px; padding: 1.25rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .figure-image-slot { width: 100%; display: flex; justify-content: center; margin-bottom: 1rem; }
    .cropped-figure-stage { position: relative; width: 100%; line-height: 0; }
    .original-cropped-figure { display: block; width: 100%; max-width: 100%; height: auto; border-radius: 4px; cursor: zoom-in; }
    .paper-figure > .figure-label-overlays, .figure-wrapper > .figure-label-overlays, .figure-label-overlay-layer, .translated-figure-label { display: none !important; }
    figcaption, .figure-caption { font-family: ${captionCss}; font-style: ${captionStyle}; font-size: ${this.captionSize}px; color: var(--rs-muted); line-height: 1.6; text-align: justify; margin: 0.8rem 0; }
    figcaption strong { font-style: normal; color: var(--rs-heading); }
    .figure-translation-box { margin-top: 0.9rem; border: 1px solid var(--rs-border); border-radius: 8px; overflow: hidden; background: var(--rs-surface); }
    .figure-translation-header { font-family: ${headingCss}; padding: 8px 14px; background: rgba(148,163,184,0.12); border-bottom: 1px solid var(--rs-border); font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; font-weight: 700; color: var(--rs-heading); }
    .figure-translation-table { width: 100%; border-collapse: collapse; font-size: ${Math.max(11, Math.round(exportFontSize * 0.8))}px; line-height: 1.45; }
    .figure-translation-table th { padding: 7px 10px; border-bottom: 1.5px solid var(--rs-border); font-size: ${Math.max(11, Math.round(exportFontSize * 0.8))}px; }
    .figure-translation-table td { padding: 7px 10px; border-bottom: 1px solid var(--rs-border); vertical-align: top; font-size: ${Math.max(11, Math.round(exportFontSize * 0.8))}px; }
    .fig-comp-cell { width: 22%; font-weight: 600; }
    .fig-src-cell { width: 32%; font-family: monospace; }
    .fig-vi-cell { width: 46%; font-weight: 500; }
    .translated-diagram { background: #f8fafc; border: 1px solid var(--rs-border); border-radius: 8px; padding: 0.9rem 1rem; margin: 0.6rem 0; display: flex; flex-direction: column; gap: 0.65rem; }
    .diagram-tier { display: flex; flex-direction: column; gap: 0.45rem; width: 100%; }
    .diagram-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 0.55rem; width: 100%; align-items: stretch; }
    .diagram-grid.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .diagram-grid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .diagram-grid.cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .diagram-grid.cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
    .diagram-card { background: #ffffff; border: 1.5px solid #94a3b8; border-radius: 7px; padding: 0.55rem 0.68rem; font-size: ${Math.max(11, Math.round(exportFontSize * 0.78))}px; line-height: 1.38; color: var(--rs-text); display: flex; flex-direction: column; gap: 0.3rem; }
    .diagram-card.accent-blue { border-color: #3b82f6; background: #eff6ff; }
    .diagram-card.accent-emerald { border-color: #10b981; background: #ecfdf5; }
    .diagram-card.accent-indigo { border-color: #6366f1; background: #eef2ff; }
    .diagram-card.accent-amber { border-color: #f59e0b; background: #fffbeb; }
    .diagram-card.accent-rose { border-color: #ef4444; background: #fef2f2; }
    .diagram-card.accent-slate { border-color: #475569; background: #f1f5f9; }
    .diagram-card-title { font-family: ${headingCss}; font-weight: 700; font-size: ${Math.max(11, Math.round(exportFontSize * 0.82))}px; color: var(--rs-heading); border-bottom: 1px solid rgba(148,163,184,0.35); padding-bottom: 0.22rem; }
    .diagram-card ul { margin: 0.1rem 0 0; padding-left: 1rem; }
    .diagram-card li { font-size: inherit; line-height: 1.35; margin-bottom: 0.15rem; }
    .diagram-connector { text-align: center; font-size: ${Math.max(11, Math.round(exportFontSize * 0.76))}px; font-weight: 600; color: var(--rs-muted); padding: 2px 0; }
    .diagram-branch-note { font-size: ${Math.max(11, Math.round(exportFontSize * 0.76))}px; font-style: italic; color: var(--rs-muted); border-left: 3px solid var(--rs-accent); padding: 0.35rem 0.6rem; background: rgba(148,163,184,0.1); border-radius: 4px; }
    .diagram-flow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
    .diagram-box { background: #fff; border: 1.5px solid var(--rs-accent); border-radius: 6px; padding: 4px 10px; font-size: ${Math.max(11, Math.round(exportFontSize * 0.8))}px; font-weight: 600; }
    .diagram-arrow { font-size: ${Math.max(11, Math.round(exportFontSize * 0.8))}px; font-weight: 600; color: var(--rs-muted); }
    .fig-labels-inline { display: block; margin-top: 0.4rem; padding-top: 0.35rem; border-top: 1px dashed var(--rs-border); font-style: italic; font-size: ${Math.max(11, Math.round(exportFontSize * 0.8))}px; color: var(--rs-muted); }
    @media screen and (max-width: 760px) { .diagram-grid.cols-4, .diagram-grid.cols-5 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .references-section, .references-list, .references-list li, .reference-entries, .reference-entry { font-size: ${Math.max(11, Math.round(exportFontSize * 0.78))}px; line-height: 1.35; }
    .reference-entries { column-count: 1; }
    .reference-entry { position: relative; padding-left: 2.35rem; margin: 0 0 0.42rem; page-break-inside: avoid; overflow-wrap: anywhere; }
    .reference-number { position: absolute; top: 0; left: 0; width: 2rem; font-variant-numeric: tabular-nums; text-align: right; }
    .reference-text { display: inline; }
    .rs-lightbox { position: fixed; inset: 0; z-index: 99999; background: rgba(11, 21, 40, 0.92); display: none; flex-direction: column; align-items: center; justify-content: center; padding: 20px; cursor: zoom-out; }
    .rs-lightbox.open { display: flex; }
    .rs-lightbox img { max-width: 95vw; max-height: 84vh; border-radius: 6px; box-shadow: 0 12px 36px rgba(0,0,0,0.5); object-fit: contain; }
    @media print {
      @page {
        size: ${this.isSlideDocument ? 'A4 landscape' : 'A4'};
        margin: ${this.isSlideDocument ? '1cm 1.25cm' : '1.35cm 1.3cm'};
        @top-left { content: ""; }
        @top-center { content: ""; }
        @top-right { content: ""; }
        @bottom-left { content: ""; }
        @bottom-center { content: ""; }
        @bottom-right { content: ""; }
      }
      body { max-width: none !important; margin: 0; padding: 0; background: #fff !important; color: ${exportBodyColor} !important; font-size: ${+(exportFontSize * 0.72).toFixed(2)}pt; line-height: 1.44; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .rs-toolbar, .rs-lightbox, .citation-return-pill, .figure-view-bar { display: none !important; }
      .source-page { margin: 0; padding: 0; border: 0; box-shadow: none; background: transparent; break-inside: auto; page-break-inside: auto; }
      .source-page.slide-page { page-break-after: always; break-after: page; }
      .book-section:last-of-type .source-page.slide-page:last-of-type { page-break-after: auto; break-after: auto; }
      p, li { font-size: ${+(exportFontSize * 0.72).toFixed(2)}pt; color: ${exportBodyColor}; }
      h1 { font-size: ${+(this.h1Size * 0.72).toFixed(2)}pt; color: ${exportHeadingColor}; break-after: avoid; page-break-after: avoid; }
      h2 { font-size: ${+(this.h2Size * 0.72).toFixed(2)}pt; color: ${exportHeadingColor}; break-after: avoid; page-break-after: avoid; }
      h3 { font-size: ${+(this.h3Size * 0.72).toFixed(2)}pt; color: ${exportHeadingColor}; break-after: avoid; page-break-after: avoid; }
      .term-vi { font-weight: 700; color: ${exportTermViColor}; background-color: ${exportTermViBg}; padding: ${exportTermViPad}; }
      .term-gloss { color: ${exportTermEnColor}; }
      .term-en { font-weight: 700; color: ${exportTermEnColor}; background-color: ${exportTermEnBg}; padding: ${exportTermEnPad}; }
      .term-explain { font-style: italic; font-weight: 400; color: ${exportTermExplainColor}; background-color: ${exportTermExplainBg}; padding: ${exportTermExplainPad}; }
      .citation-link, .footnote-link, .footnote-backref, .reference-number-link { color: #1d4ed8; text-decoration: none; }
      .authors-block, .abstract-box, .sidebar-abstract-grid, .front-matter-grid, .keywords-bar { break-inside: auto; page-break-inside: auto; }
      .author-row { break-inside: avoid; page-break-inside: avoid; }
      .front-matter-grid { display: grid; grid-template-columns: 3.45cm minmax(0, 1fr); gap: 0.55cm; align-items: start; margin: 0 0 0.45cm 0; padding-bottom: 0.35cm; border-bottom: 0.75pt solid #cbd5e1; }
      .sidebar-col { font-size: 7.4pt; line-height: 1.32; color: #475569; padding-right: 0.35cm; border-right: 0.6pt solid #e2e8f0; overflow-wrap: anywhere; }
      .sidebar-col p, .sidebar-col li { font-size: 7.4pt; line-height: 1.32; margin-bottom: 3pt; color: #475569; text-align: left; }
      .main-col { min-width: 0; }
      .main-col h1 { font-size: ${+(Math.min(this.h1Size, 22) * 0.72).toFixed(2)}pt; line-height: 1.18; margin: 0 0 0.25cm 0; text-align: left; }
      .keywords-bar { margin-top: 0.3cm; padding: 0.2cm 0; border-top: 0.5pt solid #e2e8f0; font-size: ${+(exportFontSize * 0.72 * 0.84).toFixed(2)}pt; }
      .sidebar-abstract-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.05fr); gap: 0.9rem; margin: 0.45rem 0 0.75rem; }
      .multi-column-flow.cols-2 { column-count: 2; column-gap: 1.25rem; column-fill: balance; margin: 0.45rem 0; }
      .multi-column-flow .span-all { column-span: all; }
      .layout-2col, .book-columns-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; width: 100%; margin: 0.45rem 0; }
      .table-scroll { overflow: visible; margin: 0.45rem 0; }
      .table-scroll table, table, th, td, .figure-translation-table, .figure-translation-table th, .figure-translation-table td { width: 100%; min-width: 0; font-size: ${+(exportFontSize * 0.72 * 0.82).toFixed(2)}pt; line-height: 1.32; }
      caption.table-caption { font-size: ${+(exportFontSize * 0.72 * 0.88).toFixed(2)}pt; padding: 0 0 4pt 0; color: ${exportHeadingColor}; }
      .paper-figure { break-inside: auto; page-break-inside: auto; margin: 0.55rem 0; padding: 0.4rem 0; border: 0; box-shadow: none; background: transparent; }
      .figure-image-slot { break-inside: avoid; page-break-inside: avoid; }
      .original-cropped-figure { width: 100%; max-height: 11.5cm; object-fit: contain; }
      .figure-translation-table th, .figure-translation-table td { padding: 4pt 6pt; }
      .translated-diagram { padding: 0.45rem 0.55rem; margin: 0.25rem 0; gap: 0.35rem; break-inside: auto; page-break-inside: auto; }
      .diagram-grid { gap: 0.3rem; }
      .diagram-card { padding: 0.35rem 0.45rem; font-size: 7.4pt; line-height: 1.28; break-inside: avoid; page-break-inside: avoid; }
      .diagram-card-title { font-size: 7.8pt; }
      .diagram-card li { font-size: 7.1pt; line-height: 1.26; }
      .diagram-connector, .diagram-branch-note { font-size: 7.3pt; }
      table { break-inside: auto; }
      tr { break-inside: avoid; }
      .page-footnotes, .page-footnotes p { font-size: ${+(exportFontSize * 0.72 * 0.78).toFixed(2)}pt; line-height: 1.3; }
      .consolidated-footnotes { margin: 0.55rem 0; padding: 0.45rem 0.65rem; background: #f8fafc; border-top: 1pt solid #94a3b8; border-bottom: 0.5pt solid #cbd5e1; }
      .footnotes-title { font-size: ${+(exportFontSize * 0.72 * 0.9).toFixed(2)}pt; margin: 0 0 0.25rem 0; }
      .references-continuation h2, .references-continuation h3 { display: none !important; }
      .references-section { margin: 0.25rem 0 0; padding-top: 0; border-top: 0; break-inside: auto; page-break-inside: auto; }
      .references-section h2, .references-section h3 { margin: 0.35rem 0 0.3rem; font-size: ${+(this.h3Size * 0.72).toFixed(2)}pt; }
      .references-section, .references-list, .references-list li, .reference-entries, .reference-entry { font-size: ${+(exportFontSize * 0.72 * 0.78).toFixed(2)}pt; line-height: 1.26; }
      .reference-entries { column-count: 1; }
      .reference-entry { margin-bottom: 2.5pt; padding-left: 2.15rem; page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="rs-toolbar" role="toolbar" aria-label="Tùy chọn đọc">
    <div class="rs-brand">KVexis · <small style="font-weight:500; opacity:0.78;">Kayvie Nguyen</small></div>
    <div class="rs-controls">
      <button type="button" class="rs-btn" id="rsWidthDec" title="Thu gọn độ rộng trang">Thu gọn −</button>
      <button type="button" class="rs-btn" id="rsWidthVal" title="Đặt lại độ rộng mặc định">840px</button>
      <button type="button" class="rs-btn" id="rsWidthInc" title="Mở rộng độ rộng trang">Mở rộng +</button>
      <button type="button" class="rs-btn active" data-rs-theme="light">Sáng</button>
      <button type="button" class="rs-btn" data-rs-theme="sepia">Sepia</button>
      <button type="button" class="rs-btn" data-rs-theme="navy">Navy</button>
      <button type="button" class="rs-btn" id="rsPrintBtn">In / PDF</button>
    </div>
  </div>
  ${allContent}
  <button type="button" id="citationReturnPill" class="citation-return-pill">↩ Quay lại vị trí đọc</button>
  <div id="rsLightbox" class="rs-lightbox"><img id="rsLightboxImg" alt=""></div>
  <script>
    (function() {
      var returnPill = document.getElementById('citationReturnPill');
      var lastReturnEl = null;
      var curWidth = 840;
      var wVal = document.getElementById('rsWidthVal');
      var wDec = document.getElementById('rsWidthDec');
      var wInc = document.getElementById('rsWidthInc');
      function setW(w) {
        curWidth = Math.max(540, Math.min(1360, w));
        document.body.style.maxWidth = curWidth + 'px';
        if (wVal) wVal.textContent = curWidth + 'px';
      }
      if (wDec) wDec.addEventListener('click', function() { setW(curWidth - 40); });
      if (wInc) wInc.addEventListener('click', function() { setW(curWidth + 40); });
      if (wVal) wVal.addEventListener('click', function() { setW(840); });
      document.querySelectorAll('[data-rs-theme]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var t = btn.getAttribute('data-rs-theme');
          if (t === 'light') document.body.removeAttribute('data-theme');
          else document.body.setAttribute('data-theme', t);
          document.querySelectorAll('[data-rs-theme]').forEach(function(b) { b.classList.toggle('active', b === btn); });
        });
      });
      var pBtn = document.getElementById('rsPrintBtn');
      if (pBtn) pBtn.addEventListener('click', function() { window.print(); });
      var lb = document.getElementById('rsLightbox');
      var lbImg = document.getElementById('rsLightboxImg');
      if (lb && lbImg) {
        document.querySelectorAll('figure img').forEach(function(img) {
          img.addEventListener('click', function() {
            lbImg.src = img.src;
            lb.classList.add('open');
          });
        });
        lb.addEventListener('click', function() { lb.classList.remove('open'); });
      }
      function pulseTarget(el) {
        if (!el) return;
        el.classList.remove('target-highlight-pulse');
        void el.offsetWidth;
        el.classList.add('target-highlight-pulse');
        setTimeout(function() { el.classList.remove('target-highlight-pulse'); }, 2400);
      }
      function findFallbackTarget(hashId) {
        if (hashId.indexOf('cite-ref-') === 0) {
          var refNum = hashId.replace('cite-ref-', '');
          var existingLink = document.querySelector('a.citation-link[data-ref="' + refNum + '"]');
          if (existingLink) {
            existingLink.id = hashId;
            return existingLink;
          }
          var refEntry = document.getElementById('ref-' + refNum) || document.querySelector('.reference-entry[data-ref-num="' + refNum + '"]');
          var blocks = Array.prototype.slice.call(document.querySelectorAll('p, li, td, blockquote')).filter(function(el) {
            return !el.closest('.references-section, .page-footnotes, .source-page-toolbar');
          });
          if (refEntry) {
            var raw = (refEntry.textContent || '').replace(/^\s*\[\d+\]\s*/, '').replace(/\s+/g, ' ').trim();
            var yrM = raw.match(/\((1[789]\d{2}|20\d{2})([a-c])?\)/i) || raw.match(/\b(1[789]\d{2}|20\d{2})([a-c])?\b/);
            var yr = yrM ? yrM[1] : '';
            var head = yrM ? raw.slice(0, yrM.index).trim() : raw.split(/[.,(]/)[0].trim();
            var surname = (head.split(/[,;&\s]+/)[0] || '').replace(/[^A-Za-zÀ-ỹ'-]/g, '').toLowerCase();
            if (surname.length >= 2 && yr) {
              for (var i = 0; i < blocks.length; i++) {
                var txt = blocks[i].textContent || '';
                if (txt.toLowerCase().indexOf(surname) !== -1 && txt.indexOf(yr) !== -1) {
                  blocks[i].id = hashId;
                  return blocks[i];
                }
              }
            }
            if (surname.length >= 3) {
              for (var j = 0; j < blocks.length; j++) {
                if ((blocks[j].textContent || '').toLowerCase().indexOf(surname) !== -1) {
                  blocks[j].id = hashId;
                  return blocks[j];
                }
              }
            }
          }
        }
        return null;
      }
      document.addEventListener('click', function(e) {
        var link = e.target.closest('a[href^="#"]');
        if (!link) return;
        var hash = link.getAttribute('href');
        if (!hash || hash.length < 2) return;
        var hashId = hash.slice(1);
        var target = document.getElementById(hashId) || findFallbackTarget(hashId);
        if (!target) return;
        e.preventDefault();
        if (link.classList.contains('citation-link') || link.classList.contains('footnote-link')) {
          lastReturnEl = link;
          if (returnPill) returnPill.style.display = 'inline-flex';
        }
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        pulseTarget(target);
      });
      if (returnPill) {
        returnPill.addEventListener('click', function() {
          if (lastReturnEl) {
            lastReturnEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            pulseTarget(lastReturnEl);
          }
          returnPill.style.display = 'none';
        });
      }
    })();
  </script>
</body>
</html>`;

    this.downloadFile(fullHtml, `${title}.html`, 'text/html');
    this.showToast(`Đã xuất file Web HTML: ${title}.html`, 'success');
  }

  async exportDocx() {
    if (!this.ensureExportReady('Word')) return;

    try {
      this.showToast('Đang tạo file Word (.docx) kèm hình minh họa...', 'info');
      const title = this.getExportBaseName();

      const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType } = docx;
      const roles = this.resolveActiveTypographyRoles();
      const makeTextRun = (text, opts = {}) => new TextRun({ text: String(text || ''), font: opts.font || roles.body.docx, ...opts });

      const docChildren = [
        new Paragraph({
          children: [makeTextRun(`${title} — Bản Dịch Tiếng Việt`, { bold: true, font: roles.heading.docx })],
          heading: HeadingLevel.TITLE
        }),
        new Paragraph({ text: "" })
      ];

      this.chunks.forEach(c => {
        if (c.status === 'completed') {
          docChildren.push(
            new Paragraph({
              children: [makeTextRun(`--- Trang ${c.startPage}${c.endPage !== c.startPage ? ` – ${c.endPage}` : ''} ---`, { bold: true, font: roles.heading.docx })],
              heading: HeadingLevel.HEADING_3
            })
          );

          const liveBlock = document.getElementById(`chunk-block-${c.id}`);
          const rawHtml = liveBlock
            ? (liveBlock.querySelector('.chunk-inner-content')?.innerHTML || c.translatedHtml)
            : c.translatedHtml;

          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = rawHtml;
          tempDiv.querySelectorAll('.source-page-toolbar, .figure-action-bar').forEach(el => el.remove());

          const elements = tempDiv.querySelectorAll('h1, h2, h3, p, li, img.original-cropped-figure, figcaption, table');
          elements.forEach(el => {
            if (el.tagName !== 'TABLE' && el.closest('table')) return;

            if (el.tagName === 'IMG' && ImageRun) {
              const src = el.getAttribute('src') || '';
              if (src.startsWith('data:image/')) {
                const uint8Array = this.dataUrlToUint8Array(src);
                if (uint8Array) {
                  const { width, height } = this.getPngDimensions(uint8Array);
                  const maxW = 550;
                  const maxH = 680;
                  const scale = Math.min(1, maxW / Math.max(1, width), maxH / Math.max(1, height));
                  const targetW = Math.max(140, Math.round(width * scale));
                  const targetH = Math.max(90, Math.round(height * scale));
                  docChildren.push(
                    new Paragraph({
                      children: [
                        new ImageRun({
                          data: uint8Array,
                          transformation: { width: targetW, height: targetH },
                          type: 'png'
                        })
                      ],
                      alignment: AlignmentType ? AlignmentType.CENTER : undefined,
                      spacing: { before: 140, after: 100 }
                    })
                  );
                }
              }
              return;
            }

            if (el.tagName === 'TABLE' && Table && TableRow && TableCell) {
              const rows = Array.from(el.querySelectorAll('tr')).map((tr, rowIndex) => {
                const cells = Array.from(tr.querySelectorAll('th, td')).map(cell => (
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [makeTextRun(cell.textContent.trim(), {
                          bold: cell.tagName === 'TH' || rowIndex === 0,
                          font: (cell.tagName === 'TH' || rowIndex === 0) ? roles.heading.docx : roles.body.docx
                        })]
                      })
                    ]
                  })
                ));
                return cells.length ? new TableRow({ children: cells }) : null;
              }).filter(Boolean);

              if (rows.length) {
                docChildren.push(
                  new Table({
                    rows,
                    width: WidthType ? { size: 100, type: WidthType.PERCENTAGE } : undefined
                  }),
                  new Paragraph({ text: "" })
                );
              }
              return;
            }

            const text = el.textContent.trim();
            if (!text) return;

            let heading = undefined;
            const isHeading = el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3';
            if (el.tagName === 'H1') heading = HeadingLevel.HEADING_1;
            if (el.tagName === 'H2') heading = HeadingLevel.HEADING_2;
            if (el.tagName === 'H3') heading = HeadingLevel.HEADING_3;

            const roleFont = isHeading
              ? roles.heading.docx
              : el.tagName === 'FIGCAPTION'
                ? roles.caption.docx
                : roles.body.docx;

            docChildren.push(
              new Paragraph({
                children: [makeTextRun(text, {
                  font: roleFont,
                  italics: el.tagName === 'FIGCAPTION' ? roles.captionItalic : false
                })],
                heading: heading
              })
            );
          });

          docChildren.push(new Paragraph({ text: "" }));
        }
      });

      const doc = new Document({
        sections: [{ children: docChildren }]
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title}.docx`;
      a.click();
      URL.revokeObjectURL(url);

      this.showToast(`Đã xuất file Word kèm hình: ${title}.docx`, 'success');
    } catch (err) {
      console.error('Lỗi xuất DOCX:', err);
      this.showToast(`Lỗi tạo file Word: ${err.message}`, 'error');
    }
  }

  downloadFile(content, fileName, contentType) {
    const a = document.createElement("a");
    const file = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(file);
    a.href = url;
    a.download = fileName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  copyTranslatedText() {
    const text = this.translatedContent.innerText;
    if (!text || text.includes('Sẵn sàng chuyển ngữ')) {
      this.showToast('Chưa có nội dung để sao chép!', 'warning');
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      this.showToast('Đã sao chép toàn bộ bản dịch vào bộ nhớ tạm!', 'success');
    });
  }

  // ==================== View Modes & Resizer ====================

  setViewMode(mode, save = true) {
    this.viewMode = ['split', 'translation-only', 'original-only'].includes(mode) ? mode : 'split';
    if (save) {
      localStorage.setItem('layouttrans_view_mode', this.viewMode);
    }
    if (this.currentFile && this.dropzoneContainer && this.dualPaneContainer) {
      this.dropzoneContainer.style.display = 'none';
      this.dualPaneContainer.style.display = 'flex';
    }
    this.dualPaneContainer.className = 'dual-pane-container';
    this.viewSplitBtn.classList.toggle('active', this.viewMode === 'split');
    this.viewTransBtn.classList.toggle('active', this.viewMode === 'translation-only');
    this.viewOrigBtn.classList.toggle('active', this.viewMode === 'original-only');

    if (this.viewMode === 'translation-only') {
      this.dualPaneContainer.classList.add('view-translation-only');
    } else if (this.viewMode === 'original-only') {
      this.dualPaneContainer.classList.add('view-original-only');
    }
    this.updateWorkspaceBodyClasses();
    if (this.viewMode === 'split' || this.viewMode === 'original-only') {
      requestAnimationFrame(() => this.refitPdfPagesWidth());
    }
  }

  initPaneResizer() {
    let isDragging = false;
    this.paneResizer.addEventListener('mousedown', () => {
      isDragging = true;
      this.paneResizer.classList.add('dragging');
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const containerRect = this.dualPaneContainer.getBoundingClientRect();
      const offset = e.clientX - containerRect.left;
      const totalWidth = containerRect.width;
      if (!totalWidth) return;
      const leftPct = Math.max(20, Math.min(80, Math.round((offset / totalWidth) * 100)));

      this.paneSplitPct = leftPct;
      this.paneOriginal.style.flex = `0 0 ${leftPct}%`;
      this.paneTranslated.style.flex = `0 0 ${100 - leftPct}%`;
      this.refitPdfPagesWidth();
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        this.paneResizer.classList.remove('dragging');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        localStorage.setItem('layouttrans_pane_split_pct', String(this.paneSplitPct));
        requestAnimationFrame(() => this.refitPdfPagesWidth());
      }
    });
  }

  // ==================== Settings & UI State ====================

  openSettings() {
    this.apiKeyInput.value = this.apiKey;
    this.chunkSizeInput.value = this.chunkSize;
    this.chunkSizeDisplay.textContent = `${this.chunkSize} trang`;
    this.pendingFontPreference = this.fontPreference;
    this.syncTypographyInputsFromState();
    this.syncColorStudioInputs();
    this.applyTranslationTypography(this.pendingFontPreference);
    this.customPromptInput.value = this.customPrompt;

    if (this.apiKeyTestResult) {
      if (this.apiKey) {
        this.apiKeyTestResult.style.display = 'flex';
        this.apiKeyTestResult.className = 'api-test-result success';
        this.apiKeyTestResult.innerHTML = '<span>🟢 <strong>Đang dùng Key đã lưu.</strong> Bấm nút "Kiểm tra kết nối" để test lại đường truyền nếu muốn.</span>';
      } else {
        this.apiKeyTestResult.style.display = 'none';
      }
    }
    this.settingsModal.style.display = 'flex';
  }

  closeSettings() {
    this.pendingFontPreference = this.fontPreference;
    this.syncTypographyInputsFromState();
    this.applyTranslationTypography(this.fontPreference);
    this.settingsModal.style.display = 'none';
  }

  saveSettings() {
    const nextFontPreference = this.fontPreferenceInput.value;
    const nextCustomFontFamily = this.customFontFamilyInput.value.trim();
    if (this.typographyMode === 'unified' && nextFontPreference === 'custom' && !this.isValidCustomFontFamily(nextCustomFontFamily)) {
      this.showToast('Nhập tên font hợp lệ đã cài trên máy (tối đa 64 ký tự).', 'warning');
      this.customFontFamilyInput.focus();
      return;
    }

    const key = this.apiKeyInput.value.trim();
    this.apiKey = key;
    localStorage.setItem('layouttrans_gemini_key', key);

    if (this.typographyModeSelect) {
      this.typographyMode = this.typographyModeSelect.value === 'unified' ? 'unified' : 'split';
    }
    if (this.headingFontInput) this.headingFont = this.headingFontInput.value;
    if (this.bodyFontInput) this.bodyFont = this.bodyFontInput.value;
    if (this.captionFontInput) this.captionFont = this.captionFontInput.value;
    if (this.captionItalicInput) this.captionItalic = Boolean(this.captionItalicInput.checked);

    const clampSize = (el, min, max, fallback) => {
      const parsed = parseInt(el?.value || '', 10);
      return Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback;
    };
    this.h1Size = clampSize(this.h1SizeInput, 18, 44, this.h1Size);
    this.h2Size = clampSize(this.h2SizeInput, 15, 36, this.h2Size);
    this.h3Size = clampSize(this.h3SizeInput, 13, 30, this.h3Size);
    this.fontSize = clampSize(this.bodySizeInput, 12, 28, this.fontSize);
    this.captionSize = clampSize(this.captionSizeInput, 11, 22, this.captionSize);

    this.fontPreference = nextFontPreference;
    this.pendingFontPreference = nextFontPreference;
    this.customFontFamily = nextCustomFontFamily;
    localStorage.setItem('layouttrans_font_preference', this.fontPreference);
    localStorage.setItem('layouttrans_custom_font_family', this.customFontFamily);
    this.persistTypographySettings();
    this.syncTypographyInputsFromState();
    this.applyTranslationTypography(this.fontPreference);

    const previousChunkSize = this.chunkSize;
    this.chunkSize = Math.max(1, Math.min(6, parseInt(this.chunkSizeInput.value, 10) || 2));
    localStorage.setItem('layouttrans_chunk_size', String(this.chunkSize));
    localStorage.setItem('layouttrans_batch_settings_version', '3');

    if (this.currentFile && previousChunkSize !== this.chunkSize) {
      if (this.isTranslating) {
        this.showToast('Đã lưu số trang/request mới; sẽ áp dụng cho lượt dịch kế tiếp.', 'info');
      } else {
        this.buildChunks(true);
      }
    }

    if (this.customPromptInput) {
      this.customPrompt = this.customPromptInput.value.trim();
      localStorage.setItem('layouttrans_custom_prompt', this.customPrompt);
    }

    if (this.modelSelector) {
      this.selectedModel = this.modelSelector.value;
      localStorage.setItem('layouttrans_selected_model', this.selectedModel);
    }

    this.updateApiKeyStatus();
    this.closeSettings();
    const roles = this.resolveActiveTypographyRoles();
    this.showToast(`Đã lưu toàn bộ cài đặt (${roles.summaryLabel}, Body ${this.fontSize}px, ${this.chunkSize} trang/lần)!`, 'success');
  }

  updateApiKeyStatus() {
    if (this.apiKey) {
      this.apiKeyStatusDot.classList.add('connected');
      this.apiKeyStatusDot.title = 'Đã kết nối Gemini API';
      if (this.apiKeyStatusText) this.apiKeyStatusText.textContent = 'Key OK';
    } else {
      this.apiKeyStatusDot.classList.remove('connected');
      this.apiKeyStatusDot.title = 'Chưa thiết lập API Key';
      if (this.apiKeyStatusText) this.apiKeyStatusText.textContent = 'Nhập Key';
    }
  }

  resetWorkspace() {
    if (confirm('Bạn có chắc muốn đóng tài liệu hiện tại và chọn tài liệu khác không? (Cài đặt font, cỡ chữ, API Key vẫn được giữ nguyên)')) {
      this.translationRunId += 1;
      if (this.currentAbortController) {
        try { this.currentAbortController.abort(); } catch (e) { }
      }
      this.currentFile = null;
      this.pdfDoc = null;
      this.pdfLibMasterDoc = null;
      this.chunks = [];
      this.sourcePageProfiles = [];
      this.sourceTypography = null;
      this.sourceTypographySummary = '';
      this.documentTypography = 'serif';
      this.highResPageCanvasCache.clear();
      this.isTranslating = false;
      this.isPaused = false;

      this.currentFileName.textContent = 'Chưa tải tài liệu nào';
      this.pageCountBadge.textContent = '0 trang';
      this.progressSection.style.display = 'none';
      this.startTranslateBtn.style.display = 'inline-flex';
      this.startBtnLabel.textContent = 'Bắt đầu dịch';
      this.pauseTranslateBtn.style.display = 'none';
      this.resetDocBtn.style.display = 'none';

      this.pdfPagesRenderContainer.innerHTML = '';
      this.translatedContent.innerHTML = `
        <div class="empty-state-placeholder">
          <div class="empty-illustration">📖</div>
          <h3>Sẵn sàng chuyển ngữ</h3>
          <p>Bấm <strong>"Bắt đầu dịch"</strong> để dịch từng trang, kiểm tra độ phủ 100% và đối chiếu với bản gốc.</p>
        </div>
      `;
      this.applyTranslationTypography(this.fontPreference);

      this.dualPaneContainer.style.display = 'none';
      this.dropzoneContainer.style.display = 'flex';
    }
  }

  loadSavedTheme() {
    const savedTheme = localStorage.getItem('layouttrans_theme') || 'navy-star';
    this.setTheme(savedTheme, false);
  }

  setTheme(themeName, notify = true) {
    const validThemes = ['navy-star', 'light', 'sepia', 'sage', 'nordic', 'rose', 'dark', 'oled'];
    const theme = validThemes.includes(themeName) ? themeName : 'navy-star';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('layouttrans_theme', theme);
    if (this.quickThemeSelector) {
      this.quickThemeSelector.value = theme;
    }
    document.querySelectorAll('.theme-swatch-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-theme-val') === theme);
    });
    this.updateThemeIcons(theme);
    if (notify) {
      const labels = {
        'navy-star': 'Navy Ban đêm',
        light: 'Sáng chuẩn',
        sepia: 'Giấy ấm Sepia',
        sage: 'Xanh Trà',
        nordic: 'Xanh Bắc Cực',
        rose: 'Hồng Phấn',
        dark: 'Tối Đá Phiến',
        oled: 'Đen OLED'
      };
      this.showToast(`Đã đổi giao diện: ${labels[theme] || theme}`, 'info');
    }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'navy-star';
    const isDarkish = currentTheme === 'navy-star' || currentTheme === 'dark' || currentTheme === 'oled';
    this.setTheme(isDarkish ? 'light' : 'navy-star');
  }

  toggleCleanReadingMode(forceState = undefined) {
    this.cleanReadingMode = typeof forceState === 'boolean' ? forceState : !this.cleanReadingMode;
    document.body.classList.toggle('clean-reading-mode', this.cleanReadingMode);
    if (this.exitCleanModeBtn) {
      this.exitCleanModeBtn.style.display = this.cleanReadingMode ? 'inline-flex' : 'none';
    }
    if (this.toggleCleanModeBtn) {
      this.toggleCleanModeBtn.classList.toggle('active', this.cleanReadingMode);
    }
    if (this.cleanReadingMode) {
      this.showToast('Đã ẩn thanh công cụ. Nhấn Esc hoặc nút góc dưới phải để hiện lại.', 'info');
    }
  }

  updateThemeIcons(theme) {
    const isDarkish = theme === 'navy-star' || theme === 'dark' || theme === 'oled';
    if (this.themeIconDark && this.themeIconLight) {
      this.themeIconDark.style.display = isDarkish ? 'block' : 'none';
      this.themeIconLight.style.display = isDarkish ? 'none' : 'block';
    }
  }

  // ==================== Custom Text Color & Highlight Studio ====================

  bindColorStudioInputs() {
    const readAndSave = () => {
      if (!this.colorConfig) this.colorConfig = { ...DEFAULT_COLOR_CONFIG };
      if (this.customBodyColorInput) this.colorConfig.bodyColor = this.customBodyColorInput.value;
      if (this.customHeadingColorInput) this.colorConfig.headingColor = this.customHeadingColorInput.value;
      if (this.enableCustomBodyHeadingColor) {
        const enabled = Boolean(this.enableCustomBodyHeadingColor.checked);
        this.colorConfig.enableBodyHeading = enabled;
        this.colorConfig.enableCustomBodyHeadingColor = enabled;
      }

      if (this.termViColorInput) this.colorConfig.termViColor = this.termViColorInput.value;
      if (this.termViColorEnabled) this.colorConfig.termViColorEnabled = Boolean(this.termViColorEnabled.checked);
      if (this.termViBgInput) this.colorConfig.termViBg = this.termViBgInput.value;
      if (this.termViBgEnabled) this.colorConfig.termViBgEnabled = Boolean(this.termViBgEnabled.checked);

      if (this.termEnColorInput) this.colorConfig.termEnColor = this.termEnColorInput.value;
      if (this.termEnColorEnabled) this.colorConfig.termEnColorEnabled = Boolean(this.termEnColorEnabled.checked);
      if (this.termEnBgInput) this.colorConfig.termEnBg = this.termEnBgInput.value;
      if (this.termEnBgEnabled) this.colorConfig.termEnBgEnabled = Boolean(this.termEnBgEnabled.checked);

      if (this.termExplainColorInput) this.colorConfig.termExplainColor = this.termExplainColorInput.value;
      if (this.termExplainColorEnabled) this.colorConfig.termExplainColorEnabled = Boolean(this.termExplainColorEnabled.checked);
      if (this.termExplainBgInput) this.colorConfig.termExplainBg = this.termExplainBgInput.value;
      if (this.termExplainBgEnabled) this.colorConfig.termExplainBgEnabled = Boolean(this.termExplainBgEnabled.checked);

      localStorage.setItem('layouttrans_color_config_v1', JSON.stringify(this.colorConfig));
      this.applyCustomColorConfig();
    };

    // Auto-enable checkbox when user picks a color directly on the color input
    const bindColorPickerWithToggle = (colorInput, checkboxInput) => {
      if (!colorInput) return;
      const handler = () => {
        if (checkboxInput && !checkboxInput.checked) {
          checkboxInput.checked = true;
        }
        readAndSave();
      };
      colorInput.addEventListener('input', handler);
      colorInput.addEventListener('change', handler);
    };

    bindColorPickerWithToggle(this.customBodyColorInput, this.enableCustomBodyHeadingColor);
    bindColorPickerWithToggle(this.customHeadingColorInput, this.enableCustomBodyHeadingColor);
    bindColorPickerWithToggle(this.termViColorInput, this.termViColorEnabled);
    bindColorPickerWithToggle(this.termViBgInput, this.termViBgEnabled);
    bindColorPickerWithToggle(this.termEnColorInput, this.termEnColorEnabled);
    bindColorPickerWithToggle(this.termEnBgInput, this.termEnBgEnabled);
    bindColorPickerWithToggle(this.termExplainColorInput, this.termExplainColorEnabled);
    bindColorPickerWithToggle(this.termExplainBgInput, this.termExplainBgEnabled);

    [
      this.enableCustomBodyHeadingColor,
      this.termViColorEnabled,
      this.termViBgEnabled,
      this.termEnColorEnabled,
      this.termEnBgEnabled,
      this.termExplainColorEnabled,
      this.termExplainBgEnabled
    ].forEach(chk => {
      if (chk) chk.addEventListener('change', readAndSave);
    });

    // Quick Color Preset Dots (supports both .color-dot-btn and .color-dot)
    document.querySelectorAll('.quick-color-dots').forEach(group => {
      const targetRole = group.getAttribute('data-target');
      group.querySelectorAll('.color-dot-btn, .color-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
          e.preventDefault();
          const hex = dot.getAttribute('data-color');
          if (!hex) return;
          if (targetRole === 'bodyText') {
            if (this.customBodyColorInput) this.customBodyColorInput.value = hex;
            if (this.customHeadingColorInput) this.customHeadingColorInput.value = hex;
            if (this.enableCustomBodyHeadingColor) this.enableCustomBodyHeadingColor.checked = true;
          } else if (targetRole === 'termVi') {
            if (this.termViColorInput) this.termViColorInput.value = hex;
            if (this.termViColorEnabled) this.termViColorEnabled.checked = true;
          } else if (targetRole === 'termEn') {
            if (this.termEnColorInput) this.termEnColorInput.value = hex;
            if (this.termEnColorEnabled) this.termEnColorEnabled.checked = true;
          } else if (targetRole === 'termExplain') {
            if (this.termExplainColorInput) this.termExplainColorInput.value = hex;
            if (this.termExplainColorEnabled) this.termExplainColorEnabled.checked = true;
          }
          readAndSave();
        });
      });
    });

    // One-Click Color Combo Presets
    const COLOR_COMBOS = {
      default: { ...DEFAULT_COLOR_CONFIG },
      ocean: {
        ...DEFAULT_COLOR_CONFIG,
        termViColor: '#0284c7', termViColorEnabled: true,
        termEnColor: '#0f766e', termEnColorEnabled: true,
        termExplainColor: '#0369a1', termExplainColorEnabled: true
      },
      violet: {
        ...DEFAULT_COLOR_CONFIG,
        termViColor: '#7c3aed', termViColorEnabled: true,
        termEnColor: '#4f46e5', termEnColorEnabled: true,
        termExplainColor: '#6d28d9', termExplainColorEnabled: true
      },
      amber: {
        ...DEFAULT_COLOR_CONFIG,
        termViColor: '#b45309', termViColorEnabled: true,
        termEnColor: '#15803d', termEnColorEnabled: true,
        termExplainColor: '#a16207', termExplainColorEnabled: true
      },
      highlight: {
        ...DEFAULT_COLOR_CONFIG,
        termViColor: '#0f172a', termViColorEnabled: true,
        termViBg: '#fef08a', termViBgEnabled: true,
        termEnColor: '#1e3a8a', termEnColorEnabled: true,
        termEnBg: '#e0e7ff', termEnBgEnabled: true,
        termExplainColor: '#065f46', termExplainColorEnabled: true,
        termExplainBg: '#dcfce7', termExplainBgEnabled: true
      }
    };

    document.querySelectorAll('.color-combo-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const comboKey = btn.getAttribute('data-combo');
        if (!comboKey || !COLOR_COMBOS[comboKey]) return;
        this.colorConfig = { ...COLOR_COMBOS[comboKey] };
        localStorage.setItem('layouttrans_color_config_v1', JSON.stringify(this.colorConfig));
        this.syncColorStudioInputs();
        this.applyCustomColorConfig();
        document.querySelectorAll('.color-combo-btn').forEach(b => b.classList.toggle('active', b === btn));
        this.showToast(`Đã áp dụng phối màu chữ: ${btn.textContent.trim()}`, 'info');
      });
    });

    this.syncColorStudioInputs();
  }

  syncColorStudioInputs() {
    const cfg = this.colorConfig || DEFAULT_COLOR_CONFIG;
    const bodyHeadingOn = Boolean(cfg.enableBodyHeading || cfg.enableCustomBodyHeadingColor);
    if (this.customBodyColorInput) this.customBodyColorInput.value = cfg.bodyColor || '#1e293b';
    if (this.customHeadingColorInput) this.customHeadingColorInput.value = cfg.headingColor || '#0f172a';
    if (this.enableCustomBodyHeadingColor) this.enableCustomBodyHeadingColor.checked = bodyHeadingOn;

    if (this.termViColorInput) this.termViColorInput.value = cfg.termViColor || '#0f172a';
    if (this.termViColorEnabled) this.termViColorEnabled.checked = Boolean(cfg.termViColorEnabled);
    if (this.termViBgInput) this.termViBgInput.value = cfg.termViBg || '#fef08a';
    if (this.termViBgEnabled) this.termViBgEnabled.checked = Boolean(cfg.termViBgEnabled);

    if (this.termEnColorInput) this.termEnColorInput.value = cfg.termEnColor || '#64748b';
    if (this.termEnColorEnabled) this.termEnColorEnabled.checked = Boolean(cfg.termEnColorEnabled);
    if (this.termEnBgInput) this.termEnBgInput.value = cfg.termEnBg || '#e0e7ff';
    if (this.termEnBgEnabled) this.termEnBgEnabled.checked = Boolean(cfg.termEnBgEnabled);

    if (this.termExplainColorInput) this.termExplainColorInput.value = cfg.termExplainColor || '#64748b';
    if (this.termExplainColorEnabled) this.termExplainColorEnabled.checked = Boolean(cfg.termExplainColorEnabled);
    if (this.termExplainBgInput) this.termExplainBgInput.value = cfg.termExplainBg || '#dcfce7';
    if (this.termExplainBgEnabled) this.termExplainBgEnabled.checked = Boolean(cfg.termExplainBgEnabled);
  }

  applyCustomColorConfig() {
    const cfg = this.colorConfig || DEFAULT_COLOR_CONFIG;
    const bodyHeadingOn = Boolean(cfg.enableBodyHeading || cfg.enableCustomBodyHeadingColor);
    const targets = [
      document.documentElement.style,
      this.translatedContent?.style,
      this.colorStudioLivePreview?.style
    ].filter(Boolean);

    const setOrRemove = (varName, enabled, val) => {
      targets.forEach(st => {
        if (enabled && val) st.setProperty(varName, val);
        else st.removeProperty(varName);
      });
    };

    setOrRemove('--custom-body-color', bodyHeadingOn, cfg.bodyColor);
    setOrRemove('--custom-heading-color', bodyHeadingOn, cfg.headingColor);
    setOrRemove('--custom-term-vi-color', cfg.termViColorEnabled, cfg.termViColor);
    setOrRemove('--custom-term-vi-bg', cfg.termViBgEnabled, cfg.termViBg);
    setOrRemove('--custom-term-vi-pad', cfg.termViBgEnabled, '1px 5px');
    setOrRemove('--custom-term-en-color', cfg.termEnColorEnabled, cfg.termEnColor);
    setOrRemove('--custom-term-en-bg', cfg.termEnBgEnabled, cfg.termEnBg);
    setOrRemove('--custom-term-en-pad', cfg.termEnBgEnabled, '1px 5px');
    setOrRemove('--custom-term-explain-color', cfg.termExplainColorEnabled, cfg.termExplainColor);
    setOrRemove('--custom-term-explain-bg', cfg.termExplainBgEnabled, cfg.termExplainBg);
    setOrRemove('--custom-term-explain-pad', cfg.termExplainBgEnabled, '1px 5px');

    document.body.classList.toggle('has-custom-body-color', bodyHeadingOn);
    document.body.classList.toggle('has-custom-term-vi-color', Boolean(cfg.termViColorEnabled || cfg.termViBgEnabled));
    document.body.classList.toggle('has-custom-term-en-color', Boolean(cfg.termEnColorEnabled || cfg.termEnBgEnabled));
    document.body.classList.toggle('has-custom-term-explain-color', Boolean(cfg.termExplainColorEnabled || cfg.termExplainBgEnabled));
  }

  resetCustomColorsToDefault() {
    this.colorConfig = { ...DEFAULT_COLOR_CONFIG };
    localStorage.removeItem('layouttrans_color_config_v1');
    this.syncColorStudioInputs();
    this.applyCustomColorConfig();
    this.showToast('Đã khôi phục bảng màu chữ & highlight mặc định theo giao diện!', 'info');
  }

  // ==================== Quota Tracker & Countdown Timer ====================

  getPacificDateString(date = new Date()) {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Los_Angeles',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(date);
    } catch (e) {
      return date.toISOString().slice(0, 10);
    }
  }

  getNextPacificMidnightMs() {
    const now = new Date();
    const currentPacificDate = this.getPacificDateString(now);
    // Search forward in 15-minute increments up to 26 hours to find exact 00:00 America/Los_Angeles
    let probe = now.getTime();
    for (let i = 1; i <= 108; i++) {
      const nextProbe = probe + 15 * 60 * 1000;
      if (this.getPacificDateString(new Date(nextProbe)) !== currentPacificDate) {
        // Refine to minute precision
        let minuteProbe = probe;
        while (minuteProbe < nextProbe) {
          minuteProbe += 60 * 1000;
          if (this.getPacificDateString(new Date(minuteProbe)) !== currentPacificDate) {
            return minuteProbe;
          }
        }
        return nextProbe;
      }
      probe = nextProbe;
    }
    return now.getTime() + 6 * 3600 * 1000;
  }

  resolveQuotaBucketForModel(modelId) {
    const id = String(modelId || '').trim();
    const found = MODEL_QUOTA_BUCKETS.find(b => b.models.includes(id));
    if (found) return found;
    if (/flash.*lite/i.test(id)) return MODEL_QUOTA_BUCKETS.find(b => b.bucketId === 'flash-lite') || MODEL_QUOTA_BUCKETS[0];
    if (/2\.0.*flash/i.test(id)) return MODEL_QUOTA_BUCKETS.find(b => b.bucketId === 'flash-2.0') || MODEL_QUOTA_BUCKETS[1];
    if (/pro/i.test(id)) return MODEL_QUOTA_BUCKETS.find(b => b.bucketId === 'pro') || MODEL_QUOTA_BUCKETS[3];
    return MODEL_QUOTA_BUCKETS.find(b => b.bucketId === 'flash-main') || MODEL_QUOTA_BUCKETS[0];
  }

  loadQuotaTrackerState() {
    const todayPacific = this.getPacificDateString();
    try {
      const parsed = JSON.parse(localStorage.getItem('layouttrans_quota_tracker_v1') || 'null');
      if (parsed && parsed.pacificDate === todayPacific && parsed.buckets) {
        return parsed;
      }
    } catch (e) { }
    const fresh = { pacificDate: todayPacific, buckets: {} };
    MODEL_QUOTA_BUCKETS.forEach(b => {
      fresh.buckets[b.bucketId] = {
        usedToday: 0,
        exhaustedAt: null,
        retryAfterUntil: null,
        lastLiveStatus: null,
        lastErrorMsg: ''
      };
    });
    return fresh;
  }

  saveQuotaTrackerState() {
    if (!this.quotaState) return;
    localStorage.setItem('layouttrans_quota_tracker_v1', JSON.stringify(this.quotaState));
  }

  ensureQuotaDateCurrent() {
    const todayPacific = this.getPacificDateString();
    if (!this.quotaState || this.quotaState.pacificDate !== todayPacific) {
      localStorage.removeItem('layouttrans_quota_tracker_v1');
      this.quotaState = this.loadQuotaTrackerState();
      this.saveQuotaTrackerState();
    }
  }

  recordModelRequestUsage(modelId) {
    this.ensureQuotaDateCurrent();
    const bucket = this.resolveQuotaBucketForModel(modelId);
    if (!bucket) return;
    if (!this.quotaState.buckets[bucket.bucketId]) {
      this.quotaState.buckets[bucket.bucketId] = { usedToday: 0, exhaustedAt: null, retryAfterUntil: null, lastLiveStatus: null, lastErrorMsg: '' };
    }
    const entry = this.quotaState.buckets[bucket.bucketId];
    entry.usedToday = (entry.usedToday || 0) + 1;
    entry.lastLiveStatus = 'ok';
    entry.exhaustedAt = null;
    this.saveQuotaTrackerState();
    this.updateQuotaHeaderBadge();
    if (this.quotaModal?.style.display === 'flex') {
      this.renderQuotaDashboard();
    }
  }

  recordModelQuotaExhausted(modelId, errorMsg = '') {
    this.ensureQuotaDateCurrent();
    // Check if errorMsg names a specific underlying model (e.g. "model: gemini-3.8-flash")
    const msgModelMatch = String(errorMsg || '').match(/model:\s*([a-zA-Z0-9._-]+)/i);
    const effectiveModel = msgModelMatch?.[1] || modelId;
    const bucket = this.resolveQuotaBucketForModel(effectiveModel);
    if (!bucket) return;
    if (!this.quotaState.buckets[bucket.bucketId]) {
      this.quotaState.buckets[bucket.bucketId] = { usedToday: 0, exhaustedAt: null, retryAfterUntil: null, lastLiveStatus: null, lastErrorMsg: '' };
    }
    const entry = this.quotaState.buckets[bucket.bucketId];
    const isDaily = /per[_ -]?day|free_tier_requests|daily/i.test(errorMsg);
    if (isDaily) {
      entry.usedToday = Math.max(entry.usedToday || 0, bucket.rpd);
      entry.exhaustedAt = Date.now();
      entry.lastLiveStatus = 'quota_daily';
    } else {
      entry.lastLiveStatus = 'quota_rpm';
    }
    const retryMatch = String(errorMsg || '').match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?([\d.]+)s/i);
    if (retryMatch) {
      const h = parseInt(retryMatch[1] || '0', 10);
      const m = parseInt(retryMatch[2] || '0', 10);
      const s = parseFloat(retryMatch[3] || '0');
      entry.retryAfterUntil = Date.now() + ((h * 3600 + m * 60 + s) * 1000);
    }
    entry.lastErrorMsg = String(errorMsg || '').slice(0, 220);
    this.saveQuotaTrackerState();
    this.updateQuotaHeaderBadge();
    if (this.quotaModal?.style.display === 'flex') {
      this.renderQuotaDashboard();
    }
  }

  updateQuotaHeaderBadge() {
    if (!this.headerQuotaBadge) return;
    this.ensureQuotaDateCurrent();
    const bucket = this.resolveQuotaBucketForModel(this.selectedModel);
    if (!bucket) return;
    const rpdLimit = bucket.rpd || bucket.rpdLimit || 20;
    const entry = this.quotaState?.buckets?.[bucket.bucketId] || { usedToday: 0 };
    const remaining = Math.max(0, rpdLimit - (entry.usedToday || 0));
    this.headerQuotaBadge.textContent = `${remaining}/${rpdLimit}`;
    if (remaining === 0 || entry.lastLiveStatus === 'quota_daily') {
      this.headerQuotaBadge.style.background = 'rgba(239, 68, 68, 0.2)';
      this.headerQuotaBadge.style.color = '#ef4444';
    } else if (remaining <= 4) {
      this.headerQuotaBadge.style.background = 'rgba(245, 158, 11, 0.2)';
      this.headerQuotaBadge.style.color = '#f59e0b';
    } else {
      this.headerQuotaBadge.style.background = 'rgba(16, 185, 129, 0.16)';
      this.headerQuotaBadge.style.color = 'var(--success)';
    }
    this.updateModelSelectorOptionLabels();
  }

  updateModelSelectorOptionLabels() {
    if (!this.modelSelector) return;
    [...this.modelSelector.options].forEach(opt => {
      const modelId = opt.value;
      const bucket = this.resolveQuotaBucketForModel(modelId);
      if (!bucket) return;
      if (!opt.dataset.baseText) {
        opt.dataset.baseText = opt.textContent;
      }
      const rpdLimit = bucket.rpd || bucket.rpdLimit || 20;
      const entry = this.quotaState?.buckets?.[bucket.bucketId] || { usedToday: 0 };
      const remaining = Math.max(0, rpdLimit - (entry.usedToday || 0));
      const baseClean = opt.dataset.baseText
        .replace(/^[^\wÀ-ỹ]+\s*/u, '')
        .replace(/\s*\bLatest\b/gi, '')
        .replace(/\s*(?:—\s*Còn\s+\d+\/\d+\s*lượt.*|\(\d+\/\d+\))$/i, '')
        .trim();
      opt.textContent = `${baseClean} (${remaining}/${rpdLimit})`;
    });
  }

  formatCountdownMs(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, '0')}g ${String(m).padStart(2, '0')}p ${String(s).padStart(2, '0')}s`;
  }

  startQuotaCountdownTimer() {
    const tick = () => {
      this.ensureQuotaDateCurrent();
      const diffMs = Math.max(0, this.getNextPacificMidnightMs() - Date.now());
      if (this.quotaDailyCountdownText) {
        this.quotaDailyCountdownText.textContent = `${this.formatCountdownMs(diffMs)} (15:00 VN)`;
      }
      this.updateQuotaHeaderBadge();
    };
    tick();
    if (this.quotaCountdownInterval) clearInterval(this.quotaCountdownInterval);
    this.quotaCountdownInterval = setInterval(tick, 1000);
  }

  openQuotaModal() {
    if (!this.quotaModal) return;
    this.renderQuotaDashboard();
    this.quotaModal.style.display = 'flex';
  }

  closeQuotaModal() {
    if (!this.quotaModal) return;
    this.quotaModal.style.display = 'none';
  }

  renderQuotaDashboard() {
    if (!this.quotaDashboardTableContainer) return;
    this.ensureQuotaDateCurrent();
    const activeBucket = this.resolveQuotaBucketForModel(this.selectedModel);

    const cardsHtml = MODEL_QUOTA_BUCKETS.map(bucket => {
      const rpdLimit = bucket.rpd || bucket.rpdLimit || 20;
      const rpmLimit = bucket.rpm || bucket.rpmLimit || 10;
      const noteText = bucket.note || bucket.desc || '';
      const entry = this.quotaState?.buckets?.[bucket.bucketId] || { usedToday: 0 };
      const used = Math.min(rpdLimit, entry.usedToday || 0);
      const remaining = Math.max(0, rpdLimit - used);
      const pctRemaining = Math.max(0, Math.min(100, Math.round((remaining / rpdLimit) * 100)));
      const isExhausted = remaining === 0 || entry.lastLiveStatus === 'quota_daily';
      const isSelected = activeBucket?.bucketId === bucket.bucketId;

      let barColor = '#10b981';
      if (isExhausted) barColor = '#ef4444';
      else if (remaining <= 5) barColor = '#f59e0b';

      let statusBadge = `<span style="color:#10b981; font-weight:700;">🟢 Còn ${remaining}/${rpdLimit} lượt hôm nay</span>`;
      if (isExhausted) {
        const diffMs = Math.max(0, this.getNextPacificMidnightMs() - Date.now());
        statusBadge = `<span style="color:#ef4444; font-weight:700;">🔴 Đã hết lượt ngày (0/${rpdLimit}) • Hồi sau ${this.formatCountdownMs(diffMs)}</span>`;
      } else if (entry.lastLiveStatus === 'quota_rpm') {
        statusBadge = `<span style="color:#f59e0b; font-weight:700;">🟡 Chạm trần tốc độ phút (${rpmLimit} RPM) • Đợi ~30s</span>`;
      } else if (entry.lastLiveStatus === 'unavailable') {
        statusBadge = `<span style="color:var(--text-muted); font-weight:600;">⚪ Không hỗ trợ trên Key này</span>`;
      }

      return `
        <div class="quota-bucket-card ${isExhausted ? 'exhausted' : 'available'}" style="${isSelected ? 'border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary);' : ''}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:8px;">
              <strong style="font-size:13.5px; color:var(--text-main);">${this.escapeHtml(bucket.label)}</strong>
              ${isSelected ? '<span class="badge-pill" style="background:rgba(99,102,241,0.16); color:var(--primary); font-size:10.5px;">Đang chọn</span>' : ''}
            </div>
            <div style="display:flex; align-items:center; gap:8px; font-size:12px;">
              ${statusBadge}
              <button type="button" class="btn btn-xs btn-secondary select-quota-model-btn" data-model="${this.escapeHtml(bucket.models[0])}">Chọn dùng</button>
            </div>
          </div>
          <div class="quota-bucket-bar">
            <div class="quota-bucket-bar-fill" style="width:${pctRemaining}%; background:${barColor};"></div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:11.5px; color:var(--text-muted); flex-wrap:wrap; gap:6px;">
            <span>Hạn mức Free Tier: <strong>${rpdLimit} lượt/ngày (RPD)</strong> • <strong>${rpmLimit} lượt/phút (RPM)</strong></span>
            <span>Đã dùng hôm nay: <strong>${used}/${rpdLimit}</strong> • Còn lại: <strong>${remaining} lượt</strong> (~${remaining * this.chunkSize} trang ở mức ${this.chunkSize} trang/lần)</span>
          </div>
          <div style="font-size:11px; color:var(--text-muted);">ℹ️ ${this.escapeHtml(noteText)}</div>
        </div>
      `;
    }).join('');

    this.quotaDashboardTableContainer.innerHTML = cardsHtml;
    this.quotaDashboardTableContainer.querySelectorAll('.select-quota-model-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const modelId = btn.getAttribute('data-model');
        if (modelId) {
          this.applyActiveModelSelection(modelId);
          this.renderQuotaDashboard();
          this.showToast(`Đã chuyển sang model: ${this.getModelDisplayName(modelId)}`, 'success');
        }
      });
    });
  }

  async pingAllModelsInQuotaModal() {
    const key = (this.apiKeyInput?.value || this.apiKey || '').trim();
    if (!key) {
      this.showToast('Vui lòng nhập Gemini API Key trong phần Cài đặt trước!', 'warning');
      return;
    }
    if (this.pingAllModelsQuotaBtn) {
      this.pingAllModelsQuotaBtn.disabled = true;
      this.pingAllModelsQuotaBtn.textContent = '⏳ Đang dò trực tiếp với Google...';
    }
    try {
      await Promise.all(MODEL_QUOTA_BUCKETS.map(async (bucket) => {
        const probeModel = bucket.probeModel || bucket.models[0];
        const rpdLimit = bucket.rpd || bucket.rpdLimit || 20;
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${probeModel}:generateContent?key=${encodeURIComponent(key)}`;
        const entry = this.quotaState.buckets[bucket.bucketId] || { usedToday: 0 };
        this.quotaState.buckets[bucket.bucketId] = entry;
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: '1' }] }],
              generationConfig: { maxOutputTokens: 1, temperature: 0 }
            })
          });
          if (res.ok) {
            entry.usedToday = (entry.usedToday || 0) + 1;
            entry.lastLiveStatus = 'ok';
            entry.exhaustedAt = null;
            return;
          }
          const errData = await res.json().catch(() => ({}));
          const rawMsg = errData.error?.message || `HTTP ${res.status}`;
          if (res.status === 429 || /quota|rate limit|RESOURCE_EXHAUSTED/i.test(rawMsg)) {
            const isDaily = /per_day|free_tier_requests|RPD/i.test(rawMsg);
            if (isDaily) {
              entry.usedToday = rpdLimit;
              entry.lastLiveStatus = 'quota_daily';
            } else {
              entry.lastLiveStatus = 'quota_rpm';
            }
            entry.lastErrorMsg = rawMsg.slice(0, 200);
          } else if (res.status === 404 || /not found|not supported/i.test(rawMsg)) {
            entry.lastLiveStatus = 'unavailable';
          }
        } catch (e) {}
      }));
      this.saveQuotaTrackerState();
      this.updateQuotaHeaderBadge();
      this.renderQuotaDashboard();
      this.showToast('✅ Đã cập nhật trạng thái Quota trực tiếp từ Google AI Studio!', 'success');
    } finally {
      if (this.pingAllModelsQuotaBtn) {
        this.pingAllModelsQuotaBtn.disabled = false;
        this.pingAllModelsQuotaBtn.textContent = '🔄 Dò trực tiếp trạng thái từ Google API';
      }
    }
  }

  resetQuotaTrackerCounters() {
    localStorage.removeItem('layouttrans_quota_tracker_v1');
    this.quotaState = this.loadQuotaTrackerState();
    this.saveQuotaTrackerState();
    this.updateQuotaHeaderBadge();
    this.renderQuotaDashboard();
    this.showToast('Đã đặt lại bộ đếm lượt dùng hôm nay (dành cho khi bạn vừa đổi sang API Key mới)!', 'info');
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'warning') icon = '⚠️';

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(30px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }
}

// Instantiate on DOM load
window.addEventListener('DOMContentLoaded', () => {
  window.app = new LayoutTransApp();
});
