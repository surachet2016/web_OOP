import React, { useState, useEffect } from 'react';
import { LabWorksheetItem } from '../data/labWorksheetsData';
import { LAB_GUIDES, FreeAiPromptItem } from '../data/labGuidesData';
import {
  X,
  Copy,
  Check,
  Terminal,
  FileText,
  CheckCircle2,
  Bot,
  Printer,
  Clock,
  Sparkles,
  Maximize2,
  Minimize2,
  FolderTree,
  AlertCircle,
  MessageSquare,
  Bug,
  FlaskConical,
  RotateCcw,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface LabWorksheetModalProps {
  lab: LabWorksheetItem | null;
  onClose: () => void;
}

const CHECKLIST_STORAGE_KEY = 'oop-web-lab-checklist-v1';

export const LabWorksheetModal: React.FC<LabWorksheetModalProps> = ({ lab, onClose }) => {
  const [codeTab, setCodeTab] = useState<'ts' | 'js'>('js');
  const [aiPromptTab, setAiPromptTab] = useState<FreeAiPromptItem['role']>('tutor');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Reset tabs cleanly when switching labs
  useEffect(() => {
    if (lab) {
      setCodeTab('js');
      setAiPromptTab('tutor');
    }
  }, [lab?.labNumber]);

  // Persist checklist progress
  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage errors (e.g., private browsing quota)
    }
  }, [completedSteps]);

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

  // Sync fullscreen state when exited via browser UI
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (!lab) return null;

  const guide = LAB_GUIDES[lab.labNumber];
  const totalSteps = lab.instructions.length;
  const doneCount = lab.instructions.reduce(
    (count, _, idx) => count + (completedSteps[`${lab.labNumber}-${idx}`] ? 1 : 0),
    0
  );
  const progressPercent = totalSteps > 0 ? Math.round((doneCount / totalSteps) * 100) : 0;
  const activePrompt =
    guide?.freeAiPrompts.find((p) => p.role === aiPromptTab) || guide?.freeAiPrompts[0];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const toggleStep = (idx: number) => {
    const key = `${lab.labNumber}-${idx}`;
    setCompletedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resetLabChecklist = () => {
    setCompletedSteps((prev) => {
      const next = { ...prev };
      lab.instructions.forEach((_, idx) => {
        delete next[`${lab.labNumber}-${idx}`];
      });
      return next;
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleFullscreen = () => {
    const nextState = !isFullscreen;
    setIsFullscreen(nextState);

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
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md overflow-hidden transition-all ${
        isFullscreen ? 'p-0' : 'p-2 sm:p-4 lg:p-6'
      }`}
    >
      {/* Modal Container */}
      <div
        className={`w-full bg-white flex flex-col overflow-hidden shadow-2xl transition-all duration-300 ${
          isFullscreen
            ? 'w-full h-full max-w-none max-h-none rounded-none border-none'
            : 'max-w-6xl max-h-[92vh] h-[880px] rounded-2xl border border-slate-300'
        }`}
      >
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
                บทที่ {lab.chapterNumber} • {lab.week} • ระยะเวลา {lab.durationHours} ชั่วโมงปฏิบัติการ (FMS504) • JS (ES6+) หลัก
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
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
              title={isFullscreen ? 'ย่อหน้าต่างกลับ' : 'ขยายเต็มจอ (Full Screen)'}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
              ) : (
                <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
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
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-10 space-y-7 bg-slate-50 text-slate-800 leading-relaxed">
          <div className="max-w-5xl mx-auto space-y-7">
            {/* Meta & Objectives Card */}
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{lab.durationHours} ชั่วโมงปฏิบัติการ ณ ห้องคอมพิวเตอร์ FMS504</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  <span>⭐ JavaScript (ES6+) หลัก • TS ต่อยอด</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-800 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                  <span>💬 รองรับ AI แชทฟรี 0 บาท</span>
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {lab.clos.map((clo) => (
                    <span
                      key={clo}
                      className="text-xs font-mono font-bold px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-lg border border-slate-200"
                    >
                      {clo}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-4 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed">
                <strong>หมายเหตุ:</strong> เนื้อหาในใบงานใช้ Vanilla JavaScript (ES6+ / Modern JS) บน Node.js โดยตรง ยังไม่ใช้ React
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
            <div className="bg-blue-50/80 p-5 sm:p-7 rounded-2xl border border-blue-200 shadow-sm">
              <h3 className="font-extrabold text-blue-900 text-base sm:text-lg mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
                <span>สถานการณ์โจทย์ธุรกิจ (Business Scenario)</span>
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-blue-950 leading-relaxed font-normal">
                {lab.scenario}
              </p>
            </div>

            {/* Project Setup & File Structure Card */}
            {guide && (
              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                    <FolderTree className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>โครงสร้างไฟล์และคำสั่งเตรียมโปรเจกต์ ({guide.folderName})</span>
                  </h3>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    JavaScript (ES6+) หลัก • TS ต่อยอดภายหลัง
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* File Structure Tree */}
                  <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950 overflow-hidden flex flex-col">
                    <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-bold text-slate-300 flex items-center justify-between gap-2">
                      <span>📁 โครงสร้างไฟล์ที่ต้องสร้าง</span>
                      <span className="font-mono text-amber-300">{guide.folderName}/</span>
                    </div>
                    <pre className="p-4 text-xs sm:text-sm font-mono text-emerald-300 whitespace-pre-wrap break-words leading-relaxed flex-1">
                      <code>{guide.fileStructure}</code>
                    </pre>
                  </div>

                  {/* Copyable Terminal Commands */}
                  <div className="min-w-0 space-y-2.5">
                    {guide.setupCommands.map((item, i) => {
                      const copyId = `cmd-${lab.labNumber}-${i}`;
                      return (
                        <div
                          key={copyId}
                          className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-white"
                        >
                          <div className="text-[11px] sm:text-xs text-slate-400 mb-1">
                            {item.label}
                          </div>
                          <div className="flex items-center justify-between gap-2 font-mono text-xs sm:text-sm text-amber-300">
                            <code className="break-all min-w-0">{item.command}</code>
                            <button
                              type="button"
                              onClick={() => handleCopy(item.command, copyId)}
                              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-sans font-semibold transition shrink-0"
                              title="คัดลอกคำสั่ง"
                            >
                              {copiedSection === copyId ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>แล้ว</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>คัดลอก</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Interactive Guided Step-by-Step Checklist */}
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-brand-600 shrink-0" />
                  <span>คู่มือทำใบงานทีละขั้นแบบละเอียด (Interactive Checklist)</span>
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    ทำแล้ว {doneCount} / {totalSteps} ขั้นตอน ({progressPercent}%)
                  </span>
                  {doneCount > 0 && (
                    <button
                      type="button"
                      onClick={resetLabChecklist}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>ล้างเช็ก</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="space-y-3">
                {lab.instructions.map((step, idx) => {
                  const isChecked = !!completedSteps[`${lab.labNumber}-${idx}`];
                  const tip = guide?.stepTips[idx];
                  return (
                    <label
                      key={idx}
                      className={`p-3.5 sm:p-4 rounded-xl border transition cursor-pointer flex items-start gap-3 ${
                        isChecked
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-slate-50 border-slate-200 hover:border-brand-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleStep(idx)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-start gap-2 text-sm sm:text-base leading-relaxed">
                          <span
                            className={`font-mono text-xs font-bold px-2 py-0.5 rounded shrink-0 mt-0.5 ${
                              isChecked
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-brand-100 text-brand-800'
                            }`}
                          >
                            ขั้นตอนที่ {idx + 1}
                          </span>
                          <span
                            className={`font-medium break-words ${
                              isChecked ? 'line-through text-slate-500' : 'text-slate-900'
                            }`}
                          >
                            {step.replace(/^\d+\.\s*/, '')}
                          </span>
                        </div>
                        {tip && (
                          <div className="text-xs sm:text-sm text-slate-600 bg-white/80 px-3 py-2 rounded-lg border border-slate-200/80 leading-relaxed">
                            <span className="font-bold text-amber-700">💡 คำแนะนำละเอียด:</span>{' '}
                            {tip}
                          </div>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Expected Output Terminal Box */}
              {guide && (
                <div className="rounded-xl border border-emerald-900/40 bg-slate-950 overflow-hidden mt-4">
                  <div className="px-4 py-2.5 bg-slate-900 border-b border-emerald-900/30 text-xs sm:text-sm font-bold text-emerald-300 flex items-center gap-2">
                    <Terminal className="w-4 h-4 shrink-0" />
                    <span>ตัวอย่างผลลัพธ์เมื่อรันถูกต้อง (node &amp; npx vitest run):</span>
                  </div>
                  <pre className="p-4 text-xs sm:text-sm font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                    <code>{guide.expectedOutput}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* STARTER CODE TABS: JS vs TS */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 sm:px-6 py-3.5 bg-slate-900 border-b border-slate-800 gap-3">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-5 h-5 text-brand-400 shrink-0" />
                  <span className="text-sm sm:text-base font-bold text-white">
                    โค้ดเริ่มต้นสำหรับใบงาน (Starter Code):
                  </span>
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
                      JavaScript (ES6+) ⭐ (ภาษาหลัก)
                    </button>
                    <button
                      onClick={() => setCodeTab('ts')}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition ${
                        codeTab === 'ts'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-blue-400'
                      }`}
                    >
                      TypeScript (ต่อยอด)
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      handleCopy(codeTab === 'js' ? lab.starterCodeJs : lab.starterCodeTs, 'starter')
                    }
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition shrink-0"
                  >
                    {copiedSection === 'starter' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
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
                  <span className="w-3 h-3 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-sm sm:text-base font-bold text-emerald-300">
                    ชุดทดสอบอัตโนมัติที่ต้องรันให้ผ่าน (Vitest Test Suite):
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(lab.vitestTestCode, 'vitest')}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition shrink-0"
                >
                  {copiedSection === 'vitest' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copiedSection === 'vitest' ? 'คัดลอกแล้ว' : 'คัดลอก Test'}</span>
                </button>
              </div>
              <pre className="p-4 sm:p-6 text-xs sm:text-sm lg:text-base font-mono text-slate-200 whitespace-pre-wrap break-words overflow-y-auto leading-relaxed max-h-[450px]">
                <code>{lab.vitestTestCode}</code>
              </pre>
            </div>

            {/* Common Errors & Troubleshooting Card */}
            {guide && (
              <div className="bg-amber-50/70 p-5 sm:p-7 rounded-2xl border border-amber-200 shadow-sm space-y-4">
                <h3 className="font-extrabold text-amber-900 text-base sm:text-lg flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>วิธีแก้ปัญหาที่พบบ่อย (JS ES6+ Troubleshooting)</span>
                </h3>
                <div className="space-y-3">
                  {guide.troubleshooting.map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white border border-amber-200/80 space-y-1.5"
                    >
                      <div className="font-mono text-xs sm:text-sm font-bold text-rose-700 break-words">
                        ❌ {item.problem}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <span className="font-bold text-emerald-700">✅ วิธีแก้:</span>{' '}
                        {item.solution}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Free Chat AI Prompt Pack (0 Baht) */}
            <div className="p-5 sm:p-7 rounded-2xl bg-purple-50/80 border border-purple-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2 text-purple-900 font-extrabold text-base sm:text-lg">
                  <Bot className="w-5 h-5 text-purple-600 shrink-0" />
                  <span>คู่มือถาม AI แชทฟรี 0 บาท ประจำใบงาน (Free Chat AI Prompt Pack)</span>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white text-purple-800 border border-purple-200">
                  Gemini / ChatGPT / Claude / DeepSeek ฟรีบนเว็บ
                </span>
              </div>

              {/* 4-Step Free Chat Workflow */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs font-semibold text-purple-900">
                <div className="px-3 py-2 rounded-xl bg-white border border-purple-200/80">
                  1. คัดลอก Prompt ด้านล่าง
                </div>
                <div className="px-3 py-2 rounded-xl bg-white border border-purple-200/80">
                  2. วางในเว็บ AI แชทฟรี
                </div>
                <div className="px-3 py-2 rounded-xl bg-white border border-purple-200/80">
                  3. อ่านทำความเข้าใจแล้วแก้เอง
                </div>
                <div className="px-3 py-2 rounded-xl bg-white border border-purple-200/80">
                  4. รัน Vitest + บันทึก AI Log
                </div>
              </div>

              {/* 3 Interactive Prompt Tabs */}
              {guide && activePrompt && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAiPromptTab('tutor')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                        aiPromptTab === 'tutor'
                          ? 'bg-purple-600 text-white shadow'
                          : 'bg-white text-purple-900 border border-purple-200 hover:bg-purple-100'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>โหมดติวเตอร์ (ไม่ขอเฉลย)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAiPromptTab('debug')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                        aiPromptTab === 'debug'
                          ? 'bg-rose-600 text-white shadow'
                          : 'bg-white text-rose-800 border border-rose-200 hover:bg-rose-50'
                      }`}
                    >
                      <Bug className="w-4 h-4 shrink-0" />
                      <span>โหมดช่วยอ่าน Error</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAiPromptTab('challenge')}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                        aiPromptTab === 'challenge'
                          ? 'bg-indigo-600 text-white shadow'
                          : 'bg-white text-indigo-800 border border-indigo-200 hover:bg-indigo-50'
                      }`}
                    >
                      <FlaskConical className="w-4 h-4 shrink-0" />
                      <span>โหมดโจทย์ท้าทายใบงาน</span>
                    </button>
                  </div>

                  {/* Active Prompt Box */}
                  <div className="bg-white rounded-xl border border-purple-200 overflow-hidden">
                    <div className="px-4 py-3 border-b border-purple-100 flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-bold text-sm sm:text-base text-slate-900">
                          {activePrompt.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          ใช้เมื่อ: {activePrompt.whenToUse}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(activePrompt.promptText, `prompt-${lab.labNumber}-${activePrompt.role}`)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold transition shrink-0"
                      >
                        {copiedSection === `prompt-${lab.labNumber}-${activePrompt.role}` ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-300" />
                            <span>คัดลอก Prompt แล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>คัดลอก Prompt</span>
                          </>
                        )}
                      </button>
                    </div>

                    {aiPromptTab === 'challenge' && (
                      <div className="px-4 py-2.5 bg-indigo-50/70 border-b border-indigo-100 text-xs sm:text-sm text-indigo-950 leading-relaxed">
                        <strong>🎯 โจทย์ท้าทายประจำใบงาน:</strong> {lab.aiPromptChallenge}
                      </div>
                    )}

                    <pre className="p-4 text-xs sm:text-sm font-mono bg-slate-950 text-slate-100 whitespace-pre-wrap break-words leading-relaxed">
                      <code>{activePrompt.promptText}</code>
                    </pre>

                    <div className="px-4 py-2.5 bg-emerald-50/70 border-t border-emerald-200 text-xs sm:text-sm text-emerald-950">
                      <strong>✅ สิ่งที่ต้องตรวจด้วยตนเอง (Human Verification):</strong>{' '}
                      {activePrompt.verifyTip}
                    </div>
                  </div>

                  {/* Sample AI Disclosure Log Row */}
                  <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-200">
                        📝 ตัวอย่างแถวบันทึก AI Disclosure Log ประจำใบงานนี้ (นำไปวางใน README.md)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(guide.sampleAiLogRow, `ailog-${lab.labNumber}`)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition shrink-0"
                      >
                        {copiedSection === `ailog-${lab.labNumber}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>คัดลอกแล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>คัดลอกแถวตัวอย่าง</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-3.5 text-xs font-mono text-amber-200 whitespace-pre-wrap break-words leading-relaxed">
                      <code>{guide.sampleAiLogRow}</code>
                    </pre>
                  </div>
                </div>
              )}

              <div className="text-xs sm:text-sm text-purple-800 font-semibold pt-1">
                💡 ข้อบังคับทางจริยธรรม: ห้ามใช้ AI ในการสอบ Quiz 1–3, สอบกลางภาค และสอบปลายภาค • การทำใบงานอนุญาตให้ใช้ AI แชทฟรีเป็นผู้ช่วยอธิบายและต้องบันทึกความจริงลงในตาราง AI Disclosure Log เสมอ
              </div>
            </div>

            {/* Submission Requirements & Rubrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Checklist */}
              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base uppercase tracking-wider mb-4">
                    สิ่งที่ต้องส่งมอบ (Submission Requirements)
                  </h4>
                  <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                    {lab.submissionRequirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="break-words min-w-0">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Rubrics */}
              <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base uppercase tracking-wider mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span>เกณฑ์การให้คะแนน (Rubrics)</span>
                  <span className="text-emerald-700 font-extrabold bg-emerald-50 px-3 py-1 rounded-full text-xs sm:text-sm border border-emerald-200">
                    เต็ม 10 คะแนน
                  </span>
                </h4>
                <div className="space-y-3">
                  {lab.rubrics.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 text-xs sm:text-sm pb-2.5 border-b border-slate-100 last:border-none"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 text-sm sm:text-base">
                          {r.criterion}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-500 mt-0.5">
                          {r.description}
                        </div>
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
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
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
