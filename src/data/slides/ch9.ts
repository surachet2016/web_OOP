import { ChapterSlides } from './types';

export const CH9_SLIDES: ChapterSlides = {
  chapterId: "ch9",
  chapterNumber: 9,
  titleTh: "บทที่ 9: สถาปัตยกรรม OOP สู่การเชื่อมต่อ Web UI และ API",
  titleEn: "Layered Architecture, Web UI & API Integration",
  weekRange: "สัปดาห์ที่ 14",
  description: "การแยกชั้นสถาปัตยกรรม (Separation of Concerns), การนำคลาส OOP ไปเชื่อมต่อกับหน้าเว็บจริง (Modern Web แทน JavaFX), การสร้าง Service Layer เพื่อปูทางสู่ React/Vue, Hono API และ Supabase ในปี 3",
  totalSlides: 14,
  slides: [
    {
      id: 1,
      title: "บทที่ 9: สถาปัตยกรรม OOP สู่การเชื่อมต่อ Web UI และ API",
      subtitle: "การเชื่อมต่อสถาปัตยกรรมเชิงวัตถุเข้ากับหน้าเว็บและระบบส่วนติดต่อผู้ใช้งาน",
      bullets: [
        "ในบทที่ 1–8 เราได้พัฒนาคลาสและทดสอบผลลัพธ์ผ่าน Terminal และ Vitest",
        "ในอดีต วิชา OOP มักใช้ JavaFX หรือ Swing ในการสร้างหน้าต่างเดสก์ท็อป ซึ่งปัจจุบันแทบไม่มีการใช้งานในตลาดงานแล้ว",
        "ในหลักสูตรปรับปรุงปี 2569 เรานำคลาส Modern JavaScript และ TypeScript ที่เขียนไว้ไปเชื่อมต่อกับ Modern Web Interface (HTML/CSS/JS) ทันที",
        "นี่คือสะพานเชื่อมที่ส่งตรงสู่วิชา 'การพัฒนาเว็บแอปพลิเคชัน (React/Vue + Hono)' ในเทอมถัดไปอย่างไร้รอยต่อ!"
      ]
    },
    {
      id: 2,
      title: "สถาปัตยกรรม 3 ชั้น (3-Tier Layered Architecture)",
      subtitle: "แบ่งโค้ดเป็นชั้นตามหน้าที่ เหมือนเครื่องคิดเลขจริงที่แยกปุ่ม วงจร และหน่วยความจำ",
      bullets: [],
      keyPoints: [
        {
          title: "Presentation Layer = หน้าจอและปุ่ม",
          description: "ส่วนที่ผู้ใช้เห็นและกด มีหน้าที่รับค่าและแสดงผลเท่านั้น",
          example: "index.html + app.js"
        },
        {
          title: "Service Layer = วงจรคำนวณ",
          description: "ตรวจข้อมูล คำนวณ และบันทึกประวัติ ไม่รู้จักหน้าจอเลย",
          example: "calculatorService.js"
        },
        {
          title: "Data Layer = หน่วยความจำ",
          description: "เก็บประวัติการคำนวณ วันนี้เก็บในแรม วันหน้าเปลี่ยนเป็นฐานข้อมูล Supabase ได้",
          example: "#history"
        }
      ]
    },
    {
      id: 3,
      title: "หลักการแบ่งแยกหน้าที่ (Separation of Concerns - SoC)",
      bullets: [
        "กฎเหล็กของการออกแบบซอฟต์แวร์:",
        "• หน้าจอ (UI) ห้ามมีสูตรคำนวณเด็ดขาด! หน้าที่มีแค่รับค่าจากช่องกรอกและแสดงคำตอบ",
        "• กฎธุรกิจ (Business Rules) ต้องอยู่ข้างใน Service Class หรือ Domain Class เท่านั้น",
        "ประโยชน์: หากวันหนึ่งเปลี่ยนหน้าจอจาก Web เป็น Mobile App (React Native) เราสามารถยกก้อน Service และ Model ไปใช้ต่อได้ทันที 100%!"
      ]
    },
    {
      id: 4,
      title: "การสร้างโมเดลบริการ (Service Layer) ใน JS และ TS",
      bullets: [
        "แยกการคำนวณออกจาก UI ด้วย Service Class",
        "สังเกต: ในคลาสนี้ไม่มีคำว่า `document` หรือ HTML เลย จึงทดสอบได้โดยไม่ต้องเปิดเว็บ",
        "ต่อยอดใน TS: เพิ่ม Interface กำกับรูปแบบประวัติ"
      ],
      hasCode: true,
      jsCode: `// calculatorService.js: คำนวณอย่างเดียว ไม่รู้จักหน้าเว็บ
class CalculatorService {
  #history = [];

  add(a, b) {
    const result = a + b;
    this.#history.push({ text: \`\${a} + \${b} = \${result}\`, result });
    return result;
  }

  getHistory() { return [...this.#history]; }
}

const service = new CalculatorService();
service.add(10, 5);
console.log(service.getHistory()[0].text); // 10 + 5 = 15`,
      tsCode: `// calculatorService.ts: มี Interface กำกับข้อมูล
interface HistoryItem { text: string; result: number; }

class CalculatorService {
  private history: HistoryItem[] = [];
  public add(a: number, b: number): number {
    const result = a + b;
    this.history.push({ text: \`\${a} + \${b} = \${result}\`, result });
    return result;
  }

  getHistory(): HistoryItem[] { return [...this.history]; }
}
const service = new CalculatorService();
service.add(10, 5);
console.log(service.getHistory()[0].text); // 10 + 5 = 15`
    },
    {
      id: 5,
      title: "การเชื่อมต่อกับ DOM (Document Object Model)",
      bullets: [
        "ดึง Element จากหน้าเว็บด้วย `document.getElementById('...')`",
        "ค่าจากช่องกรอกเป็นข้อความเสมอ ต้องแปลงด้วย `Number()` ก่อน (บทที่ 2)",
        "ผูก Event `click` เข้ากับเมธอดของ Service โดยไม่เขียนสูตรคำนวณปนใน Event Handler"
      ],
      hasCode: true,
      jsCode: `// app.js: เชื่อมปุ่มบนหน้าเว็บเข้ากับ Service
import { CalculatorService } from "./calculatorService.js";

const service = new CalculatorService();
const inputA = document.getElementById("number-a");
const inputB = document.getElementById("number-b");
const screen = document.getElementById("screen");
const addButton = document.getElementById("add-btn");

addButton.addEventListener("click", () => {
  const a = Number(inputA.value);
  const b = Number(inputB.value);
  screen.textContent = service.calculate(a, "+", b);
});`,
      tsCode: `// app.ts
import { CalculatorService } from "./calculatorService";

const service = new CalculatorService();
const inputA = document.getElementById("number-a") as HTMLInputElement;
const inputB = document.getElementById("number-b") as HTMLInputElement;
const screen = document.getElementById("screen") as HTMLElement;
const addButton = document.getElementById("add-btn") as HTMLButtonElement;

addButton.addEventListener("click", (): void => {
  const a: number = Number(inputA.value);
  const b: number = Number(inputB.value);
  screen.textContent = String(service.calculate(a, "+", b));
});`
    },
    {
      id: 6,
      title: "การจำลอง Web API (RESTful API Simulation)",
      bullets: [
        "ในโลกจริง Frontend ไม่ได้คุยกับ Class ตรงๆ เสมอไป แต่คุยผ่าน HTTP API",
        "เราสามารถจำลอง Endpoint พื้นฐานตามมาตรฐาน REST:",
        "• `GET /api/calculations`: ดึงประวัติการคำนวณทั้งหมด",
        "• `POST /api/calculations`: ส่งโจทย์ใหม่ไปคำนวณ",
        "• `GET /api/calculations/:id`: ดูประวัติรายการเดียว",
        "ปูทางสู่วิชาถัดไป: ซึ่งนักศึกษาจะได้เขียน API จริงด้วย Framework Hono บน Cloudflare Workers!"
      ]
    },
    {
      id: 7,
      title: "ความเชื่อมโยงกับ Hono API และ Backend ยุคใหม่",
      bullets: [
        "Hono เป็น Web Framework ยุคใหม่ที่เขียนด้วย TypeScript โดยกำเนิดและเร็วที่สุดในโลก",
        "สังเกตว่าเมื่อเราออกแบบ Interface ในวิชานี้ไว้แล้ว ในวิชา Web Application เราเพียงนำ Interface เดิมไปใส่เป็น Schema ของ Hono ได้ทันที:",
        "`app.post('/api/calculations', async (c) => { const body = await c.req.json<CalculationInput>(); ... })`"
      ]
    },
    {
      id: 8,
      title: "ความเชื่อมโยงกับ React Components",
      bullets: [
        "ในวิชาการพัฒนาเว็บแอปพลิเคชัน (React):",
        "• Component ของ React คือฟังก์ชันที่คืนค่า UI",
        "• ข้อมูลที่ส่งเข้ามาใน Component จะถูกควบคุมด้วย TypeScript `interface Props`",
        "• การเขียน Class และ Type ให้แน่นในวิชา OOP จะทำให้นักศึกษาเขียน React ได้อย่างมั่นใจ ไม่เกิดปัญหา Type Error กวนใจ"
      ]
    },
    {
      id: 9,
      title: "การเก็บรักษาข้อมูล (Data Persistence) สู่ Supabase",
      bullets: [
        "ที่ผ่านมาข้อมูลที่เราสร้างถูกเก็บในแรม (In-Memory) เมื่อปิดโปรแกรม ข้อมูลจะหายไป",
        "ในระบบจริง เราจะเชื่อมต่อเข้ากับฐานข้อมูลคลาวด์ เช่น Supabase (PostgreSQL)",
        "ประวัติการคำนวณของเราแปลงเป็นตาราง `calculations` ได้ตรง ๆ โดย `id`, `text` และ `result` กลายเป็นคอลัมน์"
      ]
    },
    {
      id: 10,
      title: "กรณีศึกษา: สร้างเครื่องคิดเลขบนหน้าเว็บ (Web Calculator)",
      bullets: [
        "นำเครื่องคิดเลขที่ทำมาทั้งเทอมขึ้นหน้าเว็บจริง:",
        "1. มีช่องกรอกตัวเลข 2 ช่อง และปุ่ม `+` `-` `*` `/`",
        "2. กดปุ่มแล้วเรียก `service.calculate(a, operator, b)` และแสดงคำตอบบนหน้าจอ",
        "3. แสดงรายการประวัติด้านล่าง ลบทีละรายการหรือล้างทั้งหมดได้",
        "4. ถ้าหารด้วย 0 ให้แสดงข้อความเตือนบนหน้าจอ แทนที่จะปล่อยให้เงียบ"
      ]
    },
    {
      id: 11,
      title: "การทดสอบ Service Layer โดยไม่ต้องพึ่งหน้าจอ UI",
      bullets: [
        "ข้อดีอันทรงพลังของการแยกชั้น SoC: เราสามารถเขียน Unit Test ทดสอบ Logic ทั้งหมดของ `CalculatorService` ได้โดยไม่ต้องเปิดหน้าเว็บเลยแม้แต่วินาทีเดียว",
        "หน้าเว็บพังหรือปุ่มกดไม่ติด เป็นเรื่องของ UI แต่วงจรคำนวณผ่านการตรวจด้วย Vitest แล้ว จึงรู้ทันทีว่าต้องไปแก้ที่หน้าจอ"
      ]
    },
    {
      id: 12,
      title: "การใช้ AI ช่วยสร้างส่วนติดต่อผู้ใช้ (UI Prototyping)",
      bullets: [
        "นักศึกษาสามารถนำคลาส Modern JavaScript / TypeScript ที่ออกแบบเสร็จแล้ว ป้อนให้ AI แล้วขอให้ AI ช่วยออกแบบหน้าจอ HTML/CSS เบื้องต้นสำหรับทดสอบได้",
        "เงื่อนไข: ต้องเข้าใจโค้ดที่ AI สร้าง และผูก Event Listener กับคลาสของตนเองอย่างถูกต้อง พร้อมบันทึกใน AI Disclosure Log"
      ]
    },
    {
      id: 13,
      title: "สรุปบทที่ 9 และกิจกรรมปฏิบัติการใบงานที่ 9",
      bullets: [
        "สรุป: สถาปัตยกรรม 3 ชั้น (Presentation, Service, Data) ทำให้ซอฟต์แวร์มีความยืดหยุ่นสูง พร้อมเชื่อมต่อกับ Web, Mobile และ Database",
        "ใบงานที่ 9 ในห้องแล็บ (`calculatorService.js`):",
        "• สร้าง Service Class `CalculatorService` (มี `#history`, `calculate`, `getHistory`, `removeHistory`, `getSummary`, `clearHistory`)",
        "• เชื่อมต่อกับหน้าเว็บ `index.html` และ `app.js` ผ่าน DOM Events",
        "• เขียนชุดทดสอบ Vitest (`calculatorService.test.js`) 4 กรณีทดสอบโดยไม่ต้องเปิดเบราว์เซอร์",
        "สัปดาห์หน้า: บทที่ 10 การบูรณาการระบบ การตรวจทานโค้ด (Peer Review) และส่งมอบผลงาน"
      ]
    },
    {
      id: 14,
      title: "เตรียมความพร้อมสัปดาห์ที่ 15 (Final Project Showcase)",
      bullets: [
        "สัปดาห์ที่ 15 จะเป็นการนำเสนอผลงานโครงงานของแต่ละกลุ่มในห้องแล็บ FMS504",
        "สิ่งที่ต้องเตรียมพร้อม:",
        "1. สไลด์นำเสนอสั้นๆ 5 นาที (ภาพรวมระบบ, Class Diagram, จุดเด่นของสถาปัตยกรรม)",
        "2. การสาธิตการทำงานจริงของโปรแกรม (Live Demo)",
        "3. แสดงผลการรันชุดทดสอบ Vitest และตาราง AI Disclosure Log ฉบับสมบูรณ์"
      ]
    }
  ]
};
