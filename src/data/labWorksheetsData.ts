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
    titleTh: "ใบงานที่ 1: การติดตั้งสภาพแวดล้อม และโปรแกรมแรกด้วย TypeScript",
    titleEn: "Lab 1: Environment Setup, Hello World with tsx & Git/AI Ethics",
    week: "สัปดาห์ที่ 1",
    durationHours: 2,
    clos: ["CLO1", "CLO6"],
    objective: [
      "สามารถติดตั้งและตรวจสอบการทำงานของ Node.js (v20+ LTS) และ VS Code ได้",
      "สามารถรันไฟล์ TypeScript ด้วยคำสั่ง `npx tsx` ได้อย่างถูกต้อง",
      "สามารถสร้าง Git Repository บน GitHub สำหรับเก็บงานตลอดภาคการศึกษา",
      "สามารถกรอกและบันทึกตารางการใช้ AI (AI Disclosure Log) ได้ถูกต้องตามจริยธรรม"
    ],
    scenario: "บริษัท MIT Solutions ต้องการให้นักศึกษาเตรียมสภาพแวดล้อมการพัฒนา และเขียนสคริปต์แรกสำหรับแสดงข้อมูลโปรไฟล์นักศึกษาและข้อมูลระบบร้านค้า พร้อมทั้งบันทึกการส่งงานผ่าน Git",
    instructions: [
      "1. เปิด Terminal ใน VS Code ตรวจสอบเวอร์ชัน Node.js ด้วยคำสั่ง `node -v` (ต้องเป็น v20 ขึ้นไป)",
      "2. สร้างโฟลเดอร์โปรเจกต์ `oop-lab-01` และเปิดใน VS Code",
      "3. สร้างไฟล์ `profile.ts` และ `profile.js` ตามโค้ดเริ่มต้น",
      "4. ทดลองรันด้วยคำสั่ง `npx tsx profile.ts` และสังเกตผลลัพธ์ในคอนโซล",
      "5. ใช้คำสั่ง `git init`, `git add .`, และ `git commit -m 'Initial Lab 01'`",
      "6. สร้าง Repository บน GitHub และ Push โค้ดขึ้นคลาวด์ พร้อมแนบ AI Disclosure Log ฉบับแรก"
    ],
    starterCodeJs: `// === JavaScript (ES6) - profile.js ===
const studentProfile = {
  studentId: "66010001",
  name: "สมชาย ใจดี",
  faculty: "คณะวิทยาการจัดการ",
  major: "เทคโนโลยีดิจิทัลเพื่อธุรกิจ",
  year: 2,
  displayInfo() {
    return \`[\${this.studentId}] \${this.name} - \${this.major} (ปี \${this.year})\`;
  }
};

console.log("=== ข้อมูลนักศึกษา ===");
console.log(studentProfile.displayInfo());`,
    starterCodeTs: `// === TypeScript (TS) - profile.ts ===
interface StudentProfile {
  studentId: string;
  name: string;
  faculty: string;
  major: string;
  year: number;
  displayInfo(): string;
}

const studentProfile: StudentProfile = {
  studentId: "66010001",
  name: "สมชาย ใจดี",
  faculty: "คณะวิทยาการจัดการ",
  major: "เทคโนโลยีดิจิทัลเพื่อธุรกิจ",
  year: 2,
  displayInfo(): string {
    return \`[\${this.studentId}] \${this.name} - \${this.major} (ปี \${this.year})\`;
  }
};

console.log("=== ข้อมูลนักศึกษา (TypeScript) ===");
console.log(studentProfile.displayInfo());`,
    vitestTestCode: `// profile.test.ts
import { describe, it, expect } from "vitest";

describe("Lab 1: Profile Test", () => {
  it("ควรมีรหัสนักศึกษาและชื่อถูกต้อง", () => {
    const student = { studentId: "66010001", name: "สมชาย ใจดี" };
    expect(student.studentId).toHaveLength(8);
    expect(student.name).toBeTypeOf("string");
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ถามว่า 'ความแตกต่างของการรันโค้ดด้วย tsx กับการใช้ tsc คอมไพล์เป็น js คืออะไร' จากนั้นสรุปใจความและบันทึกลงใน AI Disclosure Log",
    submissionRequirements: [
      "ลิงก์ GitHub Repository ที่มีไฟล์ `profile.ts` และ commit history ชัดเจน",
      "ภาพถ่ายหน้าจอ Terminal ขณะรัน `npx tsx profile.ts` สำเร็จ",
      "ไฟล์ `README.md` ที่แนบตาราง AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "ความถูกต้องของการตั้งค่าสภาพแวดล้อมและรันสำเร็จ", points: 4, description: "รันผ่าน `npx tsx` โดยไม่มี Error" },
      { criterion: "การกำหนด TypeScript Interface ตามข้อกำหนด", points: 3, description: "มี Type ครบถ้วนตามโจทย์" },
      { criterion: "การจัดเก็บและส่งงานผ่าน Git/GitHub", points: 2, description: "มี commit history ชัดเจนและ push สำเร็จ" },
      { criterion: "ความสมบูรณ์ของ AI Disclosure Log", points: 1, description: "บันทึกการใช้ AI อย่างโปร่งใส" }
    ]
  },
  {
    labNumber: 2,
    chapterNumber: 2,
    titleTh: "ใบงานที่ 2: การพัฒนาฟังก์ชันคำนวณราคาและ Defensive Validation",
    titleEn: "Lab 2: Price Calculation, Types & Defensive Data Validation",
    week: "สัปดาห์ที่ 2 - 3",
    durationHours: 2,
    clos: ["CLO1", "CLO3", "CLO4"],
    objective: [
      "สามารถประกาศตัวแปรด้วย Type Annotations และ Union Types ได้",
      "สามารถสร้างฟังก์ชันที่มี Parameter Type และ Return Type ได้อย่างรัดกุม",
      "สามารถใช้ Optional Chaining (`?.`) และ Nullish Coalescing (`??`) ป้องกันข้อผิดพลาดได้",
      "สามารถเขียนเงื่อนไข Data Validation ป้องกันข้อมูลราคาหรือยอดเงินติดลบได้"
    ],
    scenario: "ร้านค้าออนไลน์ต้องการระบบคำนวณราคาสินค้ารวม (คำนวณส่วนลดตามคูปอง และภาษีมูลค่าเพิ่ม 7%) โดยต้องมีระบบตรวจสอบความถูกต้องของข้อมูล (ป้องกันราคาสินค้าติดลบ หรือจำนวนชิ้นเป็นศูนย์)",
    instructions: [
      "1. สร้างไฟล์ `orderCalculator.ts`",
      "2. กำหนด Type `PaymentType = 'CASH' | 'PROMPTPAY' | 'CREDIT_CARD'`",
      "3. สร้าง Interface `OrderItemInput` และ `OrderCalculationResult`",
      "4. พัฒนาฟังก์ชัน `calculateOrder(...)` ที่มีระบบ Defensive Validation ตรวจจับเงื่อนไขผิดพลาด",
      "5. เขียน Unit Test ด้วย Vitest ทดสอบกรณีปกติและกรณีส่งข้อมูลผิดพลาด (Error handling)",
      "6. สัปดาห์ที่ 3: เตรียมตัวสอบ Quiz 1 เดี่ยวในห้องแล็บ"
    ],
    starterCodeJs: `// orderCalculator.js
function calculateOrder(price, quantity, discountPercent = 0) {
  if (price <= 0 || quantity <= 0) {
    throw new Error("ราคาและจำนวนสินค้าต้องมากกว่า 0");
  }
  const subtotal = price * quantity;
  const discount = subtotal * (discountPercent / 100);
  const vat = (subtotal - discount) * 0.07;
  const grandTotal = (subtotal - discount) + vat;

  return {
    subtotal,
    discount,
    vat: Number(vat.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2))
  };
}`,
    starterCodeTs: `// orderCalculator.ts
export type PaymentType = "CASH" | "PROMPTPAY" | "CREDIT_CARD";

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

  const discountRate = (order.discountPercent ?? 0) / 100;
  const subtotal = order.price * order.quantity;
  const discountAmount = subtotal * discountRate;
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
}`,
    vitestTestCode: `// orderCalculator.test.ts
import { describe, it, expect } from "vitest";
import { calculateOrder, OrderInput } from "./orderCalculator";

describe("Lab 2: Order Calculator Tests", () => {
  it("ควรคำนวณราคาสินค้า 100 บาท 2 ชิ้น ส่วนลด 10% ได้ถูกต้อง", () => {
    const input: OrderInput = {
      orderId: "ORD-001",
      price: 100,
      quantity: 2,
      discountPercent: 10,
      paymentType: "PROMPTPAY"
    };
    const result = calculateOrder(input);
    expect(result.subtotal).toBe(200);
    expect(result.discountAmount).toBe(20);
    expect(result.grandTotal).toBe(192.60); // 180 + 12.60
  });

  it("ควรโยนข้อผิดพลาดถ้าราคาสินค้าติดลบ", () => {
    const badInput: OrderInput = {
      orderId: "ORD-002",
      price: -50,
      quantity: 1,
      paymentType: "CASH"
    };
    expect(() => calculateOrder(badInput)).toThrowError("ราคาสินค้าต้องมากกว่า 0 บาท");
  });
});`,
    aiPromptChallenge: "ส่งฟังก์ชันที่เขียนเสร็จให้ AI ช่วยคิด Test Cases สำหรับทดสอบพารามิเตอร์ขอบเขต (เช่น discountPercent = 100, หรือซื้อ 0 ชิ้น) แล้วนำมาเขียนเพิ่มใน Vitest",
    submissionRequirements: [
      "ไฟล์ `orderCalculator.ts` และ `orderCalculator.test.ts`",
      "ผลการรัน Vitest ผ่าน 100% บน GitHub",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "ความถูกต้องของตรรกะการคำนวณและภาษี", points: 4, description: "ผลลัพธ์ตัวเลขถูกต้องแม่นยำ" },
      { criterion: "ระบบ Defensive Data Validation", points: 3, description: "ดักจับค่าติดลบหรือค่าว่างได้อย่างรัดกุม" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบถ้วน", points: 2, description: "มี Test ครอบคลุมเคสปกติและ Error" },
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
      "สามารถสร้างและจัดการ Typed Arrays ของออบเจกต์ทางธุรกิจ (`ProductSale[]`) ได้",
      "สามารถประยุกต์ใช้ `.filter()`, `.map()`, และ `.reduce()` แก้ปัญหาทางธุรกิจอย่างเป็นขั้นตอนได้",
      "เข้าใจหลักการ Immutability และสามารถยืนยันได้ว่าอาร์เรย์ต้นฉบับไม่ถูกแก้ไขในหน่วยความจำ"
    ],
    scenario: "ฝ่ายบัญชีและการเงินต้องการสคริปต์ประมวลผลข้อมูลยอดขายประจำวัน โดยคัดกรองเฉพาะรายการสินค้าหมวด \"IT\" ที่มียอดขายต่อรายการ (price * quantity) เกิน 1,000 บาท จัดทำข้อความรายงานสรุปเป็นรายบรรทัด และคำนวณยอดขายรวม พร้อมภาษีมูลค่าเพิ่ม (VAT 7%)",
    instructions: [
      "1. เตรียมโฟลเดอร์และติดตั้งเครื่องมือ: เปิด Terminal รัน `mkdir oop-lab-03 && cd oop-lab-03` แล้วรัน `npm init -y` และ `npm install -D typescript tsx vitest`",
      "2. สร้างไฟล์ `salesAnalytics.ts` (หรือ `salesAnalytics.js`) กำหนด Interface `ProductSale` (`id`, `name`, `category`, `price`, `quantity`) และชุดข้อมูลจำลอง `salesData` 8 รายการ (ให้มีสินค้าหมวด IT ทั้งที่ยอดขายเกิน 1,000 บาท และไม่เกิน 1,000 บาท)",
      "3. ศึกษาตัวอย่างฟังก์ชัน `getHighValueITSales(sales, minTotal = 1000)` ที่ใช้ `.filter()` คัดกรองเฉพาะหมวด `\"IT\"` ที่ `item.price * item.quantity > minTotal` โดยไม่แก้ไขอาร์เรย์ต้นฉบับ",
      "4. เติมโค้ดส่วน `// TODO 1` ในฟังก์ชัน `formatSalesReport(sales)` ด้วย `.map()` เพื่อคืนค่าอาร์เรย์ข้อความรูปแบบ `\"ชื่อสินค้า (จำนวน ชิ้น): ยอดรวม บาท\"`",
      "5. เติมโค้ดส่วน `// TODO 2` ในฟังก์ชัน `calculateTotalWithVat(sales, vatRate = 0.07)` ด้วย `.reduce()` เพื่อคำนวณ `{ subtotal, vat, grandTotal }` (ปัดทศนิยม 2 ตำแหน่งด้วย `Number((...).toFixed(2))`)",
      "6. รันทดสอบผลลัพธ์บน Terminal ด้วยคำสั่ง `npx tsx salesAnalytics.ts` (หรือ `node salesAnalytics.js`) และตรวจว่ายอดรวมก่อน VAT = 12000, VAT 7% = 840, ยอดสุทธิ = 12840 บาท",
      "7. สร้างไฟล์ `salesAnalytics.test.ts` จากชุดทดสอบด้านล่าง แล้วรัน `npx vitest run` ให้ผ่านครบทั้ง 5 กรณีทดสอบ (รวมถึงเคสตรวจสอบ Immutability)"
    ],
    starterCodeJs: `// salesAnalytics.js
const salesData = [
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
function getHighValueITSales(sales, minTotal = 1000) {
  return sales.filter(
    (item) => item.category === "IT" && item.price * item.quantity > minTotal
  );
}

// TODO 1: ใช้ .map() แปลงเป็นข้อความ "ชื่อสินค้า (จำนวน ชิ้น): ยอดรวม บาท"
function formatSalesReport(sales) {
  return sales.map((item) => {
    const lineTotal = item.price * item.quantity;
    return \`\${item.name} (\${item.quantity} ชิ้น): \${lineTotal} บาท\`;
  });
}

// TODO 2: ใช้ .reduce() หายอดรวมก่อน VAT, VAT 7% และยอดสุทธิ
function calculateTotalWithVat(sales, vatRate = 0.07) {
  const subtotal = sales.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const vat = Number((subtotal * vatRate).toFixed(2));
  const grandTotal = Number((subtotal + vat).toFixed(2));
  return { subtotal, vat, grandTotal };
}

// ทดสอบรันผลลัพธ์ (node salesAnalytics.js)
const highValueIT = getHighValueITSales(salesData, 1000);
console.log("=== รายงานสินค้า IT ยอดขายเกิน 1,000 บาท ===");
console.log(formatSalesReport(highValueIT));
console.log("=== สรุปยอดขายรวม VAT 7% ===");
console.log(calculateTotalWithVat(highValueIT));
// ผลลัพธ์ที่คาดหวัง: { subtotal: 12000, vat: 840, grandTotal: 12840 }`,
    starterCodeTs: `// salesAnalytics.ts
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
    vitestTestCode: `// salesAnalytics.test.ts (รันด้วยคำสั่ง: npx vitest run)
import { describe, it, expect } from "vitest";
import {
  getHighValueITSales,
  formatSalesReport,
  calculateTotalWithVat,
  ProductSale
} from "./salesAnalytics";

describe("Lab 3: Sales Analytics Tests", () => {
  const mockSales: ProductSale[] = [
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
      "ไฟล์ `salesAnalytics.ts` ที่มีข้อมูลครบ 8 รายการและฟังก์ชันทั้ง 3 ตัวครบถ้วน",
      "ไฟล์ `salesAnalytics.test.ts` พร้อมภาพหน้าจอ Terminal ที่รัน `npx vitest run` ผ่านทั้ง 5 เคส",
      "ตาราง AI Disclosure Log ในไฟล์ `README.md`"
    ],
    rubrics: [
      { criterion: "การใช้งาน Higher-Order Functions (.filter, .map, .reduce)", points: 4, description: "กรองหมวด IT > 1,000, สร้างรายงาน และคิด VAT 7% ถูกต้อง" },
      { criterion: "Type Safety และ Immutability", points: 3, description: "กำหนด ProductSale ครบถ้วน และไม่แก้ไขอาร์เรย์ต้นฉบับ" },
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
      "1. เตรียมโฟลเดอร์และติดตั้งเครื่องมือ: เปิด Terminal รัน `mkdir oop-lab-04 && cd oop-lab-04` จากนั้นรัน `npm init -y`, `npm pkg set type=module` (ให้ Node.js รองรับ ES6 import/export) และ `npm install -D vitest` (หากต่อยอด TypeScript ให้เพิ่ม `typescript tsx`)",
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
    titleTh: "ใบงานที่ 5: การสร้างคลาส BankAccount และการห่อหุ้มข้อมูล (Encapsulation)",
    titleEn: "Lab 5: Class Design, Encapsulation, Access Modifiers & UML",
    week: "สัปดาห์ที่ 6 - 7",
    durationHours: 2,
    clos: ["CLO1", "CLO2", "CLO3", "CLO5", "CLO6"],
    objective: [
      "สามารถสร้างคลาส และกำหนด Access Modifiers (`private`, `public`, `readonly`) ได้",
      "สามารถเขียน Getter และ Setter เพื่อควบคุมความถูกต้องของข้อมูล (Encapsulation) ได้",
      "สามารถแปลงแผนภาพ UML Class Diagram เป็นโค้ด TypeScript ได้",
      "เตรียมพร้อมส่งแบบร่างโครงงานครั้งที่ 1 (Milestone 1) และสอบย่อย Quiz 2"
    ],
    scenario: "สถาบันการเงินต้องการคลาส `BankAccount` สำหรับบริหารบัญชีเงินฝากของลูกค้า โดยห้ามบุคคลภายนอกแก้ไขยอดเงินคงเหลือ (`balance`) ได้โดยตรง ต้องฝากหรือถอนผ่านเมธอดที่มีการตรวจสอบเงื่อนไขความถูกต้องเท่านั้น",
    instructions: [
      "1. สร้างไฟล์ `BankAccount.ts`",
      "2. กำหนดให้ `accountNumber` เป็น `readonly` และ `balance` เป็น `private`",
      "3. สร้างเมธอด `deposit(amount)` และ `withdraw(amount)` พร้อมเขียนตรรกะตรวจสอบยอดเงิน",
      "4. สร้าง Static Property `totalAccountsOpened` เก็บนับจำนวนบัญชีทั้งหมดที่เปิดในระบบ",
      "5. เขียนไฟล์ทดสอบ `BankAccount.test.ts` ทดสอบการฝาก ถอน และยอดเงินคงเหลือ",
      "6. สัปดาห์ที่ 7: ส่งเอกสารแบบร่างโครงงานครั้งที่ 1 พร้อมแผนภาพ UML และสอบ Quiz 2 (No AI)"
    ],
    starterCodeJs: `// BankAccount.js (JS ES2022 #)
class BankAccount {
  #balance = 0;
  static totalAccounts = 0;

  constructor(accountNumber, initialDeposit = 0) {
    this.accountNumber = accountNumber;
    if (initialDeposit > 0) this.#balance = initialDeposit;
    BankAccount.totalAccounts++;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("ยอดเงินต้องมากกว่า 0");
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error("ยอดถอนต้องมากกว่า 0");
    if (amount > this.#balance) return false;
    this.#balance -= amount;
    return true;
  }

  get balance() { return this.#balance; }
}`,
    starterCodeTs: `// BankAccount.ts (TypeScript OOP)
export class BankAccount {
  public static totalAccountsOpened: number = 0;

  public readonly accountNumber: string;
  public readonly accountHolder: string;
  private _balance: number = 0;

  constructor(accountNumber: string, accountHolder: string, initialDeposit: number = 0) {
    this.accountNumber = accountNumber;
    this.accountHolder = accountHolder;
    if (initialDeposit > 0) {
      this._balance = initialDeposit;
    }
    BankAccount.totalAccountsOpened++;
  }

  public deposit(amount: number): void {
    if (amount <= 0) throw new Error("ยอดเงินฝากต้องมากกว่า 0 บาท");
    this._balance += amount;
  }

  public withdraw(amount: number): boolean {
    if (amount <= 0) throw new Error("ยอดเงินที่ต้องการถอนต้องมากกว่า 0 บาท");
    if (amount > this._balance) return false;
    this._balance -= amount;
    return true;
  }

  public get balance(): number {
    return this._balance;
  }
}`,
    vitestTestCode: `// BankAccount.test.ts
import { describe, it, expect } from "vitest";
import { BankAccount } from "./BankAccount";

describe("Lab 5: BankAccount Encapsulation Tests", () => {
  it("ควรเปิดบัญชีพร้อมเงินเริ่มต้นและฝากเงินเพิ่มได้ถูกต้อง", () => {
    const acc = new BankAccount("ACC-001", "สมหญิง มีสุข", 1000);
    acc.deposit(500);
    expect(acc.balance).toBe(1500);
  });

  it("ควรปฏิเสธการถอนเงินเมื่อยอดเงินไม่เพียงพอ", () => {
    const acc = new BankAccount("ACC-002", "สมชาย ชาตรี", 500);
    const success = acc.withdraw(1000);
    expect(success).toBe(false);
    expect(acc.balance).toBe(500); // ยอดเดิมไม่ลด
  });

  it("การนับจำนวนบัญชีแบบ Static ต้องเพิ่มขึ้นถูกต้อง", () => {
    const initial = BankAccount.totalAccountsOpened;
    new BankAccount("ACC-003", "ทดสอบ 1");
    new BankAccount("ACC-004", "ทดสอบ 2");
    expect(BankAccount.totalAccountsOpened).toBe(initial + 2);
  });
});`,
    aiPromptChallenge: "ให้ AI ช่วยวิเคราะห์ว่าคลาส BankAccount ที่เราสร้าง มีจุดใดที่อาจละเมิดหลัก Encapsulation หรือไม่ และมีช่องโหว่ด้านความปลอดภัยในการเข้าถึงข้อมูลตรงไหนบ้าง",
    submissionRequirements: [
      "ไฟล์ `BankAccount.ts` และ `BankAccount.test.ts`",
      "ภาพแผนภาพ UML Class Diagram ของคลาส BankAccount",
      "ลิงก์ GitHub ส่งโครงงานร่างครั้งที่ 1 (โจทย์ + Class Diagram อย่างน้อย 4 คลาส)"
    ],
    rubrics: [
      { criterion: "การประยุกต์ใช้ Encapsulation และ Access Modifiers", points: 4, description: "ตัวแปร _balance ถูกซ่อนอย่างมิดชิด" },
      { criterion: "การใช้งาน Constructor และ Static Property", points: 3, description: "นับจำนวนออบเจกต์ถูกต้อง" },
      { criterion: "ความถูกต้องของชุดทดสอบ Vitest", points: 2, description: "รันผ่านทุกเคสทดสอบ" },
      { criterion: "แบบร่างโครงงานครั้งที่ 1 และ AI Log", points: 1, description: "ส่งงานตรงเวลาและครบถ้วน" }
    ]
  },
  {
    labNumber: 6,
    chapterNumber: 6,
    titleTh: "ใบงานที่ 6: การสืบทอดคุณสมบัติในระบบพนักงาน (Inheritance)",
    titleEn: "Lab 6: Class Inheritance, super(), protected & Method Overriding",
    week: "สัปดาห์ที่ 9",
    durationHours: 2,
    clos: ["CLO2", "CLO3", "CLO4"],
    objective: [
      "สามารถสร้างคลาสแม่และคลาสลูกผ่านคำสั่ง `extends` และ `super()` ได้",
      "สามารถใช้สิทธิ์การเข้าถึงแบบ `protected` เพื่อแชร์ข้อมูลในสายเลือดคลาสได้",
      "สามารถทำ Method Overriding ด้วยคีย์เวิร์ด `override` ได้อย่างถูกต้อง",
      "เข้าใจความแตกต่างระหว่างความสัมพันธ์แบบ is-a และ has-a"
    ],
    scenario: "ฝ่ายทรัพยากรบุคคลของบริษัท ต้องการระบบคำนวณเงินเดือนสำหรับพนักงานหลายประเภท โดยมี `Employee` เป็นคลาสแม่ และมีคลาสลูก `FullTimeEmployee` (เงินเดือนประจำ + โบนัส) และ `HourlyEmployee` (คิดค่าจ้างตามชั่วโมงทำงานจริง)",
    instructions: [
      "1. สร้างไฟล์ `Employee.ts`",
      "2. ออกแบบคลาสแม่ `Employee` เก็บ `id`, `name`, และตัวแปร `protected baseSalary`",
      "3. สร้างคลาสลูก `FullTimeEmployee` สืบทอดจาก `Employee` พร้อมเพิ่ม property `annualBonus`",
      "4. สร้างคลาสลูก `HourlyEmployee` สืบทอดจาก `Employee` และ override เมธอด `calculatePay()`",
      "5. เขียน Vitest ทดสอบความถูกต้องของสูตรคำนวณเงินเดือนของพนักงานแต่ละประเภท"
    ],
    starterCodeJs: `// Employee.js
class Employee {
  constructor(id, name, baseSalary) {
    this.id = id;
    this.name = name;
    this.baseSalary = baseSalary;
  }
  calculatePay() { return this.baseSalary; }
}

class FullTimeEmployee extends Employee {
  constructor(id, name, baseSalary, annualBonus) {
    super(id, name, baseSalary);
    this.annualBonus = annualBonus;
  }
  calculatePay() { return super.calculatePay() + this.annualBonus; }
}`,
    starterCodeTs: `// Employee.ts
export class Employee {
  constructor(
    public readonly id: string,
    public readonly name: string,
    protected baseSalary: number
  ) {}

  public calculatePay(): number {
    return this.baseSalary;
  }
}

export class FullTimeEmployee extends Employee {
  constructor(
    id: string,
    name: string,
    baseSalary: number,
    public annualBonus: number
  ) {
    super(id, name, baseSalary);
  }

  public override calculatePay(): number {
    return this.baseSalary + this.annualBonus;
  }
}

export class HourlyEmployee extends Employee {
  constructor(
    id: string,
    name: string,
    public readonly hourlyRate: number,
    public hoursWorked: number
  ) {
    super(id, name, 0); // ไม่มีเงินเดือนฐาน
  }

  public override calculatePay(): number {
    return this.hourlyRate * this.hoursWorked;
  }
}`,
    vitestTestCode: `// Employee.test.ts
import { describe, it, expect } from "vitest";
import { Employee, FullTimeEmployee, HourlyEmployee } from "./Employee";

describe("Lab 6: Inheritance & Method Overriding Tests", () => {
  it("พนักงานประจำควรได้เงินเดือนฐานบวกโบนัส", () => {
    const emp = new FullTimeEmployee("FT-01", "กานดา", 20000, 5000);
    expect(emp.calculatePay()).toBe(25000);
    expect(emp instanceof Employee).toBe(true);
  });

  it("พนักงานรายชั่วโมงควรได้ค่าจ้างตามชั่วโมง (100 บ./ชม. x 40 ชม. = 4000)", () => {
    const emp = new HourlyEmployee("HR-01", "วิทวัส", 100, 40);
    expect(emp.calculatePay()).toBe(4000);
    expect(emp instanceof Employee).toBe(true);
  });
});`,
    aiPromptChallenge: "ให้ AI เสนอวิธีขยายระบบโดยเพิ่มคลาส `CommissionEmployee` (พนักงานขายได้ค่าคอมมิชชั่นตามยอดขาย) แล้วนักศึกษาตรวจสอบว่าคลาสลูกใหม่ละเมิดหลัก Liskov Substitution Principle หรือไม่",
    submissionRequirements: [
      "ไฟล์ `Employee.ts` และ `Employee.test.ts`",
      "แผนภาพ Class Diagram แสดงความสัมพันธ์ Inheritance",
      "บันทึกการส่งงานผ่าน GitHub พร้อม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "การใช้งาน extends และ super() ถูกต้อง", points: 4, description: "เชื่อมโยง constructor แม่-ลูกสมบูรณ์" },
      { criterion: "การใช้ protected และ Method Overriding", points: 3, description: "override เมธอด calculatePay ได้ถูกต้อง" },
      { criterion: "ชุดทดสอบ Vitest ตรวจสอบ polymorphic behavior", points: 2, description: "รันผ่านทุกประเภทพนักงาน" },
      { criterion: "การจัดทำรายงานและ AI Disclosure Log", points: 1, description: "ครบถ้วนและโปร่งใส" }
    ]
  },
  {
    labNumber: 7,
    chapterNumber: 7,
    titleTh: "ใบงานที่ 7: การพัฒนาระบบชำระเงินด้วย Polymorphism และ Interface",
    titleEn: "Lab 7: Polymorphism, Abstract Classes & Interface Contracts",
    week: "สัปดาห์ที่ 10 - 11",
    durationHours: 2,
    clos: ["CLO1", "CLO2", "CLO3", "CLO4"],
    objective: [
      "สามารถสร้าง `interface` และนำไปใช้งานผ่านคีย์เวิร์ด `implements` ได้",
      "สามารถเขียนโปรแกรมที่รองรับการพ้องรูป (Polymorphism) โดยไม่ต้องใช้ if-else ตรวจสอบชนิดวัตถุ",
      "เข้าใจแนวคิด Loose Coupling และเตรียมพร้อมสำหรับการส่งข้อมูลใน React/Vue Props"
    ],
    scenario: "ระบบ E-Commerce ต้องการรองรับการชำระเงินได้หลายช่องทาง (PromptPay, บัตรเครดิต, TrueMoney) โดยระบบตะกร้าสินค้าต้องสามารถเรียกใช้งานช่องทางชำระเงินใดๆ ก็ได้ผ่าน Interface กลางเดียวกัน",
    instructions: [
      "1. สร้างไฟล์ `PaymentGateway.ts`",
      "2. กำหนด Interface `IPaymentGateway` โดยมีเมธอด `pay(amount: number): boolean` และ `getReceipt(): string`",
      "3. สร้างคลาส `PromptPayPayment` และ `CreditCardPayment` ที่ implements สัญญานี้",
      "4. สร้างคลาส `CheckoutService` ที่รับ `IPaymentGateway` เข้ามาทำงาน (Dependency Injection)",
      "5. เขียน Unit Test ทดสอบการชำระเงินผ่านหลายช่องทางแบบ Polymorphic",
      "6. สัปดาห์ที่ 12: เตรียมตัวสอบย่อย Quiz 3 (No AI)"
    ],
    starterCodeJs: `// PaymentGateway.js
class PromptPayPayment {
  constructor(phone) { this.phone = phone; }
  pay(amount) {
    console.log(\`โอน PromptPay \${this.phone}: \${amount} บาท\`);
    return true;
  }
}

class CreditCardPayment {
  constructor(cardNumber) { this.cardNumber = cardNumber; }
  pay(amount) {
    console.log(\`ตัดบัตรเครดิต \${this.cardNumber}: \${amount} บาท\`);
    return true;
  }
}`,
    starterCodeTs: `// PaymentGateway.ts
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

export class CheckoutManager {
  constructor(private gateway: IPaymentGateway) {}

  public processOrder(totalAmount: number): { success: boolean; receipt?: string } {
    const isPaid = this.gateway.pay(totalAmount);
    if (!isPaid) return { success: false };
    return { success: true, receipt: this.gateway.getReceipt() };
  }
}`,
    vitestTestCode: `// PaymentGateway.test.ts
import { describe, it, expect } from "vitest";
import { PromptPayPayment, CreditCardPayment, CheckoutManager } from "./PaymentGateway";

describe("Lab 7: Polymorphism & Interface Tests", () => {
  it("CheckoutManager ควรทำงานกับ PromptPay ได้สำเร็จ", () => {
    const pp = new PromptPayPayment("081-897-2515");
    const checkout = new CheckoutManager(pp);
    const result = checkout.processOrder(1250);
    expect(result.success).toBe(true);
    expect(result.receipt).toContain("PromptPay");
  });

  it("CheckoutManager ควรสลับมาทำงานกับ CreditCard ได้โดยไม่ต้องแก้โค้ดภายใน", () => {
    const cc = new CreditCardPayment("4111-2222-3333-4444");
    const checkout = new CheckoutManager(cc);
    const result = checkout.processOrder(3500);
    expect(result.success).toBe(true);
    expect(result.receipt).toContain("4444");
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ถามว่า 'ทำไมการใช้ Interface ถึงดีกว่าการใช้ Abstract Class ในกรณีของ Payment Gateway' แล้วบันทึกเหตุผลลงใน AI Disclosure Log",
    submissionRequirements: [
      "ไฟล์ `PaymentGateway.ts` และ `PaymentGateway.test.ts`",
      "ผลการรัน Vitest ผ่าน 100% บน GitHub",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "การออกแบบ Interface และการใช้ implements", points: 4, description: "สร้างสัญญาและทำตามสัญญาครบถ้วน" },
      { criterion: "การประยุกต์ใช้ Polymorphism และ Loose Coupling", points: 3, description: "CheckoutManager สลับ Gateway ได้อิสระ" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบทุกเคส", points: 2, description: "ครอบคลุมทุกช่องทางชำระเงิน" },
      { criterion: "การจัดทำ AI Disclosure Log", points: 1, description: "บันทึกโปร่งใส" }
    ]
  },
  {
    labNumber: 8,
    chapterNumber: 8,
    titleTh: "ใบงานที่ 8: คลังข้อมูล Generic Repository และ Custom Business Exceptions",
    titleEn: "Lab 8: Generic Repository <T>, Map/Set & Custom Exception Classes",
    week: "สัปดาห์ที่ 12 - 13",
    durationHours: 2,
    clos: ["CLO3", "CLO4", "CLO5"],
    objective: [
      "สามารถสร้างและใช้งาน Generic Class `<T extends Identifiable>` ได้",
      "สามารถสร้างและดักจับ Custom Exception Class ที่สืบทอดจาก `Error` ได้",
      "เข้าใจการจัดเก็บข้อมูลด้วย `Map` และ `Set` อย่างมีประสิทธิภาพ",
      "ส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 (Core Classes + Unit Tests) ในสัปดาห์ที่ 13"
    ],
    scenario: "ระบบคลังสินค้าต้องการคลาสจัดเก็บข้อมูลกลาง (Generic Repository) ที่สามารถนำไปใช้เก็บข้อมูล Entity ชนิดใดก็ได้ที่มีรหัส `id` พร้อมระบบแจ้งเตือนข้อผิดพลาดทางธุรกิจ เช่น `ItemNotFoundError` และ `DuplicateItemError`",
    instructions: [
      "1. สร้างไฟล์ `GenericRepository.ts` และ `CustomErrors.ts`",
      "2. กำหนด Interface `Identifiable { id: string; }`",
      "3. สร้างคลาส `InMemoryRepository<T extends Identifiable>` ภายในใช้ `Map<string, T>`",
      "4. สร้าง Custom Errors: `ItemNotFoundError` และ `DuplicateItemError` สืบทอดจาก `Error`",
      "5. พัฒนาเมธอด `add(item)`, `findById(id)`, `delete(id)`, และ `getAll()`",
      "6. เขียน Vitest ดักจับว่าระบบโยน Custom Exception ถูกต้องเมื่อค้นหาไม่พบ หรือเพิ่มข้อมูลซ้ำ",
      "7. สัปดาห์ที่ 13: ส่งความก้าวหน้าโครงงานครั้งที่ 2 บน GitHub"
    ],
    starterCodeJs: `// CustomErrors.js
class ItemNotFoundError extends Error {
  constructor(id) {
    super(\`ไม่พบข้อมูลรหัส: \${id}\`);
    this.name = "ItemNotFoundError";
    this.id = id;
  }
}`,
    starterCodeTs: `// GenericRepository.ts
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

  public getAll(): T[] {
    return Array.from(this.items.values());
  }
}`,
    vitestTestCode: `// GenericRepository.test.ts
import { describe, it, expect } from "vitest";
import { InMemoryRepository, ItemNotFoundError, DuplicateItemError } from "./GenericRepository";

interface Product {
  id: string;
  name: string;
  price: number;
}

describe("Lab 8: Generic Repository & Custom Exceptions Tests", () => {
  it("ควรเพิ่มและค้นหาสินค้าตาม id ได้ถูกต้อง", () => {
    const repo = new InMemoryRepository<Product>();
    repo.add({ id: "P01", name: "เม้าส์", price: 450 });
    const p = repo.findById("P01");
    expect(p.name).toBe("เม้าส์");
  });

  it("ควรโยน ItemNotFoundError เมื่อค้นหารหัสที่ไม่มีอยู่", () => {
    const repo = new InMemoryRepository<Product>();
    expect(() => repo.findById("P999")).toThrowError(ItemNotFoundError);
  });

  it("ควรโยน DuplicateItemError เมื่อเพิ่มรหัสซ้ำ", () => {
    const repo = new InMemoryRepository<Product>();
    repo.add({ id: "P01", name: "เม้าส์", price: 450 });
    expect(() => repo.add({ id: "P01", name: "คีย์บอร์ด", price: 1200 })).toThrowError(DuplicateItemError);
  });
});`,
    aiPromptChallenge: "ให้ AI ช่วยเสนอเมธอด `update(item: T)` สำหรับ Generic Repository โดยมีเงื่อนไขว่าถ้าไม่มีอยู่ให้โยน ItemNotFoundError และตรวจทานโค้ดด้วย Vitest",
    submissionRequirements: [
      "ไฟล์ `GenericRepository.ts` และ `GenericRepository.test.ts`",
      "ผลการรัน Vitest ผ่าน 100%",
      "ส่งลิงก์ความก้าวหน้าโครงงานครั้งที่ 2 (Core Classes + Tests บน GitHub)"
    ],
    rubrics: [
      { criterion: "การใช้งาน Generics <T extends Identifiable>", points: 4, description: "Type Safety สมบูรณ์แบบ" },
      { criterion: "การสร้างและจัดการ Custom Business Exceptions", points: 3, description: "ดักจับและโยน Error ถูกชนิด" },
      { criterion: "ชุดทดสอบ Vitest รันผ่านครบถ้วน", points: 2, description: "ทดสอบทั้ง Happy Path และ Exception Path" },
      { criterion: "การส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 และ AI Log", points: 1, description: "ส่งงานตรงเวลา" }
    ]
  },
  {
    labNumber: 9,
    chapterNumber: 9,
    titleTh: "ใบงานที่ 9: การเชื่อมต่อสถาปัตยกรรม OOP สู่หน้าเว็บ Mini POS Dashboard",
    titleEn: "Lab 9: Layered Architecture, Web UI Integration & Service Model",
    week: "สัปดาห์ที่ 14",
    durationHours: 2,
    clos: ["CLO2", "CLO3", "CLO4"],
    objective: [
      "เข้าใจการแบ่งแยกสถาปัตยกรรม 3 ชั้น (Presentation, Service, Data)",
      "สามารถนำคลาส TypeScript ไปเชื่อมต่อกับหน้าเว็บจริง (HTML/CSS/DOM) ได้",
      "สามารถเขียน Service Class เพื่อทำหน้าที่สื่อสารระหว่าง UI กับ Model ได้",
      "เตรียมพร้อมต่อยอดสู่ React Components และ Hono API ในชั้นปีที่ 3"
    ],
    scenario: "ร้านสะดวกซื้อต้องการหน้าเว็บแสดงผลจุดขายหน้าร้าน (Mini POS Web Dashboard) เพื่อให้แคชเชียร์เลือกสินค้าลงตะกร้า คำนวณยอดเงินรวมและภาษี พร้อมปุ่มกดชำระเงินที่เรียกใช้งาน Service Layer เบื้องหลัง",
    instructions: [
      "1. สร้างไฟล์ `index.html`, `posService.ts`, และ `app.ts`",
      "2. นำคลาส `Product` และ `ShoppingCart` จากบทเรียนก่อนหน้ามาใช้เป็น Domain Model",
      "3. สร้างคลาส `PosService` สำหรับจัดการตรรกะการคิดเงินและตัดสต็อกสินค้า",
      "4. เขียนโค้ดใน `app.ts` ดึง DOM Elements และผูก Event Listener กับการกดปุ่มบนหน้าเว็บ",
      "5. ทดสอบการทำงานผ่านเบราว์เซอร์จริง (กดเพิ่มสินค้า, คำนวณยอดเงิน, ชำระเงิน)"
    ],
    starterCodeJs: `// posService.js
class PosService {
  constructor(cart) { this.cart = cart; }
  checkout() {
    const total = this.cart.calculateTotal();
    return { success: true, total };
  }
}`,
    starterCodeTs: `// posService.ts
import { InMemoryRepository } from "./GenericRepository";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export class PosService {
  private cart: Map<string, CartItem> = new Map();

  public addItem(item: { id: string; name: string; price: number }): void {
    const existing = this.cart.get(item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.cart.set(item.id, { ...item, qty: 1 });
    }
  }

  public getCartItems(): CartItem[] {
    return Array.from(this.cart.values());
  }

  public calculateTotal(): { subtotal: number; vat: number; grandTotal: number } {
    const subtotal = this.getCartItems().reduce((sum, item) => sum + (item.price * item.qty), 0);
    const vat = Number((subtotal * 0.07).toFixed(2));
    const grandTotal = Number((subtotal + vat).toFixed(2));
    return { subtotal, vat, grandTotal };
  }

  public clearCart(): void {
    this.cart.clear();
  }
}`,
    vitestTestCode: `// posService.test.ts
import { describe, it, expect, beforeEach } from "vitest";
import { PosService } from "./posService";

describe("Lab 9: POS Service Logic Tests (Isolated from UI)", () => {
  let pos: PosService;

  beforeEach(() => {
    pos = new PosService();
  });

  it("ควรเพิ่มสินค้าซ้ำแล้วเพิ่มจำนวน qty โดยไม่เพิ่มแถวใหม่", () => {
    pos.addItem({ id: "P1", name: "น้ำดื่ม", price: 10 });
    pos.addItem({ id: "P1", name: "น้ำดื่ม", price: 10 });
    expect(pos.getCartItems()).toHaveLength(1);
    expect(pos.getCartItems()[0].qty).toBe(2);
  });

  it("ควรคำนวณยอดเงินรวมและภาษี 7% ได้ถูกต้อง", () => {
    pos.addItem({ id: "P2", name: "ขนม", price: 100 });
    const totals = pos.calculateTotal();
    expect(totals.subtotal).toBe(100);
    expect(totals.vat).toBe(7.00);
    expect(totals.grandTotal).toBe(107.00);
  });
});`,
    aiPromptChallenge: "ให้ AI ช่วยแนะนำโค้ด HTML และ Tailwind CSS สำหรับหน้าจอ Mini POS โดยส่งโครงสร้าง PosService ให้ AI ดู เพื่อให้ AI สร้างหน้าจอที่แมปกับเมธอดได้อย่างลงตัว",
    submissionRequirements: [
      "ไฟล์ `posService.ts`, `posService.test.ts`, และ `index.html`",
      "ภาพหน้าจอหรือวิดีโอสั้นๆ บันทึกการใช้งาน Mini POS บนเบราว์เซอร์",
      "แบบฟอร์ม AI Disclosure Log"
    ],
    rubrics: [
      { criterion: "การแบ่งแยกชั้น Presentation และ Service Layer", points: 4, description: "ไม่มีตรรกะคำนวณเงินในส่วน UI" },
      { criterion: "ความถูกต้องของการทำงานบนหน้าเว็บจริง", points: 3, description: "กดเพิ่มสินค้าและคิดเงินได้จริง" },
      { criterion: "การทดสอบ Service ด้วย Vitest แบบแยกส่วน", points: 2, description: "รันผ่านทุกเคสทดสอบ" },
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
    scenario: "สัปดาห์สุดท้ายของการส่งมอบซอฟต์แวร์สู่ Production: แต่ละกลุ่มต้องบูรณาการทุกโมดูลเข้าด้วยกัน ตรวจสอบว่าโค้ดไม่มี Error และรัน Test ผ่าน 100% สลับกันทำ Peer Code Review กับกลุ่มอื่น และนำเสนอผลงานต่อผู้สอน",
    instructions: [
      "1. รันคำสั่งตรวจสอบ Type: `npx tsc --noEmit` ต้องไม่มีข้อผิดพลาดสีแดงแม้แต่จุดเดียว",
      "2. รันคำสั่งชุดทดสอบ: `npx vitest run` ชุดทดสอบทั้งหมดต้องผ่าน 100%",
      "3. ตรวจสอบไฟล์ `README.md` ให้มีคำอธิบายระบบ, UML Class Diagram, และคำแนะนำการติดตั้ง",
      "4. จับคู่สลับตรวจ GitHub Repository กับกลุ่มเพื่อน และกรอกใบประเมิน Peer Code Review",
      "5. นำเสนอผลงานหน้าห้องแล็บ FMS504 กลุ่มละ 5-7 นาที พร้อมตอบคำถามปากเปล่า (ไม่ใช้ AI)",
      "6. ส่งมอบ Repository ฉบับสมบูรณ์พร้อมตาราง AI Disclosure Log"
    ],
    starterCodeJs: `// integrationCheck.js
console.log("=== ตรวจสอบความพร้อมของระบบ (JavaScript) ===");`,
    starterCodeTs: `// integrationCheck.ts
export interface SystemCheckReport {
  timestamp: string;
  typeCheckPassed: boolean;
  unitTestsCount: number;
  aiDisclosureCompleted: boolean;
  readyForProduction: boolean;
}

export function runPreDeliveryAudit(testsPassed: number): SystemCheckReport {
  return {
    timestamp: new Date().toISOString(),
    typeCheckPassed: true,
    unitTestsCount: testsPassed,
    aiDisclosureCompleted: true,
    readyForProduction: testsPassed >= 10
  };
}`,
    vitestTestCode: `// integrationCheck.test.ts
import { describe, it, expect } from "vitest";
import { runPreDeliveryAudit } from "./integrationCheck";

describe("Lab 10: Pre-delivery System Audit", () => {
  it("ระบบต้องพร้อมส่งมอบเมื่อผ่านการทดสอบอย่างน้อย 10 เคส", () => {
    const report = runPreDeliveryAudit(12);
    expect(report.readyForProduction).toBe(true);
    expect(report.typeCheckPassed).toBe(true);
    expect(report.aiDisclosureCompleted).toBe(true);
  });
});`,
    aiPromptChallenge: "ให้นักศึกษาใช้ AI ช่วยเขียนร่างสรุปผลงาน Release Notes และ Changelog จากนั้นตรวจทานความถูกต้องด้วยตนเองก่อนเผยแพร่บน GitHub",
    submissionRequirements: [
      "ลิงก์ GitHub Repository ฉบับ Final ที่มีคู่มือ `README.md` สมบูรณ์",
      "ผลการตรวจทาน Peer Code Review จากกลุ่มเพื่อน",
      "สไลด์นำเสนอ 5 นาที และตาราง AI Disclosure Log ฉบับสมบูรณ์"
    ],
    rubrics: [
      { criterion: "ความสมบูรณ์ของสถาปัตยกรรม OOP และโครงงาน", points: 4, description: "คลาส, Interface, และระบบทำงานจริงได้ครบถ้วน" },
      { criterion: "ชุดทดสอบ Vitest และผลการตรวจสอบระบบ", points: 3, description: "มี Test ครอบคลุมและรันผ่าน 100%" },
      { criterion: "การทำ Peer Code Review และคู่มือ README.md", points: 2, description: "เอกสารประณีต และตรวจงานเพื่อนอย่างสร้างสรรค์" },
      { criterion: "ความโปร่งใสใน AI Disclosure Log และการนำเสนอ", points: 1, description: "ตอบคำถามได้ด้วยตนเองและเปิดเผย AI ชัดเจน" }
    ]
  }
];
