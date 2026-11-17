export interface CLOItem {
  id: string;
  code: string;
  title: string;
  description: string;
  weight: number;
  plo: string;
  ploTitle: string;
  teachingMethod: string;
  evaluationMethod: string;
}

export interface AssessmentItem {
  id: string;
  name: string;
  weight: number;
  category: 'formative' | 'summative';
  description: string;
  noAI: boolean;
}

export const COURSE_INFO = {
  code: "07-034-206",
  nameTh: "การเขียนโปรแกรมเชิงวัตถุ",
  nameEn: "Object Oriented Programming (OOP)",
  credits: "3.0 (2-2-5)",
  hoursTheory: 30,
  hoursPractice: 30,
  hoursSelfStudy: 75,
  faculty: "คณะวิทยาการจัดการ",
  university: "มหาวิทยาลัยนราธิวาสราชนครินทร์ (PNU)",
  instructor: "อาจารย์ ดร.สุรเชษฐ์ สังขพันธ์",
  instructorRole: "ผู้รับผิดชอบรายวิชาและผู้สอน",
  office: "ห้องพักอาจารย์ ชั้น 2 คณะวิทยาการจัดการ",
  phone: "081-897-2515",
  email: "surachet.sa@pnu.ac.th",
  officeHours: "ทุกวันพฤหัสบดี 09:00 - 11:00 น. (2 ชม./สัปดาห์)",
  room: "ห้องปฏิบัติการคอมพิวเตอร์ FMS504",
  targetGroup: "นักศึกษาชั้นปีที่ 2 ภาคการศึกษาปลาย",
  primaryTech: "JavaScript (ES6+) & TypeScript, Node.js, Vitest",
  nextCourseTech: "Web Apps (React/Vue + Hono) & Mobile (React Native)"
};

export const CLO_ITEMS: CLOItem[] = [
  {
    id: "clo-1",
    code: "CLO1",
    title: "ความรู้พื้นฐานเชิงวัตถุและการวิเคราะห์การทำงาน",
    description: "อธิบายหลักการเชิงวัตถุและวิเคราะห์ผลการทำงานของโปรแกรม JavaScript / TypeScript ได้ถูกต้อง",
    weight: 14,
    plo: "PLO 2 (Ap)",
    ploTitle: "วิเคราะห์ความต้องการทางธุรกิจโดยนำเทคโนโลยีดิจิทัลมาประยุกต์ใช้",
    teachingMethod: "อธิบายแนวคิด เปรียบเทียบ JS vs TS สาธิตโค้ด และฝึกคาดการณ์ผลลัพธ์ก่อนรัน",
    evaluationMethod: "แบบฝึกหัด, แบบทดสอบย่อย 1, และข้อสอบกลางภาค"
  },
  {
    id: "clo-2",
    code: "CLO2",
    title: "การวิเคราะห์และออกแบบคลาสทางธุรกิจ",
    description: "วิเคราะห์ความต้องการทางธุรกิจและออกแบบคลาส คุณลักษณะ เมธอด และความสัมพันธ์ของวัตถุให้สอดคล้องกับโจทย์",
    weight: 16,
    plo: "PLO 2 (Ap)",
    ploTitle: "วิเคราะห์ความต้องการทางธุรกิจโดยนำเทคโนโลยีดิจิทัลมาประยุกต์ใช้",
    teachingMethod: "ใช้โจทย์กรณีศึกษาทางธุรกิจ ฝึกออกแบบ Class Diagram และ TypeScript Interface",
    evaluationMethod: "ใบงานออกแบบ, แผนภาพคลาส, โครงงานร่าง 1, และข้อสอบ"
  },
  {
    id: "clo-3",
    code: "CLO3",
    title: "การพัฒนาโปรแกรมเชิงวัตถุตามข้อกำหนด",
    description: "พัฒนาโปรแกรมด้วย TypeScript/JS โดยใช้การห่อหุ้ม การสืบทอด การพ้องรูป คอลเลกชัน และส่วนติดต่อระบบได้ตามข้อกำหนด",
    weight: 35,
    plo: "PLO 2 (Ap)",
    ploTitle: "วิเคราะห์ความต้องการทางธุรกิจโดยนำเทคโนโลยีดิจิทัลมาประยุกต์ใช้",
    teachingMethod: "การปฏิบัติการเขียนโค้ดทีละขั้น สร้าง Class, Subclass, Interface และ Service Model",
    evaluationMethod: "งานปฏิบัติการแล็บ, โครงงานรายวิชา, สอบกลางภาค และสอบปลายภาค"
  },
  {
    id: "clo-4",
    code: "CLO4",
    title: "การทดสอบอัตโนมัติและแก้ข้อผิดพลาด",
    description: "ออกแบบกรณีทดสอบ (Unit Test ด้วย Vitest) ตรวจหาข้อผิดพลาด และปรับปรุงโค้ดที่ AI เสนอโดยมีหลักฐานการทดสอบ",
    weight: 18,
    plo: "PLO 2 (Ap)",
    ploTitle: "วิเคราะห์ความต้องการทางธุรกิจโดยนำเทคโนโลยีดิจิทัลมาประยุกต์ใช้",
    teachingMethod: "ฝึกออกแบบ Test Case และเขียน Unit Test อัตโนมัติ พร้อมตรวจโค้ดที่ AI สร้างขึ้น",
    evaluationMethod: "ชุดทดสอบ Vitest, รายงานผลทดสอบ, และรูบริกการแก้บั๊ก"
  },
  {
    id: "clo-5",
    code: "CLO5",
    title: "การสื่อสารทางเทคนิคและการทำงานร่วมกัน",
    description: "อธิบายแบบจำลอง โค้ด และผลการทดสอบด้วยภาษาไทยและศัพท์เทคนิคภาษาอังกฤษ พร้อมสื่อสารและร่วมตรวจงานกับผู้อื่น",
    weight: 8,
    plo: "PLO 5 (U)",
    ploTitle: "สื่อสารภาษาไทย และภาษาอื่นๆ ภายใต้ความหลากหลายของวัฒนธรรม",
    teachingMethod: "Peer Code Review, การนำเสนอความก้าวหน้าโครงงาน และการเขียนเอกสารอธิบายโค้ด",
    evaluationMethod: "การนำเสนอโครงงาน, เอกสารประกอบ และการตอบคำถามปากเปล่า (ไม่ใช้ AI)"
  },
  {
    id: "clo-6",
    code: "CLO6",
    title: "จริยธรรม วินัย และการเปิดเผยการใช้ AI",
    description: "ปฏิบัติงานอย่างซื่อสัตย์ มีวินัย อ้างอิงแหล่งที่มา เปิดเผยการใช้ AI (AI Disclosure Log) และรักษาความลับของข้อมูล",
    weight: 9,
    plo: "PLO 7 (U)",
    ploTitle: "แสดงออกถึงการมีความซื่อสัตย์สุจริต มีวินัย และจรรยาบรรณวิชาชีพ",
    teachingMethod: "กำหนดเกณฑ์ AI Usage Policy ชัดเจน ฝึกบันทึก Log การใช้ AI และใช้ข้อมูลจำลอง",
    evaluationMethod: "บันทึกการส่งงานตรงเวลา, แบบฟอร์ม AI Disclosure Log และการประเมินความซื่อสัตย์"
  }
];

export const ASSESSMENT_BREAKDOWN: AssessmentItem[] = [
  { id: "final", name: "สอบปลายภาค (Final Exam)", weight: 30, category: "summative", description: "สอบปฏิบัติการรายบุคคล วัดความรู้รวบยอด OOP บทที่ 6–10", noAI: true },
  { id: "midterm", name: "สอบกลางภาค (Midterm Exam)", weight: 20, category: "summative", description: "สอบปฏิบัติการรายบุคคล วัดพื้นฐาน OOP และ Class Design บทที่ 1–5", noAI: true },
  { id: "quizzes", name: "ทดสอบย่อย 3 ครั้ง (Quizzes)", weight: 10, category: "summative", description: "ครั้งละ ~3.3% จัดในสัปดาห์ที่ 3, 7 และ 12 เพื่อยืนยันความเข้าใจเดี่ยว", noAI: true },
  { id: "project", name: "โครงงานรายวิชา (Term Project)", weight: 10, category: "formative", description: "โครงงานพัฒนาโปรแกรมจำลองธุรกิจเชิงวัตถุ (ส่ง 3 ระยะ)", noAI: false },
  { id: "labs", name: "ปฏิบัติการแล็บรายสัปดาห์ (Labs)", weight: 10, category: "formative", description: "ใบงานปฏิบัติการในห้องเรียน 10 ใบงาน พร้อมชุดทดสอบ", noAI: false },
  { id: "exercises", name: "แบบฝึกหัดทบทวน (Exercises)", weight: 10, category: "formative", description: "แบบฝึกหัดแก้ปัญหา วิเคราะห์ผลโค้ด และเขียน Diagram", noAI: false },
  { id: "ethics", name: "จิตพิสัย & จริยธรรมการใช้ AI", weight: 10, category: "formative", description: "การเข้าเรียน การมีส่วนร่วม การส่งงานตรงเวลา และความโปร่งใสในการเปิดเผย AI", noAI: false }
];

export const GRADE_CRITERIA = [
  { grade: "A", min: 80, max: 100, color: "text-emerald-700 bg-emerald-50 border-emerald-300", desc: "ดีเยี่ยม (Excellent)" },
  { grade: "B+", min: 75, max: 79.99, color: "text-blue-700 bg-blue-50 border-blue-300", desc: "ดีมาก (Very Good)" },
  { grade: "B", min: 70, max: 74.99, color: "text-sky-700 bg-sky-50 border-sky-300", desc: "ดี (Good)" },
  { grade: "C+", min: 65, max: 69.99, color: "text-amber-700 bg-amber-50 border-amber-300", desc: "ค่อนข้างดี (Fairly Good)" },
  { grade: "C", min: 60, max: 64.99, color: "text-yellow-700 bg-yellow-50 border-yellow-300", desc: "พอใช้ (Fair)" },
  { grade: "D+", min: 55, max: 59.99, color: "text-orange-700 bg-orange-50 border-orange-300", desc: "อ่อน (Poor)" },
  { grade: "D", min: 50, max: 54.99, color: "text-rose-700 bg-rose-50 border-rose-300", desc: "อ่อนมาก (Very Poor)" },
  { grade: "F", min: 0, max: 49.99, color: "text-red-700 bg-red-50 border-red-300", desc: "ไม่ผ่าน (Failed)" }
];
