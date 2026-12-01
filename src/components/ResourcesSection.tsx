import React, { useState } from 'react';
import { BookOpen, ExternalLink, Terminal, Download, Copy, Check, Wrench, Code2 } from 'lucide-react';

export const ResourcesSection: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const commands = [
    { id: 'c1', label: 'รันไฟล์ TypeScript ทันที (ไม่ต้องคอมไพล์ก่อน)', cmd: 'npx tsx index.ts' },
    { id: 'c2', label: 'รันคำสั่งทดสอบ Unit Test ด้วย Vitest', cmd: 'npx vitest' },
    { id: 'c3', label: 'สร้างโปรเจกต์ใหม่ด้วย Vite + TypeScript', cmd: 'npm create vite@latest my-app -- --template vanilla-ts' },
  ];

  const onlinePlaygrounds = [
    {
      name: 'TypeScript Official Playground',
      url: 'https://www.typescriptlang.org/play',
      desc: 'ทดลองเขียนและรัน TypeScript บนเว็บได้ทันที มี Type Explorer และดูผลลัพธ์ JS'
    },
    {
      name: 'StackBlitz (Node.js in Browser)',
      url: 'https://stackblitz.com',
      desc: 'สภาพแวดล้อม Fullstack จำลองเสมือน VS Code รัน Node.js และ Vitest ในเบราว์เซอร์'
    },
    {
      name: 'Vitest Official Documentation',
      url: 'https://vitest.dev/guide/',
      desc: 'คู่มือการเขียน Automated Unit Testing อย่างละเอียดและรวดเร็ว'
    },
    {
      name: 'MDN Web Docs (JavaScript OOP)',
      url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects',
      desc: 'เอกสารอ้างอิงพื้นฐาน JavaScript Object และ Class มาตรฐานระดับโลก'
    }
  ];

  return (
    <section id="resources" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 mb-2">
            <Wrench className="w-3.5 h-3.5" />
            <span>Developer Tools & Quick Links</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            เครื่องมือและแหล่งเรียนรู้สนับสนุน
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            เริ่มต้นใช้งาน TypeScript ได้ทันทีทั้งบนเครื่องคอมพิวเตอร์และเบราว์เซอร์
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Commands Card */}
          <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-lg">
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-brand-400" />
              <span>คำสั่งใช้งานด่วนในห้องปฏิบัติการ (Terminal)</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              ใช้คำสั่งเหล่านี้ใน Terminal ของ VS Code ในห้องแล็บ FMS504
            </p>

            <div className="space-y-3">
              {commands.map((c) => (
                <div key={c.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[11px] text-slate-400 mb-1">{c.label}</div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-brand-300">
                    <span className="break-all min-w-0">{c.cmd}</span>
                    <button
                      onClick={() => handleCopy(c.cmd, c.id)}
                      className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition shrink-0"
                    >
                      {copiedCmd === c.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 rounded-xl bg-brand-950/40 border border-brand-800/40 text-xs text-slate-300">
              💡 <strong>เทคนิคสำหรับอาจารย์และนักศึกษา:</strong> การใช้ <code className="bg-slate-900 px-1.5 py-0.5 rounded text-brand-300 font-mono">npx tsx file.ts</code> ทำให้อาจารย์ไม่ต้องเสียเวลารัน <code className="bg-slate-900 px-1.5 py-0.5 rounded text-brand-300 font-mono">tsc</code> ก่อน แล้วค่อย <code className="bg-slate-900 px-1.5 py-0.5 rounded text-brand-300 font-mono">node index.js</code> ทุกอย่างรันเร็วในพริบตาเดียวเหมือนรัน Python ครับ
            </div>
          </div>

          {/* Quick Links & Playgrounds */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-600" />
              <span>ลิงก์แหล่งเรียนรู้และ Online Sandbox</span>
            </h3>

            {onlinePlaygrounds.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group p-4 bg-slate-50 hover:bg-white rounded-xl border border-slate-200 hover:border-brand-300 transition-all shadow-sm hover:shadow-md flex items-center justify-between block"
              >
                <div>
                  <div className="font-bold text-sm text-slate-900 group-hover:text-brand-600 flex items-center gap-1.5 transition">
                    <span>{link.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-600 transition" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{link.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
