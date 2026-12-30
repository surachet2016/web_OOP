import React from 'react';
import { COURSE_INFO } from '../data/cloData';
import { Mail, Phone, MapPin, Calendar, Heart, Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          {/* Col 1: Course Info */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center space-x-2 text-white font-bold text-base">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <Code2 className="w-5 h-5" />
              </div>
              <span>{COURSE_INFO.code} {COURSE_INFO.nameTh}</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md">
              รายวิชาในหลักสูตรบริหารธุรกิจบัณฑิต สาขาวิชาเทคโนโลยีดิจิทัลเพื่อธุรกิจ (มคอ.2 ปรับปรุง 65) คณะวิทยาการจัดการ มหาวิทยาลัยนราธิวาสราชนครินทร์
            </p>
            <div className="text-slate-500 font-mono text-[11px]">
              Object Oriented Programming with Modern JavaScript & TypeScript • Vitest Testing
            </div>
          </div>

          {/* Col 2: Instructor Contacts */}
          <div className="md:col-span-6 space-y-2.5">
            <h4 className="text-white font-bold text-sm mb-3">ข้อมูลการติดต่อผู้สอน</h4>
            <div className="flex items-center space-x-2 text-slate-300">
              <span className="font-semibold">{COURSE_INFO.instructor}</span>
              <span className="text-slate-500">({COURSE_INFO.instructorRole})</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
              <span>{COURSE_INFO.office} (สถานที่เรียน: {COURSE_INFO.room})</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-brand-400 shrink-0" />
              <span>เวลาให้คำปรึกษา: {COURSE_INFO.officeHours}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-brand-400 shrink-0" />
              <span>อีเมล: {COURSE_INFO.email} | โทรศัพท์: {COURSE_INFO.phone}</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div>
            © 2569 {COURSE_INFO.faculty} {COURSE_INFO.university}. สงวนลิขสิทธิ์
          </div>
          <div className="flex items-center space-x-1">
            <span>จัดทำเพื่อการจัดการเรียนรู้รายวิชา OOP</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
