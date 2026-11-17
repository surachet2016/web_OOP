import React, { useState, useEffect } from 'react';
import { ChapterSlides, SlideItem } from '../data/slidesData';
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2, Copy, Check, Terminal, Lightbulb, Presentation, ArrowLeft, ArrowRight } from 'lucide-react';

interface SlideViewerModalProps {
  chapter: ChapterSlides | null;
  onClose: () => void;
}

export const SlideViewerModal: React.FC<SlideViewerModalProps> = ({ chapter, onClose }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [codeTab, setCodeTab] = useState<'ts' | 'js'>('ts');
  const [copied, setCopied] = useState<boolean>(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);

  // Reset slide index when chapter changes
  useEffect(() => {
    setCurrentSlideIndex(0);
    setCodeTab('ts');
  }, [chapter]);

  // Keyboard navigation
  useEffect(() => {
    if (!chapter) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'PageDown') {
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

  const toggleNativeFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen bg-slate-950 text-white flex flex-col overflow-hidden select-none">
      {/* Top Progress Bar */}
      <div className="w-full bg-slate-800/80 h-1.5 shrink-0">
        <div
          className="bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 h-1.5 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Top Presentation Bar */}
      <header className="h-14 sm:h-16 px-4 sm:px-8 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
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
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs sm:text-sm font-mono font-bold">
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

          <button
            onClick={toggleNativeFullscreen}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition"
            title={isNativeFullscreen ? "ออกจากโหมดเต็มจอเบราว์เซอร์" : "โหมดเต็มจอเบราว์เซอร์ (F11)"}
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
      <main className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-14 py-6 sm:py-8 flex flex-col justify-between bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-7xl w-full mx-auto my-auto">
          {/* Slide Title Header */}
          <div className="mb-6 lg:mb-8 pb-4 border-b border-slate-800/80">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
              {currentSlide.title}
            </h1>
            {currentSlide.subtitle && (
              <p className="text-base sm:text-lg text-brand-400 mt-2 font-medium">
                {currentSlide.subtitle}
              </p>
            )}
          </div>

          {/* Slide Body Content */}
          <div className={`grid gap-8 items-start ${currentSlide.hasCode ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}>
            {/* Bullets List Column */}
            <div className={currentSlide.hasCode ? 'lg:col-span-5 space-y-4' : 'max-w-4xl space-y-4'}>
              {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                <ul className="space-y-4">
                  {currentSlide.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-base sm:text-lg text-slate-200 leading-relaxed">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-400 shrink-0 mt-2.5 shadow-sm shadow-brand-400/50"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Optional Diagram Box */}
              {currentSlide.diagramMermaid && (
                <div className="mt-6 p-5 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs sm:text-sm text-brand-300 whitespace-pre-wrap leading-relaxed shadow-inner">
                  {currentSlide.diagramMermaid}
                </div>
              )}

              {/* Instructor Notes Card if active */}
              {showNotes && currentSlide.instructorNote && (
                <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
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
                  <div className="flex items-center space-x-2">
                    <Terminal className="w-4 h-4 text-brand-400" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-300 hidden sm:inline">โค้ดตัวอย่าง:</span>
                    <div className="flex items-center bg-slate-950 p-0.5 rounded-xl border border-slate-800">
                      <button
                        onClick={() => setCodeTab('js')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          codeTab === 'js'
                            ? 'bg-amber-500 text-slate-950 shadow-md'
                            : 'text-slate-400 hover:text-amber-400'
                        }`}
                      >
                        JavaScript (ES6)
                      </button>
                      <button
                        onClick={() => setCodeTab('ts')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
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
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอกโค้ด'}</span>
                  </button>
                </div>

                {/* Code Body */}
                <pre className="p-5 sm:p-6 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-relaxed max-h-[500px]">
                  <code>{codeTab === 'js' ? currentSlide.jsCode : currentSlide.tsCode}</code>
                </pre>

                {currentSlide.codeExplanation && (
                  <div className="px-5 py-3 bg-slate-900 border-t border-slate-800/80 text-xs sm:text-sm text-slate-400 italic">
                    💡 {currentSlide.codeExplanation}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Fullscreen Presentation Dock */}
      <footer className="h-16 sm:h-20 px-4 sm:px-8 border-t border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
        {/* Prev Slide Button */}
        <button
          onClick={() => setCurrentSlideIndex(prev => Math.max(prev - 1, 0))}
          disabled={currentSlideIndex === 0}
          className={`flex items-center space-x-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            currentSlideIndex === 0
              ? 'opacity-30 cursor-not-allowed bg-slate-900 text-slate-600 border border-slate-800'
              : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 hover:border-slate-600'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:inline">สไลด์ก่อนหน้า (←)</span>
        </button>

        {/* Center: Slide Selector Quick Dots */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto max-w-[60vw] py-2">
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
          className={`flex items-center space-x-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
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
