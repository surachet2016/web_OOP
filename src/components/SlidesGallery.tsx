import React from 'react';
import { ALL_CHAPTER_SLIDES, ChapterSlides } from '../data/slidesData';
import { Presentation, BookOpen, Layers, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface SlidesGalleryProps {
  onSelectChapter: (chapter: ChapterSlides) => void;
}

export const SlidesGallery: React.FC<SlidesGalleryProps> = ({ onSelectChapter }) => {
  return (
    <section id="slides" className="py-14 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-800 border border-brand-200 mb-2">
            <Presentation className="w-3.5 h-3.5" />
            <span>Interactive Theory Lecture Slides</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            คลังสไลด์การสอนภาคทฤษฎี (ครบทั้ง 10 บทเรียน)
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            คลิกเพื่อเปิดดูสไลด์การสอนแบบ Interactive Presentation เต็มหน้าจอ พร้อมแท็บสลับดูโค้ด <span className="font-semibold text-amber-700">JavaScript</span> และ <span className="font-semibold text-blue-700">TypeScript</span> ได้ทุกสไลด์
          </p>
        </div>

        {/* Chapters Slide Decks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_CHAPTER_SLIDES.map((ch) => (
            <div
              key={ch.chapterId}
              className="bg-white rounded-2xl border border-slate-200 hover:border-brand-400 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badges */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                    บทที่ {ch.chapterNumber}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {ch.weekRange}
                  </span>
                </div>

                {/* Chapter Title */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition mb-1 leading-snug">
                  {ch.titleTh}
                </h3>
                <div className="text-xs font-mono text-slate-500 mb-3">
                  {ch.titleEn}
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                  {ch.description}
                </p>
              </div>

              <div>
                {/* Meta details */}
                <div className="flex items-center justify-between text-xs text-slate-500 py-3 border-t border-slate-100 mb-3">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Layers className="w-4 h-4 text-brand-500" />
                    <span>{ch.totalSlides} สไลด์บรรยาย</span>
                  </span>
                  <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                    JS + TS Code Tabs
                  </span>
                </div>

                {/* Open Slides Button */}
                <button
                  onClick={() => onSelectChapter(ch)}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-brand-600 group-hover:bg-brand-600 shadow-md transition-all duration-200"
                >
                  <Presentation className="w-4 h-4" />
                  <span>เปิดดูสไลด์บรรยาย (View Slides)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
