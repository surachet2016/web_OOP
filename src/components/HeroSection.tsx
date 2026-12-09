import React from 'react';
import { COURSE_INFO } from '../data/cloData';
import { BookOpen, MapPin, Calendar, Clock, UserCheck, ShieldCheck, Sparkles, Terminal, ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <div id="hero" className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-10 pb-16 border-b border-slate-200 dark:border-slate-800 transition-colors">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none overflow-hidden opacity-30 dark:opacity-20">
        <div className="absolute -top-10 left-10 w-72 h-72 bg-brand-400 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen filter"></div>
        <div className="absolute top-10 right-10 w-80 h-80 bg-indigo-400 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen filter"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-100 text-brand-800 border border-brand-200">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            เน้น JavaScript (ES6+) เป็นหลัก • ต่อยอดด้วย TypeScript
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            มคอ.3 สอดรับเกณฑ์ PLOs (มคอ.2)
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
            <Terminal className="w-3.5 h-3.5 text-purple-600" />
            AI-Assisted Learning & Ethics
          </span>
        </div>

        {/* Main Header & Subtitle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center space-x-2 text-slate-500 font-mono text-sm mb-2">
              <span className="font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
                {COURSE_INFO.code}
              </span>
              <span>•</span>
              <span>{COURSE_INFO.nameEn}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
              {COURSE_INFO.nameTh}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
              เปลี่ยนผ่านวิธีคิดจากการเขียนโปรแกรมเชิงโครงสร้าง สู่ <strong className="text-slate-900 font-semibold">การเขียนโปรแกรมเชิงวัตถุ (OOP) ยุคใหม่</strong> โดยใช้ <span className="text-amber-600 font-semibold">JavaScript (ES6+) เป็นหลัก</span> ควบคู่การต่อยอดด้วย <span className="text-blue-600 font-medium">TypeScript</span> เพื่อส่งต่อทักษะสู่การสร้าง Web Application (React/Vue + Hono) และ Mobile Application (React Native) อย่างไร้รอยต่อ
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#comparison"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>ดูเปรียบเทียบโค้ด JS vs TS (Tab View)</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#syllabus"
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition"
              >
                <BookOpen className="w-4 h-4 text-slate-500" />
                <span>แผนการเรียน 15 สัปดาห์</span>
              </a>
            </div>
          </div>

          {/* Instructor & Course Info Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/90 backdrop-blur rounded-2xl p-6 border border-slate-200 shadow-xl shadow-slate-200/50 space-y-4">
              <div className="flex items-center space-x-4 pb-4 border-b border-slate-100">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-md shrink-0">
                  อส
                </div>
                <div className="min-w-0">
                  <div className="flex items-center space-x-1.5 text-xs text-brand-700 font-semibold uppercase tracking-wider">
                    <UserCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{COURSE_INFO.instructorRole}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 break-words">
                    {COURSE_INFO.instructor}
                  </h3>
                  <p className="text-xs text-slate-500">{COURSE_INFO.faculty} {COURSE_INFO.university}</p>
                </div>
              </div>

              {/* Course Meta Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center space-x-1.5 text-slate-500 mb-1">
                    <Clock className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span className="font-medium">หน่วยกิต</span>
                  </div>
                  <div className="font-bold text-slate-800 text-sm">{COURSE_INFO.credits}</div>
                  <div className="text-[11px] text-slate-500">ทฤษฎี 30 / ปฏิบัติ 30 ชม.</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center space-x-1.5 text-slate-500 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span className="font-medium">สถานที่เรียน</span>
                  </div>
                  <div className="font-bold text-slate-800 text-sm">FMS504</div>
                  <div className="text-[11px] text-slate-500">ห้องปฏิบัติการคอมพิวเตอร์</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
                  <div className="flex items-center space-x-1.5 text-slate-500 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium">เวลาให้คำปรึกษา (Office Hours)</span>
                  </div>
                  <div className="font-semibold text-slate-800">{COURSE_INFO.officeHours}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 break-words">
                    {COURSE_INFO.office} | ติดต่อ: {COURSE_INFO.email}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
