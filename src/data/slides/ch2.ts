import { ChapterSlides } from './types';

export const CH2_SLIDES: ChapterSlides = {
  chapterId: "ch2",
  chapterNumber: 2,
  titleTh: "บทที่ 2: พื้นฐานภาษา ชนิดข้อมูล และ Data Validation",
  titleEn: "Syntax, Types, Functions & Data Validation",
  weekRange: "สัปดาห์ที่ 2 - 3",
  description: "ชนิดข้อมูลใน JavaScript (ES6+), Defensive Programming, การป้องกัน Null/Undefined (?. และ ??), การต่อยอดสู่ Static Typing / Union Types ใน TypeScript และเตรียมสอบ Quiz 1",
  totalSlides: 14,
  slides: [
    {
      id: 1,
      title: "บทที่ 2: พื้นฐานภาษา ชนิดข้อมูล และ Data Validation",
      subtitle: "เขียน JavaScript เชิงธุรกิจอย่างปลอดภัยด้วย Defensive Validation และต่อยอด Type Safety ด้วย TypeScript",
      bullets: [
        "ในระบบธุรกิจ ความผิดพลาดของประเภทข้อมูลสร้างความเสียหายมหาศาล (เช่น คำนวณยอดเงินผิด, ได้ค่า NaN, สต็อกติดลบ)",
        "JavaScript (ES6+) เป็นภาษาหลักที่มีความยืดหยุ่นแบบ Dynamic Typing จึงต้องอาศัย `typeof` และการตรวจสอบข้อมูล (Validation) อย่างรัดกุม",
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
        "ประโยชน์: รู้ข้อผิดพลาดทันทีโดยไม่ต้องรันโปรแกรม และไม่ต้องเขียน unit test ดักจับชนิดข้อมูลพื้นฐาน"
      ],
      hasCode: true,
      jsCode: `// === JavaScript (Dynamic Typing) ===
let productPrice = 500;
productPrice = "ห้าร้อยบาท"; // JS ยอมรับได้!
// ผลลัพธ์เมื่อนำไปคูณ:
const total = productPrice * 2;
console.log(total); // NaN (Not a Number) -> บั๊กในระบบเงียบๆ!`,
      tsCode: `// === TypeScript (Static Typing) ===
let productPrice: number = 500;
// productPrice = "ห้าร้อยบาท"; 
// Error: Type 'string' is not assignable to type 'number'.
// TypeScript ขีดเส้นแดงเตือนทันทีในหน้าจอ VS Code!`,
      codeExplanation: "ใน TypeScript ข้อผิดพลาดถูกตรวจจับได้ตั้งแต่ก่อนคอมไพล์หรือรันโปรแกรม"
    },
    {
      id: 3,
      title: "ชนิดข้อมูลพื้นฐาน (Primitive Types)",
      bullets: [
        "`string`: ข้อความ เช่น 'สมชาย', \"INV-2026\", `ยอดรวม \${total}`",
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
        "Type Annotation: ผู้เขียนระบุชนิดข้อมูลกำกับด้วยตนเอง เช่น `let total: number = 100;`",
        "Type Inference (การอนุมาน): หากเรากำหนดค่าเริ่มต้นให้ตัวแปรทันที TypeScript จะ 'ฉลาดพอ' ที่จะคาดเดาชนิดข้อมูลให้อัตโนมัติ",
        "คำแนะนำ: ตัวแปรทั่วไปสามารถปล่อยให้ TS ทำ Inference ได้ แต่พารามิเตอร์ของฟังก์ชันควรระบุ Type เสมอ"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): ตรวจสอบชนิดด้วย typeof ก่อนใช้งาน
let storeName = "ร้านสะดวกซื้อ MIT";
console.log(typeof storeName); // "string"

if (typeof storeName !== "string") {
  throw new Error("ชื่อร้านต้องเป็นข้อความเท่านั้น");
}`,
      tsCode: `// TypeScript (ต่อยอด - Inference อัตโนมัติ)
let storeName = "ร้านสะดวกซื้อ MIT"; // TS รู้ทันทีว่าเป็น string
// storeName = 12345; // Error: ไม่สามารถเปลี่ยนเป็น number ได้!`
    },
    {
      id: 5,
      title: "การรับข้อมูลที่ไม่ทราบชนิด (Runtime Check ใน JS vs unknown ใน TS)",
      bullets: [
        "ใน JavaScript ข้อมูลจากผู้ใช้หรือ API อาจเป็นอะไรก็ได้ จึงต้องใช้ Type Narrowing (`typeof`, `Array.isArray`) ตรวจสอบก่อนใช้เสมอ",
        "ต่อยอดใน TypeScript: มี `unknown` ที่บังคับให้ทำ Type Narrowing ก่อนใช้งาน (ปลอดภัยกว่า `any` ที่ปิดการตรวจทั้งหมด)"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): ป้องกัน Crash ด้วยการเช็ก typeof
function handleApiPayload(data) {
  if (typeof data === "string") {
    return data.trim().toUpperCase();
  }
  throw new Error("ข้อมูลจาก API ต้องเป็นข้อความ");
}
console.log(handleApiPayload("  hello oop  ")); // "HELLO OOP"`,
      tsCode: `// TypeScript (ต่อยอด)
let inputData: unknown = "ข้อความจาก API";

// ต้องตรวจสอบ Type ก่อนนำไปใช้งาน (Type Narrowing)
if (typeof inputData === "string") {
  console.log(inputData.toUpperCase()); // ปลอดภัย 100%
}`
    },
    {
      id: 6,
      title: "Type Aliases และ Literal Types",
      bullets: [
        "Type Alias (`type`): การตั้งชื่อเล่นหรือกำหนดชนิดข้อมูลแบบกำหนดเอง",
        "Literal Types: การกำหนดว่าตัวแปรต้องมีค่า 'ตรงตามข้อความหรือตัวเลขที่ระบุเป๊ะๆ'",
        "การประยุกต์ในธุรกิจ: กำหนดสถานะคำสั่งซื้อ, ประเภทผู้ใช้งาน, หรือขนาดเสื้อผ้า"
      ],
      hasCode: true,
      jsCode: `// JavaScript: ต้องจำเองว่ามีสถานะอะไรบ้าง
let orderStatus = "PENDING";
orderStatus = "CANCELLED";
orderStatus = "TYPO_WRONG"; // พิมพ์ผิดแต่ระบบไม่เตือน`,
      tsCode: `// TypeScript: Literal Types
type OrderStatus = "PENDING" | "PAID" | "SHIPPED" | "CANCELLED";

let orderStatus: OrderStatus = "PENDING";
// orderStatus = "TYPO_WRONG"; // Error: Type '"TYPO_WRONG"' is not assignable to type 'OrderStatus'.`
    },
    {
      id: 7,
      title: "ค่าที่อนุญาตและการตรวจสอบหลายชนิด (Validation ใน JS vs Union/Literal ใน TS)",
      bullets: [
        "ใน JavaScript นิยมสร้างอาร์เรย์ค่าคงที่ `const VALID = [...]` หรือใช้ `typeof` จัดการกรณีที่พารามิเตอร์รับได้หลายชนิด",
        "ต่อยอดใน TypeScript: ใช้ Union Type (`|`) และ Literal Type ช่วยล็อกค่าที่อนุญาตตั้งแต่ตอนเขียนโค้ด"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): รองรับรหัสได้ทั้ง string และ number
function printId(id) {
  if (typeof id === "string") {
    console.log("ID ข้อความ:", id.toUpperCase());
  } else if (typeof id === "number") {
    console.log("ID ตัวเลข:", id.toFixed(0));
  } else {
    throw new Error("ID ต้องเป็น string หรือ number");
  }
}
printId("p-001");
printId(105);`,
      tsCode: `// TypeScript (ต่อยอด)
function printId(id: string | number): void {
  if (typeof id === "string") {
    console.log("ID ข้อความ:", id.toUpperCase());
  } else {
    console.log("ID ตัวเลข:", id.toFixed(0));
  }
}`
    },
    {
      id: 8,
      title: "ฟังก์ชันและการตรวจสอบค่าเข้า-ออก (JS Primary & TS Type Annotations)",
      bullets: [
        "1. ใน JavaScript การเขียนฟังก์ชันที่ดีต้องตรวจสอบพารามิเตอร์ (Guard Clause) ก่อนคำนวณและคืนค่าที่ชัดเจน",
        "2. ต่อยอดใน TypeScript: เพิ่ม Parameter Type และ Return Type (หรือ `void` ถ้าไม่คืนค่า) กำกับที่หัวฟังก์ชัน",
        "รูปแบบ: `function name(a, b) { ... }` (JS) -> `function name(a: number, b: number): number { ... }` (TS)"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): ตรวจพารามิเตอร์ก่อนคำนวณ
function calculateInvoice(subtotal, vatRate = 0.07) {
  if (typeof subtotal !== "number" || subtotal < 0) {
    throw new Error("ยอดเงินต้องเป็นตัวเลขและไม่ติดลบ");
  }
  return Number((subtotal + subtotal * vatRate).toFixed(2));
}
console.log("ยอดรวม VAT:", calculateInvoice(1000)); // 1070`,
      tsCode: `// TypeScript (ต่อยอด): มี Type สัญญากำกับชัดเจน
function calculateInvoice(subtotal: number, vatRate: number = 0.07): number {
  if (subtotal < 0) throw new Error("ยอดเงินต้องไม่ติดลบ");
  return Number((subtotal + subtotal * vatRate).toFixed(2));
}`
    },
    {
      id: 9,
      title: "Default Parameters และ Optional Parameters (?)",
      bullets: [
        "Default Parameter (ใช้ได้เหมือนกันทั้ง JS และ TS): กำหนดค่าเริ่มต้นเมื่อไม่มีการส่งอาร์กิวเมนต์ เช่น `discountPercent = 5`",
        "ใน JS: หากไม่ส่ง `couponCode` ค่าจะเป็น `undefined` จึงควรใช้ `?.` หรือตรวจ `if (couponCode)` ก่อนใช้",
        "ต่อยอดใน TS: ใส่ `?` หลังชื่อพารามิเตอร์ (เช่น `couponCode?: string`) เพื่อบอกว่าเป็นทางเลือกและวางไว้หลังสุด"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): Default & Optional handling
function applyDiscount(price, discountPercent = 5, couponCode) {
  const extra = couponCode?.toUpperCase() === "VIP10" ? 10 : 0;
  const totalRate = (discountPercent + extra) / 100;
  return Number((price * (1 - totalRate)).toFixed(2));
}
console.log("ลดปกติ:", applyDiscount(1000));           // 950
console.log("ใช้คูปอง:", applyDiscount(1000, 5, "vip10")); // 850`,
      tsCode: `// TypeScript (ต่อยอด)
function applyDiscount(
  price: number,
  discountPercent: number = 5,
  couponCode?: string // Optional
): number {
  const extra = couponCode?.toUpperCase() === "VIP10" ? 10 : 0;
  const totalRate = (discountPercent + extra) / 100;
  return Number((price * (1 - totalRate)).toFixed(2));
}`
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
        "เปรียบเทียบกับ `||`: ตัวดำเนินการ `||` จะใช้ค่าสำรองเมื่อค่าข้างหน้าเป็น `0` หรือ `\"\"` (Falsey) ด้วย ซึ่งมักทำให้เกิดบั๊กในระบบคำนวณเงิน"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES2020+)
const user = { name: "สมเกียรติ", balance: 0, contact: undefined };
// ใช้ || มีบั๊ก: ยอดเงิน 0 บาทกลายเป็น 100 บาท!
const display1 = user.balance || 100; // 100 (ผิด!)
// ใช้ ?? และ ?. ถูกต้องและไม่ Crash เมื่อ contact ว่าง
const display2 = user.balance ?? 100; // 0 (ถูกต้อง!)
const phone = user.contact?.phone ?? "ไม่มีเบอร์โทร";
console.log(\`\${user.name} - เบอร์: \${phone}, ยอดเงิน: \${display2} บาท\`);`,
      tsCode: `// TS
interface UserAccount {
  name: string;
  balance?: number;
  contact?: {
    phone?: string;
  };
}

function printInfo(acc: UserAccount): void {
  const phone = acc.contact?.phone ?? "ไม่มีเบอร์โทร";
  const balance = acc.balance ?? 0;
  console.log(\`\${acc.name} - เบอร์: \${phone}, ยอดเงิน: \${balance} บาท\`);
}`
    },
    {
      id: 12,
      title: "การตรวจสอบความถูกต้องของข้อมูล (Data Validation Pattern)",
      bullets: [
        "หลักการ Defensive Programming: อย่าเชื่อใจข้อมูลนำเข้า (Never Trust User Input)",
        "ขั้นตอนการตรวจสอบก่อนประมวลผล:",
        "1. ตรวจสอบว่ามีข้อมูลส่งมาจริงหรือไม่ (Not Null / Not Empty)",
        "2. ตรวจสอบว่าค่าอยู่ในช่วงที่สมเหตุสมผล (เช่น อายุ 1-120 ปี, ราคา > 0)",
        "3. แปลงรูปแบบข้อมูลให้สะอาดก่อนส่งต่อเข้าสู่โมเดลธุรกิจ"
      ]
    },
    {
      id: 13,
      title: "เตรียมตัวสอบย่อยครั้งที่ 1 (Quiz 1 - ไม่ใช้ AI)",
      bullets: [
        "กำหนดการ: สัปดาห์ที่ 3 ในห้องแล็บ FMS504 (ระยะเวลา 15-20 นาที)",
        "รูปแบบ: ปฏิบัติการเขียนโค้ด JavaScript (ES6+) เดี่ยว โดยปิดระบบ AI และอินเทอร์เน็ตทั้งหมด",
        "เนื้อหาที่ออกสอบ:",
        "• การเขียนฟังก์ชันคำนวณพร้อม Default Value, `?.` และ `??`",
        "• การเขียนคำสั่งเงื่อนไข Defensive Data Validation (`typeof`, ตรวจค่าติดลบ, ส่วนลดเกินขอบเขต)",
        "• การโยน Error ด้วย `throw new Error(...)` เมื่อข้อมูลไม่ถูกต้อง",
        "คะแนน: คิดเป็นส่วนหนึ่งของสัดส่วน Quizzes รวม 10%"
      ]
    },
    {
      id: 14,
      title: "สรุปบทที่ 2 และกิจกรรมในใบงานที่ 2",
      bullets: [
        "สรุป: การใช้ Defensive Validation (`?.`, `??`, Guard Clause) ใน JavaScript ช่วยป้องกัน Runtime Error และต่อยอดสู่ Static Typing ใน TypeScript ได้อย่างสมบูรณ์",
        "ใบงานที่ 2 ในห้องแล็บ (`orderCalculator.js`):",
        "• พัฒนาฟังก์ชัน `calculateOrder(order)` คำนวณส่วนลดและ VAT 7%",
        "• ดัก Error กรณีราคาติดลบ จำนวนศูนย์ ส่วนลดเกิน 100% และช่องทางชำระเงินผิด",
        "• ทดสอบรันด้วย `node orderCalculator.js` และ `npx vitest run` (4 เคส) แล้วส่งขึ้น GitHub",
        "สัปดาห์หน้า: บทที่ 3 อาร์เรย์ ข้อความ และการประมวลผลข้อมูลด้วย Higher-Order Functions"
      ]
    }
  ]
};
