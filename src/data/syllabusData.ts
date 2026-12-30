export interface WeekData {
  week: number;
  chapter: string;
  title: string;
  badge?: string;
  badgeType?: 'default' | 'quiz' | 'exam' | 'project';
  clos: string[];
  theoryHours: number;
  labHours: number;
  summary: string;
  topics: string[];
  labWorksheet: string;
  aiPromptTask: string;
  jsCode: string;
  tsCode: string;
}

export const SYLLABUS_WEEKS: WeekData[] = [
  {
    week: 1,
    chapter: "บทที่ 1",
    title: "แนวคิด OOP ยุคใหม่ และการตั้งค่าสภาพแวดล้อม Node.js (JS & TS)",
    badge: "เริ่มต้นรายวิชา",
    badgeType: "default",
    clos: ["CLO1", "CLO6"],
    theoryHours: 2,
    labHours: 2,
    summary: "ทบทวนการเปลี่ยนผ่านจาก Procedural (วิชา Python) สู่ Object-Oriented ด้วย Modern JavaScript เป็นหลัก พร้อมแนะนำ TypeScript เป็นส่วนเสริม ทำความเข้าใจ Class, Object, การตั้งค่า Node.js/Vitest/Git และข้อตกลง AI",
    topics: [
      "กระบวนทัศน์การเขียนโปรแกรม: Procedural vs Object-Oriented",
      "วิวัฒนาการของ Modern JavaScript (Classes) และส่วนเสริม TypeScript สู่วิชา Web/Mobile",
      "การติดตั้ง Node.js, VS Code, Vitest (และ tsx สำหรับรัน TS)",
      "จริยธรรมและข้อตกลงการใช้ AI (AI Disclosure Log) ในการเรียน"
    ],
    labWorksheet: "ใบงานที่ 1 (profile.js): ติดตั้ง Node.js รันคลาส StudentProfile ด้วย node profile.js ทดสอบด้วย Vitest (profile.test.js) สร้าง Repository บน GitHub และแนบ AI Disclosure Log ฉบับแรก",
    aiPromptTask: "คัดลอกคำถามไปถาม AI แชทฟรีบนเว็บ (เช่น Gemini/ChatGPT) ให้อธิบายความแตกต่างระหว่าง Procedural Programming กับ OOP ในบริบท Modern JavaScript แล้วบันทึกและตรวจความถูกต้อง",
    jsCode: `// === Modern JavaScript ===
// บทที่ 1: ออบเจกต์พื้นฐานใน JS
const product = {
  id: "P001",
  name: "คีย์บอร์ดบลูทูธ",
  price: 990,
  getInfo: function() {
    return \`\${this.name} (\${this.price} บาท)\`;
  }
};

console.log("ข้อมูลสินค้า:", product.getInfo());`,
    tsCode: `// === TypeScript (TS) ===
// บทที่ 1: กำหนด Type สัญญาระบบให้ Object
interface ProductInfo {
  id: string;
  name: string;
  price: number;
  getInfo(): string;
}

const product: ProductInfo = {
  id: "P001",
  name: "คีย์บอร์ดบลูทูธ",
  price: 990,
  getInfo(): string {
    return \`\${this.name} (\${this.price} บาท)\`;
  }
};

console.log("ข้อมูลสินค้า:", product.getInfo());`
  },
  {
    week: 2,
    chapter: "บทที่ 2",
    title: "พื้นฐานภาษา ชนิดข้อมูล และระบบความปลอดภัยของข้อมูล (JS & TS)",
    badge: "JS & Type Safety",
    badgeType: "default",
    clos: ["CLO1", "CLO3"],
    theoryHours: 2,
    labHours: 2,
    summary: "การตรวจสอบชนิดข้อมูลขณะรัน (Runtime Validation) ใน Modern JavaScript เป็นหลัก และเปรียบเทียบกับ Static Typing ใน TypeScript พร้อมการเขียนฟังก์ชันคำนวณราคาสินค้าทางธุรกิจ",
    topics: [
      "Dynamic Types & Runtime Validation (JS) เทียบกับ Static Types (TS)",
      "ชนิดข้อมูลพื้นฐาน (string, number, boolean) และการตรวจด้วย typeof / Number.isFinite",
      "Type Inference และ Type Annotations (ส่วนเสริม TypeScript)",
      "Function Parameters, Default Parameters และ Return Values"
    ],
    labWorksheet: "ใบงานที่ 2 ส่วนที่ 1 (orderCalculator.js): พัฒนาฟังก์ชัน calculateOrderSummary คำนวณราคาสินค้า ส่วนลด และ VAT 7% พร้อมตรวจสอบชนิดข้อมูลใน JS และทดสอบด้วย orderCalculator.test.js",
    aiPromptTask: "คัดลอกฟังก์ชันคำนวณ Modern JavaScript ไปถาม AI แชทฟรีว่าหากส่ง string เข้ามาแทน number จะเกิดอะไรขึ้นและควรดักด้วย typeof/Number.isFinite อย่างไร (ต่อยอดเปรียบเทียบ TypeScript)",
    jsCode: `// === Modern JavaScript ===
function calculateTotal(price, quantity, discountRate = 0) {
  const subtotal = price * quantity;
  const discount = subtotal * (discountRate / 100);
  const vat = (subtotal - discount) * 0.07;
  return (subtotal - discount) + vat;
}

console.log("ยอดรวม:", calculateTotal(500, 2, 10)); // 963
console.log("ผลลัพธ์ถ้าลืมส่งตัวเลข:", calculateTotal("500", "2")); // อาจเกิดข้อผิดพลาดเงียบ`,
    tsCode: `// === TypeScript (TS) ===
function calculateTotal(
  price: number,
  quantity: number,
  discountRate: number = 0
): number {
  const subtotal: number = price * quantity;
  const discount: number = subtotal * (discountRate / 100);
  const vat: number = (subtotal - discount) * 0.07;
  return (subtotal - discount) + vat;
}

console.log("ยอดรวม:", calculateTotal(500, 2, 10)); // 963
// calculateTotal("500", "2"); // Editor จะขีดเส้นใต้แดงเตือนทันที!`
  },
  {
    week: 3,
    chapter: "บทที่ 2 (ต่อ)",
    title: "โครงสร้างควบคุม Data Validation & ทดสอบย่อยครั้งที่ 1",
    badge: "⚡ Quiz 1 (No AI)",
    badgeType: "quiz",
    clos: ["CLO1", "CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "การเขียนโครงสร้างควบคุม if-else, switch-case, loops, การตรวจสอบความถูกต้องของข้อมูลนำเข้า (Data Validation) และการจัดสอบย่อยครั้งที่ 1 แบบไม่ใช้ AI",
    topics: [
      "การตรวจสอบเงื่อนไขทางธุรกิจและ Type Narrowing",
      "การป้องกันค่า null / undefined (Optional Chaining & Nullish Coalescing)",
      "การเขียนคำสั่งวนซ้ำและการประมวลผลรายการสินค้า",
      "ทดสอบย่อยครั้งที่ 1: วัดความรู้พื้นฐาน Type & Logic (ปิดการใช้ AI)"
    ],
    labWorksheet: "ใบงานที่ 2 ส่วนที่ 2 (orderCalculator.js): เขียนฟังก์ชัน validateAndProcessOrder() คัดกรองข้อมูลคำสั่งซื้อที่ผิดพลาด ป้องกันยอดติดลบ และทำแบบทดสอบย่อย 1 (15 นาที)",
    aiPromptTask: "วางโค้ด calculateOrder (Modern JS) ใน AI แชทฟรี ขอให้ช่วยแนะนำ Edge Cases (ราคาติดลบ, จำนวน 0, ข้อความว่าง) แล้วนำมาเขียน Test ด้วยตนเองใน Vitest",
    jsCode: `// === Modern JavaScript ===
function validateAndProcessOrder(order) {
  if (!order || typeof order.price !== "number" || order.price <= 0) {
    return { success: false, message: "ราคาสินค้าไม่ถูกต้อง" };
  }
  if (!order.qty || order.qty <= 0) {
    return { success: false, message: "จำนวนสินค้าต้องมากกว่า 0" };
  }
  return { success: true, total: order.price * order.qty };
}`,
    tsCode: `// === TypeScript (TS) ===
interface OrderInput {
  orderId: string;
  price: number;
  qty: number;
  customerNote?: string; // Optional property
}

interface OrderResult {
  success: boolean;
  total?: number;
  message?: string;
}

function validateAndProcessOrder(order: OrderInput): OrderResult {
  if (order.price <= 0) {
    return { success: false, message: "ราคาสินค้าต้องมากกว่า 0" };
  }
  if (order.qty <= 0) {
    return { success: false, message: "จำนวนสินค้าต้องมากกว่า 0" };
  }
  return { success: true, total: order.price * order.qty };
}`
  },
  {
    week: 4,
    chapter: "บทที่ 3",
    title: "อาร์เรย์ ข้อความ และการประมวลผลข้อมูลทางธุรกิจ",
    badge: "Data Processing",
    badgeType: "default",
    clos: ["CLO1", "CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "การจัดการ Array 1D และ 2D, Higher-order Functions (map, filter, reduce), String manipulation, และการเปรียบเทียบค่าแบบ Primitive vs Reference",
    topics: [
      "การจัดการ Array ใน Modern JavaScript และ Typed Arrays ใน TS (เช่น ProductSale[])",
      "การใช้งาน map, filter, find, reduce เพื่อวิเคราะห์ยอดขาย",
      "String formatting, Template literals, และการค้นหาข้อความ",
      "ความแตกต่างระหว่าง Value Equality กับ Reference Equality"
    ],
    labWorksheet: "ใบงานที่ 3 (salesAnalytics.js): สร้างชุดข้อมูล ProductSale 8 รายการ ใช้ .filter() กรองหมวด IT ที่ยอดขายเกิน 1,000 บาท ใช้ .map() สร้างรายงาน และใช้ .reduce() คำนวณยอดรวมพร้อม VAT 7% โดยทดสอบ Immutability ใน salesAnalytics.test.js",
    aiPromptTask: "คัดลอกโค้ด for loop (Modern JS) ไปวางใน AI แชทฟรีให้แนะนำวิธีแปลงเป็น .filter(), .map(), .reduce() แล้วนำกลับมาเปรียบเทียบ Immutability และผลรันจริง",
    jsCode: `// === Modern JavaScript ===
const products = [
  { id: "A1", category: "IT", price: 1500 },
  { id: "A2", category: "Stationery", price: 50 },
  { id: "A3", category: "IT", price: 3200 }
];

// กรองเฉพาะหมวด IT และรวมราคา
const totalIT = products
  .filter(p => p.category === "IT")
  .reduce((sum, p) => sum + p.price, 0);

console.log("ยอดรวมหมวด IT:", totalIT);`,
    tsCode: `// === TypeScript (TS) ===
interface Item {
  id: string;
  category: "IT" | "Stationery" | "General"; // Literal Union Type
  price: number;
}

const products: Item[] = [
  { id: "A1", category: "IT", price: 1500 },
  { id: "A2", category: "Stationery", price: 50 },
  { id: "A3", category: "IT", price: 3200 }
];

const totalIT: number = products
  .filter((p: Item) => p.category === "IT")
  .reduce((sum: number, p: Item) => sum + p.price, 0);

console.log("ยอดรวมหมวด IT:", totalIT);`
  },
  {
    week: 5,
    chapter: "บทที่ 4",
    title: "เมธอดและการทดสอบอัตโนมัติ (Automated Unit Testing with Vitest)",
    badge: "Unit Testing (JUnit Equivalent)",
    badgeType: "default",
    clos: ["CLO1", "CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "เรียนรู้การออกแบบเมธอดอย่างง่ายผ่านตัวอย่างเครื่องคิดเลข (+, -, *, /, % MOD), แนวคิด Pure Methods, การติดตั้ง Vitest (เทียบเคียง JUnit ใน Java), การเขียน Assertions และ TDD เบื้องต้น",
    topics: [
      "การสร้างเมธอดเครื่องคิดเลข 5 ตัวดำเนินการ: add (+), subtract (-), multiply (*), divide (/), modulo (% MOD)",
      "การติดตั้งและรัน Vitest ในโปรเจกต์ Modern JavaScript เป็นหลัก และต่อยอดใน TypeScript",
      "โครงสร้างของ Test: describe, it, expect, toBe, toBeCloseTo, toThrowError",
      "การใช้ Unit Test ดักจับความผิดพลาด เช่น หารด้วย 0 (`Infinity`) และ MOD ด้วย 0 (`NaN`)"
    ],
    labWorksheet: "ใบงานที่ 4: สร้างคลาส Calculator ใน `calculator.js` (และต่อยอด TS) ที่มีเมธอด +, -, *, /, % (MOD) พร้อมป้องกันการหารด้วย 0 และเขียนชุดทดสอบ Vitest อย่างน้อย 7 เคส ให้รันผ่านทุกเคส",
    aiPromptTask: "ถาม AI แชทฟรีให้สร้างเมธอดเครื่องคิดเลข (+, -, *, /, % MOD) ด้วย Modern JS แล้วรัน Vitest ทดสอบกรณี divide(10, 0) และ modulo(10, 0) เพื่อตรวจว่า AI ดัก Error ครบหรือไม่",
    jsCode: `// === JavaScript + Vitest (calculator.test.js) ===
import { describe, it, expect } from "vitest";

class Calculator {
  add(a, b) { return a + b; }
  subtract(a, b) { return a - b; }
  multiply(a, b) { return a * b; }
  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }
  modulo(a, b) {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return a % b;
  }
}

describe("เครื่องคิดเลขอย่างง่าย (+, -, *, /, % MOD)", () => {
  const calc = new Calculator();
  it("ควรคำนวณ +, -, *, /, % (MOD) ได้ถูกต้อง", () => {
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.subtract(10, 4)).toBe(6);
    expect(calc.multiply(6, 7)).toBe(42);
    expect(calc.divide(20, 4)).toBe(5);
    expect(calc.modulo(10, 3)).toBe(1);
  });
  it("กรณีหารหรือ MOD ด้วย 0 ต้องโยน Error", () => {
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
    expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");
  });
});`,
    tsCode: `// === TypeScript + Vitest (calculator.test.ts) ===
import { describe, it, expect } from "vitest";

export class Calculator {
  public add(a: number, b: number): number { return a + b; }
  public subtract(a: number, b: number): number { return a - b; }
  public multiply(a: number, b: number): number { return a * b; }
  public divide(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }
  public modulo(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return a % b;
  }
}

describe("เครื่องคิดเลขอย่างง่าย (TypeScript)", () => {
  const calc = new Calculator();
  it("ควรคำนวณ +, -, *, /, % (MOD) ได้ถูกต้อง", () => {
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.modulo(10, 3)).toBe(1);
  });
  it("กรณีหารหรือ MOD ด้วย 0 ต้องโยน Error", () => {
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
    expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");
  });
});`
  },
  {
    week: 6,
    chapter: "บทที่ 5",
    title: "คลาสและวัตถุ (Classes, Objects & UML Class Diagram)",
    badge: "OOP Core",
    badgeType: "default",
    clos: ["CLO1", "CLO2", "CLO3"],
    theoryHours: 2,
    labHours: 2,
    summary: "ก้าวเข้าสู่ OOP อย่างเป็นทางการ: การสร้าง Class, Constructor, Instance Properties/Methods, สมาชิกแบบ Static, และการแปลงโจทย์ธุรกิจเป็น UML Class Diagram",
    topics: [
      "แม่พิมพ์ (Class) และการ instantiate สร้างวัตถุจริง (Object)",
      "หน้าที่ของ Constructor และการใช้คีย์เวิร์ด this",
      "ความแตกต่างระหว่าง Instance Member กับ Static Member (Utility Methods)",
      "การอ่านและเขียนสัญลักษณ์ UML Class Diagram เบื้องต้น"
    ],
    labWorksheet: "ใบงานที่ 5 ส่วนที่ 1 (calculator.js): ต่อยอดเครื่องคิดเลขจากใบงานที่ 4 วาด Class Diagram ของคลาส Calculator แล้วแปลงเป็นโค้ด Modern JavaScript พร้อม constructor, เมธอด +, -, *, /, % (MOD) และ static นับจำนวนเครื่อง",
    aiPromptTask: "พิมพ์คำอธิบายโจทย์ร้านกาแฟใน AI แชทฟรี ให้เสนอ Class Diagram แบบ Mermaid.js สำหรับนำไปเขียนเป็นคลาส Modern JavaScript แล้วตรวจทานความถูกต้องด้วยตนเอง",
    jsCode: `// === Modern JavaScript ===
class CoffeeCup {
  static totalCupsSold = 0; // สมาชิกแบบ Static

  constructor(name, size, basePrice) {
    this.name = name;
    this.size = size; // S, M, L
    this.basePrice = basePrice;
    CoffeeCup.totalCupsSold += 1;
  }

  getPrice() {
    const multiplier = this.size === "L" ? 1.5 : (this.size === "M" ? 1.2 : 1.0);
    return this.basePrice * multiplier;
  }
}

const order1 = new CoffeeCup("ลาเต้", "L", 60);
console.log(order1.getPrice()); // 90
console.log("ยอดแก้วสะสม:", CoffeeCup.totalCupsSold);`,
    tsCode: `// === TypeScript (TS) ===
type CupSize = "S" | "M" | "L";

class CoffeeCup {
  public static totalCupsSold: number = 0; // สมาชิกแบบ Static

  public name: string;
  public size: CupSize;
  public basePrice: number;

  constructor(name: string, size: CupSize, basePrice: number) {
    this.name = name;
    this.size = size;
    this.basePrice = basePrice;
    CoffeeCup.totalCupsSold += 1;
  }

  public getPrice(): number {
    const multiplier: number = this.size === "L" ? 1.5 : (this.size === "M" ? 1.2 : 1.0);
    return this.basePrice * multiplier;
  }
}

const order1 = new CoffeeCup("ลาเต้", "L", 60);
console.log(order1.getPrice()); // 90
console.log("ยอดแก้วสะสม:", CoffeeCup.totalCupsSold);`
  },
  {
    week: 7,
    chapter: "บทที่ 5 (ต่อ)",
    title: "การห่อหุ้มข้อมูล (Encapsulation), ส่งร่างโครงงาน 1 & ทดสอบย่อยครั้งที่ 2",
    badge: "🚀 Project Draft 1 | ⚡ Quiz 2",
    badgeType: "project",
    clos: ["CLO2", "CLO3", "CLO5", "CLO6"],
    theoryHours: 2,
    labHours: 2,
    summary: "หัวใจเสาหลักที่ 1 ของ OOP: การห่อหุ้มข้อมูล (Encapsulation) ด้วย Private Fields (#) ใน JS และ Access Modifiers ใน TS, Getters/Setters, การนำเสนอแบบร่างโครงงานครั้งที่ 1 และ Quiz 2",
    topics: [
      "แนวคิด Information Hiding และ Data Integrity",
      "การห่อหุ้มข้อมูลใน JS (#private field) และ Access Modifiers ใน TS (public, private, protected, readonly)",
      "การเขียน Getter และ Setter เพื่อตรวจสอบข้อมูลก่อนบันทึก",
      "ส่งแบบร่างโครงงานครั้งที่ 1 (Problem Domain & Initial Class Diagram)",
      "ทดสอบย่อยครั้งที่ 2: การออกแบบคลาสและการห่อหุ้มข้อมูล (ห้ามใช้ AI)"
    ],
    labWorksheet: "ใบงานที่ 5 ส่วนที่ 2 (calculator.js): เก็บผลลัพธ์ล่าสุดใน #result แบบ Private ป้องกันการแก้ไขโดยตรง เขียน Getter/Setter ตรวจสอบข้อมูล ทดสอบด้วย calculator.test.js (7 เคส) และส่งโครงงานร่าง 1",
    aiPromptTask: "คัดลอกคลาส Modern JS ไปถาม AI แชทฟรีว่ามีช่องโหว่ด้าน Data Integrity ตรงไหน (เช่น ตัวแปรใดยังถูกแก้จากภายนอกได้แทนการใช้ #private field)",
    jsCode: `// === Modern JavaScript (ES2022) ===
class UserProfile {
  #passwordHash; // private field ใน JS

  constructor(username, email, password) {
    this.username = username;
    this.email = email;
    this.#setPassword(password);
  }

  #setPassword(rawPassword) {
    if (rawPassword.length < 6) throw new Error("รหัสผ่านสั้นเกินไป");
    this.#passwordHash = "hash_" + rawPassword; // จำลองการ hash
  }

  verifyPassword(inputPassword) {
    return this.#passwordHash === "hash_" + inputPassword;
  }
}`,
    tsCode: `// === TypeScript (TS) ===
class UserProfile {
  public readonly username: string; // ห้ามแก้ไข username หลังสร้าง
  public email: string;
  private passwordHash: string;      // เข้าถึงได้เฉพาะภายในคลาสนี้เท่านั้น

  constructor(username: string, email: string, password: string) {
    this.username = username;
    this.email = email;
    this.passwordHash = "";
    this.setPassword(password);
  }

  private setPassword(rawPassword: string): void {
    if (rawPassword.length < 6) throw new Error("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
    this.passwordHash = "hash_" + rawPassword;
  }

  public verifyPassword(inputPassword: string): boolean {
    return this.passwordHash === "hash_" + inputPassword;
  }
}`
  },
  {
    week: 8,
    chapter: "สอบกลางภาค",
    title: "🎯 การสอบกลางภาค (Midterm Exam - 20%)",
    badge: "🎯 สอบกลางภาค (20%)",
    badgeType: "exam",
    clos: ["CLO1", "CLO2", "CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "การสอบปฏิบัติการรายบุคคลในห้องแล็บคอมพิวเตอร์ FMS504 ครอบคลุมเนื้อหาบทที่ 1–5 ไม่อนุญาตให้ใช้ AI หรืออินเทอร์เน็ต เพื่อยืนยันความรู้ความเข้าใจจริง",
    topics: [
      "สอบข้อเขียน/ปฏิบัติการในห้องแล็บ FMS504 (2 ชั่วโมง)",
      "วิเคราะห์โจทย์ธุรกิจ ออกแบบ Class Diagram",
      "เขียนโปรแกรมด้วย Modern JavaScript หรือ TypeScript บังคับใช้ Encapsulation และ Methods",
      "เขียน Unit Test ด้วย Vitest ให้ผ่านตามข้อกำหนดที่กำหนดให้"
    ],
    labWorksheet: "ข้อสอบกลางภาค: พัฒนาระบบคำนวณและประมวลผลคำสั่งซื้อสินค้าตาม Spec ที่กำหนด พร้อม Unit Test ตรวจสอบ 4 เคส",
    aiPromptTask: "ไม่อนุญาตให้ใช้เครื่องมือ AI ในช่วงการสอบกลางภาค",
    jsCode: `// === แนวข้อสอบกลางภาค (Modern JavaScript) ===
class OrderItem {
  #price;
  #qty;
  constructor(name, price, qty) {
    if (price <= 0 || qty <= 0) throw new Error("ข้อมูลราคาหรือจำนวนไม่ถูกต้อง");
    this.name = name;
    this.#price = price;
    this.#qty = qty;
  }
  getSubtotal() {
    return this.#price * this.#qty;
  }
}
console.log(new OrderItem("เมาส์ไร้สาย", 450, 2).getSubtotal()); // 900`,
    tsCode: `// === ข้อสอบประเมิน Type Safety, Encapsulation, และ Unit Test ===
// นักศึกษาพัฒนาคลาสตาม UML Diagram ที่ระบุในข้อสอบ`
  },
  {
    week: 9,
    chapter: "บทที่ 6",
    title: "ความสัมพันธ์ระหว่างคลาสและการสืบทอด (Inheritance & Association)",
    badge: "Inheritance",
    badgeType: "default",
    clos: ["CLO2", "CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "เสาหลักที่ 2 ของ OOP: ต่อยอดเครื่องคิดเลขจากบทที่ 5 เป็นครอบครัวด้วยการสืบทอด (Inheritance), คำสั่ง extends และ super, Method Overriding และความสัมพันธ์แบบ is-a vs has-a",
    topics: [
      "ความสัมพันธ์แบบ 'is-a' (Inheritance): Calculator สู่ ScientificCalculator และ MoneyCalculator",
      "การเรียก Constructor คลาสแม่ด้วย super() และการเขียนทับเมธอด (Overriding)",
      "ความสัมพันธ์แบบ 'has-a' (Composition) เช่น Calculator มี CalculationHistory",
      "การอ่านและวาด UML หลายคลาสด้วยลูกศรสืบทอด และหลัก Composition over Inheritance"
    ],
    labWorksheet: "ใบงานที่ 6 (calculator.js): ใช้ Calculator จากใบงานที่ 5 เป็นคลาสแม่ สร้างคลาสลูก ScientificCalculator และ MoneyCalculator ด้วย extends และ super() เขียนทับ describe() วาด UML ครอบครัวเครื่องคิดเลข และทดสอบด้วย calculator.test.js (7 เคส)",
    aiPromptTask: "ถาม AI แชทฟรีให้อธิบายความแตกต่างระหว่าง is-a (Inheritance) กับ has-a (Composition) ใน Modern JavaScript โดยยกตัวอย่างเครื่องคิดเลข แล้วตรวจเองว่าตัวอย่างที่ AI ให้มาถูกแบบหรือไม่",
    jsCode: `// === Modern JavaScript ===
class Calculator {
  constructor(ownerName) {
    this.ownerName = ownerName;
  }

  add(a, b) { return a + b; }
  describe() { return \`เครื่องคิดเลขของ \${this.ownerName}\`; }
}

class MoneyCalculator extends Calculator {
  constructor(ownerName, vatRate) {
    super(ownerName); // เรียก constructor ของแม่ก่อนใช้ this
    this.vatRate = vatRate;
  }

  addVat(price) { return price + price * (this.vatRate / 100); }
  describe() { return \`\${super.describe()} (คิดเงิน VAT \${this.vatRate}%)\`; }
}

const money = new MoneyCalculator("มานี", 10);
console.log(money.describe());
console.log(money.add(10, 5)); // 15 (ได้มาจากแม่)
console.log(money.addVat(200)); // 220 (ของลูกเอง)`,
    tsCode: `// === TypeScript (TS) ===
class Calculator {
  public ownerName: string;

  constructor(ownerName: string) {
    this.ownerName = ownerName;
  }

  public add(a: number, b: number): number { return a + b; }
  public describe(): string { return \`เครื่องคิดเลขของ \${this.ownerName}\`; }
}

class MoneyCalculator extends Calculator {
  public vatRate: number;

  constructor(ownerName: string, vatRate: number) {
    super(ownerName); // เรียก constructor ของแม่ก่อนใช้ this
    this.vatRate = vatRate;
  }

  public addVat(price: number): number { return price + price * (this.vatRate / 100); }
  public override describe(): string { return \`\${super.describe()} (คิดเงิน VAT \${this.vatRate}%)\`; }
}

const money = new MoneyCalculator("มานี", 10);
console.log(money.describe());
console.log(money.add(10, 5)); // 15 (ได้มาจากแม่)
console.log(money.addVat(200)); // 220 (ของลูกเอง)`
  },
  {
    week: 10,
    chapter: "บทที่ 7",
    title: "การพ้องรูปและคลาสนามธรรม (Polymorphism & Abstract Classes)",
    badge: "Polymorphism",
    badgeType: "default",
    clos: ["CLO1", "CLO2", "CLO3"],
    theoryHours: 2,
    labHours: 2,
    summary: "เสาหลักที่ 3 ของ OOP: การพ้องรูป (Polymorphism) และ Method Overriding ใน Modern JavaScript พร้อมเรียนรู้คีย์เวิร์ด override และ Abstract Class ใน TypeScript เป็นส่วนเสริม",
    topics: [
      "แนวคิด Polymorphism: อินเทอร์เฟซเดียว มีหลายพฤติกรรม",
      "Method Overriding ใน Modern JavaScript และคีย์เวิร์ด override ใน TypeScript",
      "การจำลอง Abstract Method (JS) และ Abstract Class (TS)",
      "Dynamic Dispatch: การเรียกเมธอดผ่านออบเจกต์หลายชนิดในคอลเลกชันเดียว"
    ],
    labWorksheet: "ใบงานที่ 7 ส่วนที่ 1 (PaymentGateway.js): สร้างคลาสฐาน PaymentGateway และคลาสลูก PromptPayPayment, CreditCardPayment, TrueMoneyPayment ที่คำนวณค่าธรรมเนียมและชำระเงินต่างกัน",
    aiPromptTask: "คัดลอกโค้ด Polymorphism (Modern JS) ไปถาม AI แชทฟรีให้ช่วยตรวจหลัก OOP และการ Override เมธอด (ต่อยอดถามข้อควรระวังเมื่อใช้ TypeScript)",
    jsCode: `// === Modern JavaScript ===
class NotificationSender {
  send(message) {
    throw new Error("ต้อง override เมธอด send()");
  }
}

class EmailSender extends NotificationSender {
  send(message) {
    console.log(\`ส่ง Email: \${message}\`);
  }
}

class LineSender extends NotificationSender {
  send(message) {
    console.log(\`ส่ง Line Notify: \${message}\`);
  }
}

const senders = [new EmailSender(), new LineSender()];
senders.forEach(s => s.send("ยินดีต้อนรับ!"));`,
    tsCode: `// === TypeScript (TS) ===
abstract class NotificationSender {
  // เมธอด Abstract: บังคับคลาสลูกต้อง implement
  abstract send(message: string): void;

  public logTimestamp(): void {
    console.log(\`บันทึกเวลา: \${new Date().toISOString()}\`);
  }
}

class EmailSender extends NotificationSender {
  public override send(message: string): void {
    console.log(\`ส่ง Email: \${message}\`);
  }
}

class LineSender extends NotificationSender {
  public override send(message: string): void {
    console.log(\`ส่ง Line Notify: \${message}\`);
  }
}

const senders: NotificationSender[] = [new EmailSender(), new LineSender()];
senders.forEach(s => {
  s.logTimestamp();
  s.send("ยินดีต้อนรับสู่ระบบ!");
});`
  },
  {
    week: 11,
    chapter: "บทที่ 7 (ต่อ)",
    title: "อินเทอร์เฟซและสัญญาระบบ (Interfaces, Contracts & Decoupling)",
    badge: "Abstraction & Interface",
    badgeType: "default",
    clos: ["CLO2", "CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "เสาหลักที่ 4 ของ OOP: Abstraction ผ่าน Duck Typing & Contract Pattern ใน JS และ TypeScript Interfaces (implements), การลดการผูกมัด (Loose Coupling) ปูพื้นฐานสู่ Web/Mobile",
    topics: [
      "ความแตกต่างระหว่าง Class, Duck Typing Contract (JS) และ Abstract Class / Interface (TS)",
      "การใช้ contract ร่วมกันและ implements ใน TypeScript",
      "Dependency Inversion เบื้องต้น: ขึ้นกับ Abstraction ไม่ขึ้นกับ Concrete Class",
      "การนำ Contract/Interface ไปใช้กำหนด Data Models และ API Response สู่ Web/Mobile"
    ],
    labWorksheet: "ใบงานที่ 7 ส่วนที่ 2 (PaymentGateway.js): พัฒนา CheckoutManager รับช่องทางชำระเงินแบบ Loose Coupling และทดสอบด้วย PaymentGateway.test.js (4 เคส)",
    aiPromptTask: "พิมพ์ข้อกำหนดระบบคลังสินค้าใน AI แชทฟรีให้ช่วยออกแบบ Contract เมธอดสำหรับ Duck Typing ใน Modern JavaScript และต่อยอดเทียบกับ Interface ใน TypeScript",
    jsCode: `// === Modern JavaScript ===
// JS ไม่มี interface จึงต้องอาศัย Duck Typing
class DatabaseService {
  constructor(logger) {
    this.logger = logger; // คาดหวังว่า logger จะมีเมธอด .log()
  }
  saveData(data) {
    this.logger.log("กำลังบันทึกข้อมูล...");
  }
}`,
    tsCode: `// === TypeScript (TS) ===
interface ILogger {
  log(message: string): void;
  error(message: string): void;
}

class ConsoleLogger implements ILogger {
  public log(msg: string): void { console.log(\`[INFO] \${msg}\`); }
  public error(msg: string): void { console.error(\`[ERR] \${msg}\`); }
}

class DatabaseService {
  // ผูกกับ Interface ILogger แทนที่จะผูกกับคลาสใดคลาสหนึ่งโดยเฉพาะ (Decoupling)
  constructor(private logger: ILogger) {}

  public saveData(data: any): void {
    this.logger.log("กำลังบันทึกข้อมูล...");
  }
}`
  },
  {
    week: 12,
    chapter: "บทที่ 8",
    title: "การจัดการกลุ่มข้อมูล เจเนริกส์ & ทดสอบย่อยครั้งที่ 3",
    badge: "⚡ Quiz 3 (No AI)",
    badgeType: "quiz",
    clos: ["CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "การจัดเก็บและค้นหาข้อมูลด้วย Collections (Map, Set) ใน Modern JavaScript, แนวคิด Repository สำหรับจัดการ Entity และส่วนเสริม Generics `<T>` ใน TypeScript พร้อมทดสอบย่อยครั้งที่ 3",
    topics: [
      "Collections ยุคใหม่: Map (Key-Value) และ Set (ข้อมูลไม่ซ้ำ) ใน JS/TS",
      "การสร้าง Reusable Repository ใน JS และ Generic Functions/Classes `<T>` ใน TS",
      "การสร้าง InMemoryRepository สำหรับจัดการข้อมูล Entity ใดๆ ก็ได้",
      "ทดสอบย่อยครั้งที่ 3: Inheritance, Polymorphism และ Contract/Interface (ห้ามใช้ AI)"
    ],
    labWorksheet: "ใบงานที่ 8 ส่วนที่ 1 (GenericRepository.js): สร้างคลาส InMemoryRepository ด้วย Map (#items) รองรับ add, getById, getAll, delete(id) และทำ Quiz 3",
    aiPromptTask: "ถาม AI แชทฟรีให้อธิบายการใช้ Map/Set ใน Modern JavaScript และแนวคิด Generics <T> (ส่วนต่อยอด TS) โดยเปรียบเทียบกับกล่องพัสดุที่ระบุประเภทของข้างในได้",
    jsCode: `// === Modern JavaScript ===
class DataStore {
  constructor() {
    this.items = new Map();
  }
  add(id, item) {
    this.items.set(id, item);
  }
  get(id) {
    return this.items.get(id);
  }
}`,
    tsCode: `// === TypeScript (TS) ===
interface Identifiable {
  id: string;
}

// Generic Class ที่จำกัดว่า T ต้องมี property id
class DataStore<T extends Identifiable> {
  private items: Map<string, T> = new Map();

  public add(item: T): void {
    this.items.set(item.id, item);
  }

  public get(id: string): T | undefined {
    return this.items.get(id);
  }

  public getAll(): T[] {
    return Array.from(this.items.values());
  }
}`
  },
  {
    week: 13,
    chapter: "บทที่ 8 (ต่อ)",
    title: "ข้อยกเว้น การปรับปรุงโค้ด & ส่งความก้าวหน้าโครงงานครั้งที่ 2",
    badge: "🚀 Project Progress 2",
    badgeType: "project",
    clos: ["CLO3", "CLO4", "CLO5"],
    theoryHours: 2,
    labHours: 2,
    summary: "การจัดการ Error ทางธุรกิจด้วย Custom Exception Classes, try-catch-finally, หลักการ Code Refactoring เพื่อความสะอาด และส่งความก้าวหน้าโครงงานครั้งที่ 2",
    topics: [
      "Custom Error Classes (extends Error) สำหรับธุรกิจ",
      "โครงสร้าง try-catch-finally และการคืนผลลัพธ์แบบ Result Pattern",
      "เทคนิค Code Refactoring: Clean Code, DRY (Don't Repeat Yourself)",
      "ส่งความก้าวหน้าโครงงานครั้งที่ 2 (Core Classes + Unit Tests เสร็จสมบูรณ์)"
    ],
    labWorksheet: "ใบงานที่ 8 ส่วนที่ 2 (GenericRepository.js): สร้าง Custom Error Classes (ItemNotFoundError, DuplicateItemError) และเขียน Unit Test ดักจับใน GenericRepository.test.js (5 เคส) พร้อมส่งความก้าวหน้า 2",
    aiPromptTask: "คัดลอกฟังก์ชัน Modern JavaScript ที่มี if-else ซ้อนกันหลายชั้นไปถาม AI แชทฟรีให้ช่วยแนะนำการ Refactor ตามหลัก Clean Code แล้วรัน Vitest ตรวจว่าผลลัพธ์เหมือนเดิม",
    jsCode: `// === Modern JavaScript ===
class InsufficientFundsError extends Error {
  constructor(message, currentBalance, requestedAmount) {
    super(message);
    this.name = "InsufficientFundsError";
    this.currentBalance = currentBalance;
    this.requestedAmount = requestedAmount;
  }
}`,
    tsCode: `// === TypeScript (TS) ===
export class InsufficientFundsError extends Error {
  public readonly currentBalance: number;
  public readonly requestedAmount: number;

  constructor(currentBalance: number, requestedAmount: number) {
    super(\`ยอดเงินไม่พอ: มีอยู่ \${currentBalance} แต่ต้องการถอน \${requestedAmount}\`);
    this.name = "InsufficientFundsError";
    this.currentBalance = currentBalance;
    this.requestedAmount = requestedAmount;
    Object.setPrototypeOf(this, InsufficientFundsError.prototype);
  }
}`
  },
  {
    week: 14,
    chapter: "บทที่ 9",
    title: "สถาปัตยกรรม OOP สู่การเชื่อมต่อ Web UI และ API",
    badge: "Bridge to Web/Mobile",
    badgeType: "default",
    clos: ["CLO2", "CLO3", "CLO4"],
    theoryHours: 2,
    labHours: 2,
    summary: "นำ Class และ Interface ที่ออกแบบไว้มาเชื่อมโยงกับ User Interface และ Service API (จำลอง Hono / Express API) เชื่อมความรู้ตรงสู่วิชา Web App และ React Native",
    topics: [
      "การแยก Model, Service และ UI ออกจากกัน (Separation of Concerns)",
      "การนำ Class Model ไปใช้ใน Web Frontend (DOM / React Component)",
      "การจำลอง Service Layer สำหรับสร้าง API Endpoint แบบเบื้องต้น",
      "เตรียมพร้อมข้อมูลและสถาปัตยกรรมเพื่อเชื่อมต่อกับ Database (Supabase)"
    ],
    labWorksheet: "ใบงานที่ 9 (posService.js): สร้าง Service Class PosService (#cart, addItem, removeItem, getCartItems, calculateTotal, clearCart) เชื่อมต่อหน้าเว็บ index.html/app.js และทดสอบ posService.test.js (4 เคส)",
    aiPromptTask: "ถาม AI แชทฟรีในเบราว์เซอร์ให้แนะนำวิธีเขียน Service Class (Modern JS) เชื่อมต่อระหว่าง DOM/UI กับ DataStore โดยไม่ผูกมัดสูตรคำนวณไว้ในไฟล์ HTML",
    jsCode: `// === Modern JavaScript ===
// Service Layer ที่เรียกใช้ Model
class CartService {
  constructor(cart) {
    this.cart = cart;
  }
  checkout() {
    const total = this.cart.calculateTotal();
    console.log(\`ชำระเงินเรียบร้อย: \${total} บาท\`);
    return { success: true, total };
  }
}`,
    tsCode: `// === TypeScript (TS) ===
// สะพานเชื่อมสู่ React / Hono: Service Model ชัดเจน
export interface ICartService {
  checkout(): { success: boolean; total: number };
}

export class CartService implements ICartService {
  constructor(private cart: ShoppingCart) {}

  public checkout(): { success: boolean; total: number } {
    const total: number = this.cart.calculateTotal();
    console.log(\`ชำระเงินเรียบร้อย: \${total} บาท\`);
    return { success: true, total };
  }
}`
  },
  {
    week: 15,
    chapter: "บทที่ 10",
    title: "การบูรณาการระบบ การตรวจโค้ด และส่งมอบโครงงาน",
    badge: "🚀 Final Project Showcase",
    badgeType: "project",
    clos: ["CLO2", "CLO3", "CLO4", "CLO5", "CLO6"],
    theoryHours: 2,
    labHours: 2,
    summary: "บูรณาการส่วนประกอบทั้งหมดของโครงงาน ดำเนินการ Peer Code Review ทดสอบระบบด้วย Automated Test Suite ส่งคู่มือการใช้งาน บันทึกการใช้ AI (AI Disclosure Log) และนำเสนอผลงาน",
    topics: [
      "การจัดระเบียบโครงสร้างโปรเจกต์ (Clean Project Architecture)",
      "Peer Code Review: การตรวจทานโค้ดของเพื่อนร่วมห้องเพื่อแลกเปลี่ยนแนวคิด",
      "การตรวจสอบ Test Coverage และความถูกต้องของระบบ",
      "การนำเสนอโครงงาน การส่งมอบ Repository และแบบบันทึก AI Disclosure Log"
    ],
    labWorksheet: "ใบงานที่ 10 (integrationCheck.js): จัดทำคู่มือ README.md สร้างฟังก์ชัน runPreDeliveryAudit ตรวจสอบความพร้อมโครงงาน ทำ Peer Review และส่ง AI Disclosure Log ฉบับสมบูรณ์",
    aiPromptTask: "คัดลอกโครงสร้างไฟล์ .js และคำสั่งรันไปให้ AI แชทฟรีช่วยร่าง Release Note และคู่มือติดตั้ง จากนั้นทดลองรันตามจริงทุกบรรทัดก่อนเผยแพร่บน GitHub",
    jsCode: `// === Modern JavaScript ===
// integrationCheck.js: ตรวจสอบความพร้อมก่อนส่งมอบ
export function runPreDeliveryAudit(project) {
  const issues = [];
  if (!project.hasReadme) issues.push("ขาดไฟล์ README.md");
  if (!project.hasAiLog) issues.push("ขาด AI Disclosure Log");
  if (!project.allTestsPassed) issues.push("ชุดทดสอบ Vitest ยังไม่ผ่านทั้งหมด");
  return { ready: issues.length === 0, issues };
}

console.log(runPreDeliveryAudit({ hasReadme: true, hasAiLog: true, allTestsPassed: true }));`,
    tsCode: `// === TypeScript (TS) ===
export interface ProjectAuditInput {
  hasReadme: boolean;
  hasAiLog: boolean;
  allTestsPassed: boolean;
}

export function runPreDeliveryAudit(project: ProjectAuditInput): { ready: boolean; issues: string[] } {
  const issues: string[] = [];
  if (!project.hasReadme) issues.push("ขาดไฟล์ README.md");
  if (!project.hasAiLog) issues.push("ขาด AI Disclosure Log");
  if (!project.allTestsPassed) issues.push("ชุดทดสอบ Vitest ยังไม่ผ่านทั้งหมด");
  return { ready: issues.length === 0, issues };
}`
  }
];
