import { ChapterSlides } from './types';

export const CH1_SLIDES: ChapterSlides = {
  chapterId: "ch1",
  chapterNumber: 1,
  titleTh: "บทที่ 1: แนวคิด OOP ยุคใหม่ และการตั้งค่าสภาพแวดล้อม",
  titleEn: "Modern OOP Concepts, Architecture & Node/TS Environment",
  weekRange: "สัปดาห์ที่ 1",
  description: "การเปลี่ยนผ่านกระบวนทัศน์จาก Procedural (Python) สู่ Object-Oriented, ทำไมต้องใช้ TypeScript แทน Java ในปัจจุบัน, เครื่องมือ และจริยธรรมการใช้ AI",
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
        "ปี 1: Procedural Programming (ภาษา Python): เน้นขั้นตอนการทำงาน (Step-by-step logic), Flowchart, และฟังก์ชันอิสระ",
        "ปัญหาของ Procedural เมื่อระบบโตขึ้น: ข้อมูล (Data) กับฟังก์ชันแยกจากกัน ฟังก์ชันใดๆ ก็แก้ไขข้อมูลได้ ทำให้เกิดบั๊กและควบคุมยาก",
        "ปี 2: Object-Oriented Programming (เชิงวัตถุ): รวม 'ข้อมูล (State)' และ 'ฟังก์ชันที่ทำงานกับข้อมูลนั้น (Behavior)' เข้าเป็นก้อนเดียวกัน เรียกว่า 'ออบเจกต์ (Object)'",
        "ประโยชน์: มีขอบเขตชัดเจน ป้องกันข้อมูลถูกแก้ไขมั่ว และแบ่งงานกันทำในทีมได้ง่าย"
      ],
      diagramMermaid: `flowchart LR
        subgraph Procedural["Procedural (Python เดิม)"]
          D["Global Data"] --> F1["calculatePrice()"]
          D --> F2["applyDiscount()"]
          D --> F3["updateInventory()"]
        end
        subgraph OOP["Object-Oriented (เชิงวัตถุ)"]
          Obj["📦 Object (Product)<br/>-------------------------<br/>State: id, name, price, stock<br/>Behavior: buy(), restock(), getPrice()"]
        end`
    },
    {
      id: 3,
      title: "กายวิภาคของออบเจกต์ (Anatomy of an Object)",
      bullets: [
        "1. สถานะหรือคุณลักษณะ (State / Attributes / Properties): ข้อมูลที่ออบเจกต์ครอบครอง เช่น รหัสสินค้า, ชื่อ, ราคา, จำนวนคงเหลือ",
        "2. พฤติกรรมหรือการทำงาน (Behavior / Methods): สิ่งที่ออบเจกต์นั้นสามารถทำได้ เช่น คำนวณภาษี, ตรวจสอบสต็อก, สั่งซื้อ",
        "3. เอกลักษณ์เฉพาะ (Identity): แม้ออบเจกต์สองชิ้นจะมีข้อมูลเหมือนกันทุกอย่าง แต่ถือว่าเป็นคนละก้อนในหน่วยความจำ (Memory Address)"
      ]
    },
    {
      id: 4,
      title: "4 เสาหลักของ OOP (The Four Pillars of OOP)",
      bullets: [
        "1. Encapsulation (การห่อหุ้ม): ซ่อนข้อมูลสำคัญไว้ข้างใน อนุญาตให้แก้ไขผ่านเมธอดที่ตรวจสอบความถูกต้องแล้วเท่านั้น",
        "2. Inheritance (การสืบทอด): คลาสลูกสามารถรับทอดคุณสมบัติจากคลาสแม่ได้โดยไม่ต้องเขียนใหม่ซ้ำซ้อน",
        "3. Polymorphism (การพ้องรูป): เรียกใช้คำสั่งเดียวกัน แต่ออบเจกต์ต่างชนิดกันสามารถตอบสนองด้วยพฤติกรรมเฉพาะของตนเอง",
        "4. Abstraction (การแยกส่วนนามธรรม): ซ่อนความซับซ้อนของการทำงานภายใน แสดงเฉพาะส่วนที่ผู้ใช้งานภายนอกจำเป็นต้องรู้"
      ],
      diagramMermaid: `flowchart TD
        OOP["OOP 4 Pillars"] --> Enc["🛡️ Encapsulation<br/>ซ่อนและปกป้องข้อมูล"]
        OOP --> Inh["🧬 Inheritance<br/>สืบทอดและต่อยอด"]
        OOP --> Poly["🎭 Polymorphism<br/>หลากรูปแบบในคำสั่งเดียว"]
        OOP --> Abs["🔌 Abstraction<br/>กำหนดสัญญาระบบ"]`
    },
    {
      id: 5,
      title: "ทำไมหลักสูตรปรับปรุงปี 2569 จึงเลือกใช้ TypeScript แทน Java?",
      bullets: [
        "1. ลดความสับสนเรื่องภาษา (Cognitive Load): นักศึกษาไม่ต้องจำ Syntax ใหม่ทุกเทอม (ปี 1 Python -> ปี 2 TS -> ปี 3-4 TS)",
        "2. ตอบสนองแนวคิด OOP ได้สมบูรณ์เทียบเท่า Java: มี Class, Interface, `private/public/protected`, Abstract Class, Generics ครบถ้วน",
        "3. รันเร็วและน้ำหนักเบา: ไม่ต้องติดตั้ง JDK ขนาดใหญ่หรือคอนฟิก Maven/Gradle ที่ซับซ้อน ใช้เพียง Node.js และ tsx",
        "4. เป็นภาษายอดนิยมอันดับ 1 ของโลกในการพัฒนา Web และ Mobile ยุคใหม่"
      ]
    },
    {
      id: 6,
      title: "สะพานเชื่อมทักษะ 4 ปี (4-Year Learning Pathway)",
      bullets: [
        "ปี 1: หลักการเขียนโปรแกรม (Python) -> วางรากฐาน Logic & Algorithm",
        "ปี 2: การเขียนโปรแกรมเชิงวัตถุ (วิชานี้ด้วย JS ES6 + TypeScript) -> ออกแบบ Class, Data Models & Architecture",
        "ปี 3: การพัฒนาเว็บแอปพลิเคชัน (React/Vue + Hono) -> ใช้ TS นำ Model เดิมไปต่อยอดเป็น Fullstack Web",
        "ปี 4: โมบายแอปพลิเคชัน (React Native) & โครงงานจบ (AI Antigravity) -> พัฒนาแอปพลิเคชันมือถือข้ามแพลตฟอร์มด้วย TS 100%"
      ]
    },
    {
      id: 7,
      title: "การเปรียบเทียบโค้ดแรก: Object ใน JS ES6 vs TypeScript",
      bullets: [
        "ใน JavaScript เราสร้าง Object Literal ได้ทันที แต่อาจพิมพ์ชื่อ Property ผิดโดยไม่มีการแจ้งเตือน",
        "ใน TypeScript เราสามารถสร้าง 'Interface' เพื่อเป็นแบบสัญญากำหนดชนิดข้อมูลล่วงหน้า",
        "เมื่อมี Interface ตัว Editor (VS Code) จะมีระบบ Auto-complete ช่วยพิมพ์และขีดเส้นใต้สีแดงเตือนทันทีหากสะกดผิด"
      ],
      hasCode: true,
      jsCode: `// === JavaScript (ES6) ===
// สร้าง Object ได้เร็ว แต่ไม่มี Type ตรวจสอบ
const product = {
  id: "P001",
  name: "คีย์บอร์ดกลไก",
  price: 1590,
  getDetails() {
    return \`\${this.name} (\${this.price} บาท)\`;
  }
};

console.log(product.getDetails());
// หากเผลอพิมพ์ product.prce = 999; JS จะไม่เตือนเลย!`,
      tsCode: `// === TypeScript (TS) ===
// กำหนด Interface เพื่อเป็นสัญญาควบคุมโครงสร้าง
interface ProductInfo {
  id: string;
  name: string;
  price: number;
  getDetails(): string;
}

const product: ProductInfo = {
  id: "P001",
  name: "คีย์บอร์ดกลไก",
  price: 1590,
  getDetails(): string {
    return \`\${this.name} (\${this.price} บาท)\`;
  }
};

console.log(product.getDetails());
// product.prce = 999; // TS ขีดเส้นแดงแจ้ง Error ทันที!`,
      codeExplanation: "TypeScript ช่วยดักจับ Human Error ได้ตั้งแต่ขั้นตอนการพิมพ์โค้ด ช่วยประหยัดเวลา Debug ในห้องแล็บ"
    },
    {
      id: 8,
      title: "เครื่องมือพัฒนาในห้องปฏิบัติการ FMS504",
      bullets: [
        "1. Node.js (v20+ LTS): สภาพแวดล้อมสำหรับรัน JavaScript/TypeScript",
        "2. VS Code: โปรแกรมแก้ไขโค้ด พร้อม Extensions สำคัญ:",
        "   • Prettier (จัดรูปแบบโค้ดอัตโนมัติ)",
        "   • Error Lens (แสดงข้อผิดพลาดบนบรรทัดโค้ดทันที)",
        "3. tsx (TypeScript Execute): คำสั่งสำหรับรันไฟล์ .ts ได้ทันทีเหมือนรัน Python โดยไม่ต้องเสียเวลาคอมไพล์เป็น .js",
        "4. Git & GitHub: สำหรับสำรองข้อมูล ส่งงาน และทำ Code Review ร่วมกับผู้สอน"
      ]
    },
    {
      id: 9,
      title: "คำสั่งพื้นฐานและการทดสอบรันโปรแกรม",
      bullets: [
        "เปิด Terminal ใน VS Code (Ctrl + ` หรือ Cmd + `)",
        "ตรวจสอบเวอร์ชันของ Node.js: `node -v`",
        "รันไฟล์ TypeScript ด้วย tsx: `npx tsx main.ts`",
        "ทดสอบเขียนโปรแกรมแสดงผลชื่อ-สกุล และรหัสนักศึกษา เพื่อยืนยันความพร้อมของสภาพแวดล้อม"
      ],
      hasCode: true,
      jsCode: `// main.js
console.log("ยินดีต้อนรับสู่วิชา OOP (JavaScript)");
const studentName = "สมชาย ใจดี";
console.log(\`สวัสดีคุณ \${studentName}\`);`,
      tsCode: `// main.ts
const courseCode: string = "07-034-206";
const courseName: string = "การเขียนโปรแกรมเชิงวัตถุ";

console.log(\`กำลังเรียนวิชา: \${courseCode} - \${courseName}\`);
console.log("รันสำเร็จด้วย npx tsx!");`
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
        "สรุป: OOP มุ่งเน้นการรวมข้อมูลและการทำงานไว้ใน Object เดียวกัน โดยมี TS เป็นเครื่องมือที่ทันสมัยและปลอดภัย",
        "งานในชั่วโมงปฏิบัติการ (ใบงานที่ 1):",
        "1. ติดตั้ง Node.js, VS Code และทดสอบรันไฟล์ TS ผ่าน `npx tsx`",
        "2. สร้าง GitHub Repository สำหรับเก็บใบงานวิชา OOP ตลอดทั้งเทอม",
        "3. ทดลองตั้งคำถามกับ AI เรื่อง OOP แล้วบันทึกลงใน AI Disclosure Log ฉบับแรก",
        "สัปดาห์หน้า: บทที่ 2 ระบบชนิดข้อมูล (Type Safety), ฟังก์ชัน และ Data Validation"
      ]
    }
  ]
};
