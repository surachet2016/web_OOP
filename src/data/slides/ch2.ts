import { ChapterSlides } from './types';

export const CH2_SLIDES: ChapterSlides = {
  chapterId: "ch2",
  chapterNumber: 2,
  titleTh: "บทที่ 2: พื้นฐานภาษา ชนิดข้อมูล และ Data Validation",
  titleEn: "Syntax, Types, Functions & Data Validation",
  weekRange: "สัปดาห์ที่ 2 - 3",
  description: "เปรียบเทียบ Dynamic Typing vs Static Typing, ระบบ Type Safety, Union Types, Functions, Defensive Programming, การป้องกัน Null Pointer และเตรียมตัวสอบ Quiz 1",
  totalSlides: 14,
  slides: [
    {
      id: 1,
      title: "บทที่ 2: พื้นฐานภาษา ชนิดข้อมูล และ Data Validation",
      subtitle: "การสร้างโปรแกรมทางธุรกิจที่ไม่พังกลางคันด้วยระบบ Type Safety",
      bullets: [
        "ในระบบธุรกิจ ความผิดพลาดของประเภทข้อมูลสร้างความเสียหายมหาศาล (เช่น คำนวณยอดเงินผิด, ระบบตัดสต็อกเพี้ยน)",
        "JavaScript เป็นภาษาแบบ Dynamic Typing: กำหนดและเปลี่ยนชนิดข้อมูลได้ตามใจ แต่เสี่ยงพังตอนรัน (Runtime Error)",
        "TypeScript เพิ่มระบบ Static Typing: ตรวจสอบความถูกต้องตั้งแต่ตอนพิมพ์โค้ด (Compile-time)",
        "หัวใจของบทนี้: ทำความเข้าใจว่า Type ช่วยปกป้องโค้ดและเสริมสร้างความน่าเชื่อถือให้กับระบบอย่างไร"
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
      jsCode: `// JavaScript
let storeName = "ร้านสะดวกซื้อ MIT";
storeName = 12345; // ทำได้`,
      tsCode: `// TypeScript (Inference อัตโนมัติ)
let storeName = "ร้านสะดวกซื้อ MIT"; // TS รู้ทันทีว่าเป็น string
// storeName = 12345; // Error: ไม่สามารถเปลี่ยนเป็น number ได้!`
    },
    {
      id: 5,
      title: "ชนิดข้อมูลพิเศษ: any vs unknown",
      bullets: [
        "`any`: ปิดระบบการตรวจสอบ Type ของ TypeScript ทั้งหมด (กลายร่างเป็น JavaScript ปกติ)",
        "• ⚠️ คำเตือน: หลีกเลี่ยงการใช้ `any` เพราะทำให้สูญเสียประโยชน์ของ TypeScript ทั้งหมด",
        "`unknown`: แสดงถึงข้อมูลที่ยังไม่ทราบประเภทในตอนนี้ แต่ 'ปลอดภัยกว่า any'",
        "• หากจะนำค่าตัวแปร `unknown` ไปใช้ ต้องทำ 'Type Narrowing' (เช่น `typeof x === 'string'`) เสียก่อน"
      ],
      hasCode: true,
      jsCode: `// JavaScript
let data;
data = JSON.parse(response);
data.runSomething(); // อาจพังตอนรันถ้าไม่มีเมธอดนี้`,
      tsCode: `// TypeScript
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
      title: "Union Types (|): ความยืดหยุ่นที่ควบคุมได้",
      bullets: [
        "Union Type ใช้เครื่องหมาย Pipe (`|`) เพื่ออนุญาตให้ตัวแปรมีค่าได้มากกว่าหนึ่งประเภท",
        "ตัวอย่าง: รหัสสินค้าอาจเป็นได้ทั้งตัวเลขหรือข้อความ (`string | number`)",
        "ผลลัพธ์: โค้ดยืดหยุ่นแต่ยังคงปลอดภัย ไม่หลุดกรอบการควบคุม"
      ],
      hasCode: true,
      jsCode: `// JS
function printId(id) {
  console.log("ID is: " + id);
}`,
      tsCode: `// TS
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
      title: "ฟังก์ชันและ Type Annotations ใน TypeScript",
      bullets: [
        "1. Parameter Type: กำหนดประเภทของอาร์กิวเมนต์ที่ส่งเข้ามา",
        "2. Return Type: กำหนดประเภทของผลลัพธ์ที่ฟังก์ชันต้องส่งกลับคืน",
        "3. ฟังก์ชันที่ไม่คืนค่า ให้ระบุเป็น `void`",
        "รูปแบบ: `function name(param: Type): ReturnType { ... }` หรือ Arrow Function `const fn = (param: Type): ReturnType => { ... }`"
      ],
      hasCode: true,
      jsCode: `// JS: คำนวณยอดสุทธิ
function calculateInvoice(subtotal, vatRate) {
  return subtotal + (subtotal * vatRate);
}`,
      tsCode: `// TS: มี Type สัญญากำกับชัดเจน
function calculateInvoice(subtotal: number, vatRate: number): number {
  if (subtotal < 0) throw new Error("ยอดเงินต้องไม่ติดลบ");
  return subtotal + (subtotal * vatRate);
}`
    },
    {
      id: 9,
      title: "Optional Parameters (?) และ Default Values",
      bullets: [
        "Default Parameter: กำหนดค่าเริ่มต้นเมื่อไม่มีการส่งอาร์กิวเมนต์เข้ามา เช่น `rate: number = 0.07`",
        "Optional Parameter (`?`): พารามิเตอร์ที่จะส่งหรือไม่ส่งก็ได้ โดยค่าจะมีโอกาสเป็น `undefined`",
        "กฎเหล็ก: พารามิเตอร์ที่เป็น Optional จะต้องอยู่ 'หลังสุด' ของรายการพารามิเตอร์เสมอ"
      ],
      hasCode: true,
      jsCode: `// JS
function applyDiscount(price, discountPercent = 5, couponCode) {
  // ...
}`,
      tsCode: `// TS
function applyDiscount(
  price: number,
  discountPercent: number = 5,
  couponCode?: string // Optional
): number {
  const discount = price * (discountPercent / 100);
  return price - discount;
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
      jsCode: `// JS ES2020+
const user = { name: "สมเกียรติ", balance: 0 };
// ใช้ || มีบั๊ก: ยอดเงิน 0 บาทกลายเป็น 100 บาท!
const display1 = user.balance || 100; // ได้ 100 (ผิด!)
// ใช้ ?? ถูกต้อง: ยอดเงิน 0 ยังคงเป็น 0 บาท
const display2 = user.balance ?? 100; // ได้ 0 (ถูกต้อง)`,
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
        "รูปแบบ: ปฏิบัติการเขียนโค้ดเดี่ยว โดยปิดระบบ AI และอินเทอร์เน็ตทั้งหมด",
        "เนื้อหาที่ออกสอบ:",
        "• การประกาศตัวแปรด้วย Type Annotations และ Union Types",
        "• การเขียนฟังก์ชันที่มีการตรวจสอบ Parameter และ Return Type",
        "• การเขียนคำสั่งเงื่อนไข Data Validation ป้องกันข้อมูลราคาหรือยอดเงินผิดพลาด",
        "คะแนน: คิดเป็นส่วนหนึ่งของสัดส่วน Quizzes รวม 10%"
      ]
    },
    {
      id: 14,
      title: "สรุปบทที่ 2 และกิจกรรมในใบงานที่ 2",
      bullets: [
        "สรุป: TypeScript ช่วยป้องกัน Runtime Error ได้ตั้งแต่ต้นทางด้วย Static Typing, Type Annotations และ Union Types",
        "ใบงานที่ 2 (ชั่วโมงแล็บ):",
        "• พัฒนาระบบคำนวณส่วนลดร้านค้าออนไลน์และภาษีมูลค่าเพิ่ม",
        "• สร้างฟังก์ชันตรวจสอบความถูกต้องของข้อมูลคำสั่งซื้อ",
        "• บันทึกการทดสอบโค้ดด้วย Node.js/tsx และส่งลิงก์ผ่าน GitHub",
        "สัปดาห์หน้า: บทที่ 3 การประมวลผลอาร์เรย์ ข้อความ และ Higher-Order Functions"
      ]
    }
  ]
};
