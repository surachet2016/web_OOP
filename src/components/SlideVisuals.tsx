import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { SlideKeyPoint, SlideTool, UmlClass, UmlMember } from '../data/slides/types';

interface VisualProps {
  isDark: boolean;
  fontScale: number;
}

const scaled = (clamp: string, fontScale: number): React.CSSProperties => ({
  fontSize: `calc(${clamp} * ${fontScale})`,
});

/** กล่อง UML Class Diagram 3 ส่วน (ชื่อคลาส / ข้อมูล / เมธอด) */
export const UmlClassCard: React.FC<VisualProps & { uml: UmlClass }> = ({ uml, isDark, fontScale }) => {
  const divider = isDark ? 'border-brand-400' : 'border-brand-700';

  const sectionLabel = (text: string) => (
    <div className={`font-sans text-[0.72em] font-semibold mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
      {text}
    </div>
  );

  const renderMember = (member: UmlMember) => {
    const isPrivate = member.visibility === '-';
    const tone = isPrivate
      ? isDark ? 'text-rose-400' : 'text-rose-600'
      : isDark ? 'text-emerald-400' : 'text-emerald-600';
    return (
      <li key={member.text} className="flex items-baseline gap-2.5">
        <span className={`font-bold shrink-0 w-[1ch] ${tone}`}>{member.visibility}</span>
        <span className={`min-w-0 break-words ${member.isStatic ? 'underline underline-offset-4 decoration-2' : ''}`}>
          {member.text}
        </span>
      </li>
    );
  };

  const hasStatic = [...uml.attributes, ...uml.methods].some((member) => member.isStatic);

  return (
    <figure className="w-full max-w-2xl mx-auto" style={scaled('clamp(0.9rem, 1.15vw, 1.35rem)', fontScale)}>
      <div
        role="img"
        aria-label={`UML Class Diagram ของคลาส ${uml.name}`}
        className={`rounded-lg border-2 overflow-hidden font-mono leading-relaxed ${divider} ${
          isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900 shadow-lg'
        }`}
      >
        <div className={`px-4 py-3 text-center ${isDark ? 'bg-brand-900' : 'bg-brand-100'}`}>
          {sectionLabel('ส่วนที่ 1: ชื่อคลาส')}
          <div className="font-bold text-[1.3em] leading-tight">{uml.name}</div>
        </div>
        <div className={`px-4 py-3 border-t-2 ${divider}`}>
          {sectionLabel('ส่วนที่ 2: ข้อมูล (Attributes)')}
          <ul className="space-y-0.5">{uml.attributes.map(renderMember)}</ul>
        </div>
        <div className={`px-4 py-3 border-t-2 ${divider}`}>
          {sectionLabel('ส่วนที่ 3: เมธอด (Methods)')}
          <ul className="space-y-0.5">{uml.methods.map(renderMember)}</ul>
        </div>
      </div>
      <figcaption
        className={`mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[0.85em] ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        <span>
          <strong className={`font-mono ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>+</strong> public
        </span>
        <span>
          <strong className={`font-mono ${isDark ? 'text-rose-400' : 'text-rose-600'}`}>-</strong> private
        </span>
        {hasStatic && (
          <span>
            <span className="underline underline-offset-4 decoration-2">ขีดเส้นใต้</span> = static
          </span>
        )}
      </figcaption>
    </figure>
  );
};

/** โค้ดต้นฉบับของแผนภาพ (เช่น Mermaid) พร้อมปุ่มคัดลอก */
export const DiagramSource: React.FC<{ source: string; fontScale: number }> = ({ source, fontScale }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(source);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950 overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <span className="text-xs sm:text-sm font-semibold text-slate-300">โค้ด Mermaid ที่พิมพ์</span>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm font-medium transition shrink-0"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอกโค้ด'}</span>
        </button>
      </div>
      <pre
        className="p-4 sm:p-5 font-mono text-slate-100 whitespace-pre-wrap break-words leading-relaxed"
        style={scaled('clamp(0.85rem, 1vw, 1.2rem)', fontScale)}
      >
        <code>{source}</code>
      </pre>
    </div>
  );
};

/** การ์ดหัวใจหลักของบท */
export const KeyPointCards: React.FC<VisualProps & { points: SlideKeyPoint[] }> = ({ points, isDark, fontScale }) => (
  <ol className="space-y-4 lg:space-y-5">
    {points.map((point, idx) => (
      <li
        key={point.title}
        className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border ${
          isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <span className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-brand-600 text-white font-extrabold text-xl lg:text-2xl flex items-center justify-center shrink-0">
          {idx + 1}
        </span>
        <div className="min-w-0">
          <h3
            className={`font-bold leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}
            style={scaled('clamp(1.15rem, 1.6vw, 1.9rem)', fontScale)}
          >
            {point.title}
          </h3>
          <p
            className={`mt-1 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}
            style={scaled('clamp(1rem, 1.25vw, 1.45rem)', fontScale)}
          >
            {point.description}
          </p>
          <code
            className={`mt-2 inline-block px-2.5 py-1 rounded-md font-mono border break-words ${
              isDark ? 'bg-slate-800 text-brand-300 border-slate-700' : 'bg-slate-100 text-brand-800 border-slate-300'
            }`}
            style={scaled('clamp(0.85rem, 1vw, 1.2rem)', fontScale)}
          >
            {point.example}
          </code>
        </div>
      </li>
    ))}
  </ol>
);

/** การ์ดแนะนำโปรแกรม */
export const ToolCards: React.FC<VisualProps & { tools: SlideTool[] }> = ({ tools, isDark, fontScale }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
    {tools.map((tool) => (
      <div
        key={tool.name}
        className={`p-4 sm:p-5 rounded-2xl border ${
          isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <h3
            className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}
            style={scaled('clamp(1.15rem, 1.5vw, 1.8rem)', fontScale)}
          >
            {tool.name}
          </h3>
          <span
            className={`px-2.5 py-0.5 rounded-full border font-semibold ${
              isDark
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                : 'bg-emerald-50 text-emerald-700 border-emerald-300'
            }`}
            style={scaled('clamp(0.75rem, 0.85vw, 1rem)', fontScale)}
          >
            {tool.tag}
          </span>
        </div>
        <p
          className={`mt-1.5 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}
          style={scaled('clamp(1rem, 1.2vw, 1.4rem)', fontScale)}
        >
          {tool.description}
        </p>
        {tool.url && (
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-2 inline-flex items-center gap-1.5 font-mono font-semibold hover:underline ${
              isDark ? 'text-brand-300' : 'text-brand-700'
            }`}
            style={scaled('clamp(0.9rem, 1.05vw, 1.25rem)', fontScale)}
          >
            {tool.url.replace('https://', '')}
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    ))}
  </div>
);
