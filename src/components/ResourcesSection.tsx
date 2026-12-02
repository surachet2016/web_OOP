import React, { useState } from 'react';
import { BookOpen, ExternalLink, Terminal, Copy, Check, Wrench } from 'lucide-react';

interface ResourceLink {
  name: string;
  url: string;
  desc: string;
  lang: 'js' | 'ts' | 'both';
  badge: string;
}

export const ResourcesSection: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<'js' | 'ts'>('ts');
  const [resourceFilter, setResourceFilter] = useState<'all' | 'js' | 'ts'>('all');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const jsCommands = [
    { id: 'js1', label: 'ตรวจสอบเวอร์ชัน Node.js (แนะนำ v20+ LTS เพื่อรองรับ ES6+ และ #private)', cmd: 'node -v' },
    { id: 'js2', label: 'รันไฟล์ JavaScript (ES6+) ทันทีด้วย Node.js', cmd: 'node index.js' },
    { id: 'js3', label: 'รันและรีโหลดอัตโนมัติทุกครั้งที่บันทึกไฟล์ (Watch Mode)', cmd: 'node --watch index.js' },
    { id: 'js4', label: 'รันชุดทดสอบ Unit Test ด้วย Vitest (รองรับทั้ง .js และ .ts)', cmd: 'npx vitest run' },
    { id: 'js5', label: 'สร้างโปรเจกต์เว็บใหม่ด้วย Vite + JavaScript (ES6+)', cmd: 'npm create vite@latest my-app -- --template vanilla' },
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
      desc: 'คู่มืออ้างอิงคลาส ES6+, Constructor, Private #fields และการสืบทอด (extends/super) มาตรฐานสากล',
      lang: 'js',
      badge: 'JS (ES6+)',
    },
    {
      name: 'JAVASCRIPT.INFO — Modern JavaScript ES6+ Tutorial',
      url: 'https://javascript.info/classes',
      desc: 'บทเรียนเชิงลึก JavaScript ยุคใหม่ เรื่อง Class, Inheritance, Private Fields และ Mixins พร้อมแบบฝึกหัด',
      lang: 'js',
      badge: 'JS (ES6+)',
    },
    {
      name: 'PlayCode — JavaScript ES6+ Online Playground',
      url: 'https://playcode.io/javascript',
      desc: 'ทดลองเขียนและรันโค้ด JavaScript (ES6+) บนเบราว์เซอร์ได้ทันที พร้อม Console แสดงผลแบบเรียลไทม์',
      lang: 'js',
      badge: 'JS (ES6+)',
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
      desc: 'สภาพแวดล้อม Fullstack จำลองเสมือน VS Code รันได้ทั้ง JavaScript ES6+, TypeScript และ Vitest ในเบราว์เซอร์',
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

  return (
    <section id="resources" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 mb-2">
            <Wrench className="w-3.5 h-3.5" />
            <span>Developer Tools & Quick Links (JS ES6+ & TS)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            เครื่องมือและแหล่งเรียนรู้สนับสนุน
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            เริ่มต้นใช้งาน JavaScript (ES6+) และ TypeScript ได้ทันทีทั้งบนเครื่องคอมพิวเตอร์และเบราว์เซอร์
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Commands Card */}
          <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-brand-400 shrink-0" />
                  <span>คำสั่งใช้งานด่วนในห้องปฏิบัติการ (Terminal)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  ใช้คำสั่งเหล่านี้ใน Terminal ของ VS Code ในห้องแล็บ FMS504
                </p>
              </div>

              {/* JS ES6+ vs TS Switcher */}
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
                  JavaScript (ES6+)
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
                  TypeScript (TS) ⭐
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
                💡 <strong>เทคนิค JavaScript (ES6+):</strong> ให้เพิ่ม{' '}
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
                  JavaScript (ES6+)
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
      </div>
    </section>
  );
};
