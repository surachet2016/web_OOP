import React, { useState, useEffect } from 'react';
import { ChapterSlides, SlideItem } from '../data/slidesData';
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2, Copy, Check, Terminal, Lightbulb, ArrowLeft } from 'lucide-react';

interface SlideViewerModalProps {
  chapter: ChapterSlides | null;
  onClose: () => void;
}

const FONT_SCALE_STORAGE_KEY = 'oop-slide-font-scale';
const MIN_FONT_SCALE = 0.8;
const MAX_FONT_SCALE = 1.5;

const clampFontScale = (value: number): number => {
  const clamped = Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, value));
  return Number(clamped.toFixed(1));
};

const renderInlineCode = (text: string): React.ReactNode => {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-2 py-0.5 mx-0.5 rounded-md bg-slate-800/90 text-brand-300 font-mono text-[0.9em] border border-slate-700/80"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

export const SlideViewerModal: React.FC<SlideViewerModalProps> = ({ chapter, onClose }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [codeTab, setCodeTab] = useState<'ts' | 'js'>('ts');
  const [copied, setCopied] = useState<boolean>(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    const saved = window.localStorage.getItem(FONT_SCALE_STORAGE_KEY);
    if (!saved) return 1;
    const parsed = Number.parseFloat(saved);
    return Number.isFinite(parsed) ? clampFontScale(parsed) : 1;
  });

  // Persist font scale preference
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(FONT_SCALE_STORAGE_KEY, String(fontScale));
    }
  }, [fontScale]);

  // Reset slide index when chapter changes
  useEffect(() => {
    setCurrentSlideIndex(0);
    setCodeTab('ts');
  }, [chapter]);

  const toggleNativeFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Keyboard navigation & projector zoom shortcuts
  useEffect(() => {
    if (!chapter) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.code === 'Space' || e.key === 'PageDown') {
        e.preventDefault();
        setCurrentSlideIndex(prev => Math.min(prev + 1, chapter.slides.length - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentSlideIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentSlideIndex(chapter.slides.length - 1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setFontScale(prev => clampFontScale(prev + 0.1));
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setFontScale(prev => clampFontScale(prev - 0.1));
      } else if (e.key === '0') {
        e.preventDefault();
        setFontScale(1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleNativeFullscreen();
      } else if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [chapter, onClose]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsNativeFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (!chapter) return null;

  const currentSlide: SlideItem = chapter.slides[currentSlideIndex] || chapter.slides[0];
  const progressPercent = ((currentSlideIndex + 1) / chapter.slides.length) * 100;

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen bg-slate-950 text-white flex flex-col overflow-hidden">
      {/* Top Progress Bar */}
      <div className="w-full bg-slate-800/80 h-1.5 shrink-0">
        <div
          className="bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 h-1.5 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Top Presentation Bar */}
      <header className="h-12 sm:h-14 px-4 sm:px-6 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0 select-none">
        {/* Left: Chapter & Slide Counter */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <button
            onClick={onClose}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs sm:text-sm font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">ออกจากสไลด์</span>
          </button>

          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-600/30 text-brand-300 border border-brand-500/30 whitespace-nowrap">
              บทที่ {chapter.chapterNumber}
            </span>
            <div className="hidden md:block">
              <h2 className="text-sm font-bold text-white truncate max-w-md lg:max-w-xl">
                {chapter.titleTh}
              </h2>
              <span className="text-[11px] text-slate-400 font-mono">
                {chapter.weekRange}
              </span>
            </div>
          </div>
        </div>

        {/* Center: Slide indicator */}
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1 rounded-xl border border-slate-800 text-xs sm:text-sm font-mono font-bold">
          <span className="text-brand-400">{currentSlideIndex + 1}</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-400">{chapter.slides.length}</span>
        </div>

        {/* Right: Controls & Exit */}
        <div className="flex items-center space-x-2">
          {currentSlide.instructorNote && (
            <button
              onClick={() => setShowNotes(!showNotes)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition border ${
                showNotes
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border-slate-800'
              }`}
              title="คำแนะนำสำหรับผู้สอนและนักศึกษา"
            >
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">ข้อแนะนำ</span>
            </button>
          )}

          {/* Font Scale Zoom Controls */}
          <div className="flex items-center bg-slate-900 rounded-xl border border-slate-800 p-0.5">
            <button
              onClick={() => setFontScale(prev => clampFontScale(prev - 0.1))}
              disabled={fontScale <= MIN_FONT_SCALE}
              className="px-2 py-1 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition"
              title="ลดขนาดตัวอักษร (-)"
            >
              A-
            </button>
            <button
              onClick={() => setFontScale(1)}
              className="px-2 py-1 rounded-lg text-xs font-mono font-bold text-brand-300 hover:text-white hover:bg-slate-800 transition min-w-[3rem] text-center"
              title="รีเซ็ตขนาดตัวอักษรเป็น 100% (กด 0)"
            >
              {Math.round(fontScale * 100)}%
            </button>
            <button
              onClick={() => setFontScale(prev => clampFontScale(prev + 0.1))}
              disabled={fontScale >= MAX_FONT_SCALE}
              className="px-2 py-1 rounded-lg text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition"
              title="เพิ่มขนาดตัวอักษร (+)"
            >
              A+
            </button>
          </div>

          <button
            onClick={toggleNativeFullscreen}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition"
            title={isNativeFullscreen ? "ออกจากโหมดเต็มจอเบราว์เซอร์ (F)" : "โหมดเต็มจอเบราว์เซอร์ (F หรือ F11)"}
          >
            {isNativeFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 hover:bg-rose-600 text-slate-400 hover:text-white border border-slate-800 hover:border-rose-600 transition"
            title="ปิดสไลด์ (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Slide Canvas (Fullscreen Presentation Area) */}
      <main className="flex-1 overflow-y-auto px-5 sm:px-10 lg:px-14 xl:px-16 py-5 sm:py-7 flex flex-col justify-between bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 select-text">
        <div className="w-full max-w-[1800px] mx-auto my-auto">
          {/* Slide Title Header */}
          <div className="mb-6 lg:mb-8 pb-4 border-b border-slate-800/80">
            <h1
              className="font-extrabold text-white tracking-tight leading-tight"
              style={{ fontSize: `calc(clamp(1.85rem, 3.2vw, 3.5rem) * ${fontScale})` }}
            >
              {currentSlide.title}
            </h1>
            {currentSlide.subtitle && (
              <p
                className="text-brand-300 mt-2.5 font-semibold leading-snug"
                style={{ fontSize: `calc(clamp(1.15rem, 1.8vw, 2rem) * ${fontScale})` }}
              >
                {currentSlide.subtitle}
              </p>
            )}
          </div>

          {/* Slide Body Content */}
          <div className={`grid items-start ${currentSlide.hasCode ? 'grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10' : 'grid-cols-1 gap-8'}`}>
            {/* Bullets List Column */}
            <div className={currentSlide.hasCode ? 'lg:col-span-5 space-y-4 lg:space-y-5' : 'w-full max-w-[1560px] space-y-5 lg:space-y-6'}>
              {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                <ul className={currentSlide.hasCode ? 'space-y-4 lg:space-y-5' : 'space-y-5 lg:space-y-6'}>
                  {currentSlide.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 text-slate-100 leading-relaxed"
                      style={{
                        fontSize: currentSlide.hasCode
                          ? `calc(clamp(1.1rem, 1.45vw, 1.7rem) * ${fontScale})`
                          : `calc(clamp(1.25rem, 2.0vw, 2.25rem) * ${fontScale})`
                      }}
                    >
                      <span className="w-3 h-3 lg:w-3.5 lg:h-3.5 rounded-full bg-brand-400 shrink-0 mt-[0.55em] shadow-sm shadow-brand-400/50"></span>
                      <span>{renderInlineCode(bullet)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Optional Diagram Box */}
              {currentSlide.diagramMermaid && (
                <div
                  className="mt-6 p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-brand-200 whitespace-pre-wrap leading-relaxed shadow-inner overflow-x-auto"
                  style={{ fontSize: `calc(clamp(0.9rem, 1.1vw, 1.3rem) * ${fontScale})` }}
                >
                  {currentSlide.diagramMermaid}
                </div>
              )}

              {/* Instructor Notes Card if active */}
              {showNotes && currentSlide.instructorNote && (
                <div
                  className="mt-5 p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-start gap-3.5 leading-relaxed"
                  style={{ fontSize: `calc(clamp(0.95rem, 1.15vw, 1.35rem) * ${fontScale})` }}
                >
                  <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300 block mb-1">💡 คำแนะนำสำหรับผู้สอน:</strong>
                    <span>{currentSlide.instructorNote}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Code Column (If Slide has code) */}
            {currentSlide.hasCode && (
              <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl flex flex-col">
                {/* Code Tabs Header */}
                <div className="flex items-center justify-between px-5 py-3 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center space-x-2.5">
                    <Terminal className="w-4 h-4 text-brand-400" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-300 hidden sm:inline">โค้ดตัวอย่าง:</span>
                    <div className="flex items-center bg-slate-950 p-0.5 rounded-xl border border-slate-800">
                      <button
                        onClick={() => setCodeTab('js')}
                        className={`px-3.5 py-1.5 rounded-lg text-sm sm:text-base font-bold transition ${
                          codeTab === 'js'
                            ? 'bg-amber-500 text-slate-950 shadow-md'
                            : 'text-slate-400 hover:text-amber-400'
                        }`}
                      >
                        JavaScript (ES6)
                      </button>
                      <button
                        onClick={() => setCodeTab('ts')}
                        className={`px-3.5 py-1.5 rounded-lg text-sm sm:text-base font-bold transition ${
                          codeTab === 'ts'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-slate-400 hover:text-blue-400'
                        }`}
                      >
                        TypeScript (TS) ⭐
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(codeTab === 'js' ? (currentSlide.jsCode || '') : (currentSlide.tsCode || ''))}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-medium transition"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอกโค้ด'}</span>
                  </button>
                </div>

                {/* Code Body */}
                <pre
                  className="p-5 sm:p-7 font-mono text-slate-100 overflow-auto leading-relaxed max-h-[65vh]"
                  style={{ fontSize: `calc(clamp(0.95rem, 1.2vw, 1.45rem) * ${fontScale})` }}
                >
                  <code>{codeTab === 'js' ? currentSlide.jsCode : currentSlide.tsCode}</code>
                </pre>

                {currentSlide.codeExplanation && (
                  <div
                    className="px-5 py-3.5 bg-slate-900 border-t border-slate-800/80 text-slate-200 italic leading-relaxed"
                    style={{ fontSize: `calc(clamp(0.95rem, 1.15vw, 1.35rem) * ${fontScale})` }}
                  >
                    💡 {currentSlide.codeExplanation}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Fullscreen Presentation Dock */}
      <footer className="h-14 sm:h-16 px-4 sm:px-6 border-t border-slate-800 bg-slate-950 flex items-center justify-between shrink-0 select-none">
        {/* Prev Slide Button */}
        <button
          onClick={() => setCurrentSlideIndex(prev => Math.max(prev - 1, 0))}
          disabled={currentSlideIndex === 0}
          className={`flex items-center space-x-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
            currentSlideIndex === 0
              ? 'opacity-30 cursor-not-allowed bg-slate-900 text-slate-600 border border-slate-800'
              : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 hover:border-slate-600'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:inline">สไลด์ก่อนหน้า (←)</span>
        </button>

        {/* Center: Slide Selector Quick Dots */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto max-w-[60vw] py-1.5">
          {chapter.slides.map((slide, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`transition-all duration-200 rounded-lg text-xs font-mono font-bold flex items-center justify-center ${
                currentSlideIndex === idx
                  ? 'bg-brand-600 text-white w-8 sm:w-10 h-8 shadow-lg shadow-brand-600/40'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-400 w-7 sm:w-8 h-8 border border-slate-800'
              }`}
              title={`สไลด์ ${idx + 1}: ${slide.title}`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {/* Next Slide Button */}
        <button
          onClick={() => setCurrentSlideIndex(prev => Math.min(prev + 1, chapter.slides.length - 1))}
          disabled={currentSlideIndex === chapter.slides.length - 1}
          className={`flex items-center space-x-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
            currentSlideIndex === chapter.slides.length - 1
              ? 'opacity-30 cursor-not-allowed bg-slate-900 text-slate-600 border border-slate-800'
              : 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-600/30'
          }`}
        >
          <span className="hidden sm:inline">สไลด์ถัดไป (→)</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
};
