import { ChapterSlides } from './types';

export const CH2_SLIDES: ChapterSlides = {
  chapterId: "ch2",
  chapterNumber: 2,
  titleTh: "บทที่ 2: พื้นฐานภาษา ชนิดข้อมูล และ Data Validation",
  titleEn: "Syntax, Types, Functions & Data Validation",
  weekRange: "สัปดาห์ที่ 2 - 3",
  description: "ชนิดข้อมูลใน Modern JavaScript, Defensive Programming, การป้องกัน Null/Undefined (?. และ ??), การต่อยอดสู่ Static Typing / Union Types ใน TypeScript และเตรียมสอบ Quiz 1",
  totalSlides: 14,
  slides: [
    {
      id: 1,
      title: "บทที่ 2: พื้นฐานภาษา ชนิดข้อมูล และ Data Validation",
      subtitle: "ทำเครื่องคิดเลขที่ตรวจข้อมูลก่อนคำนวณด้วย Defensive Validation และต่อยอด Type Safety ด้วย TypeScript",
      bullets: [
        "เครื่องคิดเลขที่ดีต้องไม่คำนวณมั่ว: ถ้าใส่ข้อความแทนตัวเลข หรือหารด้วย 0 จะได้ `NaN` หรือ `Infinity` โดยไม่มีใครรู้ตัว",
        "Modern JavaScript เป็นภาษาหลักที่มีความยืดหยุ่นแบบ Dynamic Typing จึงต้องอาศัย `typeof` และการตรวจสอบข้อมูล (Validation) อย่างรัดกุม",
        "ต่อยอดใน TypeScript: เพิ่มระบบ Static Typing ช่วยตรวจจับชนิดข้อมูลผิดพลาดตั้งแต่ตอนพิมพ์โค้ด (Compile-time)",
        "หัวใจของบทนี้: เขียนฟังก์ชัน JS ที่ตรวจจับข้อมูลผิดพลาดได้แม่นยำ และเข้าใจบทบาทของ Type Safety ในการพัฒนาซอฟต์แวร์"
      ]
    },
    {
      id: 2,
      title: "เปรียบเทียบ: Dynamic Typing vs Static Typing",
      bullets: [
        "Dynamic Typing (JS/Python): ตัวแปรไม่มีประเภท แต่ 'ค่า' ข้างในมีประเภท",
        "• ตัวแปร `let x = 10;` สามารถถูกแทนที่ด้วย `x = 'ข้อความ';` ได้อย่างอิสระ",
        "Static Typing (TS/Java/C#): ตัวแปรถูกผูกมัดกับประเภทข้อมูลที่ชัดเจนล่วงหน้า",
        "• หากประกาศ `let x: number = 10;` จะไม่สามารถนำข้อความมาใส่ได้เด็ดขาด",
        "ประโยชน์: รู้ข้อผิดพลาดทันทีโดยไม่ต้องรันโปรแกรม"
      ],
      hasCode: true,
      jsCode: `// === JavaScript (Dynamic Typing) ===
let firstNumber = 10;
firstNumber = "สิบ"; // JS ยอมรับได้!

// ผลลัพธ์เมื่อนำไปคูณ:
const result = firstNumber * 2;
console.log(result); // NaN (Not a Number) -> บั๊กเงียบ ๆ!

// ข้อความตัวเลขยิ่งอันตราย เพราะดูเหมือนถูก
console.log("10" + 5); // "105" ไม่ใช่ 15`,
      tsCode: `// === TypeScript (Static Typing) ===
let firstNumber: number = 10;
// firstNumber = "สิบ";
// Error: Type 'string' is not assignable to type 'number'.
// TypeScript ขีดเส้นแดงเตือนทันทีในหน้าจอ VS Code!

const result: number = firstNumber * 2;
console.log(result); // 20`
    },
    {
      id: 3,
      title: "ชนิดข้อมูลพื้นฐาน (Primitive Types)",
      bullets: [
        "`string`: ข้อความ เช่น 'สมชาย', \"10 + 5\", `ผลลัพธ์ \${result}`",
        "`number`: ตัวเลข (รองรับทั้งจำนวนเต็มและทศนิยม เช่น 100, 3.14, -5)",
        "`boolean`: ค่าความจริง มีเพียง `true` หรือ `false` เท่านั้น",
        "`null` และ `undefined`: ค่าที่แสดงถึงความไม่มีอยู่ของข้อมูล",
        "ข้อสังเกต: TypeScript ใช้ชื่อประเภทตัวพิมพ์เล็กทั้งหมด (`string`, `number`) แตกต่างจาก Class `String`, `Number`"
      ]
    },
    {
      id: 4,
      title: "การอนุมานชนิดข้อมูล (Type Inference) vs Type Annotations",
      bullets: [
        "Type Annotation: ผู้เขียนระบุชนิดข้อมูลกำกับด้วยตนเอง เช่น `let result: number = 0;`",
        "Type Inference (การอนุมาน): หากเรากำหนดค่าเริ่มต้นให้ตัวแปรทันที TypeScript จะ 'ฉลาดพอ' ที่จะคาดเดาชนิดข้อมูลให้อัตโนมัติ",
        "คำแนะนำ: ตัวแปรทั่วไปสามารถปล่อยให้ TS ทำ Inference ได้ แต่พารามิเตอร์ของฟังก์ชันควรระบุ Type เสมอ"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: ตรวจสอบชนิดด้วย typeof ก่อนใช้งาน
let result = 0;
console.log(typeof result); // "number"

let operator = "+";
console.log(typeof operator); // "string"

if (typeof result !== "number") {
  throw new Error("ผลลัพธ์ต้องเป็นตัวเลขเท่านั้น");
}`,
      tsCode: `// TypeScript (ต่อยอด - Inference อัตโนมัติ)
let result = 0; // TS รู้ทันทีว่าเป็น number
// result = "ศูนย์"; // Error: ไม่สามารถเปลี่ยนเป็น string ได้!

let operator: string = "+"; // ระบุ Type เองก็ได้
console.log(typeof result, typeof operator); // number string`
    },
    {
      id: 5,
      title: "การรับข้อมูลที่ไม่ทราบชนิด (Runtime Check ใน JS vs unknown ใน TS)",
      bullets: [
        "ค่าที่ผู้ใช้พิมพ์ในช่องกรอกของหน้าเว็บเป็น 'ข้อความ' เสมอ ต้องแปลงและตรวจก่อนนำไปคำนวณ",
        "ใน JavaScript ใช้ `typeof`, `Number()` และ `Number.isFinite()` ตรวจสอบ",
        "ต่อยอดใน TypeScript: มี `unknown` ที่บังคับให้ทำ Type Narrowing ก่อนใช้งาน (ปลอดภัยกว่า `any` ที่ปิดการตรวจทั้งหมด)"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: แปลงข้อความจากช่องกรอกเป็นตัวเลข
function readNumber(input) {
  if (typeof input !== "string" || input.trim() === "") {
    throw new Error("กรุณากรอกตัวเลข");
  }
  const value = Number(input);
  if (!Number.isFinite(value)) {
    throw new Error(\`"\${input}" ไม่ใช่ตัวเลข\`);
  }
  return value;
}

console.log(readNumber(" 10 ") + readNumber("5")); // 15`,
      tsCode: `// TypeScript (ต่อยอด): unknown บังคับให้ตรวจก่อนใช้
function readNumber(input: unknown): number {
  if (typeof input !== "string" || input.trim() === "") {
    throw new Error("กรุณากรอกตัวเลข");
  }
  const value = Number(input); // ตรงนี้ TS รู้แล้วว่าเป็น string
  if (!Number.isFinite(value)) {
    throw new Error(\`"\${input}" ไม่ใช่ตัวเลข\`);
  }
  return value;
}

console.log(readNumber(" 10 ") + readNumber("5")); // 15`
    },
    {
      id: 6,
      title: "Type Aliases และ Literal Types",
      bullets: [
        "Type Alias (`type`): การตั้งชื่อเล่นหรือกำหนดชนิดข้อมูลแบบกำหนดเอง",
        "Literal Types: การกำหนดว่าตัวแปรต้องมีค่า 'ตรงตามข้อความหรือตัวเลขที่ระบุเป๊ะ ๆ'",
        "ตัวอย่าง: เครื่องหมายของเครื่องคิดเลขมีได้แค่ `+` `-` `*` `/` `%` เท่านั้น"
      ],
      hasCode: true,
      jsCode: `// JavaScript: ต้องจำเองว่ามีเครื่องหมายอะไรบ้าง
let operator = "+";
operator = "%";
operator = "บวก"; // ใส่ผิดแต่ระบบไม่เตือน
console.log(operator); // บวก`,
      tsCode: `// TypeScript: Literal Types
type Operator = "+" | "-" | "*" | "/" | "%";

let operator: Operator = "+";
operator = "%";
// operator = "บวก";
// Error: Type '"บวก"' is not assignable to type 'Operator'.
console.log(operator); // %`
    },
    {
      id: 7,
      title: "ค่าที่อนุญาตและการตรวจสอบหลายชนิด (Validation ใน JS vs Union/Literal ใน TS)",
      bullets: [
        "ใน JavaScript นิยมสร้างอาร์เรย์ค่าคงที่ `const VALID = [...]` หรือใช้ `typeof` จัดการกรณีที่พารามิเตอร์รับได้หลายชนิด",
        "ต่อยอดใน TypeScript: ใช้ Union Type (`|`) และ Literal Type ช่วยล็อกค่าที่อนุญาตตั้งแต่ตอนเขียนโค้ด"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript
const VALID_OPERATORS = ["+", "-", "*", "/", "%"];
console.log(VALID_OPERATORS.includes("+")); // true
console.log(VALID_OPERATORS.includes("บวก")); // false

// รับตัวเลขได้ทั้งแบบ number และข้อความ
function toNumber(value) {
  if (typeof value === "number") return value;
  if (typeof value === "string") return Number(value);
  throw new Error("ต้องเป็นตัวเลขหรือข้อความตัวเลข");
}
console.log(toNumber(10) + toNumber("5")); // 15`,
      tsCode: `// TypeScript (ต่อยอด)
type Operator = "+" | "-" | "*" | "/" | "%";
const VALID_OPERATORS: Operator[] = ["+", "-", "*", "/", "%"];
console.log(VALID_OPERATORS.length); // 5

// Union Type: รับ number หรือ string เท่านั้น
function toNumber(value: number | string): number {
  if (typeof value === "number") return value;
  return Number(value);
}
console.log(toNumber(10) + toNumber("5")); // 15`
    },
    {
      id: 8,
      title: "ฟังก์ชันและการตรวจสอบค่าเข้า-ออก (JS Primary & TS Type Annotations)",
      bullets: [
        "1. ใน JavaScript ฟังก์ชันที่ดีต้องตรวจสอบพารามิเตอร์ (Guard Clause) ก่อนคำนวณและคืนค่าที่ชัดเจน",
        "2. ต่อยอดใน TypeScript: เพิ่ม Parameter Type และ Return Type (หรือ `void` ถ้าไม่คืนค่า) กำกับที่หัวฟังก์ชัน",
        "สังเกต: TypeScript ตรวจชนิดให้ได้ แต่ 'ตัวหารเป็น 0' ยังต้องเขียนตรวจเองทั้งสองภาษา"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: ตรวจพารามิเตอร์ก่อนคำนวณ
function divide(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error("ต้องใส่ตัวเลขทั้งสองช่อง");
  }
  if (b === 0) {
    throw new Error("ห้ามหารด้วย 0");
  }
  return a / b;
}

console.log(divide(20, 4)); // 5
// divide(20, 0); // Error: ห้ามหารด้วย 0`,
      tsCode: `// TypeScript (ต่อยอด): มี Type สัญญากำกับชัดเจน
function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error("ห้ามหารด้วย 0");
  }
  return a / b;
}

console.log(divide(20, 4)); // 5
// divide("20", 4); // TS เตือนตั้งแต่ตอนพิมพ์`
    },
    {
      id: 9,
      title: "Default Parameters และ Optional Parameters (?)",
      bullets: [
        "Default Parameter (ใช้ได้เหมือนกันทั้ง JS และ TS): กำหนดค่าเริ่มต้นเมื่อไม่มีการส่งอาร์กิวเมนต์ เช่น `decimals = 2`",
        "ใน JS: หากไม่ส่ง `unit` ค่าจะเป็น `undefined` จึงควรตรวจก่อนใช้",
        "ต่อยอดใน TS: ใส่ `?` หลังชื่อพารามิเตอร์ (เช่น `unit?: string`) เพื่อบอกว่าเป็นทางเลือกและวางไว้หลังสุด"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: Default & Optional handling
function formatResult(value, decimals = 2, unit) {
  const text = value.toFixed(decimals);
  return unit ? \`\${text} \${unit}\` : text;
}

console.log(formatResult(10 / 3)); // 3.33
console.log(formatResult(10 / 3, 4)); // 3.3333
console.log(formatResult(220, 0, "บาท")); // 220 บาท`,
      tsCode: `// TypeScript (ต่อยอด)
function formatResult(
  value: number,
  decimals: number = 2,
  unit?: string // Optional
): string {
  const text = value.toFixed(decimals);
  return unit ? \`\${text} \${unit}\` : text;
}

console.log(formatResult(10 / 3)); // 3.33
console.log(formatResult(10 / 3, 4)); // 3.3333
console.log(formatResult(220, 0, "บาท")); // 220 บาท`
    },
    {
      id: 10,
      title: "ปัญหาข้อผิดพลาดระดับพันล้านดอลลาร์: null และ undefined",
      bullets: [
        "เซอร์ โทนี่ ฮอร์ (Sir Tony Hoare) ผู้คิดค้น null reference เรียกสิ่งนี้ว่าเป็น 'The Billion Dollar Mistake'",
        "ใน JavaScript การเข้าถึง Property ของตัวแปรที่เป็น `null` หรือ `undefined` จะทำให้ระบบ Crash ทันที (Cannot read properties of undefined)",
        "TypeScript มีโหมด Strict Null Checking ช่วยแจ้งเตือนว่าตัวแปรอาจเป็น null/undefined ก่อนที่คุณจะเรียกใช้งาน"
      ]
    },
    {
      id: 11,
      title: "เครื่องมือรับมือค่าว่าง: Optional Chaining (?.) & Nullish Coalescing (??)",
      bullets: [
        "1. Optional Chaining (`?.`): ถ้าตัวแปรข้างหน้าเป็น null หรือ undefined ให้หยุดทำงานและคืน undefined โดยโปรแกรมไม่พัง",
        "2. Nullish Coalescing (`??`): กำหนดค่าสำรอง (Fallback) เฉพาะเมื่อค่าข้างหน้าเป็น `null` หรือ `undefined` เท่านั้น",
        "ระวัง `||`: จะใช้ค่าสำรองเมื่อค่าข้างหน้าเป็น `0` ด้วย ซึ่งผิดสำหรับเครื่องคิดเลข เพราะ 0 คือคำตอบที่ถูกต้องได้"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES2020+)
const calculator = { result: 0, owner: undefined };

// ใช้ || มีบั๊ก: ผลลัพธ์ 0 กลายเป็น "ยังไม่คำนวณ"
console.log(calculator.result || "ยังไม่คำนวณ"); // ผิด!

// ใช้ ?? ถูกต้อง: 0 คือผลลัพธ์จริง
console.log(calculator.result ?? "ยังไม่คำนวณ"); // 0

// ใช้ ?. ไม่ Crash แม้ owner ว่าง
console.log(calculator.owner?.name ?? "ไม่มีเจ้าของ"); // ไม่มีเจ้าของ`,
      tsCode: `// TS
interface CalculatorState {
  result?: number;
  owner?: { name: string };
}

function showScreen(state: CalculatorState): string {
  const result = state.result ?? "ยังไม่คำนวณ";
  const name = state.owner?.name ?? "ไม่มีเจ้าของ";
  return \`\${name}: \${result}\`;
}

console.log(showScreen({ result: 0 })); // ไม่มีเจ้าของ: 0
console.log(showScreen({ owner: { name: "สมหญิง" } })); // สมหญิง: ยังไม่คำนวณ`
    },
    {
      id: 12,
      title: "การตรวจสอบความถูกต้องของข้อมูล (Data Validation Pattern)",
      bullets: [
        "หลักการ Defensive Programming: อย่าเชื่อใจข้อมูลนำเข้า (Never Trust User Input)",
        "ขั้นตอนการตรวจสอบก่อนกดปุ่ม 'เท่ากับ':",
        "1. ตรวจว่ามีข้อมูลส่งมาจริงหรือไม่ (ช่องกรอกว่างหรือเปล่า)",
        "2. ตรวจว่าเป็นตัวเลขจริง ด้วย `Number.isFinite()`",
        "3. ตรวจว่าเครื่องหมายอยู่ในรายการที่รองรับ และตัวหารไม่ใช่ 0",
        "4. ผ่านครบทุกข้อแล้วจึงคำนวณ ถ้าไม่ผ่านให้ `throw new Error(...)` ทันที"
      ]
    },
    {
      id: 13,
      title: "เตรียมตัวสอบย่อยครั้งที่ 1 (Quiz 1 - ไม่ใช้ AI)",
      bullets: [
        "กำหนดการ: สัปดาห์ที่ 3 ในห้องแล็บ FMS504 (ระยะเวลา 15-20 นาที)",
        "รูปแบบ: ปฏิบัติการเขียนโค้ด Modern JavaScript เดี่ยว โดยปิดระบบ AI และอินเทอร์เน็ตทั้งหมด",
        "เนื้อหาที่ออกสอบ:",
        "• การเขียนฟังก์ชันคำนวณพร้อม Default Value, `?.` และ `??`",
        "• การเขียนคำสั่งเงื่อนไข Defensive Data Validation (`typeof`, `Number.isFinite()`, ตรวจค่าที่อยู่นอกขอบเขต)",
        "• การโยน Error ด้วย `throw new Error(...)` เมื่อข้อมูลไม่ถูกต้อง",
        "คะแนน: คิดเป็นส่วนหนึ่งของสัดส่วน Quizzes รวม 10%"
      ]
    },
    {
      id: 14,
      title: "สรุปบทที่ 2 และกิจกรรมในใบงานที่ 2",
      bullets: [
        "สรุป: การใช้ Defensive Validation (`?.`, `??`, Guard Clause) ใน JavaScript ช่วยป้องกัน Runtime Error และต่อยอดสู่ Static Typing ใน TypeScript ได้อย่างสมบูรณ์",
        "ใบงานที่ 2 ในห้องแล็บ (`safeCalculator.js`):",
        "• พัฒนาฟังก์ชัน `calculate(input)` ที่รับ `{ a, b, operator, decimals }` แล้วคืนข้อความและผลลัพธ์",
        "• ดัก Error กรณีไม่ใช่ตัวเลข เครื่องหมายผิด ตัวหารเป็น 0 และจำนวนทศนิยมเกินขอบเขต",
        "• ทดสอบรันด้วย `node safeCalculator.js` และ `npx vitest run` (4 เคส) แล้วส่งขึ้น GitHub",
        "สัปดาห์หน้า: บทที่ 3 อาร์เรย์ ข้อความ และการประมวลผลข้อมูลด้วย Higher-Order Functions"
      ]
    }
  ]
};
