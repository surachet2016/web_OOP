import React from 'react';
import { ProjectTopic } from '../data/projectTopicsData';
import { X, CheckCircle2, ShieldCheck, Layers, Award, Users, BookOpen, Terminal, Sparkles, Printer } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface ProjectTopicModalProps {
  topic: ProjectTopic | null;
  onClose: () => void;
}

export const ProjectTopicModal: React.FC<ProjectTopicModalProps> = ({ topic, onClose }) => {
  if (!topic) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-2 sm:p-4 lg:p-6 overflow-hidden">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[92vh] h-[850px] overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 bg-slate-950 text-white flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0">
              โจทย์มินิโปรเจกต์
            </span>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-bold text-white leading-tight break-words">
                {topic.titleTh}
              </h2>
              <p className="text-xs text-slate-400 font-mono break-words">
                {topic.titleEn} • หมวด: {topic.category}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <ThemeToggle variant="dark-surface" />
            <button
              onClick={() => window.print()}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="พิมพ์โจทย์"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-rose-500/20 hover:text-rose-300 transition"
              title="ปิด (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 bg-slate-50 text-slate-800 text-sm leading-relaxed break-words">
          {/* Team Size & Category Banner */}
          <div className="p-4 rounded-xl bg-indigo-50/80 border border-indigo-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-indigo-900 font-bold">
              <Users className="w-4 h-4 text-indigo-600" />
              <span>ขนาดทีม: 1 - 2 คนต่อกลุ่ม</span>
            </div>
            <div className="bg-white px-3 py-1 rounded-lg border border-indigo-200 font-semibold text-indigo-800">
              หมวดหมู่งาน: {topic.category}
            </div>
          </div>

          {/* Business Context */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-600" />
              <span>บริบทปัญหาทางธุรกิจ (Business Problem Context)</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {topic.businessContext}
            </p>
          </div>

          {/* Core Requirements */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>ข้อกำหนดความต้องการของระบบ (System Requirements)</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {topic.coreRequirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2"></span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* OOP 4 Pillars Mapping Checklist */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-600" />
              <span>จุดที่ต้องประยุกต์ใช้ 4 เสาหลัก OOP และ TypeScript</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-brand-700 block mb-1">1. Encapsulation:</strong>
                <span className="text-slate-600">{topic.oopApplication.encapsulation}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-indigo-700 block mb-1">2. Inheritance:</strong>
                <span className="text-slate-600">{topic.oopApplication.inheritance}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-purple-700 block mb-1">3. Polymorphism:</strong>
                <span className="text-slate-600">{topic.oopApplication.polymorphism}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-emerald-700 block mb-1">4. Interfaces:</strong>
                <span className="text-slate-600">{topic.oopApplication.interfaces}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 sm:col-span-2">
                <strong className="text-amber-700 block mb-1">5. Generics & Custom Exceptions:</strong>
                <span className="text-slate-600">{topic.oopApplication.genericsAndExceptions}</span>
              </div>
            </div>
          </div>

          {/* Suggested Classes & Tests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider mb-2">
                คลาสที่แนะนำให้มีในระบบ:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {topic.sampleClasses.map((cls) => (
                  <span key={cls} className="font-mono text-xs bg-brand-50 text-brand-800 px-2 py-0.5 rounded border border-brand-200">
                    {cls}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider mb-2">
                ชุดทดสอบ Vitest ที่แนะนำ:
              </h4>
              <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside">
                {topic.suggestedTests.map((t, idx) => (
                  <li key={idx}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 bg-slate-100 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-500">
            โจทย์มินิโปรเจกต์รายวิชา 07-034-206 OOP
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition shrink-0"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
