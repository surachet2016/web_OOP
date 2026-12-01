import React, { useState, useEffect } from 'react';
import { LabWorksheetItem } from '../data/labWorksheetsData';
import { X, Copy, Check, Terminal, FileText, CheckCircle2, Bot, Award, Printer, ArrowLeft, Clock, Sparkles, Maximize2, Minimize2 } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface LabWorksheetModalProps {
  lab: LabWorksheetItem | null;
  onClose: () => void;
}

export const LabWorksheetModal: React.FC<LabWorksheetModalProps> = ({ lab, onClose }) => {
  const [codeTab, setCodeTab] = useState<'ts' | 'js'>('ts');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState<boolean>(false);

  // Keyboard navigation & Esc to close
  useEffect(() => {
    if (!lab) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lab, onClose]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsNativeFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (!lab) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleFullscreen = () => {
    const nextState = !isFullscreen;
    setIsFullscreen(nextState);

    // Also trigger native browser fullscreen if expanding
    if (nextState) {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md overflow-hidden transition-all ${
      isFullscreen ? 'p-0' : 'p-2 sm:p-4 lg:p-6'
    }`}>
      {/* Modal Container */}
      <div className={`w-full bg-white flex flex-col overflow-hidden shadow-2xl transition-all duration-300 ${
        isFullscreen
          ? 'w-full h-full max-w-none max-h-none rounded-none border-none'
          : 'max-w-6xl max-h-[92vh] h-[880px] rounded-2xl border border-slate-300'
      }`}>
        {/* Header Bar */}
        <div className="px-4 sm:px-8 py-3.5 sm:py-4 bg-slate-950 text-white flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
            <span className="font-mono text-xs sm:text-sm font-bold px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 whitespace-nowrap shrink-0">
              ใบงานที่ {lab.labNumber}
            </span>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg lg:text-xl font-extrabold text-white leading-tight break-words">
                {lab.titleTh}
              </h2>
              <p className="text-xs text-slate-400 font-mono break-words">
                บทที่ {lab.chapterNumber} • {lab.week} • ระยะเวลา {lab.durationHours} ชั่วโมงปฏิบัติการ (FMS504)
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <ThemeToggle variant="dark-surface" />
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="พิมพ์ใบงาน (Print / Save as PDF)"
            >
              <Printer className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title={isFullscreen ? "ย่อหน้าต่างกลับ" : "ขยายเต็มจอ (Full Screen)"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" /> : <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-rose-500/20 hover:text-rose-300 transition"
              title="ปิด (Esc)"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 lg:p-12 space-y-8 bg-slate-50 text-slate-800 leading-relaxed">
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Meta & Objectives Card */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>{lab.durationHours} ชั่วโมงปฏิบัติการ ณ ห้องคอมพิวเตอร์ FMS504</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {lab.clos.map((clo) => (
                    <span key={clo} className="text-xs font-mono font-bold px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-lg border border-slate-200">
                      {clo}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>วัตถุประสงค์เชิงพฤติกรรม (Learning Objectives)</span>
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-slate-700 pl-6 list-disc leading-relaxed">
                  {lab.objective.map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Business Scenario Card */}
            <div className="bg-blue-50/80 p-6 sm:p-8 rounded-2xl border border-blue-200 shadow-sm">
              <h3 className="font-extrabold text-blue-900 text-base sm:text-lg mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
                <span>สถานการณ์โจทย์ธุรกิจ (Business Scenario)</span>
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-blue-950 leading-relaxed font-normal">
                {lab.scenario}
              </p>
            </div>

            {/* Instructions Card */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand-600 shrink-0" />
                <span>ขั้นตอนการปฏิบัติการ (Step-by-step Instructions)</span>
              </h3>
              <div className="space-y-3">
                {lab.instructions.map((step, idx) => (
                  <div key={idx} className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-slate-800 leading-relaxed flex items-start gap-3">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-brand-100 text-brand-800 shrink-0 mt-0.5">
                      ขั้นตอนที่ {idx + 1}
                    </span>
                    <span>{step.replace(/^\d+\.\s*/, '')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* STARTER CODE TABS: JS vs TS */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 sm:px-6 py-3.5 bg-slate-900 border-b border-slate-800 gap-3">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-5 h-5 text-brand-400" />
                  <span className="text-sm sm:text-base font-bold text-white">โค้ดเริ่มต้นสำหรับใบงาน (Starter Code):</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex flex-wrap items-center bg-slate-950 p-0.5 rounded-xl border border-slate-800">
                    <button
                      onClick={() => setCodeTab('js')}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition ${
                        codeTab === 'js'
                          ? 'bg-amber-500 text-slate-950 shadow-md'
                          : 'text-slate-400 hover:text-amber-400'
                      }`}
                    >
                      JavaScript (ES6)
                    </button>
                    <button
                      onClick={() => setCodeTab('ts')}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition ${
                        codeTab === 'ts'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-blue-400'
                      }`}
                    >
                      TypeScript (TS) ⭐
                    </button>
                  </div>

                  <button
                    onClick={() => handleCopy(codeTab === 'js' ? lab.starterCodeJs : lab.starterCodeTs, 'starter')}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition shrink-0"
                  >
                    {copiedSection === 'starter' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedSection === 'starter' ? 'คัดลอกแล้ว' : 'คัดลอกโค้ด'}</span>
                  </button>
                </div>
              </div>

              <pre className="p-4 sm:p-6 text-xs sm:text-sm lg:text-base font-mono text-slate-200 whitespace-pre-wrap break-words overflow-y-auto leading-relaxed max-h-[500px]">
                <code>{codeTab === 'js' ? lab.starterCodeJs : lab.starterCodeTs}</code>
              </pre>
            </div>

            {/* VITEST TEST CODE */}
            <div className="rounded-2xl border border-emerald-900/40 bg-slate-950 overflow-hidden shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-slate-900 border-b border-emerald-900/30">
                <div className="flex items-center space-x-2.5 min-w-0">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 shrink-0"></span>
                  <span className="text-sm sm:text-base font-bold text-emerald-300">ชุดทดสอบอัตโนมัติที่ต้องรันให้ผ่าน (Vitest Test Suite):</span>
                </div>
                <button
                  onClick={() => handleCopy(lab.vitestTestCode, 'vitest')}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition shrink-0"
                >
                  {copiedSection === 'vitest' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSection === 'vitest' ? 'คัดลอกแล้ว' : 'คัดลอก Test'}</span>
                </button>
              </div>
              <pre className="p-4 sm:p-6 text-xs sm:text-sm lg:text-base font-mono text-slate-200 whitespace-pre-wrap break-words overflow-y-auto leading-relaxed max-h-[450px]">
                <code>{lab.vitestTestCode}</code>
              </pre>
            </div>

            {/* AI Prompt Challenge */}
            <div className="p-6 sm:p-8 rounded-2xl bg-purple-50/80 border border-purple-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-purple-900 font-extrabold text-base sm:text-lg">
                <Bot className="w-5 h-5 text-purple-600 shrink-0" />
                <span>โจทย์ท้าทายร่วมกับ AI (AI Prompt Challenge & Human Verification)</span>
              </div>
              <p className="text-sm sm:text-base lg:text-lg text-purple-950 leading-relaxed">
                {lab.aiPromptChallenge}
              </p>
              <div className="text-xs sm:text-sm text-purple-800 font-semibold pt-1">
                💡 ข้อบังคับทางจริยธรรม: ต้องนำ Prompt และผลลัพธ์การตรวจสอบโค้ดด้วยตนเอง บันทึกลงในตาราง AI Disclosure Log ในไฟล์ README.md เสมอ
              </div>
            </div>

            {/* Submission Requirements & Rubrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Checklist */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base uppercase tracking-wider mb-4">
                    สิ่งที่ต้องส่งมอบ (Submission Requirements)
                  </h4>
                  <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                    {lab.submissionRequirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Rubrics */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base uppercase tracking-wider mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span>เกณฑ์การให้คะแนน (Rubrics)</span>
                  <span className="text-emerald-700 font-extrabold bg-emerald-50 px-3 py-1 rounded-full text-xs sm:text-sm border border-emerald-200">
                    เต็ม 10 คะแนน
                  </span>
                </h4>
                <div className="space-y-3">
                  {lab.rubrics.map((r, i) => (
                    <div key={i} className="flex items-start justify-between gap-2 text-xs sm:text-sm pb-2.5 border-b border-slate-100 last:border-none">
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 text-sm sm:text-base">{r.criterion}</div>
                        <div className="text-xs sm:text-sm text-slate-500 mt-0.5">{r.description}</div>
                      </div>
                      <span className="font-mono font-extrabold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg ml-3 shrink-0">
                        {r.points} คะแนน
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-100 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs sm:text-sm">
          <span className="text-slate-600 font-medium">
            รายวิชา 07-034-206 คณะวิทยาการจัดการ มหาวิทยาลัยนราธิวาสราชนครินทร์
          </span>
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={toggleFullscreen}
              className="px-3.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold transition flex items-center gap-1.5"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{isFullscreen ? 'ย่อหน้าต่าง' : 'เต็มจอ'}</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition"
            >
              ปิดใบงาน
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
