import React, { useState } from 'react';
import { ChevronRight, ArrowDown, CheckCircle2, Sparkles, Layers, Globe, Smartphone, Code } from 'lucide-react';

export const PathwayBridge: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<number>(1);

  const steps = [
    {
      step: 1,
      year: "ชั้นปีที่ 1",
      title: "หลักการเขียนโปรแกรม",
      badge: "พื้นฐานแรก",
      tech: "Python",
      role: "วางรากฐาน",
      icon: Code,
      color: "from-emerald-500 to-teal-600",
      description: "เรียนรู้ Flowchart, ตรรกะโปรแกรมมิ่ง (Logic), เงื่อนไข, ลูป และฟังก์ชันแบบ Procedural ทำให้เข้าใจวิธีคิดอย่างเป็นขั้นเป็นตอน",
      connection: "ส่งต่อทักษะการคิดเชิงตรรกะสู่การจัดโครงสร้างแบบ Object-Oriented ในวิชานี้"
    },
    {
      step: 2,
      year: "ชั้นปีที่ 2 (วิชานี้)",
      title: "การเขียนโปรแกรมเชิงวัตถุ (OOP)",
      badge: "สะพานเชื่อมสำคัญ ⭐",
      tech: "JavaScript (ES6+) เป็นหลัก • ต่อยอด TypeScript",
      role: "หัวใจการออกแบบระบบ",
      icon: Layers,
      color: "from-brand-600 to-indigo-600",
      description: "เปลี่ยนมุมมองจากการเขียนฟังก์ชันธรรมดา มาเป็นการออกแบบ Class, Encapsulation, Interface, Inheritance และ Polymorphism พร้อมเรียนรู้ Type Safety และ Automated Testing (Vitest)",
      connection: "เป็นภาษาและวิธีคิดเดียวกันกับที่ใช้สร้าง Frontend, Backend และ Mobile ใน 2 ปีถัดไป 100%!"
    },
    {
      step: 3,
      year: "ชั้นปีที่ 3",
      title: "การพัฒนาเว็บแอปพลิเคชัน",
      badge: "Modern Fullstack",
      tech: "React / Vue, Hono, Supabase",
      role: "ต่อยอดสร้างเว็บแอปพลิเคชัน",
      icon: Globe,
      color: "from-blue-600 to-cyan-600",
      description: "สร้าง Full-stack Web Apps ด้วย React/Vue (Frontend Component) และ Hono/Node.js (Backend API) โดยใช้ Interface และ Class Model จากวิชา OOP มาใช้ต่อได้ทันทีโดยไม่ต้องเรียนภาษาใหม่",
      connection: "ใช้โครงสร้าง TypeScript และ Service Layer ที่ฝึกเขียนในวิชา OOP ส่งตรงสู่ Web API"
    },
    {
      step: 4,
      year: "ชั้นปีที่ 4",
      title: "การพัฒนาโปรแกรมประยุกต์บนมือถือ & โครงงานจบ",
      badge: "Cross-platform & Capstone",
      tech: "React Native, Cloudflare, AI Antigravity",
      role: "ผลิตผลงานสู่ตลาดจริง",
      icon: Smartphone,
      color: "from-purple-600 to-pink-600",
      description: "สร้าง Mobile App ข้ามแพลตฟอร์ม (iOS & Android) ด้วย React Native โดยใช้ความรู้ TypeScript และสถาปัตยกรรม OOP จนเสร็จสมบูรณ์เป็นโปรเจกต์จบปี 4 ที่พร้อมใช้งานในสถานประกอบการ",
      connection: "นักศึกษาพร้อมทำงานในอุตสาหกรรมซอฟต์แวร์สมัยใหม่โดยมีความเชี่ยวชาญใน Modern Stack ครบวงจร"
    }
  ];

  return (
    <section id="pathway" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Learning Pathway & Career Bridge</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            ทำไมวิชา OOP จึงใช้ JavaScript (ES6+) เป็นหลัก และต่อยอดด้วย TypeScript?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            เส้นทางการเรียนรู้ 4 ปีที่ออกแบบอย่างต่อเนื่อง เพื่อลดความสับสนเรื่องภาษา และเพิ่มความเชี่ยวชาญที่ตรงกับความต้องการของสถานประกอบการจริง
          </p>
        </div>

        {/* Pathway Steps Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = selectedStep === item.step;
            const isCurrent = item.step === 2;

            return (
              <div
                key={item.step}
                onClick={() => setSelectedStep(item.step)}
                className={`cursor-pointer rounded-2xl p-5 transition-all duration-200 border text-left relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10 border-slate-900 ring-2 ring-brand-500'
                    : isCurrent
                    ? 'bg-brand-50/50 hover:bg-brand-50 border-brand-300 text-slate-900 shadow-sm'
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-white/10 text-brand-300'
                        : isCurrent
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {item.year}
                    </span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-white/10 text-white'
                        : isCurrent
                        ? 'bg-brand-100 text-brand-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className={`font-bold text-base leading-snug mb-1 ${
                    isSelected ? 'text-white' : 'text-slate-900'
                  }`}>
                    {item.title}
                  </h3>

                  <div className={`font-mono text-xs font-semibold mb-3 ${
                    isSelected ? 'text-brand-300' : 'text-brand-600'
                  }`}>
                    {item.tech}
                  </div>
                </div>

                <div className={`pt-3 border-t text-xs ${
                  isSelected ? 'border-white/10 text-slate-300' : 'border-slate-100 text-slate-500'
                }`}>
                  <span className="font-semibold block mb-0.5">{item.badge}</span>
                  <span className="line-clamp-2">{item.description}</span>
                </div>

                {isCurrent && (
                  <div className="absolute -top-2.5 right-4 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                    วิชานี้ (Current)
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Step Detail Box */}
        <div className="mt-6 p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold">
                {selectedStep}
              </div>
              <div>
                <div className="text-xs text-brand-700 font-semibold">{steps[selectedStep - 1].year}</div>
                <h4 className="text-lg font-bold text-slate-900">{steps[selectedStep - 1].title} ({steps[selectedStep - 1].tech})</h4>
              </div>
            </div>
            <div className="text-xs bg-white px-3 py-1.5 rounded-lg border border-slate-200 font-medium text-slate-600">
              สถานะ: <strong className="text-slate-800">{steps[selectedStep - 1].role}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm text-slate-600 leading-relaxed">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <strong className="block text-slate-900 font-semibold mb-1">🎯 สาระสำคัญที่ผู้เรียนได้รับ:</strong>
              {steps[selectedStep - 1].description}
            </div>
            <div className="p-4 rounded-xl bg-brand-50/70 border border-brand-200">
              <strong className="block text-brand-900 font-semibold mb-1">🔗 ความเชื่อมโยงในหลักสูตร:</strong>
              {steps[selectedStep - 1].connection}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
