import React, { useState } from 'react';
import { OOP_COMPARISONS } from '../data/comparisonData';
import { Code2, Check, Copy, Sparkles, AlertCircle, ArrowRight, Eye, Columns } from 'lucide-react';

export const CodeComparisonTabs: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string>(OOP_COMPARISONS[0].id);
  const [activeTab, setActiveTab] = useState<'js' | 'ts' | 'split'>('js');
  const [copied, setCopied] = useState<boolean>(false);

  const currentTopic = OOP_COMPARISONS.find(t => t.id === activeTopicId) || OOP_COMPARISONS[0];

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="comparison" className="py-14 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Code Tab View (JS vs TS)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            เปรียบเทียบแนวคิด OOP: Modern JavaScript vs TypeScript
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
            เลือกหัวข้อ OOP ที่ต้องการเรียนรู้ และสลับแท็บเพื่อดูความเหมือน-ความต่าง ช่วยให้อาจารย์และนักศึกษาเข้าใจได้ทันทีโดยไม่ต้องจำภาษาใหม่ทั้งหมด
          </p>
        </div>

        {/* Topic Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-2 mb-6">
          {OOP_COMPARISONS.map((topic) => {
            const isSelected = topic.id === activeTopicId;
            return (
              <button
                key={topic.id}
                onClick={() => {
                  setActiveTopicId(topic.id);
                  setCopied(false);
                }}
                className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isSelected
                    ? 'bg-brand-600 text-white border-brand-500 shadow-lg shadow-brand-600/30'
                    : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border-slate-700/80'
                }`}
              >
                {topic.titleTh}
              </button>
            );
          })}
        </div>

        {/* Main Comparison Container */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
          {/* Header Bar with Tabs & Mode Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-800 bg-slate-900/90 gap-4">
            <div className="min-w-0">
              <div className="text-xs text-brand-400 font-mono font-semibold uppercase tracking-wider">
                {currentTopic.category}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white flex flex-wrap items-center gap-2">
                <span>{currentTopic.titleTh}</span>
                <span className="text-xs font-normal text-slate-400 font-mono">({currentTopic.titleEn})</span>
              </h3>
            </div>

            {/* TAB SELECTOR: JS vs TS vs Side-by-Side */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto max-w-full">
              <button
                onClick={() => setActiveTab('js')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'js'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-amber-400'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
                <span>Modern JavaScript ⭐</span>
              </button>

              <button
                onClick={() => setActiveTab('ts')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'ts'
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-blue-400'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-blue-400 inline-block"></span>
                <span>TypeScript (TS)</span>
              </button>

              <button
                onClick={() => setActiveTab('split')}
                className={`hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'split'
                    ? 'bg-slate-800 text-brand-300 border border-slate-700'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Columns className="w-3.5 h-3.5" />
                <span>เทียบเคียง 2 ฝั่ง</span>
              </button>
            </div>
          </div>

          {/* Topic Summary Card */}
          <div className="px-6 py-3.5 bg-slate-900/50 border-b border-slate-800/80 text-xs sm:text-sm text-slate-300 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">สาระสำคัญ:</strong> {currentTopic.conceptSummary}
            </div>
          </div>

          {/* Code Viewer Area */}
          <div className="p-4 sm:p-6">
            {activeTab === 'split' ? (
              // Side by Side View
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* JS Column */}
                <div className="min-w-0 rounded-xl bg-slate-900 border border-amber-900/30 overflow-hidden flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-800/80 border-b border-slate-700/50">
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></span>
                      Modern JavaScript
                    </span>
                    <button
                      onClick={() => handleCopy(currentTopic.jsCode)}
                      className="text-slate-400 hover:text-white p-1 rounded text-xs flex items-center gap-1 shrink-0"
                    >
                      <Copy className="w-3 h-3" />
                      <span>คัดลอก</span>
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed flex-1">
                    <code>{currentTopic.jsCode}</code>
                  </pre>
                </div>

                {/* TS Column */}
                <div className="min-w-0 rounded-xl bg-slate-900 border border-blue-900/30 overflow-hidden flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-800/80 border-b border-slate-700/50">
                    <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0"></span>
                      TypeScript (TS)
                    </span>
                    <button
                      onClick={() => handleCopy(currentTopic.tsCode)}
                      className="text-slate-400 hover:text-white p-1 rounded text-xs flex items-center gap-1 shrink-0"
                    >
                      <Copy className="w-3 h-3" />
                      <span>คัดลอก</span>
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed flex-1">
                    <code>{currentTopic.tsCode}</code>
                  </pre>
                </div>
              </div>
            ) : (
              // Single Tab View (JS or TS)
              <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden relative">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-850 border-b border-slate-800">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono min-w-0">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      activeTab === 'js' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {activeTab === 'js' ? 'Modern JavaScript' : 'TypeScript (Strict OOP)'}
                    </span>
                    <span className="text-slate-500">
                      {activeTab === 'js' ? 'ไฟล์: sample.js' : 'ไฟล์: sample.ts'}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(activeTab === 'js' ? currentTopic.jsCode : currentTopic.tsCode)}
                    className="flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'คัดลอกสำเร็จ!' : 'คัดลอกโค้ด'}</span>
                  </button>
                </div>

                <pre className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                  <code>{activeTab === 'js' ? currentTopic.jsCode : currentTopic.tsCode}</code>
                </pre>
              </div>
            )}

            {/* Bottom Analysis & Key Differences */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6">
              {/* Why TS is better in this topic */}
              <div className="md:col-span-7 p-4 rounded-xl bg-blue-950/40 border border-blue-900/40">
                <div className="flex items-center space-x-2 text-xs font-bold text-blue-400 mb-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>แนวทางต่อยอดเพิ่มเติมด้วย TypeScript (TS) ในหัวข้อนี้</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentTopic.whyTsBetter}
                </p>
              </div>

              {/* Key differences checklist */}
              <div className="md:col-span-5 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-xs font-bold text-slate-300 mb-2">
                  จุดแตกต่างสำคัญที่ต้องสังเกต:
                </div>
                <ul className="space-y-1.5">
                  {currentTopic.keyDifferences.map((diff, index) => (
                    <li key={index} className="text-xs text-slate-400 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0 mt-1.5"></span>
                      <span>{diff}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
