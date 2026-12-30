import { ChapterSlides } from './types';

export const CH1_SLIDES: ChapterSlides = {
  chapterId: "ch1",
  chapterNumber: 1,
  titleTh: "บทที่ 1: แนวคิด OOP ยุคใหม่ และการตั้งค่าสภาพแวดล้อม",
  titleEn: "Modern OOP Concepts, Architecture & Node.js (Modern JavaScript) Environment",
  weekRange: "สัปดาห์ที่ 1",
  description: "การเปลี่ยนผ่านกระบวนทัศน์จาก Procedural (Python) สู่ Object-Oriented ด้วย Modern JavaScript เป็นหลัก และต่อยอดสู่ TypeScript พร้อมเครื่องมือและจริยธรรมการใช้ AI",
  totalSlides: 12,
  slides: [
    {
      id: 1,
      title: "บทที่ 1: แนวคิด OOP ยุคใหม่ และการตั้งค่าสภาพแวดล้อม",
      subtitle: "รหัสวิชา 07-034-206 การเขียนโปรแกรมเชิงวัตถุ (OOP) | ผู้สอน: อาจารย์ ดร.สุรเชษฐ์ สังขพันธ์",
      bullets: [
        "ยินดีต้อนรับสู่รายวิชา 07-034-206 คณะวิทยาการจัดการ มหาวิทยาลัยนราธิวาสราชนครินทร์ (ห้อง FMS504)",
        "หน่วยกิต: 3.0 (2-2-5) ทฤษฎี 30 ชั่วโมง / ปฏิบัติ 30 ชั่วโมง / ศึกษาค้นคว้าด้วยตนเอง 75 ชั่วโมง",
        "เป้าหมายรายวิชา: เปลี่ยนวิธีคิดจากการเขียนคำสั่งตามลำดับ สู่การออกแบบระบบที่มีโครงสร้าง นำกลับมาใช้ซ้ำได้ และปลอดภัย",
        "เชื่อมโยงเส้นทางอาชีพ: ปูทักษะภาษาและสถาปัตยกรรมสู่งาน Fullstack Web และ Mobile Application"
      ],
      instructorNote: "สร้างแรงบันดาลใจให้นักศึกษาเห็นว่า OOP ไม่ใช่แค่ไวยากรณ์ แต่เป็น 'วิธีคิดในการออกแบบซอฟต์แวร์ขนาดใหญ่'"
    },
    {
      id: 2,
      title: "การเปลี่ยนผ่านกระบวนทัศน์ (Programming Paradigms)",
      bullets: [
        "ปี 1: Procedural Programming (Python): เน้นขั้นตอนการทำงานและฟังก์ชันอิสระ",
        "ปัญหาเมื่อระบบโตขึ้น: ข้อมูลกับฟังก์ชันอยู่แยกกัน ใครก็แก้ข้อมูลได้ เช่น ผลลัพธ์กลายเป็น 999 ทั้งที่ไม่มีใครคำนวณ",
        "ปี 2: Object-Oriented Programming: รวม 'ข้อมูล (State)' กับ 'สิ่งที่ทำได้ (Behavior)' ไว้ใน 'ออบเจกต์ (Object)' เดียวกัน",
        "ตลอดเทอมนี้เราจะใช้เครื่องคิดเลขเครื่องเดียว แล้วทำให้เก่งขึ้นทีละบท"
      ],
      hasCode: true,
      jsCode: `// แบบ Procedural: ข้อมูลกับฟังก์ชันอยู่แยกกัน
let result = 0;
function add(a, b) { result = a + b; }
add(10, 5);
result = 999; // ใครก็แก้ได้ โดยไม่ต้องคำนวณ
console.log(result); // 999

// แบบ OOP: ข้อมูลกับปุ่มอยู่ในเครื่องเดียวกัน
const calculator = {
  result: 0,
  add(a, b) {
    this.result = a + b;
    return this.result;
  }
};
console.log(calculator.add(10, 5)); // 15`,
      tsCode: `// แบบ Procedural: ข้อมูลกับฟังก์ชันอยู่แยกกัน
let result: number = 0;
function add(a: number, b: number): void { result = a + b; }
add(10, 5);
result = 999; // ใครก็แก้ได้ โดยไม่ต้องคำนวณ
console.log(result); // 999

// แบบ OOP: ข้อมูลกับปุ่มอยู่ในเครื่องเดียวกัน
const calculator = {
  result: 0,
  add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  }
};
console.log(calculator.add(10, 5)); // 15`,
      instructorNote: "ถามนักศึกษาว่า ถ้าผลลัพธ์ผิดเป็น 999 แบบไหนหาตัวคนแก้ง่ายกว่ากัน ส่วนการป้องกันไม่ให้แก้ได้จริงจะเรียนในบทที่ 5"
    },
    {
      id: 3,
      title: "กายวิภาคของออบเจกต์ (Anatomy of an Object)",
      bullets: [
        "นึกถึงเครื่องคิดเลข 1 เครื่องบนโต๊ะ:",
        "1. สถานะหรือคุณลักษณะ (State / Properties): สิ่งที่เครื่องจำไว้ เช่น ชื่อเจ้าของและผลลัพธ์ล่าสุด",
        "2. พฤติกรรม (Behavior / Methods): ปุ่มที่กดได้ เช่น บวก ลบ คูณ หาร และล้างค่า",
        "3. เอกลักษณ์เฉพาะ (Identity): เครื่องคิดเลขรุ่นเดียวกัน 2 เครื่อง แม้หน้าจอแสดงเลขเดียวกัน ก็ยังเป็นคนละเครื่อง (คนละตำแหน่งในหน่วยความจำ)"
      ]
    },
    {
      id: 4,
      title: "4 เสาหลักของ OOP (The Four Pillars of OOP)",
      bullets: [],
      keyPoints: [
        {
          title: "Encapsulation (การห่อหุ้ม) - บทที่ 5",
          description: "ซ่อนผลลัพธ์ไว้ในเครื่อง เปลี่ยนได้ด้วยการกดปุ่มเท่านั้น",
          example: "#result"
        },
        {
          title: "Inheritance (การสืบทอด) - บทที่ 6",
          description: "เครื่องคิดเลขวิทยาศาสตร์ได้ปุ่มพื้นฐานมาครบ แล้วเพิ่มปุ่มของตัวเอง",
          example: "class ScientificCalculator extends Calculator { }"
        },
        {
          title: "Polymorphism (การพ้องรูป) - บทที่ 7",
          description: "สั่ง 'กดปุ่ม' เหมือนกัน แต่ปุ่มบวกกับปุ่มคูณให้คำตอบคนละแบบ",
          example: "button.press(6, 7);"
        },
        {
          title: "Abstraction (นามธรรม) - บทที่ 7",
          description: "ผู้ใช้รู้แค่ว่ากดปุ่มอะไร ไม่ต้องรู้ว่าวงจรข้างในทำงานอย่างไร",
          example: "calc.add(10, 5);"
        }
      ]
    },
    {
      id: 5,
      title: "ทำไมหลักสูตรปรับปรุงปี 2569 จึงเลือกใช้ Modern JavaScript และต่อยอด TypeScript?",
      bullets: [
        "1. เริ่มต้นง่ายและใช้งานจริงทันที (JS Primary): นักศึกษาเขียนคลาส, `#private`, `extends`, `super()` และรันบน Node.js ได้เลยโดยไม่ต้องติดตั้ง JDK หรือรัน Build ขั้นสูง",
        "2. ลดความสับสนเรื่องภาษา (Cognitive Load): ปี 1 Python -> ปี 2 OOP ด้วย Modern JS -> ต่อยอด TypeScript -> ปี 3-4 React/Hono/React Native อยู่ในระบบนิเวศเดียวกัน 100%",
        "3. ต่อยอดสู่ Type Safety (TS Secondary): เมื่อเข้าใจ OOP ด้วย JS แล้ว สามารถเติม Interface, Access Modifiers (`private/protected`) และ Generics ด้วย TypeScript เพื่อความปลอดภัยระดับองค์กร",
        "4. เป็นทักษะอันดับ 1 ของอุตสาหกรรม Web และ Mobile Application ยุคใหม่"
      ]
    },
    {
      id: 6,
      title: "สะพานเชื่อมทักษะ 4 ปี (4-Year Learning Pathway)",
      bullets: [
        "ปี 1: หลักการเขียนโปรแกรม (Python) -> วางรากฐาน Logic & Algorithm",
        "ปี 2: การเขียนโปรแกรมเชิงวัตถุ (วิชานี้: Modern JavaScript เป็นหลัก • ต่อยอด TypeScript) -> ออกแบบ Class & Architecture",
        "ปี 3: การพัฒนาเว็บแอปพลิเคชัน (React/Vue + Hono) -> นำ Class & Model ไปต่อยอดเป็น Fullstack Web",
        "ปี 4: โมบายแอปพลิเคชัน (React Native) & โครงงานจบ -> พัฒนาแอปพลิเคชันข้ามแพลตฟอร์มสู่ตลาดจริง"
      ]
    },
    {
      id: 7,
      title: "การเปรียบเทียบโค้ดแรก: Object ใน Modern JavaScript vs TypeScript (ต่อยอด)",
      bullets: [
        "ใน Modern JavaScript เราสร้าง Object Literal และ Method ได้กระชับ รันได้ทันทีบน Node.js หรือเบราว์เซอร์",
        "ข้อควรระวังใน JS: หากเผลอพิมพ์ชื่อ Property ผิด (เช่น `calculator.reslt`) จะไม่ถูกเตือนล่วงหน้า",
        "ต่อยอดใน TypeScript: เพิ่ม 'Interface' เพื่อล็อกโครงสร้างข้อมูล ให้ VS Code แจ้งเตือนจุดพิมพ์ผิดตั้งแต่ก่อนรัน"
      ],
      hasCode: true,
      jsCode: `// === Modern JavaScript ===
// สร้าง Object ได้เร็ว แต่ไม่มี Type ตรวจสอบ
const calculator = {
  ownerName: "สมหญิง",
  result: 0,
  add(a, b) {
    this.result = a + b;
    return this.result;
  }
};

console.log(calculator.add(10, 5)); // 15
// หากเผลอพิมพ์ calculator.reslt = 0; JS จะไม่เตือนเลย!`,
      tsCode: `// === TypeScript (TS) ===
// กำหนด Interface เพื่อเป็นสัญญาควบคุมโครงสร้าง
interface CalculatorInfo {
  ownerName: string;
  result: number;
  add(a: number, b: number): number;
}

const calculator: CalculatorInfo = {
  ownerName: "สมหญิง",
  result: 0,
  add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  }
};

console.log(calculator.add(10, 5)); // 15
// calculator.reslt = 0; // TS ขีดเส้นแดงแจ้ง Error ทันที!`
    },
    {
      id: 8,
      title: "เครื่องมือพัฒนาในห้องปฏิบัติการ FMS504",
      bullets: [
        "1. Node.js (v24+ LTS): สภาพแวดล้อมหลักสำหรับรัน Modern JavaScript โดยตรงด้วยคำสั่ง `node`",
        "   • Modern JavaScript คือ JavaScript ตั้งแต่มาตรฐาน ES2015 (หรือที่เรียกว่า ES6) จนถึง ES2026 ซึ่งออกรุ่นใหม่ทุกปี หากเจอคำว่า ES6 หรือ ES6+ ในเว็บอื่น ให้เข้าใจว่าเป็นภาษาเดียวกัน",
        "2. VS Code: โปรแกรมแก้ไขโค้ด พร้อม Extensions สำคัญ:",
        "   • Prettier (จัดรูปแบบโค้ดอัตโนมัติ)",
        "   • Error Lens (แสดงข้อผิดพลาดบนบรรทัดโค้ดทันที)",
        "3. Vitest & tsx (เครื่องมือเสริม): Vitest ใช้รัน Unit Test (`npx vitest run`) ส่วน tsx ใช้รันไฟล์ต่อยอด `.ts` (`npx tsx`)",
        "4. Git & GitHub: สำหรับสำรองข้อมูล ส่งงาน และทำ Code Review ร่วมกับผู้สอน"
      ]
    },
    {
      id: 9,
      title: "คำสั่งพื้นฐานและการทดสอบรันโปรแกรม",
      bullets: [
        "เปิด Terminal ใน VS Code (Ctrl + ` หรือ Cmd + `)",
        "ตรวจสอบเวอร์ชันของ Node.js: `node -v` และตั้งค่า ES Module: `npm pkg set type=module`",
        "รันไฟล์ JavaScript (หลัก): `node main.js` (หรือรันไฟล์ต่อยอด TS: `npx tsx main.ts`)",
        "ทดสอบเขียนโปรแกรมคำนวณสั้น ๆ เพื่อยืนยันความพร้อมของสภาพแวดล้อม"
      ],
      hasCode: true,
      jsCode: `// main.js (Modern JavaScript หลัก)
const ownerName = "สมชาย ใจดี";
const a = 10;
const b = 5;

console.log(\`สวัสดีคุณ \${ownerName}\`);
console.log(\`\${a} + \${b} = \${a + b}\`); // 10 + 5 = 15
console.log("รันสำเร็จด้วย node main.js!");`,
      tsCode: `// main.ts (TypeScript ต่อยอด)
const ownerName: string = "สมชาย ใจดี";
const a: number = 10;
const b: number = 5;

console.log(\`สวัสดีคุณ \${ownerName}\`);
console.log(\`\${a} + \${b} = \${a + b}\`); // 10 + 5 = 15
console.log("รันสำเร็จด้วย npx tsx main.ts!");`
    },
    {
      id: 10,
      title: "การใช้ Git และ GitHub เบื้องต้นสำหรับรายวิชา",
      bullets: [
        "การสร้าง Local Repository: `git init`",
        "การบันทึกความเปลี่ยนแปลง: `git add .` และ `git commit -m 'ข้อความอธิบาย'`",
        "การเชื่อมโยงกับ GitHub Classroom / Remote Repository: `git remote add origin <URL>`",
        "การส่งงาน: `git push -u origin main`",
        "ข้อตกลง: ทุกใบงานและโครงงานจะต้องส่งผ่านลิงก์ GitHub Repository ที่ถูกต้อง"
      ]
    },
    {
      id: 11,
      title: "นโยบายการใช้ AI และจริยธรรมคอมพิวเตอร์ (AI Policy)",
      bullets: [
        "ส่งเสริมการใช้ AI (Gemini, ChatGPT, Claude) ในฐานะ 'ผู้ช่วยสอน (AI Pair Programmer)':",
        "• ใช้ช่วยอธิบาย Error message ที่ไม่เข้าใจ",
        "• ใช้ขอแนวคิดการออกแบบ หรือขอตัวอย่าง Edge Cases",
        "เงื่อนไขสำคัญ:",
        "1. ห้ามคัดลอกโค้ดโดยไม่อ่านและไม่เข้าใจการทำงานเด็ดขาด (จะมีการสอบปากเปล่าสุ่มตรวจ)",
        "2. ต้องบันทึกการใช้งานใน 'AI Disclosure Log' แนบทุกชิ้นงาน",
        "3. การสอบกลางภาค ปลายภาค และ Quiz 3 ครั้ง ห้ามใช้ AI 100% เพื่อยืนยันความสามารถส่วนบุคคล"
      ]
    },
    {
      id: 12,
      title: "สรุปบทที่ 1 และกิจกรรมปฏิบัติการใบงานที่ 1",
      bullets: [
        "สรุป: OOP มุ่งเน้นการรวมข้อมูลและการทำงานไว้ใน Object เดียวกัน โดยใช้ Modern JavaScript เป็นหลัก และต่อยอด TypeScript เพื่อความปลอดภัย",
        "งานในชั่วโมงปฏิบัติการ (ใบงานที่ 1):",
        "1. ติดตั้ง Node.js (v24+), VS Code ตั้งค่า ES Module และสร้างเครื่องคิดเลขเครื่องแรกด้วย `node myCalculator.js` พร้อม `npx vitest run`",
        "2. สร้าง GitHub Repository สำหรับเก็บใบงานวิชา OOP ตลอดทั้งเทอม",
        "3. ทดลองตั้งคำถามกับ AI เรื่อง Node.js ES Module / TypeScript แล้วบันทึกลงใน AI Disclosure Log ฉบับแรก",
        "สัปดาห์หน้า: บทที่ 2 ชนิดข้อมูล ฟังก์ชัน และ Data Validation"
      ]
    }
  ]
};
