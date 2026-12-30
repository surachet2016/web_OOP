export interface LabRubricItem {
  criterion: string;
  points: number;
  description: string;
}

export interface LabWorksheetItem {
  labNumber: number;
  chapterNumber: number;
  titleTh: string;
  titleEn: string;
  week: string;
  durationHours: number;
  clos: string[];
  objective: string[];
  scenario: string;
  instructions: string[];
  starterCodeJs: string;
  starterCodeTs: string;
  vitestTestCode: string;
  aiPromptChallenge: string;
  submissionRequirements: string[];
  rubrics: LabRubricItem[];
}

export const LAB_WORKSHEETS: LabWorksheetItem[] = [
  {
    labNumber: 1,
    chapterNumber: 1,
    titleTh: "ใบงานที่ 1: การติดตั้งสภาพแวดล้อม และเครื่องคิดเลขเครื่องแรกด้วย Modern JavaScript",
    titleEn: "Lab 1: Environment Setup, My First Calculator Object with Node.js & Git/AI Ethics",
    week: "สัปดาห์ที่ 1",
    durationHours: 2,
    clos: ["CLO1", "CLO6"],
    objective: [
      "สามารถติดตั้งและตรวจสอบการทำงานของ Node.js (v24+ LTS) และ VS Code ได้",
      "สามารถรันไฟล์ Modern JavaScript ด้วยคำสั่ง `node myCalculator.js` และตั้งค่า ES Module ได้ถูกต้อง",
      "สามารถสร้าง Git Repository บน GitHub สำหรับเก็บงานตลอดภาคการศึกษา",
      "สามารถกรอกและบันทึกตารางการใช้ AI (AI Disclosure Log) ได้ถูกต้องตามจริยธรรม"
    ],
    scenario: "ตลอดเทอมนี้นักศึกษาจะพัฒนาเครื่องคิดเลขของตัวเองให้เก่งขึ้นทีละใบงาน เริ่มจากเตรียมสภาพแวดล้อม แล้วสร้างเครื่องคิดเลขเครื่องแรกเป็นออบเจกต์ง่าย ๆ ที่บอกชื่อเจ้าของ บวกเลขได้ และจำผลลัพธ์ได้ พร้อมทดสอบอัตโนมัติและส่งงานผ่าน Git",
    instructions: [
      "1. เปิด Terminal ใน VS Code ตรวจสอบเวอร์ชัน Node.js ด้วยคำสั่ง `node -v` (ต้องเป็น v24 ขึ้นไป)",
      "2. สร้างโฟลเดอร์ `mkdir oop-lab-01 && cd oop-lab-01` แล้วรัน `npm init -y`, `npm pkg set type=module`, `npm install -D vitest` (หากต่อยอด TypeScript ให้เพิ่ม `typescript tsx`)",
      "3. สร้างไฟล์ `myCalculator.js` (เป็นหลัก — หรือต่อยอด `myCalculator.ts` ในแท็บ TS) ตามโค้ดเริ่มต้น แล้วเปลี่ยน `studentId` และ `ownerName` เป็นของตัวเอง",
      "4. ทดลองรันด้วยคำสั่ง `node myCalculator.js` (หรือ `npx tsx myCalculator.ts`) และสังเกตผลลัพธ์ในคอนโซล",
      "5. สร้างไฟล์ `myCalculator.test.js` ตามชุดทดสอบด้านล่าง แล้วรัน `npx vitest run` ให้ผ่านทั้งหมด",
      "6. ใช้คำสั่ง `git init`, `git add .`, `git commit -m 'Initial Lab 01'` แล้ว Push ขึ้น GitHub พร้อมแนบ AI Disclosure Log ฉบับแรกใน `README.md`"
    ],
    starterCodeJs: `// === Modern JavaScript - myCalculator.js ===
export const myCalculator = {
  studentId: "66010001",
  ownerName: "สมชาย ใจดี",
  result: 0, // ผลลัพธ์ล่าสุด

  add(a, b) {
    this.result = a + b;
    return this.result;
  },

  displayInfo() {
    return \`[\${this.studentId}] เครื่องคิดเลขของ \${this.ownerName} | ผลลัพธ์ล่าสุด: \${this.result}\`;
  }
};

// ทดสอบรันบน Terminal: node myCalculator.js
if (!process.env.VITEST) {
  console.log("=== เครื่องคิดเลขเครื่องแรกของฉัน (Modern JavaScript) ===");
  console.log("10 + 5 =", myCalculator.add(10, 5));
  console.log(myCalculator.displayInfo());
  // ผลลัพธ์ที่คาดหวัง: [66010001] เครื่องคิดเลขของ สมชาย ใจดี | ผลลัพธ์ล่าสุด: 15
}`,
    starterCodeTs: `// === TypeScript (ต่อยอด) - myCalculator.ts ===
export interface MyCalculator {
  studentId: string;
  ownerName: string;
  result: number;
  add(a: number, b: number): number;
  displayInfo(): string;
}

export const myCalculator: MyCalculator = {
  studentId: "66010001",
  ownerName: "สมชาย ใจดี",
  result: 0, // ผลลัพธ์ล่าสุด

  add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  },

  displayInfo(): string {
    return \`[\${this.studentId}] เครื่องคิดเลขของ \${this.ownerName} | ผลลัพธ์ล่าสุด: \${this.result}\`;
  }
};

// ทดสอบรันบน Terminal: npx tsx myCalculator.ts
if (!process.env.VITEST) {
  console.log("=== เครื่องคิดเลขเครื่องแรกของฉัน (TypeScript) ===");
  console.log("10 + 5 =", myCalculator.add(10, 5));
  console.log(myCalculator.displayInfo());
  // ผลลัพธ์ที่คาดหวัง: [66010001] เครื่องคิดเลขของ สมชาย ใจดี | ผลลัพธ์ล่าสุด: 15
}`,
    vitestTestCode: `// myCalculator.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import { myCalculator } from "./myCalculator.js";

describe("Lab 1: My First Calculator Test", () => {
  it("1. ควรมีรหัสนักศึกษา 8 หลักและชื่อเจ้าของเป็นข้อความ", () => {
    expect(myCalculator.studentId).toHaveLength(8);
    expect(myCalculator.ownerName).toBeTypeOf("string");
  });

  it("2. เมธอด add() ควรบวกถูกต้อง และ displayInfo() ควรแสดงผลลัพธ์ล่าสุด", () => {
    expect(myCalculator.add(10, 5)).toBe(15);
    expect(myCalculator.displayInfo()).toContain(myCalculator.ownerName);
    expect(myCalculator.displayInfo()).toContain("ผลลัพธ์ล่าสุด: 15");
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ถามว่า 'เหตุใด Node.js ยุคใหม่จึงแนะนำให้ตั้งค่า type: module ใน package.json และ TypeScript ช่วยต่อยอดจาก JavaScript ตรงไหนบ้าง?' จากนั้นสรุปใจความและบันทึกลงใน AI Disclosure Log",
    submissionRequirements: [
      "ลิงก์ GitHub Repository ที่มีไฟล์ `myCalculator.js`, `myCalculator.test.js` (และ `myCalculator.ts` หากต่อยอด) พร้อม commit history ชัดเจน",
      "ภาพถ่ายหน้าจอ Terminal ขณะรัน `node myCalculator.js` และ `npx vitest run` สำเร็จ",
      "ไฟล์ `README.md` ที่แนบตาราง AI Disclosure Log ฉบับแรก"
    ],
    rubrics: [
      { criterion: "ความถูกต้องของการตั้งค่า Node.js ES Module และรันสำเร็จ", points: 4, description: "รัน `node myCalculator.js` และ `npx vitest run` ผ่านโดยไม่มี Error" },
      { criterion: "โครงสร้าง Object และ Method ใน Modern JavaScript", points: 3, description: "มี Property, add() และ displayInfo() ครบถ้วนตามโจทย์" },
      { criterion: "การจัดเก็บและส่งงานผ่าน Git/GitHub", points: 2, description: "มี commit history ชัดเจนและ push สำเร็จ" },
      { criterion: "ความสมบูรณ์ของ AI Disclosure Log", points: 1, description: "บันทึกการใช้ AI อย่างโปร่งใส" }
    ]
  },
  {
    labNumber: 2,
    chapterNumber: 2,
    titleTh: "ใบงานที่ 2: ฟังก์ชันเครื่องคิดเลขที่ตรวจข้อมูลก่อนคำนวณ (Defensive Validation)",
    titleEn: "Lab 2: Safe Calculator Function, Operator Types & Defensive Data Validation",
    week: "สัปดาห์ที่ 2 - 3",
    durationHours: 2,
    clos: ["CLO1", "CLO3", "CLO4"],
    objective: [
      "สามารถเขียนฟังก์ชันคำนวณด้วย Modern JavaScript พร้อม Default Values และ Nullish Coalescing (`??`) ได้",
      "สามารถเขียนเงื่อนไข Defensive Data Validation ป้องกันค่าที่ไม่ใช่ตัวเลข เครื่องหมายผิด ตัวหารเป็น 0 และจำนวนทศนิยมเกินขอบเขตได้",
      "สามารถใช้ Optional Chaining (`?.`) ป้องกันข้อผิดพลาดจากข้อมูลที่ไม่สมบูรณ์ได้",
      "สามารถต่อยอดกำกับชนิดข้อมูลด้วย Interface และ Union Types ใน TypeScript ได้"
    ],
    scenario: "เครื่องคิดเลขจากใบงานที่ 1 บวกได้อย่างเดียว และยังเชื่อทุกอย่างที่ผู้ใช้กด ใบงานนี้ให้สร้างฟังก์ชัน `calculate(input)` ที่รับออบเจกต์ `{ a, b, operator, decimals }` คำนวณได้ 5 เครื่องหมาย (`+` `-` `*` `/` `%`) และตรวจข้อมูลทุกช่องก่อนคำนวณเสมอ",
    instructions: [
      "1. เตรียมโฟลเดอร์โปรเจกต์ `mkdir oop-lab-02 && cd oop-lab-02` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest`",
      "2. สร้างไฟล์ `safeCalculator.js` (เป็นหลัก — หรือต่อยอด `safeCalculator.ts`) กำหนดรายการเครื่องหมายที่รองรับ `VALID_OPERATORS` (`\"+\"`, `\"-\"`, `\"*\"`, `\"/\"`, `\"%\"`)",
      "3. พัฒนาฟังก์ชัน `calculate(input)` ที่รับพารามิเตอร์แบบ Object และคืนค่า `{ expression, result }` เช่น `{ expression: '10 / 3 = 3.33', result: 3.33 }`",
      "4. เขียน Defensive Validation ดัก Error 4 กรณี: `a` หรือ `b` ไม่ใช่ตัวเลข, `operator` ไม่อยู่ในรายการ, หารหรือ MOD ด้วย 0, และ `decimals` ไม่ใช่จำนวนเต็ม 0–10",
      "5. รันทดสอบด้วย `node safeCalculator.js` และเขียนไฟล์ `safeCalculator.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส",
      "6. สัปดาห์ที่ 3: เตรียมตัวสอบ Quiz 1 เดี่ยวในห้องแล็บ (ห้ามใช้ AI)"
    ],
    starterCodeJs: `// safeCalculator.js (Modern JavaScript)
export const VALID_OPERATORS = ["+", "-", "*", "/", "%"];

export function calculate(input) {
  const a = input?.a; // ?. ป้องกัน Crash เมื่อไม่ได้ส่ง input
  const b = input?.b;
  const operator = input?.operator;
  const decimals = input?.decimals ?? 2; // ไม่ส่งมา = ทศนิยม 2 ตำแหน่ง

  // ตรวจข้อมูลทุกช่องก่อนคำนวณ (Guard Clauses)
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error("a และ b ต้องเป็นตัวเลข");
  }
  if (!VALID_OPERATORS.includes(operator)) {
    throw new Error("เครื่องหมายไม่ถูกต้อง");
  }
  if ((operator === "/" || operator === "%") && b === 0) {
    throw new Error("ห้ามหารด้วย 0");
  }
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 10) {
    throw new Error("จำนวนทศนิยมต้องเป็นจำนวนเต็ม 0 ถึง 10");
  }

  let answer;
  if (operator === "+") answer = a + b;
  else if (operator === "-") answer = a - b;
  else if (operator === "*") answer = a * b;
  else if (operator === "/") answer = a / b;
  else answer = a % b;

  const result = Number(answer.toFixed(decimals));
  return { expression: \`\${a} \${operator} \${b} = \${result}\`, result };
}

// ทดสอบรันผลลัพธ์บน Terminal: node safeCalculator.js
if (!process.env.VITEST) {
  console.log("=== เครื่องคิดเลขที่ตรวจข้อมูลก่อนคำนวณ (JS) ===");
  console.log(calculate({ a: 10, b: 5, operator: "+" }));
  console.log(calculate({ a: 10, b: 3, operator: "/" }));
  console.log(calculate({ a: 10, b: 3, operator: "/", decimals: 4 }));
  // ผลลัพธ์ที่คาดหวัง: 15, 3.33, 3.3333
}`,
    starterCodeTs: `// safeCalculator.ts (TypeScript ต่อยอด)
export type Operator = "+" | "-" | "*" | "/" | "%";
export const VALID_OPERATORS: Operator[] = ["+", "-", "*", "/", "%"];

export interface CalculationInput {
  a: number;
  b: number;
  operator: Operator;
  decimals?: number;
}

export interface CalculationResult {
  expression: string;
  result: number;
}

export function calculate(input: CalculationInput): CalculationResult {
  const { a, b, operator } = input;
  const decimals = input.decimals ?? 2; // ไม่ส่งมา = ทศนิยม 2 ตำแหน่ง

  // TS ตรวจชนิดให้ตอนพิมพ์ แต่ค่าพิเศษอย่าง NaN และตัวหาร 0 ยังต้องตรวจเอง
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error("a และ b ต้องเป็นตัวเลข");
  }
  if (!VALID_OPERATORS.includes(operator)) {
    throw new Error("เครื่องหมายไม่ถูกต้อง");
  }
  if ((operator === "/" || operator === "%") && b === 0) {
    throw new Error("ห้ามหารด้วย 0");
  }
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 10) {
    throw new Error("จำนวนทศนิยมต้องเป็นจำนวนเต็ม 0 ถึง 10");
  }

  let answer: number;
  if (operator === "+") answer = a + b;
  else if (operator === "-") answer = a - b;
  else if (operator === "*") answer = a * b;
  else if (operator === "/") answer = a / b;
  else answer = a % b;

  const result = Number(answer.toFixed(decimals));
  return { expression: \`\${a} \${operator} \${b} = \${result}\`, result };
}

// ทดสอบรันบน Terminal: npx tsx safeCalculator.ts
if (!process.env.VITEST) {
  console.log(calculate({ a: 10, b: 3, operator: "/", decimals: 4 }));
}`,
    vitestTestCode: `// safeCalculator.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import { calculate } from "./safeCalculator.js";

describe("Lab 2: Safe Calculator Tests", () => {
  it("1. ควรคำนวณได้ถูกต้องครบทั้ง 5 เครื่องหมาย", () => {
    expect(calculate({ a: 10, b: 5, operator: "+" }).result).toBe(15);
    expect(calculate({ a: 10, b: 4, operator: "-" }).result).toBe(6);
    expect(calculate({ a: 6, b: 7, operator: "*" }).result).toBe(42);
    expect(calculate({ a: 20, b: 4, operator: "/" }).result).toBe(5);
    expect(calculate({ a: 10, b: 3, operator: "%" }).result).toBe(1);
  });

  it("2. หากไม่ส่ง decimals ควรปัดทศนิยม 2 ตำแหน่ง และส่ง 0 มาก็ต้องใช้ 0", () => {
    expect(calculate({ a: 10, b: 3, operator: "/" })).toEqual({
      expression: "10 / 3 = 3.33",
      result: 3.33
    });
    expect(calculate({ a: 10, b: 3, operator: "/", decimals: 0 }).result).toBe(3);
  });

  it("3. ควรโยนข้อผิดพลาดเมื่อไม่ใช่ตัวเลข หรือไม่ได้ส่งข้อมูลมา", () => {
    expect(() => calculate({ a: "10", b: 5, operator: "+" })).toThrowError("a และ b ต้องเป็นตัวเลข");
    expect(() => calculate({ a: NaN, b: 5, operator: "+" })).toThrowError("a และ b ต้องเป็นตัวเลข");
    expect(() => calculate()).toThrowError("a และ b ต้องเป็นตัวเลข");
  });

  it("4. ควรโยนข้อผิดพลาดเมื่อเครื่องหมายผิด หารด้วย 0 หรือทศนิยมเกินขอบเขต", () => {
    expect(() => calculate({ a: 10, b: 5, operator: "บวก" })).toThrowError("เครื่องหมายไม่ถูกต้อง");
    expect(() => calculate({ a: 10, b: 0, operator: "/" })).toThrowError("ห้ามหารด้วย 0");
    expect(() => calculate({ a: 10, b: 0, operator: "%" })).toThrowError("ห้ามหารด้วย 0");
    expect(() => calculate({ a: 10, b: 3, operator: "/", decimals: 11 })).toThrowError("จำนวนทศนิยม");
  });
});`,
    aiPromptChallenge: "ส่งฟังก์ชันที่เขียนเสร็จให้ AI ช่วยคิด Test Cases สำหรับค่าขอบเขต (เช่น decimals = 10, ตัวเลขติดลบ, 0.1 + 0.2 หรือส่ง null เข้ามา) แล้วนำมาเขียนเพิ่มใน Vitest",
    submissionRequirements: [
      "ไฟล์ `safeCalculator.js` และ `safeCalculator.test.js` (สามารถแนบ `safeCalculator.ts` ต่อยอดได้)",
      "ผลการรัน `npx vitest run` ผ่านทั้ง 4 เคสบน GitHub",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "ความถูกต้องของการคำนวณทั้ง 5 เครื่องหมาย", points: 4, description: "ผลลัพธ์และการปัดทศนิยมถูกต้อง" },
      { criterion: "ระบบ Defensive Data Validation", points: 3, description: "ดักค่าที่ไม่ใช่ตัวเลข เครื่องหมายผิด ตัวหารเป็น 0 และทศนิยมเกินขอบเขต" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบทั้ง 4 เคส", points: 2, description: "ครอบคลุมเคสปกติ ค่าเริ่มต้น และ Error" },
      { criterion: "การเปิดเผยการใช้ AI (AI Disclosure Log)", points: 1, description: "บันทึกข้อมูลครบถ้วน" }
    ]
  },
  {
    labNumber: 3,
    chapterNumber: 3,
    titleTh: "ใบงานที่ 3: การวิเคราะห์ประวัติเครื่องคิดเลขด้วย Higher-Order Functions",
    titleEn: "Lab 3: Calculation History Analytics using filter, map & reduce",
    week: "สัปดาห์ที่ 4",
    durationHours: 2,
    clos: ["CLO1", "CLO3", "CLO4"],
    objective: [
      "สามารถสร้างและจัดการ Arrays ของออบเจกต์ใน Modern JavaScript ได้",
      "สามารถประยุกต์ใช้ `.filter()`, `.map()`, และ `.reduce()` แก้ปัญหาอย่างเป็นขั้นตอนได้",
      "เข้าใจหลักการ Immutability และสามารถยืนยันได้ว่าอาร์เรย์ต้นฉบับไม่ถูกแก้ไขในหน่วยความจำ"
    ],
    scenario: "เครื่องคิดเลขเก็บประวัติการคำนวณไว้ 8 รายการ เจ้าของเครื่องอยากรู้ว่ามีการบวกครั้งใดบ้างที่ได้ผลลัพธ์มากกว่า 100 ต้องการดูเป็นข้อความที่อ่านง่าย และอยากได้ผลรวมกับค่าเฉลี่ย โดยห้ามแก้ไขประวัติเดิม",
    instructions: [
      "1. เตรียมโฟลเดอร์และติดตั้งเครื่องมือ: เปิด Terminal รัน `mkdir oop-lab-03 && cd oop-lab-03`, `npm init -y`, `npm pkg set type=module`, `npm install -D vitest` (หากต่อยอด TS ให้เพิ่ม `typescript tsx`)",
      "2. สร้างไฟล์ `historyAnalytics.js` (เป็นหลัก — หรือต่อยอด `historyAnalytics.ts`) พร้อมประวัติ `historyData` 8 รายการที่มีโครงสร้าง `{ id, a, operator, b, result }`",
      "3. ศึกษาตัวอย่างฟังก์ชัน `getLargeSums(history, minResult = 100)` ที่ใช้ `.filter()` คัดกรองเฉพาะเครื่องหมาย `\"+\"` ที่ `item.result > minResult` โดยไม่แก้ไขอาร์เรย์ต้นฉบับ",
      "4. เติมโค้ดส่วน `// TODO 1` ในฟังก์ชัน `formatHistory(history)` ด้วย `.map()` เพื่อคืนค่าอาร์เรย์ข้อความรูปแบบ `\"120 + 80 = 200\"`",
      "5. เติมโค้ดส่วน `// TODO 2` ในฟังก์ชัน `summarizeResults(history)` ด้วย `.reduce()` เพื่อคำนวณ `{ count, total, average }` (ถ้าไม่มีรายการเลย ค่าเฉลี่ยต้องเป็น 0)",
      "6. รันทดสอบผลลัพธ์บน Terminal ด้วยคำสั่ง `node historyAnalytics.js` (หรือ `npx tsx historyAnalytics.ts`) และตรวจว่าได้ 2 รายการ ผลรวม = 500 ค่าเฉลี่ย = 250",
      "7. สร้างไฟล์ `historyAnalytics.test.js` จากชุดทดสอบด้านล่าง แล้วรัน `npx vitest run` ให้ผ่านครบทั้ง 5 กรณีทดสอบ (รวมถึงเคสตรวจสอบ Immutability)"
    ],
    starterCodeJs: `// historyAnalytics.js (Modern JavaScript)
export const historyData = [
  { id: 1, a: 10, operator: "+", b: 5, result: 15 },
  { id: 2, a: 120, operator: "+", b: 80, result: 200 },
  { id: 3, a: 6, operator: "*", b: 7, result: 42 },
  { id: 4, a: 50, operator: "-", b: 20, result: 30 },
  { id: 5, a: 250, operator: "+", b: 50, result: 300 },
  { id: 6, a: 20, operator: "/", b: 4, result: 5 },
  { id: 7, a: 60, operator: "+", b: 40, result: 100 },
  { id: 8, a: 30, operator: "*", b: 10, result: 300 }
];

// [ตัวอย่าง] 1. ใช้ .filter() คัดเฉพาะการบวกที่ผลลัพธ์มากกว่า 100
export function getLargeSums(history, minResult = 100) {
  return history.filter(
    (item) => item.operator === "+" && item.result > minResult
  );
}

// TODO 1: ใช้ .map() แปลงเป็นข้อความ "120 + 80 = 200"
export function formatHistory(history) {
  return history.map(
    (item) => \`\${item.a} \${item.operator} \${item.b} = \${item.result}\`
  );
}

// TODO 2: ใช้ .reduce() หาผลรวม แล้วคำนวณค่าเฉลี่ย
export function summarizeResults(history) {
  const total = history.reduce((sum, item) => sum + item.result, 0);
  const count = history.length;
  const average = count === 0 ? 0 : Number((total / count).toFixed(2));
  return { count, total, average };
}

// ทดสอบรันผลลัพธ์บน Terminal: node historyAnalytics.js
if (!process.env.VITEST) {
  const largeSums = getLargeSums(historyData, 100);
  console.log("=== การบวกที่ได้ผลลัพธ์มากกว่า 100 ===");
  console.log(formatHistory(largeSums));
  console.log("=== สรุปผล ===");
  console.log(summarizeResults(largeSums));
  // ผลลัพธ์ที่คาดหวัง: { count: 2, total: 500, average: 250 }
}`,
    starterCodeTs: `// historyAnalytics.ts (TypeScript ต่อยอด)
export type Operator = "+" | "-" | "*" | "/" | "%";

export interface Calculation {
  id: number;
  a: number;
  operator: Operator;
  b: number;
  result: number;
}

export interface HistorySummary {
  count: number;
  total: number;
  average: number;
}

export const historyData: Calculation[] = [
  { id: 1, a: 10, operator: "+", b: 5, result: 15 },
  { id: 2, a: 120, operator: "+", b: 80, result: 200 },
  { id: 3, a: 6, operator: "*", b: 7, result: 42 },
  { id: 4, a: 50, operator: "-", b: 20, result: 30 },
  { id: 5, a: 250, operator: "+", b: 50, result: 300 },
  { id: 6, a: 20, operator: "/", b: 4, result: 5 },
  { id: 7, a: 60, operator: "+", b: 40, result: 100 },
  { id: 8, a: 30, operator: "*", b: 10, result: 300 }
];

// [ตัวอย่าง] 1. ใช้ .filter() คัดเฉพาะการบวกที่ผลลัพธ์มากกว่า 100
export function getLargeSums(
  history: Calculation[],
  minResult: number = 100
): Calculation[] {
  return history.filter(
    (item: Calculation): boolean =>
      item.operator === "+" && item.result > minResult
  );
}

// TODO 1: ใช้ .map() แปลงเป็นข้อความ "120 + 80 = 200"
export function formatHistory(history: Calculation[]): string[] {
  return history.map(
    (item: Calculation): string =>
      \`\${item.a} \${item.operator} \${item.b} = \${item.result}\`
  );
}

// TODO 2: ใช้ .reduce() หาผลรวม แล้วคำนวณค่าเฉลี่ย
export function summarizeResults(history: Calculation[]): HistorySummary {
  const total = history.reduce(
    (sum: number, item: Calculation): number => sum + item.result,
    0
  );
  const count = history.length;
  const average = count === 0 ? 0 : Number((total / count).toFixed(2));
  return { count, total, average };
}

// ทดสอบรันผลลัพธ์บน Terminal: npx tsx historyAnalytics.ts
if (!process.env.VITEST) {
  const largeSums = getLargeSums(historyData, 100);
  console.log("=== การบวกที่ได้ผลลัพธ์มากกว่า 100 ===");
  console.log(formatHistory(largeSums));
  console.log("=== สรุปผล ===");
  console.log(summarizeResults(largeSums));
}`,
    vitestTestCode: `// historyAnalytics.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import {
  getLargeSums,
  formatHistory,
  summarizeResults
} from "./historyAnalytics.js";

describe("Lab 3: Calculation History Analytics Tests", () => {
  const mockHistory = [
    { id: 1, a: 90, operator: "+", b: 60, result: 150 },
    { id: 2, a: 50, operator: "*", b: 6, result: 300 },
    { id: 3, a: 70, operator: "+", b: 30, result: 100 },
    { id: 4, a: 200, operator: "+", b: 50, result: 250 }
  ];

  it("1. ควรกรองเฉพาะการบวกที่ผลลัพธ์มากกว่า 100 (> 100)", () => {
    const filtered = getLargeSums(mockHistory, 100);
    expect(filtered).toHaveLength(2);
    expect(filtered.map((item) => item.id)).toEqual([1, 4]);
  });

  it("2. ควรแปลงประวัติเป็นข้อความด้วย .map() ได้ถูกต้อง", () => {
    expect(formatHistory(mockHistory)).toEqual([
      "90 + 60 = 150",
      "50 * 6 = 300",
      "70 + 30 = 100",
      "200 + 50 = 250"
    ]);
  });

  it("3. ควรคำนวณผลรวมและค่าเฉลี่ยด้วย .reduce() ได้ถูกต้อง", () => {
    expect(summarizeResults(getLargeSums(mockHistory, 100))).toEqual({
      count: 2,
      total: 400,
      average: 200
    });
  });

  it("4. กรณีส่งอาร์เรย์ว่าง ต้องคืนค่า 0 ทั้งหมด (ไม่ใช่ NaN)", () => {
    expect(summarizeResults([])).toEqual({ count: 0, total: 0, average: 0 });
  });

  it("5. Immutability: ต้องไม่แก้ไขอาร์เรย์ mockHistory ต้นฉบับ", () => {
    const beforeSnapshot = JSON.stringify(mockHistory);
    const filtered = getLargeSums(mockHistory, 100);
    formatHistory(filtered);
    summarizeResults(filtered);
    expect(JSON.stringify(mockHistory)).toBe(beforeSnapshot);
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาเขียนโค้ดชุดเดียวกันนี้ด้วย for-loop แบบดั้งเดิม แล้วป้อนให้ AI ช่วยแปลงเป็น .filter().map().reduce() จากนั้นเปรียบเทียบความแตกต่างเรื่อง Immutability, ความยาวโค้ด และความอ่านง่าย",
    submissionRequirements: [
      "ไฟล์ `historyAnalytics.js` (และต่อยอด `historyAnalytics.ts` ได้) ที่มีข้อมูลครบ 8 รายการและฟังก์ชันทั้ง 3 ตัวครบถ้วน",
      "ไฟล์ `historyAnalytics.test.js` พร้อมภาพหน้าจอ Terminal ที่รัน `npx vitest run` ผ่านทั้ง 5 เคส",
      "ตาราง AI Disclosure Log ในไฟล์ `README.md`"
    ],
    rubrics: [
      { criterion: "การใช้งาน Higher-Order Functions (.filter, .map, .reduce)", points: 4, description: "กรองการบวกที่เกิน 100, แปลงเป็นข้อความ และหาผลรวมกับค่าเฉลี่ยถูกต้อง" },
      { criterion: "การรักษา Immutability และโครงสร้างข้อมูล", points: 3, description: "ไม่แก้ไขอาร์เรย์ต้นฉบับ และข้อมูลครบตามโครงสร้าง" },
      { criterion: "ชุดทดสอบ Vitest ครบทั้ง 5 กรณี", points: 2, description: "รัน `npx vitest run` ผ่านทุกเคส รวมถึงเคส Immutability" },
      { criterion: "การบันทึกการใช้ AI (AI Disclosure Log)", points: 1, description: "บันทึก Prompt และการตรวจสอบด้วยตนเองอย่างโปร่งใส" }
    ]
  },
  {
    labNumber: 4,
    chapterNumber: 4,
    titleTh: "ใบงานที่ 4: การออกแบบเมธอดเครื่องคิดเลข (+, -, *, /, % MOD) และชุดทดสอบด้วย Vitest",
    titleEn: "Lab 4: Simple Calculator Methods (+, -, *, /, % MOD) & Automated Testing with Vitest",
    week: "สัปดาห์ที่ 5",
    durationHours: 2,
    clos: ["CLO1", "CLO3", "CLO4"],
    objective: [
      "สามารถออกแบบเมธอดพื้นฐานของเครื่องคิดเลข (`add`, `subtract`, `multiply`, `divide`, `modulo`) ได้อย่างชัดเจน",
      "เข้าใจสถาปัตยกรรม Unit Test ด้วย Vitest (`describe`, `it`, `expect`, `beforeEach`)",
      "สามารถเขียนกรณีทดสอบครบทั้ง Happy Path, Edge Cases (ทศนิยม, MOD ลงตัว) และ Error Cases (หารด้วย 0 / MOD ด้วย 0)"
    ],
    scenario: "นักศึกษาต้องพัฒนาคลาส `Calculator` สำหรับเครื่องคิดเลขอย่างง่ายที่รองรับ 5 การดำเนินการพื้นฐาน ได้แก่ บวก (+), ลบ (-), คูณ (*), หาร (/), และหารเอาเศษ (% MOD) พร้อมเขียนชุดทดสอบอัตโนมัติด้วย Vitest เพื่อยืนยันว่าทุกเมธอดทำงานถูกต้องและดัก Error กรณีตัวหารเป็น 0 ได้สมบูรณ์",
    instructions: [
      "1. เตรียมโฟลเดอร์และติดตั้งเครื่องมือ: เปิด Terminal รัน `mkdir oop-lab-04 && cd oop-lab-04` จากนั้นรัน `npm init -y`, `npm pkg set type=module` (ให้ Node.js รองรับ ES Module (import/export)) และ `npm install -D vitest` (หากต่อยอด TypeScript ให้เพิ่ม `typescript tsx`)",
      "2. สร้างไฟล์ `calculator.js` (เป็นหลัก — หรือต่อยอด `calculator.ts`) และศึกษาตัวอย่างเมธอด `add(a, b)`, `subtract(a, b)` และ `multiply(a, b)`",
      "3. เติมโค้ดส่วน `// TODO 1` ในเมธอด `divide(a, b)` (/) โดยถ้า `b === 0` ให้โยน `new Error(\"ห้ามหารด้วย 0\")` ก่อนคืนค่า `a / b`",
      "4. เติมโค้ดส่วน `// TODO 2` ในเมธอด `modulo(a, b)` (% MOD) โดยถ้า `b === 0` ให้โยน `new Error(\"ห้ามหารเอาเศษ (MOD) ด้วย 0\")` ก่อนคืนค่า `a % b`",
      "5. ทดลองรันผลลัพธ์บน Terminal ด้วยคำสั่ง `node calculator.js` (หรือ `npx tsx calculator.ts`) แล้วตรวจว่าผลลัพธ์ทั้ง 5 เมธอดตรงตาม Expected Output",
      "6. สร้างไฟล์ `calculator.test.js` (หรือ `calculator.test.ts`) จากชุดทดสอบด้านล่าง (7 กรณีทดสอบ) แล้วรัน `npx vitest run` ให้ผ่านทั้งหมด (สีเขียว)"
    ],
    starterCodeJs: `// calculator.js
export class Calculator {
  // [ตัวอย่าง] บวก (+)
  add(a, b) {
    return a + b;
  }

  // [ตัวอย่าง] ลบ (-)
  subtract(a, b) {
    return a - b;
  }

  // [ตัวอย่าง] คูณ (*)
  multiply(a, b) {
    return a * b;
  }

  // TODO 1: หาร (/) พร้อมป้องกันตัวหารเป็น 0
  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }

  // TODO 2: หารเอาเศษ (% MOD) พร้อมป้องกันตัวหารเป็น 0
  modulo(a, b) {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return a % b;
  }
}

// ทดสอบรันผลลัพธ์บน Terminal: node calculator.js
if (!process.env.VITEST) {
  const calc = new Calculator();
  console.log("=== ทดสอบเมธอดเครื่องคิดเลข (JS) ===");
  console.log("10 + 5 =", calc.add(10, 5));
  console.log("10 - 4 =", calc.subtract(10, 4));
  console.log("6 * 7 =", calc.multiply(6, 7));
  console.log("20 / 4 =", calc.divide(20, 4));
  console.log("10 % 3 (MOD) =", calc.modulo(10, 3));
  // ผลลัพธ์ที่คาดหวัง: 15, 6, 42, 5, 1
}`,
    starterCodeTs: `// calculator.ts
export class Calculator {
  // [ตัวอย่าง] บวก (+)
  public add(a: number, b: number): number {
    return a + b;
  }

  // [ตัวอย่าง] ลบ (-)
  public subtract(a: number, b: number): number {
    return a - b;
  }

  // [ตัวอย่าง] คูณ (*)
  public multiply(a: number, b: number): number {
    return a * b;
  }

  // TODO 1: หาร (/) พร้อมป้องกันตัวหารเป็น 0
  public divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("ห้ามหารด้วย 0");
    }
    return a / b;
  }

  // TODO 2: หารเอาเศษ (% MOD) พร้อมป้องกันตัวหารเป็น 0
  public modulo(a: number, b: number): number {
    if (b === 0) {
      throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    }
    return a % b;
  }
}

// ทดสอบรันผลลัพธ์บน Terminal: npx tsx calculator.ts
if (!process.env.VITEST) {
  const calc = new Calculator();
  console.log("=== ทดสอบเมธอดเครื่องคิดเลข ===");
  console.log("10 + 5 =", calc.add(10, 5));
  console.log("10 - 4 =", calc.subtract(10, 4));
  console.log("6 * 7 =", calc.multiply(6, 7));
  console.log("20 / 4 =", calc.divide(20, 4));
  console.log("10 % 3 (MOD) =", calc.modulo(10, 3));
  // ผลลัพธ์ที่คาดหวัง: 15, 6, 42, 5, 1
}`,
    vitestTestCode: `// calculator.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect, beforeEach } from "vitest";
import { Calculator } from "./calculator.js";

describe("Lab 4: Simple Calculator (+, -, *, /, % MOD)", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  it("1. เมธอด add (+) ควรบวกเลขได้ถูกต้อง", () => {
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.add(-5, 5)).toBe(0);
  });

  it("2. เมธอด subtract (-) ควรลบเลขได้ถูกต้อง", () => {
    expect(calc.subtract(10, 4)).toBe(6);
    expect(calc.subtract(4, 10)).toBe(-6);
  });

  it("3. เมธอด multiply (*) ควรคูณเลขได้ถูกต้อง", () => {
    expect(calc.multiply(6, 7)).toBe(42);
    expect(calc.multiply(99, 0)).toBe(0);
  });

  it("4. เมธอด divide (/) ควรหารเลขได้ถูกต้อง และรองรับทศนิยม", () => {
    expect(calc.divide(20, 4)).toBe(5);
    expect(calc.divide(10, 3)).toBeCloseTo(3.33, 2);
  });

  it("5. เมธอด modulo (% MOD) ควรคืนค่าเศษจากการหารได้ถูกต้อง", () => {
    expect(calc.modulo(10, 3)).toBe(1);  // เศษ 1
    expect(calc.modulo(10, 5)).toBe(0);  // หารลงตัว เศษ 0
    expect(calc.modulo(3, 10)).toBe(3);  // ตัวตั้งน้อยกว่าตัวหาร
  });

  it("6. กรณีหารด้วย 0 ต้องโยน Error 'ห้ามหารด้วย 0'", () => {
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
  });

  it("7. กรณี MOD ด้วย 0 ต้องโยน Error 'ห้ามหารเอาเศษ (MOD) ด้วย 0'", () => {
    expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาสั่ง AI สร้างฟังก์ชัน `divide` และ `modulo` โดยไม่บอกให้เช็กค่า 0 จากนั้นนำมาเสียบกับ Test ข้อ 6–7 เพื่อสังเกตว่าใน JS/TS จะได้ค่า `Infinity` และ `NaN` จนทำให้ Unit Test ฟ้องสีแดง (Failed)",
    submissionRequirements: [
      "ไฟล์ `calculator.js` (และต่อยอด `calculator.ts` ได้) ที่มีครบทั้ง 5 เมธอด (`+`, `-`, `*`, `/`, `% MOD`)",
      "ไฟล์ `calculator.test.js` พร้อมภาพหน้าจอ Terminal ที่รัน `npx vitest run` ผ่านทั้ง 7 เคส (สีเขียว)",
      "ตาราง AI Disclosure Log ในไฟล์ `README.md`"
    ],
    rubrics: [
      { criterion: "ความถูกต้องของทั้ง 5 เมธอด (+, -, *, /, % MOD)", points: 4, description: "คำนวณครบทุกตัวดำเนินการและดัก Error ตัวหารเป็น 0" },
      { criterion: "ชุดทดสอบ Vitest ครบทั้ง Happy Path และ Error Cases", points: 3, description: "ใช้ beforeEach, toBe, toBeCloseTo และ toThrowError ครบ 7 เคส" },
      { criterion: "รันทดสอบผ่าน 100% (Green Bar)", points: 2, description: "รัน `npx vitest run` ผ่านทุกกรณีทดสอบ" },
      { criterion: "ความสมบูรณ์ของ AI Disclosure Log", points: 1, description: "บันทึก Prompt และการตรวจสอบด้วยตนเองอย่างโปร่งใส" }
    ]
  },
  {
    labNumber: 5,
    chapterNumber: 5,
    titleTh: "ใบงานที่ 5: การสร้างคลาสเครื่องคิดเลข (Calculator) และการห่อหุ้มข้อมูล (Encapsulation)",
    titleEn: "Lab 5: Calculator Class Design, Encapsulation (#private), Getter/Setter & UML",
    week: "สัปดาห์ที่ 6 - 7",
    durationHours: 2,
    clos: ["CLO1", "CLO2", "CLO3", "CLO5", "CLO6"],
    objective: [
      "สามารถต่อยอดคลาส `Calculator` จากใบงานที่ 4 ให้จำผลลัพธ์ล่าสุดไว้ใน Private Field (`#result`) ด้วย Modern JavaScript (ES2022) ได้",
      "สามารถเขียน Getter และ Setter เพื่อควบคุมการอ่านและแก้ไขข้อมูล (Encapsulation) ได้",
      "สามารถใช้ Constructor กำหนดค่าเริ่มต้น และใช้ `static` นับจำนวนออบเจกต์ที่สร้างได้",
      "สามารถแปลงแผนภาพ UML Class Diagram เป็นโค้ด JavaScript และต่อยอด TypeScript (`private`) ได้",
      "เตรียมพร้อมส่งแบบร่างโครงงานครั้งที่ 1 (Milestone 1) และสอบย่อย Quiz 2"
    ],
    scenario: "ต่อยอดจากใบงานที่ 4: เครื่องคิดเลขเดิมคำนวณ +, -, *, /, % (MOD) ได้แล้ว แต่ยังจำผลลัพธ์ไม่ได้ นักศึกษาต้องพัฒนาคลาส `Calculator` ให้เก็บผลลัพธ์ล่าสุดไว้ใน `#result` โดยห้ามภายนอกแก้ไขโดยตรง ต้องเปลี่ยนค่าผ่านเมธอดคำนวณหรือ `clear()` เท่านั้น พร้อมระบุชื่อเจ้าของเครื่องผ่าน Setter ที่ตรวจค่าว่าง และนับจำนวนเครื่องคิดเลขทั้งหมดด้วย `static`",
    instructions: [
      "1. เตรียมโฟลเดอร์ `mkdir oop-lab-05 && cd oop-lab-05` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest` (หากต่อยอด TypeScript ให้เพิ่ม `typescript tsx`)",
      "2. วาด UML Class Diagram ของ `Calculator`: ข้อมูล `- result`, `- ownerName`, `+ totalCalculators` (static) และเมธอด `+ add`, `+ subtract`, `+ multiply`, `+ divide`, `+ modulo`, `+ clear`",
      "3. สร้างไฟล์ `calculator.js` (เป็นหลัก — หรือต่อยอด `calculator.ts`) โดยนำ 5 เมธอดจากใบงานที่ 4 มาใช้ต่อ แล้วประกาศ `#result`, `#ownerName`, `static totalCalculators = 0` และ `constructor(ownerName)`",
      "4. ปรับทั้ง 5 เมธอดให้เก็บผลลัพธ์ลง `this.#result` ก่อน `return` โดย `divide` และ `modulo` (`// TODO 1–2`) ต้องดัก `b === 0` ก่อนเก็บค่า เพื่อไม่ให้ผลลัพธ์เดิมเสียหาย",
      "5. เติม `// TODO 3–5`: เมธอด `clear()`, `get result()` และ `set ownerName(newName)` ที่โยน Error เมื่อชื่อสั้นกว่า 2 ตัวอักษร",
      "6. รัน `node calculator.js` (หรือ `npx tsx calculator.ts`) ตรวจผลลัพธ์ แล้วสร้าง `calculator.test.js` จากชุดทดสอบด้านล่าง รัน `npx vitest run` ให้ผ่านทั้ง 7 เคส",
      "7. โจทย์ออกแบบเอง (วาดแผนภาพอย่างเดียว ไม่ต้องเขียนโค้ด): เครื่องคิดเลขรุ่นใหม่ต้องจำประวัติการคำนวณ ดูย้อนหลังได้ และล้างประวัติได้ แต่ห้ามภายนอกแก้ประวัติโดยตรง ให้วาด UML ว่าต้องเพิ่มข้อมูลและเมธอดอะไร แต่ละตัวเป็น `+` หรือ `-` พร้อมเหตุผลสั้น ๆ",
      "8. สัปดาห์ที่ 7: ส่งเอกสารแบบร่างโครงงานครั้งที่ 1 พร้อมแผนภาพ UML และสอบ Quiz 2 (ห้ามใช้ AI)"
    ],
    starterCodeJs: `// calculator.js (ต่อยอดจากใบงานที่ 4 ด้วย ES2022 Private #fields)
export class Calculator {
  static totalCalculators = 0; // นับจำนวนเครื่องคิดเลขทั้งหมด (เป็นของคลาส)

  #result = 0;     // ผลลัพธ์ล่าสุด (ภายนอกแก้ไขโดยตรงไม่ได้)
  #ownerName = ""; // ชื่อเจ้าของเครื่อง

  constructor(ownerName) {
    this.ownerName = ownerName; // เรียกผ่าน Setter เพื่อตรวจชื่อ
    Calculator.totalCalculators++;
  }

  // [ตัวอย่าง] บวก (+) แล้วเก็บผลลัพธ์ไว้ใน #result
  add(a, b) {
    this.#result = a + b;
    return this.#result;
  }

  // [ตัวอย่าง] ลบ (-)
  subtract(a, b) {
    this.#result = a - b;
    return this.#result;
  }

  // [ตัวอย่าง] คูณ (*)
  multiply(a, b) {
    this.#result = a * b;
    return this.#result;
  }

  // TODO 1: หาร (/) ดักตัวหารเป็น 0 ก่อนเก็บผลลัพธ์
  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    this.#result = a / b;
    return this.#result;
  }

  // TODO 2: หารเอาเศษ (% MOD) ดักตัวหารเป็น 0 ก่อนเก็บผลลัพธ์
  modulo(a, b) {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    this.#result = a % b;
    return this.#result;
  }

  // TODO 3: ล้างผลลัพธ์กลับเป็น 0 (ปุ่ม C)
  clear() {
    this.#result = 0;
  }

  // TODO 4: Getter อ่านผลลัพธ์ล่าสุด (ไม่มี Setter จึงอ่านได้อย่างเดียว)
  get result() {
    return this.#result;
  }

  get ownerName() {
    return this.#ownerName;
  }

  // TODO 5: Setter ตรวจชื่อก่อนบันทึก
  set ownerName(newName) {
    if (!newName || newName.trim().length < 2) {
      throw new Error("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    }
    this.#ownerName = newName.trim();
  }
}

// ทดสอบรันผลลัพธ์บน Terminal: node calculator.js
if (!process.env.VITEST) {
  const calc = new Calculator("สมหญิง มีสุข");
  console.log("=== เครื่องคิดเลขของ", calc.ownerName, "===");
  console.log("10 + 5 =", calc.add(10, 5));
  console.log("10 - 4 =", calc.subtract(10, 4));
  console.log("6 * 7 =", calc.multiply(6, 7));
  console.log("20 / 4 =", calc.divide(20, 4));
  console.log("10 % 3 (MOD) =", calc.modulo(10, 3));
  console.log("ผลลัพธ์ล่าสุด =", calc.result);
  calc.clear();
  console.log("หลังล้างค่า =", calc.result);
  console.log("จำนวนเครื่องคิดเลขทั้งหมด =", Calculator.totalCalculators);
  // ผลลัพธ์ที่คาดหวัง: 15, 6, 42, 5, 1 | ล่าสุด 1 | หลังล้างค่า 0 | ทั้งหมด 1
}`,
    starterCodeTs: `// calculator.ts (TypeScript OOP ต่อยอดจากใบงานที่ 4)
export class Calculator {
  public static totalCalculators: number = 0; // นับจำนวนเครื่องคิดเลขทั้งหมด (เป็นของคลาส)

  private _result: number = 0;     // ผลลัพธ์ล่าสุด (ภายนอกแก้ไขโดยตรงไม่ได้)
  private _ownerName: string = ""; // ชื่อเจ้าของเครื่อง

  constructor(ownerName: string) {
    this.ownerName = ownerName; // เรียกผ่าน Setter เพื่อตรวจชื่อ
    Calculator.totalCalculators++;
  }

  // [ตัวอย่าง] บวก (+) แล้วเก็บผลลัพธ์ไว้ใน _result
  public add(a: number, b: number): number {
    this._result = a + b;
    return this._result;
  }

  // [ตัวอย่าง] ลบ (-)
  public subtract(a: number, b: number): number {
    this._result = a - b;
    return this._result;
  }

  // [ตัวอย่าง] คูณ (*)
  public multiply(a: number, b: number): number {
    this._result = a * b;
    return this._result;
  }

  // TODO 1: หาร (/) ดักตัวหารเป็น 0 ก่อนเก็บผลลัพธ์
  public divide(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    this._result = a / b;
    return this._result;
  }

  // TODO 2: หารเอาเศษ (% MOD) ดักตัวหารเป็น 0 ก่อนเก็บผลลัพธ์
  public modulo(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    this._result = a % b;
    return this._result;
  }

  // TODO 3: ล้างผลลัพธ์กลับเป็น 0 (ปุ่ม C)
  public clear(): void {
    this._result = 0;
  }

  // TODO 4: Getter อ่านผลลัพธ์ล่าสุด (ไม่มี Setter จึงอ่านได้อย่างเดียว)
  public get result(): number {
    return this._result;
  }

  public get ownerName(): string {
    return this._ownerName;
  }

  // TODO 5: Setter ตรวจชื่อก่อนบันทึก
  public set ownerName(newName: string) {
    if (!newName || newName.trim().length < 2) {
      throw new Error("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    }
    this._ownerName = newName.trim();
  }
}

// ทดสอบรันผลลัพธ์บน Terminal: npx tsx calculator.ts
if (!process.env.VITEST) {
  const calc = new Calculator("สมหญิง มีสุข");
  console.log("=== เครื่องคิดเลขของ", calc.ownerName, "===");
  console.log("10 + 5 =", calc.add(10, 5));
  console.log("10 - 4 =", calc.subtract(10, 4));
  console.log("6 * 7 =", calc.multiply(6, 7));
  console.log("20 / 4 =", calc.divide(20, 4));
  console.log("10 % 3 (MOD) =", calc.modulo(10, 3));
  console.log("ผลลัพธ์ล่าสุด =", calc.result);
  calc.clear();
  console.log("หลังล้างค่า =", calc.result);
  console.log("จำนวนเครื่องคิดเลขทั้งหมด =", Calculator.totalCalculators);
  // ผลลัพธ์ที่คาดหวัง: 15, 6, 42, 5, 1 | ล่าสุด 1 | หลังล้างค่า 0 | ทั้งหมด 1
}`,
    vitestTestCode: `// calculator.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect, beforeEach } from "vitest";
import { Calculator } from "./calculator.js";

describe("Lab 5: Calculator Encapsulation (#private, Getter/Setter, static)", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator("สมหญิง มีสุข");
  });

  it("1. ทั้ง 5 เมธอด (+, -, *, /, % MOD) ควรคำนวณได้ถูกต้องเหมือนใบงานที่ 4", () => {
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.subtract(10, 4)).toBe(6);
    expect(calc.multiply(6, 7)).toBe(42);
    expect(calc.divide(10, 3)).toBeCloseTo(3.33, 2);
    expect(calc.modulo(10, 3)).toBe(1);
  });

  it("2. Getter result ควรเริ่มที่ 0 และคืนค่าผลลัพธ์ล่าสุดเสมอ", () => {
    expect(calc.result).toBe(0);
    calc.add(10, 5);
    expect(calc.result).toBe(15);
    calc.multiply(6, 7);
    expect(calc.result).toBe(42);
  });

  it("3. ภายนอกต้องแก้ไข result โดยตรงไม่ได้ (Encapsulation)", () => {
    calc.add(10, 5);
    expect(() => { calc.result = 999; }).toThrowError(TypeError);
    expect(calc.result).toBe(15);
  });

  it("4. หารหรือ MOD ด้วย 0 ต้องโยน Error และผลลัพธ์เดิมต้องไม่เปลี่ยน", () => {
    calc.add(10, 5);
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
    expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    expect(calc.result).toBe(15);
  });

  it("5. เมธอด clear ควรล้างผลลัพธ์กลับเป็น 0", () => {
    calc.add(10, 5);
    calc.clear();
    expect(calc.result).toBe(0);
  });

  it("6. Setter ownerName ควรตรวจสอบชื่อก่อนบันทึก", () => {
    calc.ownerName = "  สมชาย ชาตรี  ";
    expect(calc.ownerName).toBe("สมชาย ชาตรี");
    expect(() => { calc.ownerName = " "; }).toThrowError("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    expect(calc.ownerName).toBe("สมชาย ชาตรี");
  });

  it("7. static totalCalculators ควรเพิ่มขึ้นทุกครั้งที่สร้างเครื่องใหม่", () => {
    const initial = Calculator.totalCalculators;
    new Calculator("ทดสอบ 1");
    new Calculator("ทดสอบ 2");
    expect(Calculator.totalCalculators).toBe(initial + 2);
  });
});`,
    aiPromptChallenge: "ให้ AI ช่วยวิเคราะห์ว่าคลาส Calculator ที่ใช้ `#result` ใน JS กับ `private _result` ใน TS แตกต่างกันอย่างไรในระดับ Runtime เมื่อมีคนพยายามแก้ผลลัพธ์จากภายนอก แล้วทดลองรันจริงเพื่อยืนยันคำตอบ",
    submissionRequirements: [
      "ไฟล์ `calculator.js` (และต่อยอด `calculator.ts` ได้) ที่มีครบทั้ง 5 เมธอดคำนวณ, `clear()`, Getter/Setter และ `static`",
      "ไฟล์ `calculator.test.js` พร้อมภาพหน้าจอ Terminal ที่รัน `npx vitest run` ผ่านทั้ง 7 เคส (สีเขียว)",
      "ภาพ UML Class Diagram 2 ภาพ: คลาส `Calculator` ตามใบงาน และรุ่นที่จำประวัติการคำนวณได้ (โจทย์ออกแบบเอง)",
      "ตาราง AI Disclosure Log ในไฟล์ `README.md`",
      "ลิงก์ GitHub ส่งโครงงานร่างครั้งที่ 1 (โจทย์ + Class Diagram อย่างน้อย 4 คลาส)"
    ],
    rubrics: [
      { criterion: "การประยุกต์ใช้ Encapsulation (#private) และ Getter/Setter", points: 3, description: "`#result` แก้จากภายนอกไม่ได้ และ Setter ตรวจสอบชื่อก่อนบันทึก" },
      { criterion: "เมธอดคำนวณ, Constructor และ Static Property", points: 2, description: "คำนวณครบ 5 ตัวดำเนินการ ดักตัวหารเป็น 0 และนับจำนวนเครื่องถูกต้อง" },
      { criterion: "ความถูกต้องของชุดทดสอบ Vitest (7 เคส)", points: 2, description: "รัน `npx vitest run` ผ่านทุกกรณีทดสอบ" },
      { criterion: "แผนภาพ UML และโจทย์ออกแบบเอง", points: 2, description: "มีครบ 3 ส่วน ใส่ + / - ถูกต้อง และอธิบายเหตุผลได้ว่าทำไมประวัติต้องเป็น private" },
      { criterion: "แบบร่างโครงงานครั้งที่ 1 และ AI Log", points: 1, description: "ส่งงานตรงเวลาและครบถ้วน" }
    ]
  },
  {
    labNumber: 6,
    chapterNumber: 6,
    titleTh: "ใบงานที่ 6: ครอบครัวเครื่องคิดเลข และการสืบทอดคุณสมบัติ (Inheritance)",
    titleEn: "Lab 6: Calculator Family with extends, super() & Method Overriding",
    week: "สัปดาห์ที่ 9",
    durationHours: 2,
    clos: ["CLO2", "CLO3", "CLO4"],
    objective: [
      "สามารถสร้างคลาสลูกจากคลาส `Calculator` ของใบงานที่ 5 ด้วย `extends` และ `super()` ได้",
      "สามารถเขียนทับเมธอด (Method Overriding) และต่อยอดของเดิมด้วย `super.describe()` ได้",
      "เข้าใจว่าคลาสลูกแตะ `#result` ของแม่ไม่ได้ และต้องใช้ช่องทางที่แม่เตรียมไว้ (`_saveResult`)",
      "สามารถวาด UML Class Diagram ที่มีลูกศรสืบทอด และแยกความสัมพันธ์แบบ is-a กับ has-a ได้"
    ],
    scenario: "ต่อยอดจากใบงานที่ 5: มีคนอยากได้เครื่องคิดเลขแบบพิเศษ 2 ชนิด นักวิทยาศาสตร์ต้องการปุ่มยกกำลังและรากที่สอง ส่วนแม่ค้าต้องการปุ่มคิดราคารวม VAT นักศึกษาต้องใช้ `Calculator` เดิมเป็นคลาสแม่ แล้วสร้างคลาสลูก `ScientificCalculator` และ `MoneyCalculator` โดยไม่เขียนเมธอดบวก ลบ คูณ หาร ซ้ำ",
    instructions: [
      "1. เตรียมโฟลเดอร์ `mkdir oop-lab-06 && cd oop-lab-06` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest` (หากต่อยอด TypeScript ให้เพิ่ม `typescript tsx`) แล้วคัดลอก `calculator.js` จาก `oop-lab-05` มาใช้ต่อ",
      "2. วาด UML Class Diagram 3 คลาส: `Calculator` (แม่), `ScientificCalculator` และ `MoneyCalculator` (ลูก) โดยลากลูกศรสามเหลี่ยมโปร่งจากลูกไปหาแม่ (ดูตัวอย่างในสไลด์บทที่ 6 หน้า 11–12)",
      "3. แก้คลาสแม่ `Calculator` 2 จุด: เพิ่ม `_saveResult(value)` ให้ทุกเมธอดใช้บันทึกผลลัพธ์ และเพิ่ม `describe()` ที่คืนข้อความแนะนำตัว",
      "4. สร้าง `ScientificCalculator extends Calculator` (`// TODO 1–3`): เพิ่ม `power(a, b)`, `squareRoot(a)` ที่โยน Error เมื่อ `a < 0` และเขียนทับ `describe()`",
      "5. สร้าง `MoneyCalculator extends Calculator` (`// TODO 4–5`): เรียก `super(ownerName)` ก่อนเก็บ `vatRate` (ห้ามติดลบ) เพิ่ม `addVat(price)` และเขียนทับ `describe()`",
      "6. รัน `node calculator.js` (หรือ `npx tsx calculator.ts`) ตรวจผลลัพธ์ แล้วสร้าง `calculator.test.js` จากชุดทดสอบด้านล่าง รัน `npx vitest run` ให้ผ่านทั้ง 7 เคส",
      "7. โจทย์ออกแบบเอง (วาดแผนภาพอย่างเดียว ไม่ต้องเขียนโค้ด): คิดเครื่องคิดเลขลูกชนิดใหม่ 1 ชนิด เช่น คิดเกรด คิด BMI หรือแปลงหน่วย วาดเพิ่มลงใน UML แล้วเขียนอธิบาย 1–2 บรรทัดว่าทำไมจึงเป็น is-a ไม่ใช่ has-a"
    ],
    starterCodeJs: `// calculator.js (ต่อยอดจากใบงานที่ 5: เพิ่มคลาสลูกด้วย extends)
export class Calculator {
  static totalCalculators = 0;

  #result = 0;
  #ownerName = "";

  constructor(ownerName) {
    this.ownerName = ownerName;
    Calculator.totalCalculators++;
  }

  // [เพิ่มใหม่ 1] ช่องทางให้คลาสลูกบันทึกผลลัพธ์ เพราะคลาสลูกแตะ #result ตรง ๆ ไม่ได้
  // ขึ้นต้นด้วย _ = ใช้กันภายในแม่-ลูกเท่านั้น
  _saveResult(value) {
    this.#result = value;
    return this.#result;
  }

  add(a, b) {
    return this._saveResult(a + b);
  }

  subtract(a, b) {
    return this._saveResult(a - b);
  }

  multiply(a, b) {
    return this._saveResult(a * b);
  }

  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return this._saveResult(a / b);
  }

  modulo(a, b) {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return this._saveResult(a % b);
  }

  clear() {
    this._saveResult(0);
  }

  // [เพิ่มใหม่ 2] แนะนำตัวเอง (คลาสลูกจะเขียนทับเมธอดนี้)
  describe() {
    return \`เครื่องคิดเลขของ \${this.ownerName}\`;
  }

  get result() {
    return this.#result;
  }

  get ownerName() {
    return this.#ownerName;
  }

  set ownerName(newName) {
    if (!newName || newName.trim().length < 2) {
      throw new Error("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    }
    this.#ownerName = newName.trim();
  }
}

// ===== คลาสลูกที่ 1: เครื่องคิดเลขวิทยาศาสตร์ =====
export class ScientificCalculator extends Calculator {
  // TODO 1: ยกกำลัง (เมธอดใหม่ที่คลาสแม่ไม่มี)
  power(a, b) {
    return this._saveResult(a ** b);
  }

  // TODO 2: รากที่สอง พร้อมดักจำนวนลบ
  squareRoot(a) {
    if (a < 0) throw new Error("ห้ามถอดรากที่สองของจำนวนลบ");
    return this._saveResult(Math.sqrt(a));
  }

  // TODO 3: เขียนทับ describe() โดยเรียกของแม่มาต่อยอดด้วย super
  describe() {
    return \`\${super.describe()} (แบบวิทยาศาสตร์)\`;
  }
}

// ===== คลาสลูกที่ 2: เครื่องคิดเงิน =====
export class MoneyCalculator extends Calculator {
  // TODO 4: ส่ง ownerName ให้คลาสแม่ด้วย super() ก่อนใช้ this เสมอ
  constructor(ownerName, vatRate = 7) {
    super(ownerName);
    if (vatRate < 0) throw new Error("อัตรา VAT ต้องไม่ติดลบ");
    this.vatRate = vatRate;
  }

  // TODO 5: คิดราคารวม VAT ปัดเศษ 2 ตำแหน่ง
  addVat(price) {
    const total = price + price * (this.vatRate / 100);
    return this._saveResult(Number(total.toFixed(2)));
  }

  describe() {
    return \`\${super.describe()} (คิดเงิน VAT \${this.vatRate}%)\`;
  }
}

// ทดสอบรันผลลัพธ์บน Terminal: node calculator.js
if (!process.env.VITEST) {
  const basic = new Calculator("สมหญิง");
  const sci = new ScientificCalculator("สมชาย");
  const money = new MoneyCalculator("มานี", 7);

  console.log("=== ครอบครัวเครื่องคิดเลข ===");
  // คำสั่งเดียวกัน แต่แต่ละเครื่องแนะนำตัวต่างกัน และบวกเลขได้ทุกเครื่อง
  [basic, sci, money].forEach((calc) => {
    console.log(calc.describe(), "| 10 + 5 =", calc.add(10, 5));
  });
  console.log("2 ยกกำลัง 3 =", sci.power(2, 3));
  console.log("รากที่สองของ 81 =", sci.squareRoot(81));
  console.log("100 บาท รวม VAT =", money.addVat(100));
  console.log("ผลลัพธ์ล่าสุดของแต่ละเครื่อง =", basic.result, sci.result, money.result);
  console.log("จำนวนเครื่องคิดเลขทั้งหมด =", Calculator.totalCalculators);
  // ผลลัพธ์ที่คาดหวัง: 15 ทุกเครื่อง | 8 | 9 | 107 | ล่าสุด 15 9 107 | ทั้งหมด 3
}`,
    starterCodeTs: `// calculator.ts (TypeScript ต่อยอด protected & override)
export class Calculator {
  public static totalCalculators: number = 0;

  private _result: number = 0;
  private _ownerName: string = "";

  constructor(ownerName: string) {
    this.ownerName = ownerName;
    Calculator.totalCalculators++;
  }

  // [เพิ่มใหม่ 1] ช่องทางให้คลาสลูกบันทึกผลลัพธ์ เพราะคลาสลูกแตะ _result ตรง ๆ ไม่ได้
  // protected = ใช้กันภายในแม่-ลูกเท่านั้น
  protected _saveResult(value: number): number {
    this._result = value;
    return this._result;
  }

  public add(a: number, b: number): number {
    return this._saveResult(a + b);
  }

  public subtract(a: number, b: number): number {
    return this._saveResult(a - b);
  }

  public multiply(a: number, b: number): number {
    return this._saveResult(a * b);
  }

  public divide(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return this._saveResult(a / b);
  }

  public modulo(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return this._saveResult(a % b);
  }

  public clear(): void {
    this._saveResult(0);
  }

  // [เพิ่มใหม่ 2] แนะนำตัวเอง (คลาสลูกจะเขียนทับเมธอดนี้)
  public describe(): string {
    return \`เครื่องคิดเลขของ \${this.ownerName}\`;
  }

  public get result(): number {
    return this._result;
  }

  public get ownerName(): string {
    return this._ownerName;
  }

  public set ownerName(newName: string) {
    if (!newName || newName.trim().length < 2) {
      throw new Error("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    }
    this._ownerName = newName.trim();
  }
}

// ===== คลาสลูกที่ 1: เครื่องคิดเลขวิทยาศาสตร์ =====
export class ScientificCalculator extends Calculator {
  // TODO 1: ยกกำลัง (เมธอดใหม่ที่คลาสแม่ไม่มี)
  public power(a: number, b: number): number {
    return this._saveResult(a ** b);
  }

  // TODO 2: รากที่สอง พร้อมดักจำนวนลบ
  public squareRoot(a: number): number {
    if (a < 0) throw new Error("ห้ามถอดรากที่สองของจำนวนลบ");
    return this._saveResult(Math.sqrt(a));
  }

  // TODO 3: เขียนทับ describe() โดยเรียกของแม่มาต่อยอดด้วย super
  public override describe(): string {
    return \`\${super.describe()} (แบบวิทยาศาสตร์)\`;
  }
}

// ===== คลาสลูกที่ 2: เครื่องคิดเงิน =====
export class MoneyCalculator extends Calculator {
  public readonly vatRate: number;

  // TODO 4: ส่ง ownerName ให้คลาสแม่ด้วย super() ก่อนใช้ this เสมอ
  constructor(ownerName: string, vatRate: number = 7) {
    super(ownerName);
    if (vatRate < 0) throw new Error("อัตรา VAT ต้องไม่ติดลบ");
    this.vatRate = vatRate;
  }

  // TODO 5: คิดราคารวม VAT ปัดเศษ 2 ตำแหน่ง
  public addVat(price: number): number {
    const total = price + price * (this.vatRate / 100);
    return this._saveResult(Number(total.toFixed(2)));
  }

  public override describe(): string {
    return \`\${super.describe()} (คิดเงิน VAT \${this.vatRate}%)\`;
  }
}

// ทดสอบรันผลลัพธ์บน Terminal: npx tsx calculator.ts
if (!process.env.VITEST) {
  const basic = new Calculator("สมหญิง");
  const sci = new ScientificCalculator("สมชาย");
  const money = new MoneyCalculator("มานี", 7);

  console.log("=== ครอบครัวเครื่องคิดเลข ===");
  // คำสั่งเดียวกัน แต่แต่ละเครื่องแนะนำตัวต่างกัน และบวกเลขได้ทุกเครื่อง
  [basic, sci, money].forEach((calc) => {
    console.log(calc.describe(), "| 10 + 5 =", calc.add(10, 5));
  });
  console.log("2 ยกกำลัง 3 =", sci.power(2, 3));
  console.log("รากที่สองของ 81 =", sci.squareRoot(81));
  console.log("100 บาท รวม VAT =", money.addVat(100));
  console.log("ผลลัพธ์ล่าสุดของแต่ละเครื่อง =", basic.result, sci.result, money.result);
  console.log("จำนวนเครื่องคิดเลขทั้งหมด =", Calculator.totalCalculators);
  // ผลลัพธ์ที่คาดหวัง: 15 ทุกเครื่อง | 8 | 9 | 107 | ล่าสุด 15 9 107 | ทั้งหมด 3
}`,
    vitestTestCode: `// calculator.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import { Calculator, ScientificCalculator, MoneyCalculator } from "./calculator.js";

describe("Lab 6: Calculator Inheritance (extends, super, override)", () => {
  it("1. คลาสแม่ Calculator ต้องคำนวณได้เหมือนใบงานที่ 5", () => {
    const calc = new Calculator("สมหญิง");
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.subtract(10, 4)).toBe(6);
    expect(calc.multiply(6, 7)).toBe(42);
    expect(calc.divide(20, 4)).toBe(5);
    expect(calc.modulo(10, 3)).toBe(1);
    expect(calc.result).toBe(1);
  });

  it("2. คลาสลูกต้องได้ความสามารถของแม่มาครบโดยไม่ต้องเขียนใหม่", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci instanceof Calculator).toBe(true);
    expect(sci.ownerName).toBe("สมชาย");
    expect(sci.add(10, 5)).toBe(15);
    expect(() => sci.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
    expect(sci.result).toBe(15);
  });

  it("3. ScientificCalculator ต้องยกกำลังและถอดรากได้ พร้อมจำผลลัพธ์", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci.power(2, 3)).toBe(8);
    expect(sci.squareRoot(81)).toBe(9);
    expect(sci.result).toBe(9);
  });

  it("4. ถอดรากจำนวนลบต้องโยน Error และผลลัพธ์เดิมต้องไม่เปลี่ยน", () => {
    const sci = new ScientificCalculator("สมชาย");
    sci.power(2, 3);
    expect(() => sci.squareRoot(-9)).toThrowError("ห้ามถอดรากที่สองของจำนวนลบ");
    expect(sci.result).toBe(8);
  });

  it("5. MoneyCalculator ต้องคิด VAT ได้และไม่รับอัตราติดลบ", () => {
    const money = new MoneyCalculator("มานี", 7);
    expect(money.addVat(100)).toBe(107);
    expect(money.result).toBe(107);
    expect(() => new MoneyCalculator("มานี", -1)).toThrowError("อัตรา VAT ต้องไม่ติดลบ");
  });

  it("6. คลาสลูกต้องเขียนทับ describe() โดยต่อยอดจากของแม่ (super)", () => {
    expect(new Calculator("สมหญิง").describe()).toBe("เครื่องคิดเลขของ สมหญิง");
    expect(new ScientificCalculator("สมชาย").describe()).toBe("เครื่องคิดเลขของ สมชาย (แบบวิทยาศาสตร์)");
    expect(new MoneyCalculator("มานี", 7).describe()).toBe("เครื่องคิดเลขของ มานี (คิดเงิน VAT 7%)");
  });

  it("7. ใช้ทุกเครื่องในอาร์เรย์เดียวกันได้ และ static นับรวมคลาสลูกด้วย", () => {
    const before = Calculator.totalCalculators;
    const family = [new Calculator("สมหญิง"), new ScientificCalculator("สมชาย"), new MoneyCalculator("มานี")];
    expect(family.map((calc) => calc.add(1, 2))).toEqual([3, 3, 3]);
    expect(Calculator.totalCalculators).toBe(before + 3);
  });
});`,
    aiPromptChallenge: "ให้ AI เสนอคลาสลูก `BmiCalculator` ที่สืบทอดจาก `Calculator` ด้วย Modern JavaScript จากนั้นตรวจเองว่า (1) เรียก `super()` ก่อนใช้ `this` หรือไม่ และ (2) ใช้แทน `Calculator` ได้จริงโดยไม่ละเมิดหลัก Liskov Substitution Principle หรือไม่",
    submissionRequirements: [
      "ไฟล์ `calculator.js` (และต่อยอด `calculator.ts` ได้) ที่มีครบ 3 คลาส: `Calculator`, `ScientificCalculator`, `MoneyCalculator`",
      "ไฟล์ `calculator.test.js` พร้อมภาพหน้าจอ Terminal ที่รัน `npx vitest run` ผ่านทั้ง 7 เคส (สีเขียว)",
      "ภาพ UML Class Diagram ของ 3 คลาสพร้อมลูกศรสืบทอด และคลาสลูกชนิดใหม่ที่ออกแบบเอง 1 คลาส",
      "ตาราง AI Disclosure Log ในไฟล์ `README.md`"
    ],
    rubrics: [
      { criterion: "การใช้ extends และ super() ในคลาสลูกทั้ง 2 คลาส", points: 3, description: "ไม่เขียนเมธอดของแม่ซ้ำ และเรียก super() ก่อนใช้ this" },
      { criterion: "เมธอดใหม่, Method Overriding และการดักข้อมูลผิด", points: 2, description: "power, squareRoot, addVat ถูกต้อง และ describe() ต่อยอดจากของแม่ด้วย super" },
      { criterion: "แผนภาพ UML และโจทย์ออกแบบเอง", points: 2, description: "ลูกศรชี้จากลูกไปหาแม่ และอธิบายเหตุผล is-a ของคลาสใหม่ได้" },
      { criterion: "ความถูกต้องของชุดทดสอบ Vitest (7 เคส)", points: 2, description: "รัน `npx vitest run` ผ่านทุกกรณีทดสอบ" },
      { criterion: "ความสมบูรณ์ของ AI Disclosure Log", points: 1, description: "บันทึก Prompt และการตรวจสอบด้วยตนเองอย่างโปร่งใส" }
    ]
  },
  {
    labNumber: 7,
    chapterNumber: 7,
    titleTh: "ใบงานที่ 7: เครื่องคิดเลขเสียบปุ่มเพิ่มได้ ด้วย Polymorphism และ Interface",
    titleEn: "Lab 7: Polymorphism, Button Contracts & Pluggable SmartCalculator",
    week: "สัปดาห์ที่ 10 - 11",
    durationHours: 2,
    clos: ["CLO1", "CLO2", "CLO3", "CLO4"],
    objective: [
      "สามารถออกแบบสัญญาเมธอดกลาง (`press`, `getSymbol`) และทำ Polymorphism ใน Modern JavaScript โดยไม่ต้องใช้ `if-else` ได้",
      "สามารถต่อยอดการกำหนดสัญญาด้วย `interface` และ `implements` ใน TypeScript ได้",
      "เข้าใจแนวคิด Loose Coupling / Dependency Injection ผ่านคลาส `SmartCalculator`"
    ],
    scenario: "เครื่องคิดเลขในใบงานที่ 6 มีปุ่มตายตัว อยากเพิ่มปุ่มต้องแก้คลาสทุกครั้ง ใบงานนี้ให้แยกปุ่มแต่ละปุ่มเป็นคลาสของตัวเอง (`AddButton`, `MultiplyButton`, `DivideButton`) แล้วสร้าง `SmartCalculator` ที่เสียบปุ่มใดก็ได้ ขอแค่ปุ่มนั้นมีเมธอด `press(a, b)` และ `getSymbol()`",
    instructions: [
      "1. เตรียมโฟลเดอร์ `mkdir oop-lab-07 && cd oop-lab-07` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest`",
      "2. สร้างไฟล์ `calculatorButtons.js` (เป็นหลัก — หรือต่อยอด `calculatorButtons.ts` ที่ใช้ `interface ICalculatorButton`)",
      "3. สร้างคลาสปุ่มทั้ง 3 แบบ ได้แก่ `AddButton` (`+`), `MultiplyButton` (`*`) และ `DivideButton` (`/`) ให้ทุกคลาสมีเมธอด `press(a, b)` และ `getSymbol()` โดย `DivideButton` ต้องดักตัวหารเป็น 0",
      "4. สร้างคลาส `SmartCalculator` ที่รับรายการปุ่มผ่าน Constructor (`constructor(buttons)`) และมีเมธอด `calculate(a, symbol, b)` ที่หาปุ่มจากเครื่องหมาย ห้ามเขียน `if (symbol === \"+\")`",
      "5. รันทดสอบด้วย `node calculatorButtons.js` และเขียนไฟล์ `calculatorButtons.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส",
      "6. ลองสร้างปุ่มใหม่ของตัวเอง 1 ปุ่ม (เช่น ลบ หรือ MOD) แล้วเสียบเข้าเครื่องโดยไม่แก้ `SmartCalculator` แม้แต่บรรทัดเดียว",
      "7. สัปดาห์ที่ 12: เตรียมตัวสอบย่อย Quiz 3 (ห้ามใช้ AI)"
    ],
    starterCodeJs: `// calculatorButtons.js (Modern JavaScript Polymorphism / Duck Typing)
// สัญญา: ทุกปุ่มต้องมี press(a, b) และ getSymbol()
export class AddButton {
  press(a, b) {
    return a + b;
  }

  getSymbol() {
    return "+";
  }
}

export class MultiplyButton {
  press(a, b) {
    return a * b;
  }

  getSymbol() {
    return "*";
  }
}

export class DivideButton {
  press(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }

  getSymbol() {
    return "/";
  }
}

// ตัวเครื่อง: เสียบปุ่มใดก็ได้ที่ทำตามสัญญา
export class SmartCalculator {
  #buttons;

  constructor(buttons) {
    const allValid = buttons.every(
      (button) =>
        typeof button?.press === "function" &&
        typeof button?.getSymbol === "function"
    );
    if (!allValid) {
      throw new Error("ปุ่มต้องมีเมธอด press() และ getSymbol()");
    }
    this.#buttons = buttons;
  }

  calculate(a, symbol, b) {
    const button = this.#buttons.find((item) => item.getSymbol() === symbol);
    if (!button) throw new Error(\`เครื่องนี้ไม่มีปุ่ม \${symbol}\`);
    return button.press(a, b); // ไม่ต้องรู้ว่าเป็นปุ่มอะไร
  }
}

// ทดสอบรันบน Terminal: node calculatorButtons.js
if (!process.env.VITEST) {
  const buttons = [new AddButton(), new MultiplyButton(), new DivideButton()];
  const calc = new SmartCalculator(buttons);
  console.log("=== ทดสอบปุ่มแบบ Polymorphism (JS) ===");
  buttons.forEach((button) => {
    const symbol = button.getSymbol();
    console.log(\`20 \${symbol} 4 =\`, calc.calculate(20, symbol, 4));
  });
  // ผลลัพธ์ที่คาดหวัง: 24, 80, 5
}`,
    starterCodeTs: `// calculatorButtons.ts (TypeScript ต่อยอด Interface Contract)
export interface ICalculatorButton {
  press(a: number, b: number): number;
  getSymbol(): string;
}

export class AddButton implements ICalculatorButton {
  public press(a: number, b: number): number {
    return a + b;
  }

  public getSymbol(): string {
    return "+";
  }
}

export class MultiplyButton implements ICalculatorButton {
  public press(a: number, b: number): number {
    return a * b;
  }

  public getSymbol(): string {
    return "*";
  }
}

export class DivideButton implements ICalculatorButton {
  public press(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }

  public getSymbol(): string {
    return "/";
  }
}

// ตัวเครื่อง: TS ตรวจสัญญาของปุ่มให้ตั้งแต่ก่อนรัน
export class SmartCalculator {
  constructor(private buttons: ICalculatorButton[]) {}

  public calculate(a: number, symbol: string, b: number): number {
    const button = this.buttons.find((item) => item.getSymbol() === symbol);
    if (!button) throw new Error(\`เครื่องนี้ไม่มีปุ่ม \${symbol}\`);
    return button.press(a, b); // ไม่ต้องรู้ว่าเป็นปุ่มอะไร
  }
}

// ทดสอบรันบน Terminal: npx tsx calculatorButtons.ts
if (!process.env.VITEST) {
  const calc = new SmartCalculator([new AddButton(), new DivideButton()]);
  console.log("20 / 4 =", calc.calculate(20, "/", 4));
}`,
    vitestTestCode: `// calculatorButtons.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import {
  AddButton,
  MultiplyButton,
  DivideButton,
  SmartCalculator
} from "./calculatorButtons.js";

describe("Lab 7: Polymorphism & Pluggable Buttons Tests", () => {
  it("1. SmartCalculator ควรคำนวณผ่านปุ่มทั้ง 3 ชนิดได้ถูกต้อง", () => {
    const calc = new SmartCalculator([
      new AddButton(),
      new MultiplyButton(),
      new DivideButton()
    ]);
    expect(calc.calculate(20, "+", 4)).toBe(24);
    expect(calc.calculate(20, "*", 4)).toBe(80);
    expect(calc.calculate(20, "/", 4)).toBe(5);
  });

  it("2. ควรเสียบปุ่มใหม่ (ยกกำลัง) ได้โดยไม่ต้องแก้โค้ด SmartCalculator", () => {
    class PowerButton {
      press(a, b) { return a ** b; }
      getSymbol() { return "^"; }
    }
    const calc = new SmartCalculator([new AddButton(), new PowerButton()]);
    expect(calc.calculate(2, "^", 3)).toBe(8);
  });

  it("3. ควรโยน Error เมื่อหารด้วย 0 หรือกดปุ่มที่ไม่มีในเครื่อง", () => {
    const calc = new SmartCalculator([new DivideButton()]);
    expect(() => calc.calculate(10, "/", 0)).toThrowError("ห้ามหารด้วย 0");
    expect(() => calc.calculate(10, "+", 5)).toThrowError("เครื่องนี้ไม่มีปุ่ม +");
  });

  it("4. ควรปฏิเสธปุ่มที่ไม่ทำตามสัญญา (ไม่มี press หรือ getSymbol)", () => {
    const brokenButton = { getSymbol: () => "?" };
    expect(() => new SmartCalculator([brokenButton])).toThrowError(
      "ปุ่มต้องมีเมธอด press() และ getSymbol()"
    );
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ถามว่า 'Duck Typing ใน JavaScript แตกต่างจากการบังคับสัญญาด้วย Interface ใน TypeScript อย่างไรในกรณีของปุ่มเครื่องคิดเลข?' แล้วบันทึกเหตุผลลงใน AI Disclosure Log",
    submissionRequirements: [
      "ไฟล์ `calculatorButtons.js` ที่มีปุ่มใหม่ของตัวเอง 1 ปุ่ม และ `calculatorButtons.test.js` (สามารถต่อยอด `calculatorButtons.ts` ได้)",
      "ผลการรัน `npx vitest run` ผ่านทั้ง 4 เคสบน GitHub",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "การออกแบบสัญญาเมธอดกลางและครบทั้ง 3 ปุ่ม", points: 4, description: "AddButton, MultiplyButton, DivideButton มี press/getSymbol ครบ และมีปุ่มใหม่ของตัวเอง 1 ปุ่ม" },
      { criterion: "การประยุกต์ใช้ Polymorphism และ Loose Coupling", points: 3, description: "SmartCalculator เสียบปุ่มใหม่ได้โดยไม่ต้องแก้โค้ด และไม่มี if-else แยกชนิดปุ่ม" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบทั้ง 4 เคส", points: 2, description: "ครอบคลุมปุ่มทุกชนิด ปุ่มใหม่ และกรณี Error" },
      { criterion: "การจัดทำ AI Disclosure Log", points: 1, description: "บันทึกโปร่งใส" }
    ]
  },
  {
    labNumber: 8,
    chapterNumber: 8,
    titleTh: "ใบงานที่ 8: คลังประวัติเครื่องคิดเลข (Repository) และ Custom Exceptions",
    titleEn: "Lab 8: Calculation History Repository (Map), Custom Exceptions & Generic <T>",
    week: "สัปดาห์ที่ 12 - 13",
    durationHours: 2,
    clos: ["CLO3", "CLO4", "CLO5"],
    objective: [
      "สามารถสร้างคลังจัดเก็บข้อมูลด้วย `Map` และดักจับข้อผิดพลาดด้วย Custom Exception Class ที่สืบทอดจาก `Error` ได้",
      "สามารถพัฒนาเมธอด `add(item)`, `findById(id)`, `delete(id)` และ `getAll()` ได้อย่างครบถ้วน",
      "สามารถต่อยอดเป็น Generic Class `<T extends Identifiable>` ใน TypeScript เพื่อนำคลาสเดียวไปใช้เก็บข้อมูลหลาย Entity ได้",
      "ส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 (Core Classes + Unit Tests) ในสัปดาห์ที่ 13"
    ],
    scenario: "ประวัติของเครื่องคิดเลขมีมากขึ้นจนต้องมีที่เก็บเป็นเรื่องเป็นราว ใบงานนี้ให้สร้างคลังเก็บประวัติ (`InMemoryRepository`) ในไฟล์ `GenericRepository.js` แต่ละรายการมีรหัส `id` เช่น `C01` เพิ่ม ค้นหา และลบได้ พร้อมโยนข้อผิดพลาดเฉพาะทาง ได้แก่ `ItemNotFoundError` และ `DuplicateItemError`",
    instructions: [
      "1. เตรียมโฟลเดอร์ `mkdir oop-lab-08 && cd oop-lab-08` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest`",
      "2. สร้างไฟล์เดียวชื่อ `GenericRepository.js` (เป็นหลัก — หรือต่อยอด `GenericRepository.ts` ที่ใช้ Generics `<T extends Identifiable>`)",
      "3. สร้าง Custom Errors สืบทอดจาก `Error`: `ItemNotFoundError` และ `DuplicateItemError` พร้อมเก็บ `this.id = id`",
      "4. สร้างคลาส `InMemoryRepository` ภายในใช้ `#items = new Map()` และพัฒนาเมธอด `add(item)`, `findById(id)`, `delete(id)` (โยน `ItemNotFoundError` ถ้าไม่พบ) และ `getAll()`",
      "5. รันทดสอบด้วย `node GenericRepository.js` และสร้างไฟล์ `GenericRepository.test.js` รัน `npx vitest run` ให้ผ่านครบ 5 เคส",
      "6. สัปดาห์ที่ 13: ส่งความก้าวหน้าโครงงานครั้งที่ 2 (Core Classes + Tests) บน GitHub"
    ],
    starterCodeJs: `// GenericRepository.js (Modern JavaScript Map & Custom Exceptions)
export class ItemNotFoundError extends Error {
  constructor(id) {
    super(\`ไม่พบข้อมูลรหัส: \${id} ในระบบ\`);
    this.name = "ItemNotFoundError";
    this.id = id;
  }
}

export class DuplicateItemError extends Error {
  constructor(id) {
    super(\`ข้อมูลรหัส: \${id} มีอยู่ในระบบแล้ว ไม่สามารถเพิ่มซ้ำได้\`);
    this.name = "DuplicateItemError";
    this.id = id;
  }
}

export class InMemoryRepository {
  #items = new Map();

  add(item) {
    if (!item || !item.id) {
      throw new Error("ข้อมูลต้องมีรหัส id");
    }
    if (this.#items.has(item.id)) {
      throw new DuplicateItemError(item.id);
    }
    this.#items.set(item.id, item);
  }

  findById(id) {
    const item = this.#items.get(id);
    if (!item) {
      throw new ItemNotFoundError(id);
    }
    return item;
  }

  delete(id) {
    if (!this.#items.has(id)) {
      throw new ItemNotFoundError(id);
    }
    this.#items.delete(id);
  }

  getAll() {
    return Array.from(this.#items.values());
  }
}

// ทดสอบรันบน Terminal: node GenericRepository.js
if (!process.env.VITEST) {
  const repo = new InMemoryRepository();
  repo.add({ id: "C01", text: "10 + 5 = 15", result: 15 });
  console.log("=== ประวัติในคลัง (JS) ===", repo.getAll());
  try {
    repo.findById("C99");
  } catch (err) {
    console.error(\`[\${err.name}] \${err.message}\`);
  }
}`,
    starterCodeTs: `// GenericRepository.ts (TypeScript ต่อยอด Generic <T extends Identifiable>)
export interface Identifiable {
  id: string;
}

export class ItemNotFoundError extends Error {
  constructor(public readonly id: string) {
    super(\`ไม่พบข้อมูลรหัส: \${id} ในระบบ\`);
    this.name = "ItemNotFoundError";
    Object.setPrototypeOf(this, ItemNotFoundError.prototype);
  }
}

export class DuplicateItemError extends Error {
  constructor(public readonly id: string) {
    super(\`ข้อมูลรหัส: \${id} มีอยู่ในระบบแล้ว ไม่สามารถเพิ่มซ้ำได้\`);
    this.name = "DuplicateItemError";
    Object.setPrototypeOf(this, DuplicateItemError.prototype);
  }
}

export class InMemoryRepository<T extends Identifiable> {
  private items: Map<string, T> = new Map();

  public add(item: T): void {
    if (this.items.has(item.id)) {
      throw new DuplicateItemError(item.id);
    }
    this.items.set(item.id, item);
  }

  public findById(id: string): T {
    const item = this.items.get(id);
    if (!item) {
      throw new ItemNotFoundError(id);
    }
    return item;
  }

  public delete(id: string): void {
    if (!this.items.has(id)) {
      throw new ItemNotFoundError(id);
    }
    this.items.delete(id);
  }

  public getAll(): T[] {
    return Array.from(this.items.values());
  }
}

// ทดสอบรันบน Terminal: npx tsx GenericRepository.ts
if (!process.env.VITEST) {
  const repo = new InMemoryRepository<{ id: string; text: string }>();
  repo.add({ id: "C01", text: "10 + 5 = 15" });
  console.log("ค้นหา C01 (TS):", repo.findById("P01"));
}`,
    vitestTestCode: `// GenericRepository.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import {
  InMemoryRepository,
  ItemNotFoundError,
  DuplicateItemError
} from "./GenericRepository.js";

describe("Lab 8: Repository & Custom Exceptions Tests", () => {
  it("1. ควรเพิ่มและค้นหาประวัติตาม id ได้ถูกต้อง", () => {
    const repo = new InMemoryRepository();
    repo.add({ id: "C01", text: "10 + 5 = 15", result: 15 });
    expect(repo.findById("C01").result).toBe(15);
    expect(repo.getAll()).toHaveLength(1);
  });

  it("2. ควรโยน ItemNotFoundError เมื่อค้นหารหัสที่ไม่มีอยู่", () => {
    const repo = new InMemoryRepository();
    expect(() => repo.findById("C99")).toThrowError(ItemNotFoundError);
  });

  it("3. ควรโยน DuplicateItemError เมื่อเพิ่มรหัสซ้ำ", () => {
    const repo = new InMemoryRepository();
    repo.add({ id: "C01", text: "10 + 5 = 15", result: 15 });
    expect(() => repo.add({ id: "C01", text: "6 * 7 = 42", result: 42 })).toThrowError(
      DuplicateItemError
    );
  });

  it("4. ควรลบประวัติตาม id ได้ถูกต้องเมื่อมีข้อมูลอยู่", () => {
    const repo = new InMemoryRepository();
    repo.add({ id: "C01", text: "10 + 5 = 15", result: 15 });
    repo.delete("C01");
    expect(repo.getAll()).toHaveLength(0);
  });

  it("5. ควรโยน ItemNotFoundError เมื่อสั่งลบ id ที่ไม่มีอยู่ในระบบ", () => {
    const repo = new InMemoryRepository();
    expect(() => repo.delete("C99")).toThrowError(ItemNotFoundError);
  });
});`,
    aiPromptChallenge: "ให้ AI ช่วยเสนอเมธอด `update(item)` สำหรับ InMemoryRepository โดยมีเงื่อนไขว่าถ้าไม่มี id ให้โยน ItemNotFoundError และเขียนทดสอบเพิ่มเติมด้วย Vitest",
    submissionRequirements: [
      "ไฟล์ `GenericRepository.js` และ `GenericRepository.test.js` (สามารถต่อยอด `GenericRepository.ts` ได้)",
      "ผลการรัน `npx vitest run` ผ่านครบ 5 เคส",
      "ส่งลิงก์ความก้าวหน้าโครงงานครั้งที่ 2 (Core Classes + Tests บน GitHub)"
    ],
    rubrics: [
      { criterion: "โครงสร้าง Repository ด้วย Map และครบ 4 เมธอด", points: 4, description: "add, findById, delete, getAll ทำงานถูกต้อง" },
      { criterion: "การสร้างและจัดการ Custom Exceptions", points: 3, description: "โยน ItemNotFoundError และ DuplicateItemError ถูกชนิด" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบ 5 เคส", points: 2, description: "ทดสอบทั้ง Happy Path, delete และ Exception Path" },
      { criterion: "การส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 และ AI Log", points: 1, description: "ส่งงานตรงเวลา" }
    ]
  },
  {
    labNumber: 9,
    chapterNumber: 9,
    titleTh: "ใบงานที่ 9: เครื่องคิดเลขบนหน้าเว็บ และการแยก Service Layer",
    titleEn: "Lab 9: Web Calculator, Layered Architecture & Service Layer",
    week: "สัปดาห์ที่ 14",
    durationHours: 2,
    clos: ["CLO2", "CLO3", "CLO4"],
    objective: [
      "เข้าใจการแบ่งแยกสถาปัตยกรรม 3 ชั้น (Presentation / UI, Service Layer, Data)",
      "สามารถนำคลาส JavaScript (`CalculatorService`) ไปเชื่อมต่อกับหน้าเว็บจริง (`index.html` + DOM) ได้",
      "สามารถเขียน Vitest ทดสอบ Service Layer แยกขาดจากหน้าเว็บ (UI Independent Testing) ได้",
      "เตรียมพร้อมต่อยอดสู่ React Components และ Hono API ในชั้นปีที่ 3"
    ],
    scenario: "ถึงเวลานำเครื่องคิดเลขที่ทำมาทั้งเทอมขึ้นหน้าเว็บจริง ผู้ใช้กรอกตัวเลข 2 ช่อง กดปุ่มเครื่องหมาย แล้วเห็นคำตอบพร้อมประวัติทันที โดยแยกการคำนวณทั้งหมดไว้ในคลาส `CalculatorService` ที่ทดสอบได้โดยไม่ต้องเปิดเบราว์เซอร์",
    instructions: [
      "1. เตรียมโฟลเดอร์ `mkdir oop-lab-09 && cd oop-lab-09` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest`",
      "2. สร้างไฟล์ `calculatorService.js` (เป็นหลัก — หรือต่อยอด `calculatorService.ts`) สร้างคลาส `CalculatorService` ที่มีเมธอด `calculate(a, operator, b)`, `getHistory()`, `removeHistory(id)`, `getSummary()`, และ `clearHistory()`",
      "3. รันทดสอบ Service ผ่าน Terminal ด้วย `node calculatorService.js` และเขียนไฟล์ `calculatorService.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส",
      "4. สร้างไฟล์ `index.html` (ช่องกรอก 2 ช่อง ปุ่มเครื่องหมาย จอแสดงผล และรายการประวัติ) และ `app.js` ใช้ `<script type=\"module\" src=\"./app.js\"></script>` เพื่อดึง DOM Elements (`document.getElementById`) ผูกกับ `new CalculatorService()`",
      "5. เปิดหน้าเว็บผ่าน Live Server หรือ `npx vite` แล้วลองกดคำนวณ ลบประวัติ และหารด้วย 0 เพื่อดูข้อความเตือนบนเบราว์เซอร์จริง"
    ],
    starterCodeJs: `// calculatorService.js (Modern JavaScript Service Layer - แยกจาก UI 100%)
export class CalculatorService {
  #history = [];
  #nextId = 1;

  calculate(a, operator, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      throw new Error("กรุณากรอกตัวเลขทั้งสองช่อง");
    }

    let result;
    switch (operator) {
      case "+": result = a + b; break;
      case "-": result = a - b; break;
      case "*": result = a * b; break;
      case "/":
        if (b === 0) throw new Error("ห้ามหารด้วย 0");
        result = a / b;
        break;
      default: throw new Error("เครื่องหมายไม่ถูกต้อง");
    }

    this.#history.push({
      id: this.#nextId,
      text: \`\${a} \${operator} \${b} = \${result}\`,
      result
    });
    this.#nextId += 1;
    return result;
  }

  getHistory() {
    return [...this.#history]; // คืนสำเนา ไม่ให้หน้าเว็บแก้ของจริง
  }

  removeHistory(id) {
    this.#history = this.#history.filter((item) => item.id !== id);
  }

  getSummary() {
    const total = this.#history.reduce((sum, item) => sum + item.result, 0);
    return { count: this.#history.length, total };
  }

  clearHistory() {
    this.#history = [];
  }
}

// ทดสอบรันบน Terminal: node calculatorService.js
// (typeof process ช่วยให้ไฟล์นี้เปิดบนเบราว์เซอร์ได้ เพราะเบราว์เซอร์ไม่มี process)
if (typeof process !== "undefined" && !process.env.VITEST) {
  const service = new CalculatorService();
  service.calculate(10, "+", 5);
  service.calculate(6, "*", 7);
  console.log("=== ประวัติการคำนวณ (JS) ===");
  service.getHistory().forEach((item) => console.log(item.text));
  console.log("=== สรุป (JS) ===", service.getSummary());
  // ผลลัพธ์ที่คาดหวัง: { count: 2, total: 57 }
}`,
    starterCodeTs: `// calculatorService.ts (TypeScript ต่อยอด Service Layer)
export type Operator = "+" | "-" | "*" | "/";

export interface HistoryItem {
  id: number;
  text: string;
  result: number;
}

export interface HistorySummary {
  count: number;
  total: number;
}

export class CalculatorService {
  private history: HistoryItem[] = [];
  private nextId: number = 1;

  public calculate(a: number, operator: Operator, b: number): number {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      throw new Error("กรุณากรอกตัวเลขทั้งสองช่อง");
    }

    let result: number;
    switch (operator) {
      case "+": result = a + b; break;
      case "-": result = a - b; break;
      case "*": result = a * b; break;
      case "/":
        if (b === 0) throw new Error("ห้ามหารด้วย 0");
        result = a / b;
        break;
      default: throw new Error("เครื่องหมายไม่ถูกต้อง");
    }

    this.history.push({
      id: this.nextId,
      text: \`\${a} \${operator} \${b} = \${result}\`,
      result
    });
    this.nextId += 1;
    return result;
  }

  public getHistory(): HistoryItem[] {
    return [...this.history]; // คืนสำเนา ไม่ให้หน้าเว็บแก้ของจริง
  }

  public removeHistory(id: number): void {
    this.history = this.history.filter((item) => item.id !== id);
  }

  public getSummary(): HistorySummary {
    const total = this.history.reduce((sum, item) => sum + item.result, 0);
    return { count: this.history.length, total };
  }

  public clearHistory(): void {
    this.history = [];
  }
}

// ทดสอบรันบน Terminal: npx tsx calculatorService.ts
if (typeof process !== "undefined" && !process.env.VITEST) {
  const service = new CalculatorService();
  service.calculate(10, "+", 5);
  console.log(service.getSummary());
}`,
    vitestTestCode: `// calculatorService.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect, beforeEach } from "vitest";
import { CalculatorService } from "./calculatorService.js";

describe("Lab 9: Calculator Service Logic Tests (Isolated from UI)", () => {
  let service;

  beforeEach(() => {
    service = new CalculatorService();
  });

  it("1. ควรคำนวณถูกต้องและบันทึกประวัติทุกครั้ง", () => {
    expect(service.calculate(10, "+", 5)).toBe(15);
    expect(service.calculate(20, "/", 4)).toBe(5);
    expect(service.getHistory().map((item) => item.text)).toEqual([
      "10 + 5 = 15",
      "20 / 4 = 5"
    ]);
  });

  it("2. ควรลบประวัติทีละรายการด้วย removeHistory ได้", () => {
    service.calculate(10, "+", 5);
    service.calculate(6, "*", 7);
    const firstId = service.getHistory()[0].id;
    service.removeHistory(firstId);
    expect(service.getHistory()).toHaveLength(1);
    expect(service.getHistory()[0].text).toBe("6 * 7 = 42");
  });

  it("3. ข้อมูลผิดต้องโยน Error และไม่บันทึกลงประวัติ", () => {
    expect(() => service.calculate(10, "/", 0)).toThrowError("ห้ามหารด้วย 0");
    expect(() => service.calculate(NaN, "+", 5)).toThrowError("กรุณากรอกตัวเลขทั้งสองช่อง");
    expect(() => service.calculate(10, "?", 5)).toThrowError("เครื่องหมายไม่ถูกต้อง");
    expect(service.getHistory()).toHaveLength(0);
  });

  it("4. ควรสรุปผลรวม และล้างประวัติด้วย clearHistory() ได้", () => {
    service.calculate(10, "+", 5);
    service.calculate(6, "*", 7);
    expect(service.getSummary()).toEqual({ count: 2, total: 57 });
    service.clearHistory();
    expect(service.getSummary()).toEqual({ count: 0, total: 0 });
  });
});`,
    aiPromptChallenge: "ให้ AI ช่วยแนะนำโค้ด HTML และ Tailwind CSS สำหรับหน้าจอเครื่องคิดเลข โดยส่งคลาส CalculatorService (`calculate`, `getHistory`, `removeHistory`) ให้ AI ดู เพื่อให้ AI สร้าง UI ที่เชื่อมต่อกับ Service Layer ได้สะอาด",
    submissionRequirements: [
      "ไฟล์ `calculatorService.js`, `calculatorService.test.js`, `app.js` และ `index.html` (สามารถต่อยอด `.ts` ได้)",
      "ภาพหน้าจอหรือวิดีโอสั้น ๆ บันทึกการใช้งานเครื่องคิดเลขบนเบราว์เซอร์",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "การแบ่งแยกชั้น Presentation และ Service Layer", points: 4, description: "ไม่มีสูตรคำนวณในส่วน UI" },
      { criterion: "ความถูกต้องของการทำงานบนหน้าเว็บจริง", points: 3, description: "กดคำนวณ แสดงประวัติ ลบประวัติ และเตือนเมื่อหารด้วย 0 ได้จริง" },
      { criterion: "การทดสอบ Service ด้วย Vitest แบบแยกส่วน (4 เคส)", points: 2, description: "รันผ่านทุกเคสทดสอบ" },
      { criterion: "การบันทึกการใช้ AI (AI Disclosure Log)", points: 1, description: "ครบถ้วนและโปร่งใส" }
    ]
  },
  {
    labNumber: 10,
    chapterNumber: 10,
    titleTh: "ใบงานที่ 10: การบูรณาการระบบ การตรวจทานโค้ด (Peer Review) และส่งมอบผลงาน",
    titleEn: "Lab 10: System Integration, Peer Code Review & Final Project Showcase",
    week: "สัปดาห์ที่ 15",
    durationHours: 2,
    clos: ["CLO2", "CLO3", "CLO4", "CLO5", "CLO6"],
    objective: [
      "สามารถตรวจสอบความสมบูรณ์ของระบบซอฟต์แวร์ตาม System Integration Checklist ได้",
      "สามารถดำเนินการตรวจทานโค้ด (Peer Code Review) ของเพื่อนร่วมห้องได้อย่างสร้างสรรค์",
      "สามารถจัดทำคู่มือ `README.md` และตาราง AI Disclosure Log ฉบับสมบูรณ์ได้",
      "นำเสนอผลงานโครงงานรายวิชา (Showcase) ในห้องแล็บ FMS504"
    ],
    scenario: "สัปดาห์สุดท้ายของการส่งมอบซอฟต์แวร์สู่ Production: แต่ละกลุ่มต้องบูรณาการทุกโมดูล JavaScript (และส่วนต่อยอด TypeScript หากมี) เข้าด้วยกัน ตรวจสอบให้ Unit Test ผ่าน 100% สลับกันทำ Peer Code Review 5 ข้อ กับกลุ่มเพื่อน และนำเสนอผลงานต่อผู้สอน",
    instructions: [
      "1. รันตรวจสอบชุดทดสอบทั้งหมดด้วย `npx vitest run` (ต้องผ่าน 100%) และหากมีไฟล์ TypeScript ให้รัน `npx tsc --noEmit` ต้องไม่พบ Error",
      "2. สร้างสคริปต์ `integrationCheck.js` (และต่อยอด `integrationCheck.ts`) เพื่อประเมินความพร้อมก่อนส่งมอบ (`runPreDeliveryAudit`) และรันตรวจด้วย `node integrationCheck.js`",
      "3. ตรวจสอบไฟล์ `README.md` บน GitHub ให้มีคำอธิบายระบบ, แผนภาพ UML Class Diagram, วิธีรัน และตาราง AI Disclosure Log ครบถ้วน",
      "4. จับคู่สลับตรวจ GitHub Repository กับกลุ่มเพื่อนตาม Peer Code Review Checklist 5 ข้อ: (1) ชื่อตัวแปร/คลาสสื่อความหมาย (2) ไม่แก้ข้อมูลต้นฉบับ/ใช้ #private (3) ดักจับ Error กรณีผิดปกติ (4) มี Unit Test รันผ่านจริง (5) มี AI Disclosure Log ตรงความจริง",
      "5. นำเสนอผลงานหน้าห้องแล็บ FMS504 กลุ่มละ 5-7 นาที พร้อมตอบคำถามปากเปล่า (ห้ามใช้ AI)",
      "6. ส่งมอบ Repository ฉบับสมบูรณ์พร้อมใบประเมิน Peer Code Review และ AI Disclosure Log"
    ],
    starterCodeJs: `// integrationCheck.js (Modern JavaScript Pre-delivery Audit)
export function runPreDeliveryAudit({
  lintPassed,
  unitTestsPassed,
  minRequiredTests = 10,
  aiDisclosureCompleted
}) {
  const readyForProduction =
    Boolean(lintPassed) &&
    unitTestsPassed >= minRequiredTests &&
    Boolean(aiDisclosureCompleted);

  return {
    timestamp: new Date().toISOString(),
    lintPassed: Boolean(lintPassed),
    unitTestsPassed,
    minRequiredTests,
    aiDisclosureCompleted: Boolean(aiDisclosureCompleted),
    readyForProduction
  };
}

// ทดสอบรันบน Terminal: node integrationCheck.js
if (!process.env.VITEST) {
  console.log("=== ตรวจสอบความพร้อมก่อนส่งมอบโครงงาน (JS) ===");
  console.log(
    runPreDeliveryAudit({
      lintPassed: true,
      unitTestsPassed: 12,
      aiDisclosureCompleted: true
    })
  );
}`,
    starterCodeTs: `// integrationCheck.ts (TypeScript ต่อยอด)
export interface PreDeliveryInput {
  lintPassed: boolean;
  unitTestsPassed: number;
  minRequiredTests?: number;
  aiDisclosureCompleted: boolean;
}

export interface SystemCheckReport {
  timestamp: string;
  lintPassed: boolean;
  unitTestsPassed: number;
  minRequiredTests: number;
  aiDisclosureCompleted: boolean;
  readyForProduction: boolean;
}

export function runPreDeliveryAudit({
  lintPassed,
  unitTestsPassed,
  minRequiredTests = 10,
  aiDisclosureCompleted
}: PreDeliveryInput): SystemCheckReport {
  const readyForProduction =
    lintPassed && unitTestsPassed >= minRequiredTests && aiDisclosureCompleted;

  return {
    timestamp: new Date().toISOString(),
    lintPassed,
    unitTestsPassed,
    minRequiredTests,
    aiDisclosureCompleted,
    readyForProduction
  };
}

// ทดสอบรันบน Terminal: npx tsx integrationCheck.ts
if (!process.env.VITEST) {
  console.log(
    runPreDeliveryAudit({ lintPassed: true, unitTestsPassed: 12, aiDisclosureCompleted: true })
  );
}`,
    vitestTestCode: `// integrationCheck.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import { runPreDeliveryAudit } from "./integrationCheck.js";

describe("Lab 10: Pre-delivery System Audit", () => {
  it("1. ระบบต้องพร้อมส่งมอบเมื่อผ่านการตรวจทุกข้อและมีเทสต์อย่างน้อย 10 เคส", () => {
    const report = runPreDeliveryAudit({
      lintPassed: true,
      unitTestsPassed: 12,
      aiDisclosureCompleted: true
    });
    expect(report.readyForProduction).toBe(true);
  });

  it("2. ระบบต้องยังไม่พร้อมส่งมอบถ้าจำนวน Unit Tests น้อยกว่าเกณฑ์ขั้นต่ำ", () => {
    const report = runPreDeliveryAudit({
      lintPassed: true,
      unitTestsPassed: 6,
      minRequiredTests: 10,
      aiDisclosureCompleted: true
    });
    expect(report.readyForProduction).toBe(false);
  });

  it("3. ระบบต้องยังไม่พร้อมส่งมอบถ้ายังไม่กรอก AI Disclosure Log", () => {
    const report = runPreDeliveryAudit({
      lintPassed: true,
      unitTestsPassed: 15,
      aiDisclosureCompleted: false
    });
    expect(report.readyForProduction).toBe(false);
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ช่วยเขียนร่างสรุปผลงาน Release Notes และ Changelog จากนั้นตรวจทานความถูกต้องด้วยตนเองก่อนเผยแพร่บน GitHub",
    submissionRequirements: [
      "ลิงก์ GitHub Repository ฉบับ Final ที่มีคู่มือ `README.md` สมบูรณ์",
      "ผลการตรวจทาน Peer Code Review จากกลุ่มเพื่อนตามเกณฑ์ 5 ข้อ",
      "สไลด์นำเสนอ 5 นาที และตาราง AI Disclosure Log ฉบับสมบูรณ์"
    ],
    rubrics: [
      { criterion: "ความสมบูรณ์ของสถาปัตยกรรม OOP และโครงงาน", points: 4, description: "คลาส, เมธอด และระบบทำงานจริงได้ครบถ้วน" },
      { criterion: "ชุดทดสอบ Vitest และผลการตรวจสอบระบบ", points: 3, description: "มี Test ครอบคลุมและรันผ่าน 100%" },
      { criterion: "การทำ Peer Code Review และคู่มือ README.md", points: 2, description: "เอกสารประณีต และตรวจงานเพื่อนอย่างสร้างสรรค์" },
      { criterion: "ความโปร่งใสใน AI Disclosure Log และการนำเสนอ", points: 1, description: "ตอบคำถามได้ด้วยตนเองและเปิดเผย AI ชัดเจน" }
    ]
  }
];
