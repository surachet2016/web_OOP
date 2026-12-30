import { ChapterSlides } from './types';

export const CH3_SLIDES: ChapterSlides = {
  chapterId: "ch3",
  chapterNumber: 3,
  titleTh: "บทที่ 3: อาร์เรย์ ข้อความ และการประมวลผลข้อมูลทางธุรกิจ",
  titleEn: "Arrays, Strings & Modern Functional Processing",
  weekRange: "สัปดาห์ที่ 4",
  description: "การจัดการอาร์เรย์และออบเจกต์ใน Modern JavaScript, Higher-Order Functions (.map, .filter, .reduce), Immutability, String Manipulation, Reference vs Value และต่อยอด Typed Arrays / Tuple ใน TypeScript",
  totalSlides: 12,
  slides: [
    {
      id: 1,
      title: "บทที่ 3: อาร์เรย์ ข้อความ และการประมวลผลข้อมูลทางธุรกิจ",
      subtitle: "ประมวลผลประวัติของเครื่องคิดเลขด้วย .filter(), .map(), .reduce() และ Immutability",
      bullets: [
        "เครื่องคิดเลขจริงไม่ได้คิดแค่ครั้งเดียว แต่มี 'ประวัติการคำนวณ' หลายรายการ (Collections of Data)",
        "บทนี้เราจะเก็บประวัติเป็นอาร์เรย์ แล้วค้นหา จัดรูปแบบ และสรุปผลจากประวัตินั้น",
        "การใช้ Higher-Order Functions ใน JavaScript ช่วยให้จัดการชุดข้อมูลได้สั้น กระชับ และไม่แก้ข้อมูลเดิม (Immutable)",
        "ต่อยอดใน TypeScript: เพิ่ม Typed Arrays (`Calculation[]`) และ Tuple เพื่อป้องกันข้อมูลผิดชนิดหลุดเข้าอาร์เรย์",
        "เทคนิคเดียวกันนี้ใช้กับข้อมูลธุรกิจอื่นได้ทันที เช่น รายการขายหรือรายชื่อลูกค้า"
      ]
    },
    {
      id: 2,
      title: "อาร์เรย์ใน JavaScript และ การต่อยอด Typed Arrays ใน TypeScript",
      bullets: [
        "ใน Modern JavaScript: อาร์เรย์เก็บข้อมูลหลายชนิดปนกันได้ แต่ควรเก็บชนิดเดียวกันและตรวจด้วย `typeof` / `every()`",
        "ต่อยอดใน TypeScript: กำหนด `ชนิดข้อมูล[]` เช่น `number[]`, `string[]` หรือ `Array<ชนิดข้อมูล>`",
        "ประโยชน์ของ Typed Array: ห้ามไม่ให้เผลอ `.push()` ข้อมูลผิดประเภทเข้าไปในอาร์เรย์"
      ],
      hasCode: true,
      jsCode: `// JavaScript: เก็บอะไรปนกันก็ได้ เสี่ยงบั๊ก
const results = [15, 6, "สี่สิบสอง", 5];
const total = results.reduce((sum, value) => sum + value, 0);
console.log(total); // "21สี่สิบสอง5" (ผลลัพธ์เพี้ยน!)

// ตรวจก่อนรวม
const allNumbers = results.every((value) => typeof value === "number");
console.log(allNumbers); // false`,
      tsCode: `// TypeScript: บังคับประเภทชัดเจน
const results: number[] = [15, 6, 42, 5];
// results.push("สี่สิบสอง"); // Error: 'string' ใส่ใน number[] ไม่ได้

const total: number = results.reduce((sum, value) => sum + value, 0);
console.log(total); // 68`
    },
    {
      id: 3,
      title: "ทูเพิล (Tuple): อาร์เรย์ที่มีโครงสร้างคงที่",
      bullets: [
        "Tuple คืออาร์เรย์ที่ระบุทั้ง 'จำนวนสมาชิก' และ 'ชนิดข้อมูลของแต่ละตำแหน่ง' อย่างชัดเจน",
        "ตัวอย่างในเครื่องคิดเลข:",
        "• โจทย์ 1 ข้อ: `[number, string, number]` เช่น `[10, '+', 5]`",
        "• ผลการหารแบบมีเศษ: `[number, number]` คือ (ผลหาร, เศษ)",
        "ใช้ Destructuring แยกแต่ละตำแหน่งออกมาตั้งชื่อได้ทันที"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: Array ตำแหน่งคงที่ + Destructuring
const question = [10, "+", 5];
const [a, operator, b] = question;
console.log(\`โจทย์: \${a} \${operator} \${b}\`); // โจทย์: 10 + 5

// คืนค่า 2 ตัวพร้อมกัน: [ผลหาร, เศษ]
function divideWithRemainder(x, y) {
  return [Math.floor(x / y), x % y];
}
const [quotient, remainder] = divideWithRemainder(10, 3);
console.log(quotient, remainder); // 3 1`,
      tsCode: `// TypeScript: Tuple กำหนดลำดับประเภท
type Question = [number, string, number];
const question: Question = [10, "+", 5];
const [a, operator, b] = question;
console.log(\`โจทย์: \${a} \${operator} \${b}\`); // โจทย์: 10 + 5

// คืนค่า 2 ตัวพร้อมกัน: [ผลหาร, เศษ]
function divideWithRemainder(x: number, y: number): [number, number] {
  return [Math.floor(x / y), x % y];
}
const [quotient, remainder] = divideWithRemainder(10, 3);
console.log(quotient, remainder); // 3 1`
    },
    {
      id: 4,
      title: "อาร์เรย์ของออบเจกต์ (Array of Custom Objects)",
      bullets: [
        "ประวัติการคำนวณ 1 รายการมีหลายข้อมูล จึงเก็บเป็นออบเจกต์ แล้วรวมหลายรายการไว้ในอาร์เรย์",
        "ต่อยอดใน TypeScript: ทุก Element ในอาร์เรย์จะต้องมีโครงสร้างตรงตาม Interface ที่กำหนดไว้เป๊ะ ๆ"
      ],
      hasCode: true,
      jsCode: `// JavaScript
const history = [
  { id: 1, operator: "+", a: 10, b: 5, result: 15 },
  { id: 2, operator: "*", a: 6, b: 7 } // ลืม result แต่ JS ไม่เตือน
];

console.log(history[0].result); // 15
console.log(history[1].result); // undefined`,
      tsCode: `// TypeScript
interface Calculation {
  id: number;
  operator: string;
  a: number;
  b: number;
  result: number;
}

const history: Calculation[] = [
  { id: 1, operator: "+", a: 10, b: 5, result: 15 },
  // { id: 2, operator: "*", a: 6, b: 7 } // Error: ขาด 'result'
  { id: 2, operator: "*", a: 6, b: 7, result: 42 }
];
console.log(history[1].result); // 42`
    },
    {
      id: 5,
      title: "แนวคิด Immutability (การไม่แก้ไขข้อมูลเดิมโดยตรง)",
      bullets: [
        "Mutable: การใช้คำสั่งอย่าง `.push()`, `.pop()`, `.splice()` จะทำให้ข้อมูลในอาร์เรย์เดิมเปลี่ยนแปลง ซึ่งอาจส่งผลข้างเคียง (Side Effects) กับส่วนอื่นๆ ของระบบ",
        "Immutable: สร้างอาร์เรย์ใหม่ขึ้นมาแทนที่โดยไม่แตะต้องอาร์เรย์เดิม (เช่น ใช้ Spread Operator `[...]` หรือ `.concat()`)",
        "ความสำคัญ: เป็นหัวใจสำคัญของ State Management ใน React และ Vue ที่จะได้เรียนในชั้นปีถัดไป!"
      ]
    },
    {
      id: 6,
      title: "สามทหารเสือแห่งการประมวลผลข้อมูล: filter, map, reduce",
      bullets: [
        "1. `.filter()`: คัดกรองข้อมูล คืนค่าเป็นอาร์เรย์ใหม่ที่มีเฉพาะสมาชิกที่ผ่านเงื่อนไข (คืนค่าเป็น boolean)",
        "2. `.map()`: แปลงข้อมูลแต่ละตัวในอาร์เรย์ให้กลายเป็นรูปแบบใหม่ (จำนวนสมาชิกเท่าเดิม)",
        "3. `.reduce()`: ประมวลผลรวบยอดทั้งอาร์เรย์ให้กลายเป็นค่าผลลัพธ์เพียงค่าเดียว (เช่น ผลรวม, ค่าเฉลี่ย, สรุปสถิติ)",
        "ทำไมโปรแกรมเมอร์ยุคใหม่ไม่ใช้ for-loop ธรรมดา? -> เพราะ Higher-Order Functions อ่านเข้าใจง่ายและลดบั๊กเรื่อง Index เกินขอบเขต"
      ]
    },
    {
      id: 7,
      title: "เจาะลึกการใช้งาน .filter()",
      bullets: [
        "โจทย์: คัดเฉพาะรายการที่เป็นการบวก และได้ผลลัพธ์มากกว่า 100",
        "`.filter()` คืนอาร์เรย์ใหม่ ส่วนประวัติเดิมยังอยู่ครบ"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: คัดกรองด้วย .filter()
const history = [
  { id: 1, operator: "+", a: 10, b: 5, result: 15 },
  { id: 2, operator: "+", a: 120, b: 80, result: 200 },
  { id: 3, operator: "*", a: 50, b: 6, result: 300 }
];

const largeSums = history.filter(
  (item) => item.operator === "+" && item.result > 100
);
console.log(largeSums.length); // 1
console.log(largeSums[0].result); // 200
console.log(history.length); // 3 (ของเดิมไม่หาย)`,
      tsCode: `// TypeScript: มี Type ช่วยแนะนำชื่อ Property
interface Calculation {
  id: number; operator: string; a: number; b: number; result: number;
}
const history: Calculation[] = [
  { id: 1, operator: "+", a: 10, b: 5, result: 15 },
  { id: 2, operator: "+", a: 120, b: 80, result: 200 },
  { id: 3, operator: "*", a: 50, b: 6, result: 300 }
];

const largeSums: Calculation[] = history.filter(
  (item: Calculation): boolean => item.operator === "+" && item.result > 100
);
console.log(largeSums.length); // 1
console.log(largeSums[0].result); // 200
console.log(history.length); // 3 (ของเดิมไม่หาย)`
    },
    {
      id: 8,
      title: "เจาะลึกการใช้งาน .map()",
      bullets: [
        "โจทย์: แปลงประวัติแต่ละรายการให้เป็นข้อความที่อ่านง่าย เช่น `10 + 5 = 15` เพื่อแสดงบนหน้าจอ",
        "เข้ามากี่รายการ ออกไปเท่านั้นรายการ แค่เปลี่ยนรูปแบบ"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: แปลงแต่ละรายการด้วย .map()
const history = [
  { a: 10, operator: "+", b: 5, result: 15 },
  { a: 6, operator: "*", b: 7, result: 42 }
];

const lines = history.map(
  (item) => \`\${item.a} \${item.operator} \${item.b} = \${item.result}\`
);

console.log(lines[0]); // 10 + 5 = 15
console.log(lines[1]); // 6 * 7 = 42`,
      tsCode: `// TypeScript
interface Calculation {
  a: number; operator: string; b: number; result: number;
}
const history: Calculation[] = [
  { a: 10, operator: "+", b: 5, result: 15 },
  { a: 6, operator: "*", b: 7, result: 42 }
];

const lines: string[] = history.map(
  (item: Calculation): string =>
    \`\${item.a} \${item.operator} \${item.b} = \${item.result}\`
);
console.log(lines[0]); // 10 + 5 = 15
console.log(lines[1]); // 6 * 7 = 42`
    },
    {
      id: 9,
      title: "เจาะลึกการใช้งาน .reduce()",
      bullets: [
        "โจทย์: รวมผลลัพธ์ทุกรายการในประวัติ โดยเริ่มต้นที่ 0 (เหมือนปุ่ม M+ ของเครื่องคิดเลข)",
        "รูปแบบ: `array.reduce((accumulator, currentItem) => ..., initialValue)`",
        "ห้ามลืมค่าเริ่มต้น `0` ตัวสุดท้าย"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: รวมผลลัพธ์ด้วย .reduce() เริ่มที่ 0
const history = [
  { a: 10, operator: "+", b: 5, result: 15 },
  { a: 6, operator: "*", b: 7, result: 42 }
];

const total = history.reduce((sum, item) => sum + item.result, 0);
console.log("ผลรวม:", total); // ผลรวม: 57

// รอบที่ 1: 0 + 15 = 15
// รอบที่ 2: 15 + 42 = 57`,
      tsCode: `// TypeScript: ระบุ Type ของ accumulator ป้องกันผิดพลาด
interface Calculation {
  a: number; operator: string; b: number; result: number;
}
const history: Calculation[] = [
  { a: 10, operator: "+", b: 5, result: 15 },
  { a: 6, operator: "*", b: 7, result: 42 }
];

const total: number = history.reduce(
  (sum: number, item: Calculation): number => sum + item.result,
  0
);
console.log("ผลรวม:", total); // ผลรวม: 57`
    },
    {
      id: 10,
      title: "การจัดการข้อความ (Strings) & Regular Expressions พื้นฐาน",
      bullets: [
        "Template Literals: ใช้เครื่องหมาย Backtick (`) เพื่อแทรกตัวแปรและรองรับการขึ้นบรรทัดใหม่ได้หลายบรรทัด",
        "เมธอดที่พบบ่อย:",
        "• `.trim()`: ลบช่องว่างหัว-ท้าย",
        "• `.includes()`, `.startsWith()`, `.endsWith()`: ตรวจสอบคำ",
        "• `.replace()` และ `.replaceAll()`: แทนที่ข้อความ เช่น เปลี่ยน `*` เป็น `×` ก่อนแสดงบนหน้าจอ",
        "การใช้ Regex พื้นฐานตรวจสอบรูปแบบอีเมลหรือรหัสนักศึกษา: `/^[0-9]{2}-[0-9]{3}-[0-9]{3}$/`"
      ]
    },
    {
      id: 11,
      title: "ความเข้าใจเรื่อง Reference vs Value ในหน่วยความจำ",
      bullets: [
        "Primitive Types (string, number, boolean): ส่งผ่านแบบ Pass by Value (คัดลอกค่าแยกกัน)",
        "Reference Types (Array, Object): ส่งผ่านแบบ Pass by Reference (ชี้ไปยังตำแหน่งเดียวกันในหน่วยความจำ)",
        "⚠️ ข้อควรระวัง: `const b = a;` เมื่อเป็นอาร์เรย์ การแก้ `b` จะทำให้ `a` เปลี่ยนตามไปด้วย!",
        "วิธีแก้ไข: ใช้ Shallow Copy ด้วย Spread Operator `const b = [...a];`"
      ]
    },
    {
      id: 12,
      title: "สรุปบทที่ 3 และกิจกรรมปฏิบัติการใบงานที่ 3",
      bullets: [
        "สรุป: การประมวลผลชุดข้อมูลใน JavaScript ด้วย `.filter()`, `.map()`, `.reduce()` และ Immutability คือรากฐานสำคัญของเว็บแอปพลิเคชันยุคใหม่",
        "ใบงานที่ 3 ในห้องปฏิบัติการ (`historyAnalytics.js`):",
        "1. ใช้ข้อมูลประวัติการคำนวณ 8 รายการ (`+` `-` `*` `/`)",
        "2. ใช้ `.filter()` กรองเฉพาะรายการบวกที่ผลลัพธ์มากกว่า 100",
        "3. ใช้ `.map()` แปลงเป็นข้อความ เช่น `120 + 80 = 200`",
        "4. ใช้ `.reduce()` หาผลรวมและค่าเฉลี่ย พร้อมรัน Vitest 5 เคส (รวมเคส Immutability)",
        "สัปดาห์หน้า: บทที่ 4 การออกแบบเมธอดเครื่องคิดเลข (+, -, *, /, % MOD) และ Vitest"
      ]
    }
  ]
};
