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
    titleTh: "ใบงานที่ 1: การติดตั้งสภาพแวดล้อม และโปรแกรมแรกด้วย Modern JavaScript",
    titleEn: "Lab 1: Environment Setup, Hello World with Node.js (Modern JavaScript) & Git/AI Ethics",
    week: "สัปดาห์ที่ 1",
    durationHours: 2,
    clos: ["CLO1", "CLO6"],
    objective: [
      "สามารถติดตั้งและตรวจสอบการทำงานของ Node.js (v24+ LTS) และ VS Code ได้",
      "สามารถรันไฟล์ Modern JavaScript ด้วยคำสั่ง `node profile.js` และตั้งค่า ES Module ได้ถูกต้อง",
      "สามารถสร้าง Git Repository บน GitHub สำหรับเก็บงานตลอดภาคการศึกษา",
      "สามารถกรอกและบันทึกตารางการใช้ AI (AI Disclosure Log) ได้ถูกต้องตามจริยธรรม"
    ],
    scenario: "บริษัท MIT Solutions ต้องการให้นักศึกษาเตรียมสภาพแวดล้อมการพัฒนา และเขียนสคริปต์แรกด้วย Modern JavaScript สำหรับแสดงข้อมูลโปรไฟล์นักศึกษา พร้อมทดสอบอัตโนมัติและบันทึกการส่งงานผ่าน Git",
    instructions: [
      "1. เปิด Terminal ใน VS Code ตรวจสอบเวอร์ชัน Node.js ด้วยคำสั่ง `node -v` (ต้องเป็น v24 ขึ้นไป)",
      "2. สร้างโฟลเดอร์ `mkdir oop-lab-01 && cd oop-lab-01` แล้วรัน `npm init -y`, `npm pkg set type=module`, `npm install -D vitest` (หากต่อยอด TypeScript ให้เพิ่ม `typescript tsx`)",
      "3. สร้างไฟล์ `profile.js` (เป็นหลัก — หรือต่อยอด `profile.ts` ในแท็บ TS) ตามโค้ดเริ่มต้น",
      "4. ทดลองรันด้วยคำสั่ง `node profile.js` (หรือ `npx tsx profile.ts`) และสังเกตผลลัพธ์ในคอนโซล",
      "5. สร้างไฟล์ `profile.test.js` ตามชุดทดสอบด้านล่าง แล้วรัน `npx vitest run` ให้ผ่านทั้งหมด",
      "6. ใช้คำสั่ง `git init`, `git add .`, `git commit -m 'Initial Lab 01'` แล้ว Push ขึ้น GitHub พร้อมแนบ AI Disclosure Log ฉบับแรกใน `README.md`"
    ],
    starterCodeJs: `// === Modern JavaScript - profile.js ===
export const studentProfile = {
  studentId: "66010001",
  name: "สมชาย ใจดี",
  faculty: "คณะวิทยาการจัดการ",
  major: "เทคโนโลยีดิจิทัลเพื่อธุรกิจ",
  year: 2,
  displayInfo() {
    return \`[\${this.studentId}] \${this.name} - \${this.major} (ปี \${this.year})\`;
  }
};

// ทดสอบรันบน Terminal: node profile.js
if (!process.env.VITEST) {
  console.log("=== ข้อมูลนักศึกษา (Modern JavaScript) ===");
  console.log(studentProfile.displayInfo());
  // ผลลัพธ์ที่คาดหวัง: [66010001] สมชาย ใจดี - เทคโนโลยีดิจิทัลเพื่อธุรกิจ (ปี 2)
}`,
    starterCodeTs: `// === TypeScript (ต่อยอด) - profile.ts ===
export interface StudentProfile {
  studentId: string;
  name: string;
  faculty: string;
  major: string;
  year: number;
  displayInfo(): string;
}

export const studentProfile: StudentProfile = {
  studentId: "66010001",
  name: "สมชาย ใจดี",
  faculty: "คณะวิทยาการจัดการ",
  major: "เทคโนโลยีดิจิทัลเพื่อธุรกิจ",
  year: 2,
  displayInfo(): string {
    return \`[\${this.studentId}] \${this.name} - \${this.major} (ปี \${this.year})\`;
  }
};

// ทดสอบรันบน Terminal: npx tsx profile.ts
if (!process.env.VITEST) {
  console.log("=== ข้อมูลนักศึกษา (TypeScript) ===");
  console.log(studentProfile.displayInfo());
  // ผลลัพธ์ที่คาดหวัง: [66010001] สมชาย ใจดี - เทคโนโลยีดิจิทัลเพื่อธุรกิจ (ปี 2)
}`,
    vitestTestCode: `// profile.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import { studentProfile } from "./profile.js";

describe("Lab 1: Profile Test", () => {
  it("1. ควรมีรหัสนักศึกษา 8 หลักและชื่อเป็นข้อความ", () => {
    expect(studentProfile.studentId).toHaveLength(8);
    expect(studentProfile.name).toBeTypeOf("string");
  });

  it("2. เมธอด displayInfo() ควรแสดงข้อมูลนักศึกษาครบถ้วน", () => {
    const info = studentProfile.displayInfo();
    expect(info).toContain("66010001");
    expect(info).toContain("สมชาย ใจดี");
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ถามว่า 'เหตุใด Node.js ยุคใหม่จึงแนะนำให้ตั้งค่า type: module ใน package.json และ TypeScript ช่วยต่อยอดจาก JavaScript ตรงไหนบ้าง?' จากนั้นสรุปใจความและบันทึกลงใน AI Disclosure Log",
    submissionRequirements: [
      "ลิงก์ GitHub Repository ที่มีไฟล์ `profile.js`, `profile.test.js` (และ `profile.ts` หากต่อยอด) พร้อม commit history ชัดเจน",
      "ภาพถ่ายหน้าจอ Terminal ขณะรัน `node profile.js` และ `npx vitest run` สำเร็จ",
      "ไฟล์ `README.md` ที่แนบตาราง AI Disclosure Log ฉบับแรก"
    ],
    rubrics: [
      { criterion: "ความถูกต้องของการตั้งค่า Node.js ES Module และรันสำเร็จ", points: 4, description: "รัน `node profile.js` และ `npx vitest run` ผ่านโดยไม่มี Error" },
      { criterion: "โครงสร้าง Object และ Method ใน Modern JavaScript", points: 3, description: "มี Property และ displayInfo() ครบถ้วนตามโจทย์" },
      { criterion: "การจัดเก็บและส่งงานผ่าน Git/GitHub", points: 2, description: "มี commit history ชัดเจนและ push สำเร็จ" },
      { criterion: "ความสมบูรณ์ของ AI Disclosure Log", points: 1, description: "บันทึกการใช้ AI อย่างโปร่งใส" }
    ]
  },
  {
    labNumber: 2,
    chapterNumber: 2,
    titleTh: "ใบงานที่ 2: การพัฒนาฟังก์ชันคำนวณราคาและ Defensive Validation",
    titleEn: "Lab 2: Price Calculation, Payment Types & Defensive Data Validation",
    week: "สัปดาห์ที่ 2 - 3",
    durationHours: 2,
    clos: ["CLO1", "CLO3", "CLO4"],
    objective: [
      "สามารถเขียนฟังก์ชันคำนวณด้วย Modern JavaScript พร้อม Default Values และ Nullish Coalescing (`??`) ได้",
      "สามารถเขียนเงื่อนไข Defensive Data Validation ป้องกันราคาติดลบ จำนวนศูนย์ ส่วนลดเกิน 100% หรือช่องทางชำระเงินผิดได้",
      "สามารถใช้ Optional Chaining (`?.`) ป้องกันข้อผิดพลาดจากข้อมูลที่ไม่สมบูรณ์ได้",
      "สามารถต่อยอดกำกับชนิดข้อมูลด้วย Interface และ Union Types ใน TypeScript ได้"
    ],
    scenario: "ร้านค้าออนไลน์ต้องการระบบคำนวณราคาสินค้ารวม (คำนวณส่วนลดและภาษีมูลค่าเพิ่ม 7%) ที่รับออบเจกต์คำสั่งซื้อ `{ orderId, price, quantity, discountPercent, paymentType }` พร้อมระบบตรวจสอบความถูกต้องของข้อมูลทุกฟิลด์ก่อนคำนวณ",
    instructions: [
      "1. เตรียมโฟลเดอร์โปรเจกต์ `mkdir oop-lab-02 && cd oop-lab-02` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest`",
      "2. สร้างไฟล์ `orderCalculator.js` (เป็นหลัก — หรือต่อยอด `orderCalculator.ts`) กำหนดรายการช่องทางชำระเงินที่รองรับ (`\"CASH\"`, `\"PROMPTPAY\"`, `\"CREDIT_CARD\"`)",
      "3. พัฒนาฟังก์ชัน `calculateOrder(order)` ที่รับพารามิเตอร์แบบ Object และคืนค่า `{ orderId, subtotal, discountAmount, vatAmount, grandTotal }`",
      "4. เขียน Defensive Validation ดัก Error กรณี `price <= 0`, `quantity <= 0`, `discountPercent < 0 || discountPercent > 100`, หรือ `paymentType` ไม่ถูกต้อง",
      "5. รันทดสอบด้วย `node orderCalculator.js` และเขียนไฟล์ `orderCalculator.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส",
      "6. สัปดาห์ที่ 3: เตรียมตัวสอบ Quiz 1 เดี่ยวในห้องแล็บ (ห้ามใช้ AI)"
    ],
    starterCodeJs: `// orderCalculator.js (Modern JavaScript)
export const VALID_PAYMENT_TYPES = ["CASH", "PROMPTPAY", "CREDIT_CARD"];

export function calculateOrder(order) {
  if (!order || order.price <= 0) {
    throw new Error("ราคาสินค้าต้องมากกว่า 0 บาท");
  }
  if (order.quantity <= 0) {
    throw new Error("จำนวนสินค้าต้องอย่างน้อย 1 ชิ้น");
  }
  const discountPercent = order.discountPercent ?? 0;
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("ส่วนลดต้องอยู่ระหว่าง 0 ถึง 100 เปอร์เซ็นต์");
  }
  if (!VALID_PAYMENT_TYPES.includes(order.paymentType)) {
    throw new Error("ช่องทางชำระเงินไม่ถูกต้อง");
  }

  const subtotal = order.price * order.quantity;
  const discountAmount = Number((subtotal * (discountPercent / 100)).toFixed(2));
  const taxableAmount = subtotal - discountAmount;
  const vatAmount = Number((taxableAmount * 0.07).toFixed(2));
  const grandTotal = Number((taxableAmount + vatAmount).toFixed(2));

  return {
    orderId: order.orderId,
    subtotal,
    discountAmount,
    vatAmount,
    grandTotal
  };
}

// ทดสอบรันผลลัพธ์บน Terminal: node orderCalculator.js
if (!process.env.VITEST) {
  const result = calculateOrder({
    orderId: "ORD-001",
    price: 100,
    quantity: 2,
    discountPercent: 10,
    paymentType: "PROMPTPAY"
  });
  console.log("=== ผลการคำนวณคำสั่งซื้อ (JS) ===");
  console.log(result);
  // ผลลัพธ์ที่คาดหวัง: { orderId: 'ORD-001', subtotal: 200, discountAmount: 20, vatAmount: 12.6, grandTotal: 192.6 }
}`,
    starterCodeTs: `// orderCalculator.ts (TypeScript ต่อยอด)
export type PaymentType = "CASH" | "PROMPTPAY" | "CREDIT_CARD";
export const VALID_PAYMENT_TYPES: PaymentType[] = ["CASH", "PROMPTPAY", "CREDIT_CARD"];

export interface OrderInput {
  orderId: string;
  price: number;
  quantity: number;
  discountPercent?: number;
  paymentType: PaymentType;
}

export interface OrderResult {
  orderId: string;
  subtotal: number;
  discountAmount: number;
  vatAmount: number;
  grandTotal: number;
}

export function calculateOrder(order: OrderInput): OrderResult {
  if (order.price <= 0) throw new Error("ราคาสินค้าต้องมากกว่า 0 บาท");
  if (order.quantity <= 0) throw new Error("จำนวนสินค้าต้องอย่างน้อย 1 ชิ้น");

  const discountPercent = order.discountPercent ?? 0;
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("ส่วนลดต้องอยู่ระหว่าง 0 ถึง 100 เปอร์เซ็นต์");
  }
  if (!VALID_PAYMENT_TYPES.includes(order.paymentType)) {
    throw new Error("ช่องทางชำระเงินไม่ถูกต้อง");
  }

  const subtotal = order.price * order.quantity;
  const discountAmount = Number((subtotal * (discountPercent / 100)).toFixed(2));
  const taxableAmount = subtotal - discountAmount;
  const vatAmount = Number((taxableAmount * 0.07).toFixed(2));
  const grandTotal = Number((taxableAmount + vatAmount).toFixed(2));

  return {
    orderId: order.orderId,
    subtotal,
    discountAmount,
    vatAmount,
    grandTotal
  };
}

// ทดสอบรันบน Terminal: npx tsx orderCalculator.ts
if (!process.env.VITEST) {
  console.log(calculateOrder({ orderId: "ORD-001", price: 100, quantity: 2, discountPercent: 10, paymentType: "PROMPTPAY" }));
}`,
    vitestTestCode: `// orderCalculator.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import { calculateOrder } from "./orderCalculator.js";

describe("Lab 2: Order Calculator Tests", () => {
  it("1. ควรคำนวณราคาสินค้า 100 บาท 2 ชิ้น ส่วนลด 10% ได้ถูกต้อง", () => {
    const result = calculateOrder({
      orderId: "ORD-001",
      price: 100,
      quantity: 2,
      discountPercent: 10,
      paymentType: "PROMPTPAY"
    });
    expect(result.subtotal).toBe(200);
    expect(result.discountAmount).toBe(20);
    expect(result.vatAmount).toBe(12.60);
    expect(result.grandTotal).toBe(192.60);
  });

  it("2. หากไม่ส่ง discountPercent ควรใช้ค่าเริ่มต้น 0%", () => {
    const result = calculateOrder({
      orderId: "ORD-002",
      price: 100,
      quantity: 1,
      paymentType: "CASH"
    });
    expect(result.discountAmount).toBe(0);
    expect(result.grandTotal).toBe(107);
  });

  it("3. ควรโยนข้อผิดพลาดถ้าราคาสินค้าติดลบหรือส่วนลดเกิน 100%", () => {
    expect(() =>
      calculateOrder({ orderId: "ORD-003", price: -50, quantity: 1, paymentType: "CASH" })
    ).toThrowError("ราคาสินค้าต้องมากกว่า 0 บาท");

    expect(() =>
      calculateOrder({ orderId: "ORD-004", price: 100, quantity: 1, discountPercent: 150, paymentType: "CASH" })
    ).toThrowError("ส่วนลดต้องอยู่ระหว่าง 0 ถึง 100 เปอร์เซ็นต์");
  });

  it("4. ควรโยนข้อผิดพลาดถ้าช่องทางชำระเงินไม่อยู่ในรายการที่รองรับ", () => {
    expect(() =>
      calculateOrder({ orderId: "ORD-005", price: 100, quantity: 1, paymentType: "CRYPTO" })
    ).toThrowError("ช่องทางชำระเงินไม่ถูกต้อง");
  });
});`,
    aiPromptChallenge: "ส่งฟังก์ชันที่เขียนเสร็จให้ AI ช่วยคิด Test Cases สำหรับทดสอบพารามิเตอร์ขอบเขต (เช่น discountPercent = 100, หรือส่ง null/undefined เข้ามา) แล้วนำมาเขียนเพิ่มใน Vitest",
    submissionRequirements: [
      "ไฟล์ `orderCalculator.js` และ `orderCalculator.test.js` (สามารถแนบ `orderCalculator.ts` ต่อยอดได้)",
      "ผลการรัน `npx vitest run` ผ่านทั้ง 4 เคสบน GitHub",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "ความถูกต้องของตรรกะการคำนวณและภาษี VAT 7%", points: 4, description: "ผลลัพธ์ตัวเลขถูกต้องแม่นยำ" },
      { criterion: "ระบบ Defensive Data Validation", points: 3, description: "ดักจับราคาติดลบ ส่วนลดเกินขอบเขต และช่องทางชำระเงินผิดพลาด" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบทั้ง 4 เคส", points: 2, description: "ครอบคลุมเคสปกติ ค่าเริ่มต้น และ Error" },
      { criterion: "การเปิดเผยการใช้ AI (AI Disclosure Log)", points: 1, description: "บันทึกข้อมูลครบถ้วน" }
    ]
  },
  {
    labNumber: 3,
    chapterNumber: 3,
    titleTh: "ใบงานที่ 3: การประมวลผลข้อมูลยอดขายด้วย Higher-Order Functions",
    titleEn: "Lab 3: Business Data Analytics using filter, map & reduce",
    week: "สัปดาห์ที่ 4",
    durationHours: 2,
    clos: ["CLO1", "CLO3", "CLO4"],
    objective: [
      "สามารถสร้างและจัดการ Arrays ของออบเจกต์ทางธุรกิจใน Modern JavaScript ได้",
      "สามารถประยุกต์ใช้ `.filter()`, `.map()`, และ `.reduce()` แก้ปัญหาทางธุรกิจอย่างเป็นขั้นตอนได้",
      "เข้าใจหลักการ Immutability และสามารถยืนยันได้ว่าอาร์เรย์ต้นฉบับไม่ถูกแก้ไขในหน่วยความจำ"
    ],
    scenario: "ฝ่ายบัญชีและการเงินต้องการสคริปต์ประมวลผลข้อมูลยอดขายประจำวัน โดยคัดกรองเฉพาะรายการสินค้าหมวด \"IT\" ที่มียอดขายต่อรายการ (price * quantity) เกิน 1,000 บาท จัดทำข้อความรายงานสรุปเป็นรายบรรทัด และคำนวณยอดขายรวม พร้อมภาษีมูลค่าเพิ่ม (VAT 7%)",
    instructions: [
      "1. เตรียมโฟลเดอร์และติดตั้งเครื่องมือ: เปิด Terminal รัน `mkdir oop-lab-03 && cd oop-lab-03`, `npm init -y`, `npm pkg set type=module`, `npm install -D vitest` (หากต่อยอด TS ให้เพิ่ม `typescript tsx`)",
      "2. สร้างไฟล์ `salesAnalytics.js` (เป็นหลัก — หรือต่อยอด `salesAnalytics.ts`) พร้อมชุดข้อมูลจำลอง `salesData` 8 รายการที่มีโครงสร้าง `{ id, name, category, price, quantity }`",
      "3. ศึกษาตัวอย่างฟังก์ชัน `getHighValueITSales(sales, minTotal = 1000)` ที่ใช้ `.filter()` คัดกรองเฉพาะหมวด `\"IT\"` ที่ `item.price * item.quantity > minTotal` โดยไม่แก้ไขอาร์เรย์ต้นฉบับ",
      "4. เติมโค้ดส่วน `// TODO 1` ในฟังก์ชัน `formatSalesReport(sales)` ด้วย `.map()` เพื่อคืนค่าอาร์เรย์ข้อความรูปแบบ `\"ชื่อสินค้า (จำนวน ชิ้น): ยอดรวม บาท\"`",
      "5. เติมโค้ดส่วน `// TODO 2` ในฟังก์ชัน `calculateTotalWithVat(sales, vatRate = 0.07)` ด้วย `.reduce()` เพื่อคำนวณ `{ subtotal, vat, grandTotal }` (ปัดทศนิยม 2 ตำแหน่งด้วย `Number((...).toFixed(2))`)",
      "6. รันทดสอบผลลัพธ์บน Terminal ด้วยคำสั่ง `node salesAnalytics.js` (หรือ `npx tsx salesAnalytics.ts`) และตรวจว่ายอดรวมก่อน VAT = 12000, VAT 7% = 840, ยอดสุทธิ = 12840 บาท",
      "7. สร้างไฟล์ `salesAnalytics.test.js` จากชุดทดสอบด้านล่าง แล้วรัน `npx vitest run` ให้ผ่านครบทั้ง 5 กรณีทดสอบ (รวมถึงเคสตรวจสอบ Immutability)"
    ],
    starterCodeJs: `// salesAnalytics.js (Modern JavaScript)
export const salesData = [
  { id: "S1", name: "จอมอนิเตอร์ 27 นิ้ว", category: "IT", price: 4500, quantity: 2 },
  { id: "S2", name: "กาแฟกระป๋อง", category: "FOOD", price: 20, quantity: 50 },
  { id: "S3", name: "เมาส์ไร้สาย", category: "IT", price: 650, quantity: 2 },
  { id: "S4", name: "สายชาร์จ USB-C", category: "IT", price: 250, quantity: 3 },
  { id: "S5", name: "สมุดโน้ต", category: "OFFICE", price: 45, quantity: 10 },
  { id: "S6", name: "คีย์บอร์ดเกมมิ่ง", category: "IT", price: 1700, quantity: 1 },
  { id: "S7", name: "ขนมปังโฮลวีต", category: "FOOD", price: 40, quantity: 30 },
  { id: "S8", name: "กระดาษ A4 (รีม)", category: "OFFICE", price: 120, quantity: 10 }
];

// [ตัวอย่าง] 1. ใช้ .filter() คัดกรองหมวด IT ที่ยอดขายเกิน 1,000 บาท
export function getHighValueITSales(sales, minTotal = 1000) {
  return sales.filter(
    (item) => item.category === "IT" && item.price * item.quantity > minTotal
  );
}

// TODO 1: ใช้ .map() แปลงเป็นข้อความ "ชื่อสินค้า (จำนวน ชิ้น): ยอดรวม บาท"
export function formatSalesReport(sales) {
  return sales.map((item) => {
    const lineTotal = item.price * item.quantity;
    return \`\${item.name} (\${item.quantity} ชิ้น): \${lineTotal} บาท\`;
  });
}

// TODO 2: ใช้ .reduce() หายอดรวมก่อน VAT, VAT 7% และยอดสุทธิ
export function calculateTotalWithVat(sales, vatRate = 0.07) {
  const subtotal = sales.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const vat = Number((subtotal * vatRate).toFixed(2));
  const grandTotal = Number((subtotal + vat).toFixed(2));
  return { subtotal, vat, grandTotal };
}

// ทดสอบรันผลลัพธ์บน Terminal: node salesAnalytics.js
if (!process.env.VITEST) {
  const highValueIT = getHighValueITSales(salesData, 1000);
  console.log("=== รายงานสินค้า IT ยอดขายเกิน 1,000 บาท ===");
  console.log(formatSalesReport(highValueIT));
  console.log("=== สรุปยอดขายรวม VAT 7% ===");
  console.log(calculateTotalWithVat(highValueIT));
  // ผลลัพธ์ที่คาดหวัง: { subtotal: 12000, vat: 840, grandTotal: 12840 }
}`,
    starterCodeTs: `// salesAnalytics.ts (TypeScript ต่อยอด)
export type ProductCategory = "IT" | "FOOD" | "OFFICE";

export interface ProductSale {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  quantity: number;
}

export interface SalesSummary {
  subtotal: number;
  vat: number;
  grandTotal: number;
}

export const salesData: ProductSale[] = [
  { id: "S1", name: "จอมอนิเตอร์ 27 นิ้ว", category: "IT", price: 4500, quantity: 2 },
  { id: "S2", name: "กาแฟกระป๋อง", category: "FOOD", price: 20, quantity: 50 },
  { id: "S3", name: "เมาส์ไร้สาย", category: "IT", price: 650, quantity: 2 },
  { id: "S4", name: "สายชาร์จ USB-C", category: "IT", price: 250, quantity: 3 },
  { id: "S5", name: "สมุดโน้ต", category: "OFFICE", price: 45, quantity: 10 },
  { id: "S6", name: "คีย์บอร์ดเกมมิ่ง", category: "IT", price: 1700, quantity: 1 },
  { id: "S7", name: "ขนมปังโฮลวีต", category: "FOOD", price: 40, quantity: 30 },
  { id: "S8", name: "กระดาษ A4 (รีม)", category: "OFFICE", price: 120, quantity: 10 }
];

// [ตัวอย่าง] 1. ใช้ .filter() คัดกรองหมวด IT ที่ยอดขายเกิน 1,000 บาท
export function getHighValueITSales(
  sales: ProductSale[],
  minTotal: number = 1000
): ProductSale[] {
  return sales.filter(
    (item: ProductSale): boolean =>
      item.category === "IT" && item.price * item.quantity > minTotal
  );
}

// TODO 1: ใช้ .map() แปลงเป็นข้อความ "ชื่อสินค้า (จำนวน ชิ้น): ยอดรวม บาท"
export function formatSalesReport(sales: ProductSale[]): string[] {
  return sales.map((item: ProductSale): string => {
    const lineTotal = item.price * item.quantity;
    return \`\${item.name} (\${item.quantity} ชิ้น): \${lineTotal} บาท\`;
  });
}

// TODO 2: ใช้ .reduce() หายอดรวมก่อน VAT, VAT 7% และยอดสุทธิ
export function calculateTotalWithVat(
  sales: ProductSale[],
  vatRate: number = 0.07
): SalesSummary {
  const subtotal = sales.reduce(
    (sum: number, item: ProductSale): number => sum + item.price * item.quantity,
    0
  );
  const vat = Number((subtotal * vatRate).toFixed(2));
  const grandTotal = Number((subtotal + vat).toFixed(2));
  return { subtotal, vat, grandTotal };
}

// ทดสอบรันผลลัพธ์บน Terminal: npx tsx salesAnalytics.ts
if (!process.env.VITEST) {
  const highValueIT = getHighValueITSales(salesData, 1000);
  console.log("=== รายงานสินค้า IT ยอดขายเกิน 1,000 บาท ===");
  console.log(formatSalesReport(highValueIT));
  console.log("=== สรุปยอดขายรวม VAT 7% ===");
  console.log(calculateTotalWithVat(highValueIT));
  // ผลลัพธ์ที่คาดหวัง: { subtotal: 12000, vat: 840, grandTotal: 12840 }
}`,
    vitestTestCode: `// salesAnalytics.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import {
  getHighValueITSales,
  formatSalesReport,
  calculateTotalWithVat
} from "./salesAnalytics.js";

describe("Lab 3: Sales Analytics Tests", () => {
  const mockSales = [
    { id: "S1", name: "จอมอนิเตอร์", category: "IT", price: 4000, quantity: 2 },
    { id: "S2", name: "ขนมปัง", category: "FOOD", price: 50, quantity: 30 },
    { id: "S3", name: "แฟลชไดรฟ์", category: "IT", price: 500, quantity: 2 },
    { id: "S4", name: "คีย์บอร์ด", category: "IT", price: 2000, quantity: 1 }
  ];

  it("1. ควรกรองเฉพาะสินค้าหมวด IT ที่ยอดขายเกิน 1,000 บาท (> 1000)", () => {
    const filtered = getHighValueITSales(mockSales, 1000);
    expect(filtered).toHaveLength(2);
    expect(filtered.map((item) => item.id)).toEqual(["S1", "S4"]);
  });

  it("2. ควรจัดรูปแบบข้อความรายงานด้วย .map() ได้ถูกต้อง", () => {
    const filtered = getHighValueITSales(mockSales, 1000);
    expect(formatSalesReport(filtered)).toEqual([
      "จอมอนิเตอร์ (2 ชิ้น): 8000 บาท",
      "คีย์บอร์ด (1 ชิ้น): 2000 บาท"
    ]);
  });

  it("3. ควรคำนวณยอดรวมและ VAT 7% ด้วย .reduce() ได้ถูกต้อง", () => {
    const filtered = getHighValueITSales(mockSales, 1000);
    expect(calculateTotalWithVat(filtered)).toEqual({
      subtotal: 10000,
      vat: 700,
      grandTotal: 10700
    });
  });

  it("4. กรณีส่งอาร์เรย์ว่าง ต้องคืนค่า subtotal, vat, grandTotal เป็น 0", () => {
    expect(calculateTotalWithVat([])).toEqual({
      subtotal: 0,
      vat: 0,
      grandTotal: 0
    });
  });

  it("5. Immutability: ต้องไม่แก้ไขอาร์เรย์ mockSales ต้นฉบับ", () => {
    const beforeSnapshot = JSON.stringify(mockSales);
    const filtered = getHighValueITSales(mockSales, 1000);
    formatSalesReport(filtered);
    calculateTotalWithVat(filtered);
    expect(JSON.stringify(mockSales)).toBe(beforeSnapshot);
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาเขียนโค้ดชุดเดียวกันนี้ด้วย for-loop แบบดั้งเดิม แล้วป้อนให้ AI ช่วยแปลงเป็น .filter().map().reduce() จากนั้นเปรียบเทียบความแตกต่างเรื่อง Immutability, ความยาวโค้ด และความอ่านง่าย",
    submissionRequirements: [
      "ไฟล์ `salesAnalytics.js` (และต่อยอด `salesAnalytics.ts` ได้) ที่มีข้อมูลครบ 8 รายการและฟังก์ชันทั้ง 3 ตัวครบถ้วน",
      "ไฟล์ `salesAnalytics.test.js` พร้อมภาพหน้าจอ Terminal ที่รัน `npx vitest run` ผ่านทั้ง 5 เคส",
      "ตาราง AI Disclosure Log ในไฟล์ `README.md`"
    ],
    rubrics: [
      { criterion: "การใช้งาน Higher-Order Functions (.filter, .map, .reduce)", points: 4, description: "กรองหมวด IT > 1,000, สร้างรายงาน และคิด VAT 7% ถูกต้อง" },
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
    titleTh: "ใบงานที่ 7: การพัฒนาระบบชำระเงินด้วย Polymorphism และ Interface",
    titleEn: "Lab 7: Polymorphism, Base Contracts & Payment Gateways",
    week: "สัปดาห์ที่ 10 - 11",
    durationHours: 2,
    clos: ["CLO1", "CLO2", "CLO3", "CLO4"],
    objective: [
      "สามารถออกแบบคลาสฐาน/สัญญาเมธอดกลาง (`pay`, `getReceipt`) และทำ Polymorphism ใน Modern JavaScript โดยไม่ต้องใช้ `if-else` ได้",
      "สามารถต่อยอดการกำหนดสัญญาด้วย `interface` และ `implements` ใน TypeScript ได้",
      "เข้าใจแนวคิด Loose Coupling / Dependency Injection ผ่านคลาส `CheckoutManager`"
    ],
    scenario: "ระบบ E-Commerce ต้องการรองรับการชำระเงิน 3 ช่องทาง (`PromptPay`, `CreditCard`, `TrueMoney`) โดยคลาส `CheckoutManager` ต้องสามารถรับช่องทางชำระเงินใดก็ได้ที่มีเมธอด `pay(amount)` และ `getReceipt()` เข้ามาทำงานแทนกันได้ทันทีโดยไม่ต้องแก้โค้ดภายใน",
    instructions: [
      "1. เตรียมโฟลเดอร์ `mkdir oop-lab-07 && cd oop-lab-07` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest`",
      "2. สร้างไฟล์ `PaymentGateway.js` (เป็นหลัก — หรือต่อยอด `PaymentGateway.ts` ที่ใช้ `interface IPaymentGateway`)",
      "3. สร้างคลาสช่องทางชำระเงินทั้ง 3 แบบ ได้แก่ `PromptPayPayment`, `CreditCardPayment` และ `TrueMoneyPayment` ให้ทุกคลาสมีเมธอด `pay(amount)` (คืน `false` ถ้า `amount <= 0`) และ `getReceipt()`",
      "4. สร้างคลาส `CheckoutManager` ที่รับ Gateway ผ่าน Constructor (`constructor(gateway)`) และมีเมธอด `processOrder(totalAmount)`",
      "5. รันทดสอบด้วย `node PaymentGateway.js` และเขียนไฟล์ `PaymentGateway.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส",
      "6. สัปดาห์ที่ 12: เตรียมตัวสอบย่อย Quiz 3 (ห้ามใช้ AI)"
    ],
    starterCodeJs: `// PaymentGateway.js (Modern JavaScript Polymorphism / Duck Typing)
export class PromptPayPayment {
  constructor(phoneNumber) {
    this.phoneNumber = phoneNumber;
  }

  pay(amount) {
    if (amount <= 0) return false;
    return true;
  }

  getReceipt() {
    return \`สลิป PromptPay เบอร์ \${this.phoneNumber} โอนสำเร็จ\`;
  }
}

export class CreditCardPayment {
  constructor(cardNumber) {
    this.cardNumber = cardNumber;
  }

  pay(amount) {
    if (amount <= 0) return false;
    return true;
  }

  getReceipt() {
    return \`ใบเสร็จบัตรเครดิตเลขที่ลงท้าย \${this.cardNumber.slice(-4)} อนุมัติแล้ว\`;
  }
}

export class TrueMoneyPayment {
  constructor(walletId) {
    this.walletId = walletId;
  }

  pay(amount) {
    if (amount <= 0) return false;
    return true;
  }

  getReceipt() {
    return \`สลิป TrueMoney Wallet (\${this.walletId}) ชำระสำเร็จ\`;
  }
}

export class CheckoutManager {
  #gateway;

  constructor(gateway) {
    if (typeof gateway?.pay !== "function" || typeof gateway?.getReceipt !== "function") {
      throw new Error("Gateway ต้องมีเมธอด pay() และ getReceipt()");
    }
    this.#gateway = gateway;
  }

  processOrder(totalAmount) {
    const isPaid = this.#gateway.pay(totalAmount);
    if (!isPaid) return { success: false };
    return { success: true, receipt: this.#gateway.getReceipt() };
  }
}

// ทดสอบรันบน Terminal: node PaymentGateway.js
if (!process.env.VITEST) {
  const gateways = [
    new PromptPayPayment("081-897-2515"),
    new CreditCardPayment("4111-2222-3333-4444"),
    new TrueMoneyPayment("TMN-9988")
  ];
  console.log("=== ทดสอบชำระเงินแบบ Polymorphism (JS) ===");
  gateways.forEach((gw) => {
    const manager = new CheckoutManager(gw);
    console.log(manager.processOrder(1250));
  });
}`,
    starterCodeTs: `// PaymentGateway.ts (TypeScript ต่อยอด Interface Contract)
export interface IPaymentGateway {
  pay(amount: number): boolean;
  getReceipt(): string;
}

export class PromptPayPayment implements IPaymentGateway {
  constructor(public readonly phoneNumber: string) {}

  public pay(amount: number): boolean {
    if (amount <= 0) return false;
    return true;
  }

  public getReceipt(): string {
    return \`สลิป PromptPay เบอร์ \${this.phoneNumber} โอนสำเร็จ\`;
  }
}

export class CreditCardPayment implements IPaymentGateway {
  constructor(public readonly cardNumber: string) {}

  public pay(amount: number): boolean {
    if (amount <= 0) return false;
    return true;
  }

  public getReceipt(): string {
    return \`ใบเสร็จบัตรเครดิตเลขที่ลงท้าย \${this.cardNumber.slice(-4)} อนุมัติแล้ว\`;
  }
}

export class TrueMoneyPayment implements IPaymentGateway {
  constructor(public readonly walletId: string) {}

  public pay(amount: number): boolean {
    if (amount <= 0) return false;
    return true;
  }

  public getReceipt(): string {
    return \`สลิป TrueMoney Wallet (\${this.walletId}) ชำระสำเร็จ\`;
  }
}

export class CheckoutManager {
  constructor(private gateway: IPaymentGateway) {}

  public processOrder(totalAmount: number): { success: boolean; receipt?: string } {
    const isPaid = this.gateway.pay(totalAmount);
    if (!isPaid) return { success: false };
    return { success: true, receipt: this.gateway.getReceipt() };
  }
}

// ทดสอบรันบน Terminal: npx tsx PaymentGateway.ts
if (!process.env.VITEST) {
  const checkout = new CheckoutManager(new TrueMoneyPayment("TMN-9988"));
  console.log(checkout.processOrder(590));
}`,
    vitestTestCode: `// PaymentGateway.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import {
  PromptPayPayment,
  CreditCardPayment,
  TrueMoneyPayment,
  CheckoutManager
} from "./PaymentGateway.js";

describe("Lab 7: Polymorphism & Payment Gateway Tests", () => {
  it("1. CheckoutManager ควรทำงานกับ PromptPayPayment ได้สำเร็จ", () => {
    const checkout = new CheckoutManager(new PromptPayPayment("081-897-2515"));
    const result = checkout.processOrder(1250);
    expect(result.success).toBe(true);
    expect(result.receipt).toContain("PromptPay");
  });

  it("2. CheckoutManager ควรสลับมาทำงานกับ CreditCardPayment ได้โดยไม่ต้องแก้โค้ดภายใน", () => {
    const checkout = new CheckoutManager(new CreditCardPayment("4111-2222-3333-4444"));
    const result = checkout.processOrder(3500);
    expect(result.success).toBe(true);
    expect(result.receipt).toContain("4444");
  });

  it("3. CheckoutManager ควรรองรับ TrueMoneyPayment ได้ทันที", () => {
    const checkout = new CheckoutManager(new TrueMoneyPayment("TMN-9988"));
    const result = checkout.processOrder(490);
    expect(result.success).toBe(true);
    expect(result.receipt).toContain("TrueMoney");
  });

  it("4. กรณียอดเงินน้อยกว่าหรือเท่ากับ 0 ควรคืนค่า success: false", () => {
    const checkout = new CheckoutManager(new PromptPayPayment("081-897-2515"));
    expect(checkout.processOrder(0)).toEqual({ success: false });
    expect(checkout.processOrder(-100)).toEqual({ success: false });
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ถามว่า 'Duck Typing ใน JavaScript แตกต่างจากการบังคับสัญญาด้วย Interface ใน TypeScript อย่างไรในกรณีของ Payment Gateway?' แล้วบันทึกเหตุผลลงใน AI Disclosure Log",
    submissionRequirements: [
      "ไฟล์ `PaymentGateway.js` และ `PaymentGateway.test.js` (สามารถต่อยอด `PaymentGateway.ts` ได้)",
      "ผลการรัน `npx vitest run` ผ่านทั้ง 4 เคสบน GitHub",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "การออกแบบสัญญาเมธอดกลางและครบทั้ง 3 ช่องทาง", points: 4, description: "PromptPay, CreditCard, TrueMoney มี pay/getReceipt ครบ" },
      { criterion: "การประยุกต์ใช้ Polymorphism และ Loose Coupling", points: 3, description: "CheckoutManager สลับ Gateway ได้อิสระ" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบทั้ง 4 เคส", points: 2, description: "ครอบคลุมทุกช่องทางและยอดเงิน <= 0" },
      { criterion: "การจัดทำ AI Disclosure Log", points: 1, description: "บันทึกโปร่งใส" }
    ]
  },
  {
    labNumber: 8,
    chapterNumber: 8,
    titleTh: "ใบงานที่ 8: คลังข้อมูล Repository และ Custom Business Exceptions",
    titleEn: "Lab 8: In-Memory Repository (Map), Custom Exceptions & Generic <T>",
    week: "สัปดาห์ที่ 12 - 13",
    durationHours: 2,
    clos: ["CLO3", "CLO4", "CLO5"],
    objective: [
      "สามารถสร้างคลังจัดเก็บข้อมูลด้วย `Map` และดักจับข้อผิดพลาดทางธุรกิจด้วย Custom Exception Class ที่สืบทอดจาก `Error` ได้",
      "สามารถพัฒนาเมธอด `add(item)`, `findById(id)`, `delete(id)` และ `getAll()` ได้อย่างครบถ้วน",
      "สามารถต่อยอดเป็น Generic Class `<T extends Identifiable>` ใน TypeScript เพื่อนำคลาสเดียวไปใช้เก็บข้อมูลหลาย Entity ได้",
      "ส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 (Core Classes + Unit Tests) ในสัปดาห์ที่ 13"
    ],
    scenario: "ระบบคลังสินค้าต้องการคลาสจัดเก็บข้อมูลกลาง (`InMemoryRepository`) ภายในไฟล์ `GenericRepository.js` เพื่อเก็บข้อมูล Entity ที่มีรหัส `id` พร้อมระบบโยนข้อผิดพลาดเฉพาะทางธุรกิจ ได้แก่ `ItemNotFoundError` และ `DuplicateItemError`",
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
  repo.add({ id: "P01", name: "เมาส์ไร้สาย", price: 450 });
  console.log("=== สินค้าในคลัง (JS) ===", repo.getAll());
  try {
    repo.findById("P999");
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
  const repo = new InMemoryRepository<{ id: string; name: string }>();
  repo.add({ id: "P01", name: "เมาส์ไร้สาย" });
  console.log("ค้นหา P01 (TS):", repo.findById("P01"));
}`,
    vitestTestCode: `// GenericRepository.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import {
  InMemoryRepository,
  ItemNotFoundError,
  DuplicateItemError
} from "./GenericRepository.js";

describe("Lab 8: Repository & Custom Exceptions Tests", () => {
  it("1. ควรเพิ่มและค้นหาสินค้าตาม id ได้ถูกต้อง", () => {
    const repo = new InMemoryRepository();
    repo.add({ id: "P01", name: "เมาส์", price: 450 });
    expect(repo.findById("P01").name).toBe("เมาส์");
    expect(repo.getAll()).toHaveLength(1);
  });

  it("2. ควรโยน ItemNotFoundError เมื่อค้นหารหัสที่ไม่มีอยู่", () => {
    const repo = new InMemoryRepository();
    expect(() => repo.findById("P999")).toThrowError(ItemNotFoundError);
  });

  it("3. ควรโยน DuplicateItemError เมื่อเพิ่มรหัสซ้ำ", () => {
    const repo = new InMemoryRepository();
    repo.add({ id: "P01", name: "เมาส์", price: 450 });
    expect(() => repo.add({ id: "P01", name: "คีย์บอร์ด", price: 1200 })).toThrowError(
      DuplicateItemError
    );
  });

  it("4. ควรลบสินค้าตาม id ได้ถูกต้องเมื่อมีข้อมูลอยู่", () => {
    const repo = new InMemoryRepository();
    repo.add({ id: "P01", name: "เมาส์", price: 450 });
    repo.delete("P01");
    expect(repo.getAll()).toHaveLength(0);
  });

  it("5. ควรโยน ItemNotFoundError เมื่อสั่งลบ id ที่ไม่มีอยู่ในระบบ", () => {
    const repo = new InMemoryRepository();
    expect(() => repo.delete("P999")).toThrowError(ItemNotFoundError);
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
      { criterion: "การสร้างและจัดการ Custom Business Exceptions", points: 3, description: "โยน ItemNotFoundError และ DuplicateItemError ถูกชนิด" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบ 5 เคส", points: 2, description: "ทดสอบทั้ง Happy Path, delete และ Exception Path" },
      { criterion: "การส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 และ AI Log", points: 1, description: "ส่งงานตรงเวลา" }
    ]
  },
  {
    labNumber: 9,
    chapterNumber: 9,
    titleTh: "ใบงานที่ 9: การเชื่อมต่อสถาปัตยกรรม OOP สู่หน้าเว็บ Mini POS Dashboard",
    titleEn: "Lab 9: Layered Architecture, Web UI Integration & Service Layer",
    week: "สัปดาห์ที่ 14",
    durationHours: 2,
    clos: ["CLO2", "CLO3", "CLO4"],
    objective: [
      "เข้าใจการแบ่งแยกสถาปัตยกรรม 3 ชั้น (Presentation / UI, Service Layer, Data)",
      "สามารถนำคลาส JavaScript (`PosService`) ไปเชื่อมต่อกับหน้าเว็บจริง (`index.html` + DOM) ได้",
      "สามารถเขียน Vitest ทดสอบ Service Layer แยกขาดจากหน้าเว็บ (UI Independent Testing) ได้",
      "เตรียมพร้อมต่อยอดสู่ React Components และ Hono API ในชั้นปีที่ 3"
    ],
    scenario: "ร้านสะดวกซื้อต้องการหน้าเว็บจุดขายหน้าร้าน (Mini POS Web Dashboard) เพื่อให้แคชเชียร์เพิ่ม/ลบสินค้าในตะกร้า คำนวณยอดเงินรวมและภาษี 7% โดยแยกตรรกะคำนวณทั้งหมดไว้ในคลาส `PosService` ที่ทดสอบได้โดยไม่ต้องเปิดเบราว์เซอร์",
    instructions: [
      "1. เตรียมโฟลเดอร์ `mkdir oop-lab-09 && cd oop-lab-09` รัน `npm init -y`, `npm pkg set type=module` และ `npm install -D vitest`",
      "2. สร้างไฟล์ `posService.js` (เป็นหลัก — หรือต่อยอด `posService.ts`) สร้างคลาส `PosService` ที่มีเมธอด `addItem(item)`, `removeItem(id)`, `getCartItems()`, `calculateTotal()`, และ `clearCart()`",
      "3. รันทดสอบตรรกะ Service ผ่าน Terminal ด้วย `node posService.js` และเขียนไฟล์ `posService.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส",
      "4. สร้างไฟล์ `index.html` และ `app.js` ใช้ `<script type=\"module\" src=\"./app.js\"></script>` เพื่อดึง DOM Elements (`document.getElementById`) ผูกกับ `new PosService()`",
      "5. ทดลองเปิดหน้าเว็บผ่าน Live Server หรือ `npx vite` แล้วกดเพิ่ม/ลบสินค้า และคำนวณยอดเงินสุทธิบนเบราว์เซอร์จริง"
    ],
    starterCodeJs: `// posService.js (Modern JavaScript Service Layer - แยกจาก UI 100%)
export class PosService {
  #cart = new Map();

  addItem(item) {
    if (!item || item.price <= 0) {
      throw new Error("ข้อมูลสินค้าและราคาต้องมากกว่า 0");
    }
    const existing = this.#cart.get(item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.#cart.set(item.id, { ...item, qty: 1 });
    }
  }

  removeItem(id) {
    this.#cart.delete(id);
  }

  getCartItems() {
    return Array.from(this.#cart.values());
  }

  calculateTotal() {
    const subtotal = this.getCartItems().reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    const vat = Number((subtotal * 0.07).toFixed(2));
    const grandTotal = Number((subtotal + vat).toFixed(2));
    return { subtotal, vat, grandTotal };
  }

  clearCart() {
    this.#cart.clear();
  }
}

// ทดสอบรันบน Terminal: node posService.js
if (!process.env.VITEST) {
  const pos = new PosService();
  pos.addItem({ id: "P1", name: "กาแฟเย็น", price: 50 });
  pos.addItem({ id: "P1", name: "กาแฟเย็น", price: 50 });
  console.log("=== รายการในตะกร้า (JS) ===", pos.getCartItems());
  console.log("=== สรุปยอด (JS) ===", pos.calculateTotal());
  // ผลลัพธ์ที่คาดหวัง: { subtotal: 100, vat: 7, grandTotal: 107 }
}`,
    starterCodeTs: `// posService.ts (TypeScript ต่อยอด Service Layer)
export interface PosProduct {
  id: string;
  name: string;
  price: number;
}

export interface CartItem extends PosProduct {
  qty: number;
}

export interface PosTotalSummary {
  subtotal: number;
  vat: number;
  grandTotal: number;
}

export class PosService {
  private cart: Map<string, CartItem> = new Map();

  public addItem(item: PosProduct): void {
    if (item.price <= 0) {
      throw new Error("ข้อมูลสินค้าและราคาต้องมากกว่า 0");
    }
    const existing = this.cart.get(item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.cart.set(item.id, { ...item, qty: 1 });
    }
  }

  public removeItem(id: string): void {
    this.cart.delete(id);
  }

  public getCartItems(): CartItem[] {
    return Array.from(this.cart.values());
  }

  public calculateTotal(): PosTotalSummary {
    const subtotal = this.getCartItems().reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    const vat = Number((subtotal * 0.07).toFixed(2));
    const grandTotal = Number((subtotal + vat).toFixed(2));
    return { subtotal, vat, grandTotal };
  }

  public clearCart(): void {
    this.cart.clear();
  }
}

// ทดสอบรันบน Terminal: npx tsx posService.ts
if (!process.env.VITEST) {
  const pos = new PosService();
  pos.addItem({ id: "P1", name: "กาแฟเย็น", price: 50 });
  console.log(pos.calculateTotal());
}`,
    vitestTestCode: `// posService.test.js (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect, beforeEach } from "vitest";
import { PosService } from "./posService.js";

describe("Lab 9: POS Service Logic Tests (Isolated from UI)", () => {
  let pos;

  beforeEach(() => {
    pos = new PosService();
  });

  it("1. ควรเพิ่มสินค้าซ้ำแล้วเพิ่มจำนวน qty โดยไม่เพิ่มแถวใหม่", () => {
    pos.addItem({ id: "P1", name: "น้ำดื่ม", price: 10 });
    pos.addItem({ id: "P1", name: "น้ำดื่ม", price: 10 });
    expect(pos.getCartItems()).toHaveLength(1);
    expect(pos.getCartItems()[0].qty).toBe(2);
  });

  it("2. ควรลบสินค้าออกจากตะกร้าด้วย removeItem ได้", () => {
    pos.addItem({ id: "P1", name: "น้ำดื่ม", price: 10 });
    pos.removeItem("P1");
    expect(pos.getCartItems()).toHaveLength(0);
  });

  it("3. ควรคำนวณยอดเงินรวมและภาษี 7% ได้ถูกต้อง", () => {
    pos.addItem({ id: "P2", name: "ขนม", price: 100 });
    const totals = pos.calculateTotal();
    expect(totals).toEqual({ subtotal: 100, vat: 7, grandTotal: 107 });
  });

  it("4. ควรล้างตะกร้าเมื่อเรียก clearCart() ได้", () => {
    pos.addItem({ id: "P2", name: "ขนม", price: 100 });
    pos.clearCart();
    expect(pos.getCartItems()).toHaveLength(0);
    expect(pos.calculateTotal().grandTotal).toBe(0);
  });
});`,
    aiPromptChallenge: "ให้ AI ช่วยแนะนำโค้ด HTML และ Tailwind CSS สำหรับหน้าจอ Mini POS โดยส่งคลาส PosService (`addItem`, `removeItem`, `calculateTotal`) ให้ AI ดู เพื่อให้ AI สร้าง UI ที่เชื่อมต่อกับ Service Layer ได้สะอาด",
    submissionRequirements: [
      "ไฟล์ `posService.js`, `posService.test.js`, `app.js` และ `index.html` (สามารถต่อยอด `.ts` ได้)",
      "ภาพหน้าจอหรือวิดีโอสั้น ๆ บันทึกการใช้งาน Mini POS บนเบราว์เซอร์",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "การแบ่งแยกชั้น Presentation และ Service Layer", points: 4, description: "ไม่มีตรรกะคำนวณเงินในส่วน UI" },
      { criterion: "ความถูกต้องของการทำงานบนหน้าเว็บจริง", points: 3, description: "กดเพิ่ม/ลบสินค้าและคิดเงินได้จริง" },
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
