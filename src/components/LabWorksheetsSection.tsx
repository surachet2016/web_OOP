import React from 'react';
import { LAB_WORKSHEETS, LabWorksheetItem } from '../data/labWorksheetsData';
import { FileText, Clock, CheckCircle, ArrowRight, Sparkles, Terminal } from 'lucide-react';

interface LabWorksheetsSectionProps {
  onSelectLab: (lab: LabWorksheetItem) => void;
}

export const LabWorksheetsSection: React.FC<LabWorksheetsSectionProps> = ({ onSelectLab }) => {
  return (
    <section id="worksheets" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
            <FileText className="w-3.5 h-3.5 text-emerald-600" />
            <span>Practical Lab Worksheets (10 ใบงาน)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            คลังใบงานปฏิบัติการในห้องทดลอง (Lab Worksheets)
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            คู่มือใบงานปฏิบัติการประจำสัปดาห์ พร้อมโค้ดเริ่มต้นทั้ง <span className="font-semibold text-amber-700">JavaScript</span> และ <span className="font-semibold text-blue-700">TypeScript</span>, ชุดทดสอบ Vitest และเกณฑ์การให้คะแนนรูบริก
          </p>
        </div>

        {/* Lab Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LAB_WORKSHEETS.map((lab) => (
            <div
              key={lab.labNumber}
              className="bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-brand-400 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badges */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    ใบงานที่ {lab.labNumber}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {lab.week}
                  </span>
                </div>

                {/* Lab Title */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition mb-1 leading-snug">
                  {lab.titleTh}
                </h3>
                <div className="text-xs font-mono text-slate-500 mb-3">
                  {lab.titleEn}
                </div>

                {/* Scenario preview */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                  {lab.scenario}
                </p>
              </div>

              <div>
                {/* Meta details */}
                <div className="flex items-center justify-between text-xs text-slate-500 py-3 border-t border-slate-200/80 mb-3">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-brand-600" />
                    <span>{lab.durationHours} ชม. ปฏิบัติการ</span>
                  </span>
                  <div className="flex items-center gap-1">
                    {lab.clos.map((c) => (
                      <span key={c} className="text-[10px] font-mono bg-slate-200/60 px-1.5 py-0.2 rounded text-slate-700">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Open Lab Worksheet Button */}
                <button
                  onClick={() => onSelectLab(lab)}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-emerald-600 group-hover:bg-emerald-600 shadow-md transition-all duration-200"
                >
                  <FileText className="w-4 h-4" />
                  <span>เปิดดูใบงานปฏิบัติการ (View Lab)</span>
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
