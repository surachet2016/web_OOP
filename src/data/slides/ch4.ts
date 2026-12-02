import { ChapterSlides } from './types';

export const CH4_SLIDES: ChapterSlides = {
  chapterId: "ch4",
  chapterNumber: 4,
  titleTh: "บทที่ 4: เมธอดและการทดสอบอัตโนมัติ (Automated Unit Testing)",
  titleEn: "Methods, Modular Design & Vitest (JUnit Equivalent)",
  weekRange: "สัปดาห์ที่ 5",
  description: "Pure Functions, การแบ่งแยกหน้าที่, สถาปัตยกรรมการทดสอบอัตโนมัติด้วย Vitest (เทียบเคียง JUnit ใน Java), การออกแบบกรณีทดสอบเพื่อตรวจสอบโค้ดที่ AI สร้างขึ้น",
  totalSlides: 12,
  slides: [
    {
      id: 1,
      title: "บทที่ 4: เมธอดและการทดสอบอัตโนมัติ (Automated Unit Testing)",
      subtitle: "การสร้างความมั่นใจในคุณภาพของระบบด้วยการทดสอบซอฟต์แวร์อัตโนมัติ",
      bullets: [
        "นักศึกษาส่วนใหญ่มักทดสอบโค้ดด้วยการพิมพ์ `console.log()` แล้วดูผลด้วยตาตนเอง",
        "ข้อจำกัดของการทดสอบด้วยตา:",
        "• เสียเวลามากเมื่อระบบมีฟังก์ชันนับสิบหรือนับร้อยตัว",
        "• ไม่รู้เลยว่าการแก้โค้ดจุดใหม่จะไปทำลายฟังก์ชันเดิมที่เคยทำงานได้หรือไม่ (Regression Bugs)",
        "• ตรวจสอบความถูกต้องของโค้ดที่ AI แนะนำมาได้ยาก",
        "ทางออกระดับมืออาชีพ: เขียน 'โค้ดทดสอบอัตโนมัติ (Automated Unit Testing)'",
        "ตรงตามผลลัพธ์การเรียนรู้ CLO4 (น้ำหนัก 18% ของคะแนนรายวิชา)"
      ]
    },
    {
      id: 2,
      title: "ทำไมโลก JavaScript/TypeScript ถึงเลือกใช้ 'Vitest' แทน JUnit?",
      bullets: [
        "ในรายวิชา Java เดิมใช้ JUnit แต่ในโลกของ TypeScript ยุคใหม่ เครื่องมือที่เป็นมาตรฐานสากลคือ 'Vitest'",
        "1. รวดเร็วระดับเสี้ยววินาที: พัฒนาบนสถาปัตยกรรม Vite รันการทดสอบได้ทันทีไม่ต้องรอบิลด์",
        "2. Zero Config สำหรับ TypeScript: รองรับ TypeScript ในตัวทันที ไม่ต้องตั้งค่า Compiler เสริม",
        "3. Watch Mode อัจฉริยะ: ทุกครั้งที่กด Save โค้ด Vitest จะรันเฉพาะไฟล์ที่เกี่ยวข้องให้โดยอัตโนมัติ",
        "4. ใช้ไวยากรณ์สากลเหมือน Jest แต่เบากว่าและเร็วกว่าหลายเท่า"
      ]
    },
    {
      id: 3,
      title: "ฟังก์ชันบริสุทธิ์ (Pure Functions): หัวใจของโค้ดที่ทดสอบง่าย",
      bullets: [
        "Pure Function คือฟังก์ชันที่:",
        "1. ให้ผลลัพธ์เหมือนเดิมเสมอ หากส่ง Input เดิมเข้ามา (Deterministic)",
        "2. ไม่มี Side Effect: ไม่ไปแอบแก้ไขตัวแปรภายนอก, ไม่ไปยุ่งกับฐานข้อมูลหรือไฟล์โดยไม่จำเป็น",
        "เคล็ดลับ: แยก Logic การคำนวณออกมาเป็น Pure Function แล้วจะทำให้เขียน Unit Test ได้ง่ายมาก"
      ],
      hasCode: true,
      jsCode: `// Impure Function (ทดสอบยากเพราะขึ้นกับตัวแปรภายนอก)
let globalTax = 0.07;
function calcTax(price) { return price * globalTax; }`,
      tsCode: `// Pure Function (ทดสอบง่ายมาก ให้ input เดิม ได้ output เดิมเสมอ)
export function calcTax(price: number, taxRate: number = 0.07): number {
  if (price < 0) throw new Error("ราคาต้องไม่ติดลบ");
  return price * taxRate;
}`
    },
    {
      id: 4,
      title: "กายวิภาคของไฟล์ทดสอบ (Anatomy of a Test Suite)",
      bullets: [
        "ไฟล์ทดสอบมักตั้งชื่อลงท้ายด้วย `.test.ts` หรือ `.spec.ts` (เช่น `calculator.test.ts`)",
        "3 ฟังก์ชันหลักที่ต้องรู้จัก:",
        "• `describe('ชื่อกลุ่ม')`: จัดกลุ่มชุดการทดสอบให้เป็นหมวดหมู่",
        "• `it('สิ่งที่ควรเกิดขึ้น')` หรือ `test()`: ระบุกรณีทดสอบย่อย 1 กรณี",
        "• `expect(ค่าจริง).toBe(ค่าที่คาดหวัง)`: ตั้งสมมติฐานเพื่อตรวจสอบผลลัพธ์ (Assertion)"
      ],
      diagramMermaid: `flowchart TD
        D["describe('ระบบคำนวณราคาสินค้า')"]
        D --> T1["it('กรณีซื้อปกติ ไม่มีส่วนลด') -> expect(total).toBe(100)"]
        D --> T2["it('กรณีสมาชิกลด 10%') -> expect(total).toBe(90)"]
        D --> T3["it('กรณีส่งราคาติดลบ ต้องโยน Error') -> expect(...).toThrow()"]`
    },
    {
      id: 5,
      title: "ตัวดำเนินการเปรียบเทียบผลลัพธ์ (Common Matchers)",
      bullets: [
        "• `.toBe(value)`: ตรวจสอบความเท่ากันของค่าพื้นฐาน (Primitives: number, string, boolean)",
        "• `.toEqual(object)`: ตรวจสอบความเท่ากันของเนื้อหาใน Object หรือ Array แบบลึก (Deep Equality)",
        "• `.toBeCloseTo(number, decimals)`: ตรวจสอบตัวเลขทศนิยม (ป้องกันปัญหา Floating-point ในคอมพิวเตอร์ เช่น 0.1 + 0.2)",
        "• `.toThrowError(message)`: ยืนยันว่าฟังก์ชันต้องโยน Error ออกมาเมื่อมีข้อมูลผิดพลาด"
      ]
    },
    {
      id: 6,
      title: "ตัวอย่างโค้ด: การเขียน Vitest ใน TypeScript",
      bullets: [
        "ตัวอย่างการทดสอบฟังก์ชันคำนวณส่วนลดสมาชิกร้านค้า"
      ],
      hasCode: true,
      jsCode: `// discount.test.js
import { describe, it, expect } from "vitest";

describe("ฟังก์ชันคำนวณส่วนลด", () => {
  it("ควรลด 10% เมื่อซื้อครบ 1000 บาท", () => {
    const result = calculateDiscount(1000);
    expect(result).toBe(900);
  });
});`,
      tsCode: `// discount.test.ts
import { describe, it, expect } from "vitest";
import { calculateDiscount } from "./discount";

describe("ฟังก์ชันคำนวณส่วนลด (TypeScript)", () => {
  it("ควรลด 10% เมื่อซื้อครบ 1000 บาท", () => {
    const result: number = calculateDiscount(1000);
    expect(result).toBe(900);
  });

  it("ควรโยน Error ถ้าราคาติดลบ", () => {
    expect(() => calculateDiscount(-100)).toThrowError("ราคาต้องไม่ติดลบ");
  });
});`
    },
    {
      id: 7,
      title: "การออกแบบกรณีทดสอบ: Happy Path vs Edge Cases",
      bullets: [
        "1. Happy Path (ทางเดินราบรื่น): ทดสอบกรณีข้อมูลถูกต้องตามปกติ เช่น ใส่ราคา 500 บาท",
        "2. Boundary / Edge Cases (กรณีขอบเขต):",
        "• ซื้อ 0 ชิ้น, ซื้อ 0 บาท",
        "• ยอดเงินถึงเกณฑ์ส่วนลดพอดีเป๊ะ (เช่น สิทธิ์เริ่มที่ 1,000 บาท ให้ทดสอบที่ 999, 1,000, และ 1,001 บาท)",
        "3. Negative Cases (กรณีผิดพลาด):",
        "• ส่งค่าติดลบ, สตริงว่างเปล่า, หรือข้อมูลผิดประเภท"
      ]
    },
    {
      id: 8,
      title: "แนวคิด Test-Driven Development (TDD) เบื้องต้น",
      bullets: [
        "TDD คือแนวคิด 'เขียนชุดทดสอบก่อน แล้วค่อยเขียนโค้ดจริงตาม'",
        "วงจร Red-Green-Refactor:",
        "1. 🔴 Red: เขียน Test สำหรับฟังก์ชันที่ยังไม่ได้สร้าง -> รันแล้วต้องไม่ผ่าน (Failed)",
        "2. 🟢 Green: เขียนโค้ดจริงแบบเรียบง่ายที่สุดเพื่อให้ Test รันผ่าน (Passed)",
        "3. 🔵 Refactor: ปรับปรุงโค้ดให้อ่านง่าย สวยงาม โดยมี Test คอยการันตีว่าไม่พัง"
      ]
    },
    {
      id: 9,
      title: "การใช้ Vitest ตรวจจับความผิดพลาดจากโค้ดที่ AI สร้างขึ้น",
      bullets: [
        "เมื่อเราขอให้ AI ช่วยเขียนฟังก์ชัน AI มักจะส่งโค้ดที่ 'ทำงานได้ในเคสปกติ แต่พังใน Edge Cases'",
        "เทคนิคระดับมืออาชีพตามเกณฑ์ CLO4:",
        "1. นักศึกษาออกแบบ Unit Test เพื่อระบุเงื่อนไขทางธุรกิจด้วยตนเอง",
        "2. นำฟังก์ชันที่ AI เสนอมาเสียบเข้ากับ Test Suite",
        "3. หากเคสใด Failed (สีแดง) ให้นักศึกษาวิเคราะห์หาสาเหตุและปรับปรุงโค้ดด้วยตนเอง",
        "4. บันทึกผลการทดสอบก่อนและหลังแก้ไขลงในรายงาน"
      ]
    },
    {
      id: 10,
      title: "คำสั่งสำหรับการรัน Vitest ในห้องปฏิบัติการ",
      bullets: [
        "คำสั่งรันในโหมดเฝ้าดู (Watch Mode): `npx vitest`",
        "คำสั่งรันครั้งเดียวจบ (CI/CD Mode): `npx vitest run`",
        "คำสั่งตรวจสอบความครอบคลุมของโค้ด (Code Coverage): `npx vitest run --coverage`",
        "การรันเฉพาะไฟล์ที่ต้องการ: `npx vitest tax.test.ts`"
      ]
    },
    {
      id: 11,
      title: "Setup and Teardown: beforeEach และ afterEach",
      bullets: [
        "ในบางกรณี เราต้องการสร้างข้อมูลตั้งต้นใหม่ก่อนเริ่มการทดสอบแต่ละข้อ",
        "`beforeEach(() => { ... })`: ทำงานก่อนเริ่มแต่ละ `it()` เสมอ เพื่อให้การทดสอบแต่ละข้อเป็นอิสระต่อกัน (No State Pollution)",
        "`afterEach(() => { ... })`: ทำงานหลังจบแต่ละ `it()` เหมาะสำหรับการล้างข้อมูลจำลอง"
      ]
    },
    {
      id: 12,
      title: "สรุปบทที่ 4 และกิจกรรมปฏิบัติการใบงานที่ 4",
      bullets: [
        "สรุป: Automated Unit Testing ด้วย Vitest ช่วยการันตีความถูกต้องของระบบ และเป็นเกราะป้องกันความผิดพลาดจากการใช้ AI",
        "ใบงานที่ 4 ในห้องแล็บ:",
        "• สร้างฟังก์ชันคำนวณดอกเบี้ยเงินฝากประจำตามระยะเวลา",
        "• เขียนชุดทดสอบด้วย Vitest อย่างน้อย 6 กรณีทดสอบ (รวม Happy Path และ Edge Cases)",
        "• รัน Vitest ให้ผ่านทั้งหมด (แถบสีเขียว) และจับภาพหน้าจอผลลัพธ์ส่งบน GitHub",
        "สัปดาห์หน้า: บทที่ 5 คลาส วัตถุ และการห่อหุ้มข้อมูล (Encapsulation)"
      ]
    }
  ]
};
