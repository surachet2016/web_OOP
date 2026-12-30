import React, { useState } from 'react';
import { BookOpen, ExternalLink, Terminal, Copy, Check, Wrench, Bot, Sparkles } from 'lucide-react';

interface ResourceLink {
  name: string;
  url: string;
  desc: string;
  lang: 'js' | 'ts' | 'both';
  badge: string;
}

export const ResourcesSection: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<'js' | 'ts'>('js');
  const [resourceFilter, setResourceFilter] = useState<'all' | 'js' | 'ts'>('all');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const jsCommands = [
    { id: 'js1', label: 'ตรวจสอบเวอร์ชัน Node.js (แนะนำ v24+ LTS เพื่อรองรับ Modern JavaScript และ #private)', cmd: 'node -v' },
    { id: 'js2', label: 'รันไฟล์ Modern JavaScript ทันทีด้วย Node.js', cmd: 'node index.js' },
    { id: 'js3', label: 'รันและรีโหลดอัตโนมัติทุกครั้งที่บันทึกไฟล์ (Watch Mode)', cmd: 'node --watch index.js' },
    { id: 'js4', label: 'รันชุดทดสอบ Unit Test ด้วย Vitest (รองรับทั้ง .js และ .ts)', cmd: 'npx vitest run' },
    { id: 'js5', label: 'สร้างโปรเจกต์เว็บใหม่ด้วย Vite + Modern JavaScript', cmd: 'npm create vite@latest my-app -- --template vanilla' },
  ];

  const tsCommands = [
    { id: 'ts1', label: 'รันไฟล์ TypeScript ทันที (ไม่ต้องคอมไพล์ก่อน)', cmd: 'npx tsx index.ts' },
    { id: 'ts2', label: 'ตรวจสอบชนิดข้อมูล (Type Check) ทั้งโปรเจกต์โดยไม่สร้างไฟล์ .js', cmd: 'npx tsc --noEmit' },
    { id: 'ts3', label: 'รันคำสั่งทดสอบ Unit Test ด้วย Vitest', cmd: 'npx vitest run' },
    { id: 'ts4', label: 'สร้างโปรเจกต์เว็บใหม่ด้วย Vite + TypeScript', cmd: 'npm create vite@latest my-app -- --template vanilla-ts' },
  ];

  const commands = activeLang === 'js' ? jsCommands : tsCommands;

  const onlinePlaygrounds: ResourceLink[] = [
    {
      name: 'MDN Web Docs — JavaScript Classes & OOP',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes',
      desc: 'คู่มืออ้างอิงคลาสใน Modern JavaScript, Constructor, Private #fields และการสืบทอด (extends/super) มาตรฐานสากล',
      lang: 'js',
      badge: 'Modern JS',
    },
    {
      name: 'JAVASCRIPT.INFO — Modern JavaScript Tutorial',
      url: 'https://javascript.info/classes',
      desc: 'บทเรียนเชิงลึก JavaScript ยุคใหม่ เรื่อง Class, Inheritance, Private Fields และ Mixins พร้อมแบบฝึกหัด',
      lang: 'js',
      badge: 'Modern JS',
    },
    {
      name: 'PlayCode — Modern JavaScript Online Playground',
      url: 'https://playcode.io/javascript',
      desc: 'ทดลองเขียนและรันโค้ด Modern JavaScript บนเบราว์เซอร์ได้ทันที พร้อม Console แสดงผลแบบเรียลไทม์',
      lang: 'js',
      badge: 'Modern JS',
    },
    {
      name: 'TypeScript Official Playground',
      url: 'https://www.typescriptlang.org/play',
      desc: 'ทดลองเขียนและรัน TypeScript บนเว็บได้ทันที มี Type Explorer และดูผลลัพธ์ JS ที่แปลงออกมา',
      lang: 'ts',
      badge: 'TypeScript',
    },
    {
      name: 'StackBlitz (Node.js & Vite in Browser)',
      url: 'https://stackblitz.com',
      desc: 'สภาพแวดล้อม Fullstack จำลองเสมือน VS Code รันได้ทั้ง Modern JavaScript, TypeScript และ Vitest ในเบราว์เซอร์',
      lang: 'both',
      badge: 'JS & TS',
    },
    {
      name: 'Vitest Official Documentation',
      url: 'https://vitest.dev/guide/',
      desc: 'คู่มือการเขียน Automated Unit Testing รองรับทั้งไฟล์ .js และ .ts อย่างรวดเร็ว',
      lang: 'both',
      badge: 'JS & TS',
    },
  ];

  const filteredLinks = onlinePlaygrounds.filter(
    (link) => resourceFilter === 'all' || link.lang === resourceFilter || link.lang === 'both'
  );

  const freeAiChats = [
    {
      name: 'Google Gemini (Free)',
      url: 'https://gemini.google.com',
      badge: 'แนะนำอันดับ 1',
      desc: 'อธิบาย Modern JavaScript ภาษาไทยเข้าใจง่าย โควตาใช้งานฟรีสูง เชื่อมต่อบัญชี Google ได้ทันทีโดยไม่ต้องผูกบัตร',
    },
    {
      name: 'ChatGPT (Free)',
      url: 'https://chatgpt.com',
      badge: 'ฟรีบนเว็บ',
      desc: 'เก่งด้านช่วยอธิบาย Error Message และคิด Edge Cases สำหรับนำไปเขียนชุดทดสอบ Vitest',
    },
    {
      name: 'Claude (Free)',
      url: 'https://claude.ai',
      badge: 'ฟรีบนเว็บ',
      desc: 'อธิบายโครงสร้าง OOP, Class Diagram และแนวทาง Refactor โค้ดให้สะอาดอ่านง่ายได้ละเอียด',
    },
    {
      name: 'DeepSeek (Free)',
      url: 'https://chat.deepseek.com',
      badge: 'ทางเลือกสำรอง',
      desc: 'ตัวเลือกฟรีสำหรับสลับใช้งานเมื่อโควตาแชทหลักเต็ม ช่วยไล่ตรรกะโค้ดได้ดี',
    },
    {
      name: 'Microsoft Copilot (Free)',
      url: 'https://copilot.microsoft.com',
      badge: 'ฟรีบนเว็บ',
      desc: 'เข้าใช้งานผ่านบัญชี Microsoft ได้สะดวก เหมาะสำหรับค้นหาคำอธิบายคำสั่ง Node.js และ Modern JavaScript',
    },
  ];

  return (
    <section id="resources" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 mb-2">
            <Wrench className="w-3.5 h-3.5" />
            <span>Developer Tools & Quick Links (Modern JS & TS)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            เครื่องมือและแหล่งเรียนรู้สนับสนุน
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            เริ่มต้นใช้งาน Modern JavaScript และ TypeScript ได้ทันทีทั้งบนเครื่องคอมพิวเตอร์และเบราว์เซอร์
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Commands Card */}
          <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>คำสั่งใช้งานด่วนในห้องปฏิบัติการ (Modern JS หลัก)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  ใช้คำสั่ง Modern JavaScript เป็นหลักใน Terminal ของ VS Code (TS สำหรับต่อยอด)
                </p>
              </div>

              {/* Modern JS vs TS Switcher */}
              <div className="flex flex-wrap items-center bg-slate-950 p-0.5 rounded-xl border border-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveLang('js')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    activeLang === 'js'
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-amber-400'
                  }`}
                >
                  Modern JavaScript ⭐
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLang('ts')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    activeLang === 'ts'
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-blue-400'
                  }`}
                >
                  TypeScript (TS)
                </button>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              {commands.map((c) => (
                <div key={c.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[11px] text-slate-400 mb-1">{c.label}</div>
                  <div
                    className={`flex items-center justify-between gap-2 font-mono text-xs ${
                      activeLang === 'js' ? 'text-amber-300' : 'text-brand-300'
                    }`}
                  >
                    <span className="break-all min-w-0">{c.cmd}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(c.cmd, c.id)}
                      className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition shrink-0"
                      title="คัดลอกคำสั่ง"
                    >
                      {copiedCmd === c.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {activeLang === 'js' ? (
              <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-slate-300 leading-relaxed">
                💡 <strong>เทคนิค Modern JavaScript:</strong> ให้เพิ่ม{' '}
                <code className="bg-slate-950 px-1.5 py-0.5 rounded text-amber-300 font-mono">
                  "type": "module"
                </code>{' '}
                ในไฟล์ <code className="bg-slate-950 px-1.5 py-0.5 rounded text-amber-300 font-mono">package.json</code>{' '}
                (หรือตั้งนามสกุล <code className="bg-slate-950 px-1.5 py-0.5 rounded text-amber-300 font-mono">.mjs</code>)
                เพื่อให้ใช้งาน <code className="bg-slate-950 px-1.5 py-0.5 rounded text-amber-300 font-mono">import / export</code>{' '}
                และ <code className="bg-slate-950 px-1.5 py-0.5 rounded text-amber-300 font-mono">#private</code> บน Node.js ได้ทันทีโดยไม่ต้อง Build ครับ
              </div>
            ) : (
              <div className="mt-4 p-3 rounded-xl bg-brand-950/40 border border-brand-800/40 text-xs text-slate-300 leading-relaxed">
                💡 <strong>เทคนิคสำหรับอาจารย์และนักศึกษา:</strong> การใช้{' '}
                <code className="bg-slate-900 px-1.5 py-0.5 rounded text-brand-300 font-mono">npx tsx file.ts</code>{' '}
                ทำให้อาจารย์ไม่ต้องเสียเวลารัน{' '}
                <code className="bg-slate-900 px-1.5 py-0.5 rounded text-brand-300 font-mono">tsc</code> ก่อน แล้วค่อย{' '}
                <code className="bg-slate-900 px-1.5 py-0.5 rounded text-brand-300 font-mono">node index.js</code>{' '}
                ทุกอย่างรันเร็วในพริบตาเดียวเหมือนรัน Python ครับ
              </div>
            )}
          </div>

          {/* Quick Links & Playgrounds */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-600 shrink-0" />
                <span>ลิงก์แหล่งเรียนรู้และ Online Sandbox</span>
              </h3>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setResourceFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    resourceFilter === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  ทั้งหมด
                </button>
                <button
                  type="button"
                  onClick={() => setResourceFilter('js')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    resourceFilter === 'js'
                      ? 'bg-amber-500 text-slate-950 border-amber-500'
                      : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  Modern JavaScript
                </button>
                <button
                  type="button"
                  onClick={() => setResourceFilter('ts')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    resourceFilter === 'ts'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
                  }`}
                >
                  TypeScript
                </button>
              </div>
            </div>

            {filteredLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group p-4 bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-brand-300 transition-all shadow-sm hover:shadow-md flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-bold text-sm text-slate-900 group-hover:text-brand-600 flex flex-wrap items-center gap-2 transition">
                    <span>{link.name}</span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shrink-0 ${
                        link.lang === 'js'
                          ? 'bg-amber-100 text-amber-800 border-amber-200'
                          : link.lang === 'ts'
                          ? 'bg-blue-100 text-blue-800 border-blue-200'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {link.badge}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-600 transition shrink-0" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1 leading-relaxed">{link.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Free Chat AI Tools Section (0 Baht) */}
        <div className="mt-10 bg-purple-50/80 rounded-2xl border border-purple-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-purple-800 border border-purple-200 mb-1.5">
                <Bot className="w-3.5 h-3.5 text-purple-600" />
                <span>Zero-Cost AI Workflow</span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                AI แชทฟรีสำหรับนักศึกษา (0 บาท ไม่ต้องผูกบัตร)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                ไม่ต้องซื้อ Cursor Pro หรือ Copilot Pro — ใช้เว็บแชทฟรีเหล่านี้เป็นติวเตอร์คู่ใจในการเรียน Modern JavaScript และคัดลอก Prompt จากแต่ละใบงานไปถามได้ทันที
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-center">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>ใช้งานฟรี 100%</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {freeAiChats.map((ai) => (
              <a
                key={ai.name}
                href={ai.url}
                target="_blank"
                rel="noreferrer"
                className="group p-4 rounded-xl bg-white border border-purple-200 hover:border-purple-400 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="font-bold text-sm text-slate-900 group-hover:text-purple-700 flex items-center gap-1.5 transition">
                      <span>{ai.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-600 shrink-0" />
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200">
                      {ai.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{ai.desc}</p>
                </div>
              </a>
            ))}
          </div>

          {/* 4 Quota-Saving Tips */}
          <div className="mt-5 p-4 rounded-xl bg-white border border-purple-200/80">
            <h4 className="text-xs sm:text-sm font-extrabold text-purple-900 mb-3">
              💡 4 เทคนิคใช้ AI แชทฟรีให้คุ้มและไม่ติดโควตา
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-700 leading-relaxed">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">1. ใช้ 1 ห้องแชทต่อ 1 ใบงาน</strong>
                ช่วยให้ AI จำบริบทของใบงานเดิมได้ ไม่ต้องอธิบายโจทย์ซ้ำหลายรอบ
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">2. วางเฉพาะจุดที่มีปัญหา</strong>
                คัดลอกเฉพาะฟังก์ชันที่สงสัยและข้อความ Error จาก Terminal ไม่วางทั้งโปรเจกต์
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">3. ระบุ Modern JavaScript เสมอ</strong>
                บอกใน Prompt ทุกครั้งว่า "ใช้ Modern JavaScript" เพื่อไม่ให้ AI ตอบเป็น TypeScript หรือโค้ดเก่า
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">4. สลับเว็บฟรีเมื่อโควตาเต็ม</strong>
                หากเว็บหนึ่งครบโควตาประจำวัน ให้เปิดอีกเว็บฟรี (เช่น Gemini ↔ ChatGPT ↔ DeepSeek) ต่อได้ทันที
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
