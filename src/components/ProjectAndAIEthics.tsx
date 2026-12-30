import React, { useState } from 'react';
import { MINI_PROJECT_TOPICS, REFERENCE_PROTOTYPE_PROJECT, ProjectTopic } from '../data/projectTopicsData';
import { ProjectTopicModal } from './ProjectTopicModal';
import { Rocket, ShieldCheck, FileCheck, Copy, Check, AlertTriangle, CheckCircle, XCircle, Users, Sparkles, BookOpen, Layers, Terminal, ArrowRight } from 'lucide-react';

export const ProjectAndAIEthics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'topics' | 'prototype' | 'milestones' | 'ethics'>('topics');
  const [selectedTopic, setSelectedTopic] = useState<ProjectTopic | null>(null);
  const [prototypeCodeLang, setPrototypeCodeLang] = useState<'ts' | 'js'>('js');
  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(0);
  const [copiedLog, setCopiedLog] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const aiLogTemplate = `### ตารางบันทึกการใช้ AI ในการพัฒนาโค้ด (AI Disclosure Log)
**รหัสวิชา:** 07-034-206 การเขียนโปรแกรมเชิงวัตถุ  
**ชื่อ-สกุล นักศึกษา:** [ระบุชื่อ-นามสกุล สมาชิก 1-2 คน]  
**รหัสนักศึกษา:** [ระบุรหัส]  
**ชื่องาน / โครงงาน:** [ระบุชื่อมินิโปรเจกต์]  

| ว/ด/ป | เครื่องมือ AI แชทฟรีที่ใช้ | Prompt / คำสั่งที่ป้อนให้ AI | โค้ดหรือคำแนะนำที่ AI เสนอ | การตรวจสอบและแก้ไขด้วยตนเอง (Human Verification) |
| :---: | :--- | :--- | :--- | :--- |
| 15/01/69 | Google Gemini (Free) | "ช่วยอธิบายวิธีดักค่าที่ไม่ใช่ตัวเลขและเครื่องหมายผิดในฟังก์ชัน calculate ด้วย Modern JavaScript" | เสนอใช้ Guard Clauses และ Array.includes() เช็กเครื่องหมายที่รองรับ | นำมาเขียนใน \`safeCalculator.js\` เพิ่มเช็ก \`!Number.isFinite(a)\` และรัน \`npx vitest run\` ผ่านครบ 4 เคส |
| 22/01/69 | ChatGPT (Free) | "ช่วยเสนอ Edge Cases สำหรับทดสอบคลาส Calculator ที่ใช้ #result ใน Modern JavaScript" | เสนอเคสหารด้วย 0, MOD ด้วย 0 แล้วผลลัพธ์เดิมต้องไม่เปลี่ยน และชื่อเจ้าของเครื่องว่างเปล่า | นำเคสที่ AI เสนอมาเขียนใน \`calculator.test.js\` และทดสอบรันผ่านครบ 7 เคส |

**คำรับรองของนักศึกษา:**  
ข้าพเจ้าขอรับรองว่าได้ตรวจสอบ ทำความเข้าใจ และทดสอบความถูกต้องของโค้ดทุกส่วนด้วยตนเอง และเปิดเผยการใช้ AI ตามความเป็นจริง`;

  const handleCopyLog = () => {
    navigator.clipboard.writeText(aiLogTemplate);
    setCopiedLog(true);
    setTimeout(() => setCopiedLog(false), 2000);
  };

  const handleCopyPrototypeCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const currentModule = REFERENCE_PROTOTYPE_PROJECT.modules[activeModuleIdx] || REFERENCE_PROTOTYPE_PROJECT.modules[0];

  return (
    <section id="project" className="py-14 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 mb-2">
            <Rocket className="w-3.5 h-3.5" />
            <span>Mini-Project & Reference Prototype Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            มินิโปรเจกต์รายวิชา (ทีมละ 1-2 คน) และโครงงานต้นแบบ
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            รวบรวมองค์ความรู้ทุกบทเรียนสู่การสร้างระบบธุรกิจเชิงวัตถุจริง พร้อมคลังหัวข้อโจทย์สำเร็จรูป และโปรเจกต์ต้นแบบอ้างอิง
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab('topics')}
            className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm ${
              activeTab === 'topics'
                ? 'bg-brand-600 text-white shadow-brand-600/30'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>🎯 คลัง 6 หัวข้อโจทย์มินิโปรเจกต์</span>
          </button>

          <button
            onClick={() => setActiveTab('prototype')}
            className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm ${
              activeTab === 'prototype'
                ? 'bg-indigo-600 text-white shadow-indigo-600/30'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>⭐ โครงงานต้นแบบอ้างอิง (Reference Prototype)</span>
          </button>

          <button
            onClick={() => setActiveTab('milestones')}
            className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm ${
              activeTab === 'milestones'
                ? 'bg-purple-600 text-white shadow-purple-600/30'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Rocket className="w-4 h-4" />
            <span>🚀 3 หมุดหมายความก้าวหน้า (Milestones)</span>
          </button>

          <button
            onClick={() => setActiveTab('ethics')}
            className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm ${
              activeTab === 'ethics'
                ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>🤖 จริยธรรม AI & แบบฟอร์ม Log</span>
          </button>
        </div>

        {/* TAB 1: 6 CURATED TOPICS */}
        {activeTab === 'topics' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  เกณฑ์การเลือกหัวข้อ: สมาชิกทีมละ 1 - 2 คน
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  นักศึกษาสามารถเลือก 1 ใน 6 หัวข้อด้านล่างนี้ หรือนำเสนอโจทย์ธุรกิจที่สนใจให้อาจารย์เห็นชอบ โดยต้องมีอย่างน้อย 4–6 คลาส และครอบคลุมเสาหลัก OOP
                </p>
              </div>
              <span className="shrink-0 bg-brand-50 text-brand-800 text-xs font-bold px-3 py-1.5 rounded-xl border border-brand-200">
                ส่งร่างครั้งที่ 1 ในสัปดาห์ที่ 7 (3%)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MINI_PROJECT_TOPICS.map((topic) => (
                <div
                  key={topic.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-brand-400 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {topic.category}
                      </span>
                      <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> 1-2 คน
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition mb-1 leading-snug">
                      {topic.titleTh}
                    </h4>
                    <div className="text-xs font-mono text-slate-500 mb-3">
                      {topic.titleEn}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                      {topic.businessContext}
                    </p>
                  </div>

                  <div>
                    <div className="pt-3 border-t border-slate-100 mb-3">
                      <div className="text-[11px] text-slate-500 font-semibold mb-1">คลาสหลักที่เกี่ยวข้อง:</div>
                      <div className="flex flex-wrap gap-1">
                        {topic.sampleClasses.slice(0, 4).map((c) => (
                          <span key={c} className="text-[10px] font-mono bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded">
                            {c}
                          </span>
                        ))}
                        {topic.sampleClasses.length > 4 && (
                          <span className="text-[10px] text-slate-400 font-mono">+{topic.sampleClasses.length - 4}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedTopic(topic)}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-brand-600 group-hover:bg-brand-600 shadow transition"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>เปิดดูรายละเอียดโจทย์ฉบับเต็ม</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: REFERENCE PROTOTYPE PROJECT */}
        {activeTab === 'prototype' && (
          <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
              <div>
                <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
                  ⭐ โปรเจกต์ต้นแบบตัวอย่างฉบับสมบูรณ์ (Reference Prototype Project)
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {REFERENCE_PROTOTYPE_PROJECT.titleTh}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {REFERENCE_PROTOTYPE_PROJECT.domain} • ใช้เป็นแม่แบบโครงสร้างสถาปัตยกรรมสำหรับมินิโปรเจกต์ของนักศึกษา
                </p>
              </div>

              {/* Language Switcher */}
              <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 self-start lg:self-center">
                <button
                  onClick={() => setPrototypeCodeLang('js')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    prototypeCodeLang === 'js' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Modern JavaScript ⭐
                </button>
                <button
                  onClick={() => setPrototypeCodeLang('ts')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    prototypeCodeLang === 'ts' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  TypeScript (TS)
                </button>
              </div>
            </div>

            {/* Architecture Mermaid Diagram */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-400" />
                <span>แผนภาพสถาปัตยกรรม UML Class Diagram ของโปรเจกต์ต้นแบบ:</span>
              </h4>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 font-mono text-xs text-brand-300 whitespace-pre-wrap break-words leading-relaxed">
                {REFERENCE_PROTOTYPE_PROJECT.mermaidDiagram}
              </div>
            </div>

            {/* Module File Tabs */}
            <div>
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-800 mb-4">
                {REFERENCE_PROTOTYPE_PROJECT.modules.map((mod, idx) => (
                  <button
                    key={mod.fileName}
                    onClick={() => setActiveModuleIdx(idx)}
                    className={`font-mono text-xs px-3 sm:px-3.5 py-2 rounded-xl transition ${
                      activeModuleIdx === idx
                        ? 'bg-brand-600 text-white font-bold shadow'
                        : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    📄 {mod.fileName}
                  </button>
                ))}
              </div>

              {/* Active Module Code Viewer */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-inner">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-slate-850 border-b border-slate-800">
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-brand-400 block break-words">{currentModule.fileName}</span>
                    <span className="text-xs text-slate-400">{currentModule.role}</span>
                  </div>

                  <button
                    onClick={() => handleCopyPrototypeCode(prototypeCodeLang === 'js' ? currentModule.jsCode : currentModule.tsCode)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition shrink-0"
                  >
                    {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedCode ? 'คัดลอกสำเร็จ!' : 'คัดลอกโมดูลนี้'}</span>
                  </button>
                </div>

                <div className="px-4 sm:px-5 py-2.5 bg-slate-900/60 border-b border-slate-800 text-xs text-slate-300 italic">
                  💡 {currentModule.explanation}
                </div>

                <pre className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed max-h-96 overflow-y-auto">
                  <code>{prototypeCodeLang === 'js' ? currentModule.jsCode : currentModule.tsCode}</code>
                </pre>
              </div>
            </div>

            {/* Vitest Suite for Prototype */}
            <div className="rounded-2xl border border-emerald-900/40 bg-slate-900 overflow-hidden shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-slate-850 border-b border-emerald-900/30">
                <div className="flex items-center space-x-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                  <span className="text-xs sm:text-sm font-bold text-emerald-300">ชุดทดสอบ Vitest ของระบบต้นแบบ (รันผ่าน 100%):</span>
                </div>
                <button
                  onClick={() => handleCopyPrototypeCode(REFERENCE_PROTOTYPE_PROJECT.vitestCode)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition shrink-0"
                >
                  <Copy className="w-4 h-4" />
                  <span>คัดลอก Test Suite</span>
                </button>
              </div>
              <pre className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed max-h-80 overflow-y-auto">
                <code>{REFERENCE_PROTOTYPE_PROJECT.vitestCode}</code>
              </pre>
            </div>
          </div>
        )}

        {/* TAB 3: 3 MILESTONES */}
        {activeTab === 'milestones' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-indigo-600" />
              <span>3 หมุดหมายความก้าวหน้าโครงงาน (Project Milestones - รวม 10%)</span>
            </h3>
            <p className="text-xs text-slate-500">
              นักศึกษาจับคู่ 1-2 คน ทำงานร่วมกันตามกำหนดเวลาเพื่อความต่อเนื่องและป้องกันการเร่งทำก่อนสอบ
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Milestone 1 */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                      สัปดาห์ที่ 7
                    </span>
                    <span className="font-bold text-indigo-600 text-sm">3%</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base mb-1">
                    1. แบบร่างโครงงาน & แผนภาพคลาส
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    กำหนด Problem Domain ออกแบบ Class Diagram แสดง Properties, Methods และ Access Modifiers อย่างน้อย 4 คลาส
                  </p>
                </div>
                <div className="text-[11px] text-slate-500 border-t border-slate-200 pt-2 font-medium">
                  สิ่งที่ส่ง: เอกสารสเปก + แผนภาพคลาส (Mermaid / Draw.io)
                </div>
              </div>

              {/* Milestone 2 */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      สัปดาห์ที่ 13
                    </span>
                    <span className="font-bold text-blue-600 text-sm">3%</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base mb-1">
                    2. โค้ดคลาสหลัก & ชุดทดสอบ Vitest
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    พัฒนาคลาสด้วย Modern JavaScript เป็นหลัก (หรือต่อยอดด้วย TypeScript) บังคับใช้ Encapsulation, Inheritance, Polymorphism พร้อมเขียน Unit Test ตรวจสอบ Logic ทางธุรกิจผ่านครบถ้วน
                  </p>
                </div>
                <div className="text-[11px] text-slate-500 border-t border-slate-200 pt-2 font-medium">
                  สิ่งที่ส่ง: ลิงก์ GitHub Repository + รายงานผล Vitest
                </div>
              </div>

              {/* Milestone 3 */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      สัปดาห์ที่ 15
                    </span>
                    <span className="font-bold text-emerald-600 text-sm">4%</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-base mb-1">
                    3. บูรณาการระบบ & AI Disclosure Log
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    เชื่อมต่อ UI หรือ Console Dashboard ที่สมบูรณ์ ดำเนินการ Peer Review, จัดทำคู่มือ README.md, และแนบตารางบันทึกการใช้ AI
                  </p>
                </div>
                <div className="text-[11px] text-slate-500 border-t border-slate-200 pt-2 font-medium">
                  สิ่งที่ส่ง: นำเสนอในห้องแล็บ + AI Disclosure Log
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AI ETHICS & LOG */}
        {activeTab === 'ethics' && (
          <div className="space-y-6">
            {/* 5-Step Free Chat AI Workflow */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                <span>กระบวนการทำงานร่วมกับ AI แชทฟรี 5 ขั้นตอน (0 บาท — เน้น Modern JavaScript)</span>
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                ไม่ต้องสมัครแพ็กเกจเสียเงิน ใช้เว็บ AI แชทฟรี (Gemini, ChatGPT, Claude, DeepSeek, Copilot) ควบคู่กับ VS Code และ Vitest ตามขั้นตอนนี้
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-mono font-bold text-amber-700 block mb-1">ขั้นที่ 1</span>
                  <strong className="text-slate-900 block mb-0.5">ลองเขียนเองก่อน</strong>
                  <span className="text-slate-600">อ่านโจทย์และเขียนโค้ด Modern JavaScript ใน VS Code ด้วยตัวเองก่อนเสมอ</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-mono font-bold text-blue-700 block mb-1">ขั้นที่ 2</span>
                  <strong className="text-slate-900 block mb-0.5">รันดูผลและ Error</strong>
                  <span className="text-slate-600">รัน <code className="font-mono">node file.js</code> หรือ <code className="font-mono">npx vitest run</code> เพื่อหาจุดที่ยังไม่ผ่าน</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-mono font-bold text-purple-700 block mb-1">ขั้นที่ 3</span>
                  <strong className="text-slate-900 block mb-0.5">ถามในเว็บแชทฟรี</strong>
                  <span className="text-slate-600">คัดลอกเฉพาะฟังก์ชันที่ติด + ข้อความ Error พร้อม Prompt จากใบงานไปถาม</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-mono font-bold text-indigo-700 block mb-1">ขั้นที่ 4</span>
                  <strong className="text-slate-900 block mb-0.5">อ่านและแก้ไขเอง</strong>
                  <span className="text-slate-600">ทำความเข้าใจคำอธิบายแล้วพิมพ์แก้เองใน VS Code ไม่คัดลอกส่งแบบไม่อ่าน</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-mono font-bold text-emerald-700 block mb-1">ขั้นที่ 5</span>
                  <strong className="text-slate-900 block mb-0.5">รัน Test + ลง Log</strong>
                  <span className="text-slate-600">รัน Vitest จนสีเขียว 100% และบันทึกการถาม AI ลง <code className="font-mono">README.md</code></span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Rules / Policy */}
              <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>แนวทางการใช้ AI อย่างถูกต้อง (Traffic Light Policy)</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  ส่งเสริมการใช้งานอย่างชาญฉลาด ตรวจสอบได้ และไม่ละเมิดจริยธรรม
                </p>

                <div className="space-y-3 text-xs">
                  {/* Green Zone */}
                  <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <div className="flex items-center space-x-2 text-emerald-900 font-bold mb-1">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>โซนสีเขียว (อนุญาตและแนะนำ):</span>
                    </div>
                    <ul className="text-emerald-950 space-y-1 list-disc list-inside">
                      <li>ให้ AI ช่วยอธิบาย Error Message หรือแนวคิดเชิงนามธรรม</li>
                      <li>ขอให้ AI ช่วยแนะนำ Edge Cases เพื่อนำมาเขียน Unit Test</li>
                      <li>ขอแนวทาง Refactoring ปรับปรุงโค้ดให้อ่านง่ายขึ้น</li>
                    </ul>
                  </div>

                  {/* Yellow Zone */}
                  <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
                    <div className="flex items-center space-x-2 text-amber-900 font-bold mb-1">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>โซนสีเหลือง (ต้องตรวจสอบและเปิดเผย):</span>
                    </div>
                    <ul className="text-amber-950 space-y-1 list-disc list-inside">
                      <li>ให้ AI ช่วย Generate โค้ดส่วนประกอบย่อย <strong>ต้องตรวจสอบและทดสอบด้วยตนเองทุกครั้ง</strong></li>
                      <li>ต้องบันทึก Prompt และผลลัพธ์ลงใน AI Disclosure Log เสมอ</li>
                    </ul>
                  </div>

                  {/* Red Zone */}
                  <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200">
                    <div className="flex items-center space-x-2 text-rose-900 font-bold mb-1">
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>โซนสีแดง (ห้ามเด็ดขาด - ผิดวินัยร้ายแรง):</span>
                    </div>
                    <ul className="text-rose-950 space-y-1 list-disc list-inside">
                      <li><strong>ห้ามใช้ AI ในการสอบกลางภาค สอบปลายภาค และ Quiz 1-3</strong></li>
                      <li>ห้ามคัดลอกโค้ดจาก AI มาส่งโดยไม่อ่านและไม่เข้าใจการทำงาน</li>
                      <li>ห้ามนำข้อมูลลับหรือข้อมูลส่วนบุคคลใส่ลงในระบบ AI สาธารณะ</li>
                    </ul>
                  </div>
                </div>

                {/* Good vs Bad Human Verification */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <div className="font-bold text-emerald-900 mb-1">✅ ตัวอย่างการบันทึกที่ดี</div>
                    <p className="text-emerald-950 leading-relaxed">
                      "พบว่าโค้ดที่ AI เสนอลืมเช็ก b === 0 ทำให้ได้ Infinity จึงเพิ่ม if-throw Error และรัน Vitest ข้อ 6–7 ผ่านแล้ว"
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200">
                    <div className="font-bold text-rose-900 mb-1">❌ ตัวอย่างการบันทึกที่ไม่ควรเขียน</div>
                    <p className="text-rose-950 leading-relaxed">
                      "ก๊อปมาวางแล้วรันได้" (ไม่ระบุว่าเช็กอะไรบ้าง ไม่แสดงความเข้าใจโค้ดของตนเอง)
                    </p>
                  </div>
                </div>
              </div>

              {/* AI Disclosure Log Template Box */}
              <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-2 min-w-0">
                    <FileCheck className="w-5 h-5 text-brand-400 shrink-0" />
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-white">แบบฟอร์ม AI Disclosure Log</h4>
                      <span className="text-[11px] text-slate-400">เทมเพลตสำหรับแนบในใบงานและโครงงาน (Modern JS)</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyLog}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white transition shadow shrink-0"
                  >
                    {copiedLog ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLog ? 'คัดลอกสำเร็จ!' : 'คัดลอก Template'}</span>
                  </button>
                </div>

                <div className="mt-4">
                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-wrap break-words max-h-72 overflow-y-auto leading-relaxed">
                    <code>{aiLogTemplate}</code>
                  </pre>
                </div>

                <p className="mt-3 text-[11px] text-slate-400">
                  💡 <strong>คำแนะนำ:</strong> ให้นักศึกษาคัดลอกเทมเพลตด้านบนไปวางไว้ที่ท้ายไฟล์ `README.md` ของโปรเจกต์ หรือนำแถวตัวอย่างจากแต่ละใบงานไปปรับใช้ตามจริง
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Topic Details Modal */}
        <ProjectTopicModal
          topic={selectedTopic}
          onClose={() => setSelectedTopic(null)}
        />
      </div>
    </section>
  );
};
