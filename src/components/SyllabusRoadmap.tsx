import React, { useState } from 'react';
import { SYLLABUS_WEEKS, WeekData } from '../data/syllabusData';
import { ALL_CHAPTER_SLIDES, ChapterSlides } from '../data/slidesData';
import { LAB_WORKSHEETS, LabWorksheetItem } from '../data/labWorksheetsData';
import { BookOpen, Calendar, Clock, Sparkles, ChevronDown, ChevronUp, Copy, Check, Terminal, FileText, Bot, ShieldAlert, Presentation } from 'lucide-react';

interface SyllabusRoadmapProps {
  onSelectChapter?: (chapter: ChapterSlides) => void;
  onSelectLab?: (lab: LabWorksheetItem) => void;
}

export const SyllabusRoadmap: React.FC<SyllabusRoadmapProps> = ({ onSelectChapter, onSelectLab }) => {
  const [filter, setFilter] = useState<'all' | 'quiz' | 'project' | 'exam'>('all');
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1); // default week 1 open
  const [weekTab, setWeekTab] = useState<{ [key: number]: 'ts' | 'js' }>({});
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const getActiveTab = (weekNum: number): 'ts' | 'js' => {
    return weekTab[weekNum] || 'js'; // default to Modern JavaScript
  };

  const setTabForWeek = (weekNum: number, tab: 'ts' | 'js') => {
    setWeekTab(prev => ({ ...prev, [weekNum]: tab }));
  };

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getChapterForWeek = (weekNum: number): ChapterSlides | undefined => {
    if (weekNum === 1) return ALL_CHAPTER_SLIDES[0];
    if (weekNum === 2 || weekNum === 3) return ALL_CHAPTER_SLIDES[1];
    if (weekNum === 4) return ALL_CHAPTER_SLIDES[2];
    if (weekNum === 5) return ALL_CHAPTER_SLIDES[3];
    if (weekNum === 6 || weekNum === 7 || weekNum === 8) return ALL_CHAPTER_SLIDES[4];
    if (weekNum === 9) return ALL_CHAPTER_SLIDES[5];
    if (weekNum === 10 || weekNum === 11) return ALL_CHAPTER_SLIDES[6];
    if (weekNum === 12 || weekNum === 13) return ALL_CHAPTER_SLIDES[7];
    if (weekNum === 14) return ALL_CHAPTER_SLIDES[8];
    if (weekNum >= 15) return ALL_CHAPTER_SLIDES[9];
    return ALL_CHAPTER_SLIDES[0];
  };

  const getLabForWeek = (weekNum: number): LabWorksheetItem | undefined => {
    if (weekNum === 1) return LAB_WORKSHEETS[0];
    if (weekNum === 2 || weekNum === 3) return LAB_WORKSHEETS[1];
    if (weekNum === 4) return LAB_WORKSHEETS[2];
    if (weekNum === 5) return LAB_WORKSHEETS[3];
    if (weekNum === 6 || weekNum === 7 || weekNum === 8) return LAB_WORKSHEETS[4];
    if (weekNum === 9) return LAB_WORKSHEETS[5];
    if (weekNum === 10 || weekNum === 11) return LAB_WORKSHEETS[6];
    if (weekNum === 12 || weekNum === 13) return LAB_WORKSHEETS[7];
    if (weekNum === 14) return LAB_WORKSHEETS[8];
    if (weekNum >= 15) return LAB_WORKSHEETS[9];
    return LAB_WORKSHEETS[0];
  };

  const filteredWeeks = SYLLABUS_WEEKS.filter(week => {
    if (filter === 'all') return true;
    if (filter === 'quiz') return week.badgeType === 'quiz';
    if (filter === 'project') return week.badgeType === 'project';
    if (filter === 'exam') return week.badgeType === 'exam';
    return true;
  });

  return (
    <section id="syllabus" className="py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-800 border border-brand-200 mb-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>15-Week Interactive Syllabus (มคอ.3)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              แผนการจัดการเรียนรู้รายสัปดาห์ (15 สัปดาห์)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              ทุกสัปดาห์มีทั้งตัวอย่าง <span className="font-semibold text-amber-700">JavaScript</span> และ <span className="font-semibold text-blue-700">TypeScript</span> พร้อมลิงก์สไลด์และใบงานปฏิบัติการ
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 self-start text-xs shadow-sm">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                filter === 'all' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ทั้งหมด (15 สัปดาห์)
            </button>
            <button
              onClick={() => setFilter('quiz')}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                filter === 'quiz' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚡ สอบย่อย (Quizzes)
            </button>
            <button
              onClick={() => setFilter('project')}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                filter === 'project' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🚀 โครงงาน (Milestones)
            </button>
            <button
              onClick={() => setFilter('exam')}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                filter === 'exam' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🎯 สอบกลาง/ปลายภาค
            </button>
          </div>
        </div>

        {/* Weeks Accordion List */}
        <div className="space-y-4">
          {filteredWeeks.map((week) => {
            const isExpanded = expandedWeek === week.week;
            const currentTab = getActiveTab(week.week);
            const chapter = getChapterForWeek(week.week);
            const labItem = getLabForWeek(week.week);

            return (
              <div
                key={week.week}
                className={`rounded-2xl transition-all duration-200 border overflow-hidden ${
                  isExpanded
                    ? 'bg-white border-brand-300 shadow-lg shadow-brand-500/5'
                    : 'bg-white hover:bg-slate-50/80 border-slate-200 shadow-sm'
                }`}
              >
                {/* Week Header Row */}
                <div
                  onClick={() => setExpandedWeek(isExpanded ? null : week.week)}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-start sm:items-center space-x-4">
                    {/* Week Number Box */}
                    <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 font-bold transition ${
                      week.badgeType === 'exam'
                        ? 'bg-rose-100 text-rose-700 border border-rose-200'
                        : week.badgeType === 'quiz'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : week.badgeType === 'project'
                        ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                        : 'bg-brand-50 text-brand-700 border border-brand-200'
                    }`}>
                      <span className="text-[10px] uppercase tracking-tighter">สัปดาห์</span>
                      <span className="text-lg leading-none">{week.week}</span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-slate-500">
                          {week.chapter}
                        </span>
                        {week.badge && (
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            week.badgeType === 'exam'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : week.badgeType === 'quiz'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : week.badgeType === 'project'
                              ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}>
                            {week.badge}
                          </span>
                        )}
                        <div className="flex items-center gap-1">
                          {week.clos.map(clo => (
                            <span key={clo} className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                              {clo}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {week.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 text-xs text-slate-500 shrink-0">
                    {/* View Slides Button */}
                    {chapter && onSelectChapter && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectChapter(chapter);
                        }}
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-200 transition shadow-xs"
                        title="เปิดดูสไลด์การสอนบทนี้"
                      >
                        <Presentation className="w-3.5 h-3.5 text-brand-600" />
                        <span className="hidden sm:inline">ดูสไลด์</span>
                      </button>
                    )}

                    {/* View Lab Worksheet Button */}
                    {labItem && onSelectLab && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectLab(labItem);
                        }}
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition shadow-xs"
                        title="เปิดดูใบงานปฏิบัติการ"
                      >
                        <FileText className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="hidden sm:inline">ใบงานแล็บ {labItem.labNumber}</span>
                      </button>
                    )}

                    <div className="flex items-center space-x-2">
                      <span className="bg-slate-100 px-2.5 py-1 rounded-md font-medium hidden md:inline">
                        ทฤษฎี {week.theoryHours} ชม. / ปฏิบัติ {week.labHours} ชม.
                      </span>
                    </div>
                    <div className={`p-1.5 rounded-lg text-slate-400 hover:text-slate-600 ${isExpanded ? 'bg-slate-100 text-slate-700' : ''}`}>
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Content Details */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-6 pt-2 border-t border-slate-100 space-y-6">
                    {/* Summary & View Actions Banner */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-sm text-slate-700 leading-relaxed min-w-0">
                        <strong className="text-slate-900 block mb-1">📖 ภาพรวมบทเรียน:</strong>
                        {week.summary}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {chapter && onSelectChapter && (
                          <button
                            onClick={() => onSelectChapter(chapter)}
                            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-brand-600 shadow transition"
                          >
                            <Presentation className="w-4 h-4 text-brand-400" />
                            <span>สไลด์ {chapter.totalSlides} หน้า</span>
                          </button>
                        )}
                        {labItem && onSelectLab && (
                          <button
                            onClick={() => onSelectLab(labItem)}
                            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow transition"
                          >
                            <FileText className="w-4 h-4" />
                            <span>เปิดใบงานแล็บ</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Topics Grid */}
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-brand-600" />
                        <span>หัวข้อย่อยในการบรรยายและการฝึกปฏิบัติ</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {week.topics.map((topic, i) => (
                          <div key={i} className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0 mt-1.5"></span>
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Lab & AI Challenge Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Lab Worksheet Card */}
                      <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-900 mb-1.5">
                            <FileText className="w-4 h-4 text-emerald-600" />
                            <span>งานปฏิบัติการแล็บ (Lab Worksheet {labItem?.labNumber})</span>
                          </div>
                          <p className="text-xs text-emerald-950 leading-relaxed mb-3">
                            {week.labWorksheet}
                          </p>
                        </div>
                        {labItem && onSelectLab && (
                          <button
                            onClick={() => onSelectLab(labItem)}
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition self-start"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>เปิดอ่านโจทย์ใบงานที่ {labItem.labNumber} ฉบับเต็ม</span>
                          </button>
                        )}
                      </div>

                      {/* AI Challenge Card */}
                      <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-200/80">
                        <div className="flex items-center space-x-2 text-xs font-bold text-purple-900 mb-1.5">
                          <Bot className="w-4 h-4 text-purple-600" />
                          <span>โจทย์ฝึกร่วมกับ AI (AI Prompt Challenge)</span>
                        </div>
                        <p className="text-xs text-purple-950 leading-relaxed">
                          {week.aiPromptTask}
                        </p>
                      </div>
                    </div>

                    {/* CODE TABS: JavaScript vs TypeScript */}
                    <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-inner">
                      {/* Tabs Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          <Terminal className="w-4 h-4 text-brand-400 shrink-0" />
                          <span className="text-xs font-semibold text-slate-300">ตัวอย่างโค้ดประจำสัปดาห์:</span>
                          <div className="flex flex-wrap items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                            <button
                              onClick={() => setTabForWeek(week.week, 'js')}
                              className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                                currentTab === 'js'
                                  ? 'bg-amber-500 text-slate-950 shadow'
                                  : 'text-slate-400 hover:text-amber-400'
                              }`}
                            >
                              Modern JavaScript ⭐
                            </button>
                            <button
                              onClick={() => setTabForWeek(week.week, 'ts')}
                              className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                                currentTab === 'ts'
                                  ? 'bg-blue-600 text-white shadow'
                                  : 'text-slate-400 hover:text-blue-400'
                              }`}
                            >
                              TypeScript (TS)
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => handleCopy(currentTab === 'js' ? week.jsCode : week.tsCode, `w-${week.week}`)}
                          className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition shrink-0"
                        >
                          {copiedCode === `w-${week.week}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">คัดลอกแล้ว</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>คัดลอก</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Code Content */}
                      <pre className="p-4 text-xs font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                        <code>{currentTab === 'js' ? week.jsCode : week.tsCode}</code>
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
