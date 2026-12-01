import React, { useState } from 'react';
import { BookOpen, Code2, Award, Rocket, Menu, X, Sparkles, Presentation, FileText, Laptop } from 'lucide-react';
import { COURSE_INFO } from '../data/cloData';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'pathway', label: 'เส้นทาง 4 ปี', icon: Rocket },
    { id: 'comparison', label: 'เปรียบเทียบ JS vs TS', icon: Code2 },
    { id: 'slides', label: 'ภาคทฤษฎี (สไลด์)', icon: Presentation },
    { id: 'practical', label: 'ภาคปฏิบัติ (Playground)', icon: Laptop },
    { id: 'worksheets', label: 'ใบงานแล็บ', icon: FileText },
    { id: 'syllabus', label: 'แผนการสอน 15 สัปดาห์', icon: BookOpen },
    { id: 'grading', label: 'CLOs & ประเมินผล', icon: Award },
    { id: 'project', label: 'โครงงาน & AI จริยธรรม', icon: Sparkles },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[4.25rem] py-2">
          {/* Logo & Course Title */}
          <div
            className="flex items-center space-x-3 cursor-pointer shrink-0 mr-4"
            onClick={() => handleNavClick('hero')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-700 flex items-center justify-center text-white font-bold shadow-md shadow-brand-500/20 shrink-0">
              <Code2 className="w-6 h-6" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center space-x-2 leading-none mb-1">
                <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-brand-100 text-brand-800 tracking-tight">
                  {COURSE_INFO.code}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">ภาคปลาย 2569</span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 leading-normal whitespace-nowrap">
                {COURSE_INFO.nameTh}
              </h1>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-0.5 xl:space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center space-x-1 px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-semibold'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Always-visible Day/Night Toggle + CTA + Mobile Menu */}
          <div className="flex items-center space-x-2 shrink-0 ml-2">
            <ThemeToggle />

            <a
              href="#practical"
              onClick={() => handleNavClick('practical')}
              className="hidden xl:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition whitespace-nowrap"
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>ห้องทดลองภาคปฏิบัติ</span>
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-600"
              >
                <Icon className="w-4 h-4 text-brand-600" />
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};
