import React, { useState } from 'react';
import { CLO_ITEMS, ASSESSMENT_BREAKDOWN, GRADE_CRITERIA } from '../data/cloData';
import { Award, Calculator, CheckCircle2, ChevronRight, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';

export const OutcomesGrading: React.FC = () => {
  // Scores for calculator state
  const [scores, setScores] = useState({
    exercises: 8.5,
    labs: 9.0,
    quizzes: 8.0,
    project: 8.5,
    ethics: 9.5,
    midterm: 16.0,
    final: 24.0
  });

  const totalScore = (
    scores.exercises +
    scores.labs +
    scores.quizzes +
    scores.project +
    scores.ethics +
    scores.midterm +
    scores.final
  );

  const calculateGrade = (score: number) => {
    return GRADE_CRITERIA.find(g => score >= g.min) || GRADE_CRITERIA[GRADE_CRITERIA.length - 1];
  };

  const currentGrade = calculateGrade(totalScore);

  return (
    <section id="grading" className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Course Learning Outcomes & Evaluation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            ผลลัพธ์การเรียนรู้ (CLOs/PLOs) และเกณฑ์การตัดเกรด
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            เชื่อมโยงผลการเรียนรู้ระดับรายวิชาเข้ากับมาตรฐานหลักสูตร มคอ.2 พร้อมจำลองการคำนวณคะแนนแบบโปร่งใส
          </p>
        </div>

        {/* CLO Cards Grid */}
        <div className="mb-14">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span>ผลลัพธ์การเรียนรู้ระดับรายวิชา (CLOs Matrix)</span>
            <span className="text-xs font-normal text-slate-500">(สอดรับกับ มคอ.2 คณะวิทยาการจัดการ)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLO_ITEMS.map((clo) => (
              <div
                key={clo.id}
                className="p-5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-brand-300 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-brand-600 text-white shadow-sm">
                      {clo.code}
                    </span>
                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-800">{clo.weight}%</span>
                      <span className="text-[10px] text-slate-500 block">น้ำหนักคะแนน</span>
                    </div>
                  </div>

                  <h4 className="font-bold text-slate-900 text-sm mb-2 leading-snug">
                    {clo.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {clo.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between text-brand-700">
                    <span className="font-semibold">เชื่อมโยง PLO:</span>
                    <span className="font-mono font-bold bg-brand-50 px-1.5 py-0.5 rounded border border-brand-200">{clo.plo}</span>
                  </div>
                  <div className="text-slate-500 line-clamp-1" title={clo.ploTitle}>
                    {clo.ploTitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment Breakdown & Interactive Grade Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Assessment Breakdown Table */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
              <span>สัดส่วนคะแนนเก็บตลอดภาคเรียน (100 คะแนน)</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              แบ่งเป็น Formative (ประเมินระหว่างเรียน 50%) และ Summative (ประเมินรวบยอด 50%)
            </p>

            <div className="space-y-2.5">
              {ASSESSMENT_BREAKDOWN.map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${
                      item.category === 'summative' ? 'bg-rose-500' : 'bg-brand-500'
                    }`}></span>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800 flex flex-wrap items-center gap-1.5">
                        <span>{item.name}</span>
                        {item.noAI && (
                          <span className="text-[10px] bg-rose-50 text-rose-700 border border-rose-200 px-1.5 py-0.2 rounded font-semibold">
                            ห้ามใช้ AI
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">{item.description}</div>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-sm text-slate-900 shrink-0 pl-2">
                    {item.weight}%
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>นโยบายการสอบรายบุคคล:</strong> การทดสอบย่อย 3 ครั้ง, สอบกลางภาค และสอบปลายภาค รวม 60% เป็นการสอบในห้องแล็บโดยไม่ใช้เครื่องมือ AI เพื่อยืนยันความสามารถในการเขียนโปรแกรมและการออกแบบระบบด้วยตนเอง
              </div>
            </div>
          </div>

          {/* Interactive Calculator Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-6 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Calculator className="w-5 h-5 text-brand-400" />
                <h4 className="font-bold text-base text-white">เครื่องคำนวณเกรดจำลอง</h4>
              </div>
              <span className="text-xs text-slate-400">Interactive Tool</span>
            </div>

            {/* Score Sliders */}
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">แบบฝึกหัด (เต็ม 10)</span>
                  <span className="font-mono font-bold text-brand-400">{scores.exercises}</span>
                </div>
                <input
                  type="range" min="0" max="10" step="0.5"
                  value={scores.exercises}
                  onChange={(e) => setScores({ ...scores, exercises: parseFloat(e.target.value) })}
                  className="w-full accent-brand-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">ปฏิบัติการแล็บ (เต็ม 10)</span>
                  <span className="font-mono font-bold text-brand-400">{scores.labs}</span>
                </div>
                <input
                  type="range" min="0" max="10" step="0.5"
                  value={scores.labs}
                  onChange={(e) => setScores({ ...scores, labs: parseFloat(e.target.value) })}
                  className="w-full accent-brand-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">ทดสอบย่อย 3 ครั้ง (เต็ม 10)</span>
                  <span className="font-mono font-bold text-amber-400">{scores.quizzes}</span>
                </div>
                <input
                  type="range" min="0" max="10" step="0.5"
                  value={scores.quizzes}
                  onChange={(e) => setScores({ ...scores, quizzes: parseFloat(e.target.value) })}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">โครงงานรายวิชา (เต็ม 10)</span>
                  <span className="font-mono font-bold text-indigo-400">{scores.project}</span>
                </div>
                <input
                  type="range" min="0" max="10" step="0.5"
                  value={scores.project}
                  onChange={(e) => setScores({ ...scores, project: parseFloat(e.target.value) })}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">จิตพิสัย & จริยธรรม AI (เต็ม 10)</span>
                  <span className="font-mono font-bold text-purple-400">{scores.ethics}</span>
                </div>
                <input
                  type="range" min="0" max="10" step="0.5"
                  value={scores.ethics}
                  onChange={(e) => setScores({ ...scores, ethics: parseFloat(e.target.value) })}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">สอบกลางภาค (เต็ม 20)</span>
                  <span className="font-mono font-bold text-rose-400">{scores.midterm}</span>
                </div>
                <input
                  type="range" min="0" max="20" step="1"
                  value={scores.midterm}
                  onChange={(e) => setScores({ ...scores, midterm: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-300">สอบปลายภาค (เต็ม 30)</span>
                  <span className="font-mono font-bold text-rose-400">{scores.final}</span>
                </div>
                <input
                  type="range" min="0" max="30" step="1"
                  value={scores.final}
                  onChange={(e) => setScores({ ...scores, final: parseFloat(e.target.value) })}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Total Result Badge */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-400">คะแนนรวมสะสม</div>
                <div className="text-3xl font-extrabold text-white font-mono">
                  {totalScore.toFixed(1)} <span className="text-sm text-slate-400 font-sans">/ 100</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-400 mb-1">เกรดที่คาดว่าจะได้</div>
                <div className="inline-block px-4 py-1.5 rounded-xl text-2xl font-black bg-gradient-to-r from-brand-500 to-indigo-500 text-white shadow-lg">
                  {currentGrade.grade}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">{currentGrade.desc}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
