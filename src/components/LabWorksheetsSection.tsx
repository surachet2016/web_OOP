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
            คู่มือใบงานปฏิบัติการประจำสัปดาห์ เน้น <span className="font-semibold text-amber-700">JavaScript (ES6+) เป็นหลัก</span> (<span className="font-semibold text-blue-700">TypeScript ต่อยอด</span>), ชุดทดสอบ Vitest, เช็กลิสต์ทีละขั้น และ Prompt สำหรับ AI แชทฟรี 0 บาท
          </p>
        </div>

        {/* Free Zero-Cost Onboarding Banner */}
        <div className="mb-10 bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>เริ่มต้นทำใบงานง่ายๆ (ฟรี 100% — ใช้ JavaScript ES6+ เป็นหลัก + AI แชทฟรี)</span>
            </h3>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              ค่าใช้จ่าย 0 บาท
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="font-mono text-xs font-bold text-amber-700 mb-1">01. JS ES6+ หลัก</div>
              <div className="font-bold text-slate-900 mb-1">ใช้ VS Code + Node.js ฟรี</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                เน้นเขียน <code className="font-mono text-amber-700">.js</code> และ <code className="font-mono text-amber-700">.test.js</code> เป็นหลัก ส่วน TypeScript เก็บไว้ศึกษาต่อยอดภายหลังได้
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="font-mono text-xs font-bold text-purple-700 mb-1">02. AI แชทฟรี 0 บาท</div>
              <div className="font-bold text-slate-900 mb-1">ไม่ต้องซื้อแพ็กเกจรายเดือน</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                คัดลอก Prompt ในใบงานไปถาม Gemini, ChatGPT, Claude หรือ DeepSeek เวอร์ชันฟรีบนเว็บได้ทันที
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="font-mono text-xs font-bold text-emerald-700 mb-1">03. เช็กลิสต์ทีละขั้น</div>
              <div className="font-bold text-slate-900 mb-1">รัน Vitest จนสีเขียว</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                แต่ละใบงานมีโครงสร้างไฟล์ คำสั่งเตรียมโปรเจกต์ ติ๊กเช็กลิสต์ ตัวอย่างผลลัพธ์ และวิธีแก้ Error พบบ่อยครบ
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <div className="font-mono text-xs font-bold text-blue-700 mb-1">04. โปร่งใสและเข้าใจจริง</div>
              <div className="font-bold text-slate-900 mb-1">บันทึก AI Log ใน README.md</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                จดคำถามและวิธีตรวจสอบเองลงตาราง (มีแถวตัวอย่างให้คัดลอกทุกใบงาน) เพื่อเตรียมพร้อมสอบจริงโดยไม่ใช้ AI
              </p>
            </div>
          </div>

          <div className="mt-4 px-4 py-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed">
            <strong>หมายเหตุ:</strong> เนื้อหาในใบงานใช้ Vanilla JavaScript (ES6+ / Modern JS) บน Node.js โดยตรง ยังไม่ใช้ React
          </div>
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
