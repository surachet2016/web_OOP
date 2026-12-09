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
    title: "แนวคิด OOP ยุคใหม่ และการตั้งค่าสภาพแวดล้อม Node.js/TS",
    badge: "เริ่มต้นรายวิชา",
    badgeType: "default",
    clos: ["CLO1", "CLO6"],
    theoryHours: 2,
    labHours: 2,
    summary: "ทบทวนการเปลี่ยนผ่านจาก Procedural (วิชา Python) สู่ Object-Oriented ทำความเข้าใจ Class, Object, Instance และการติดตั้ง Node.js, tsx, Git และข้อตกลงการใช้ AI อย่างมีจริยธรรม",
    topics: [
      "กระบวนทัศน์การเขียนโปรแกรม: Procedural vs Object Oriented",
      "วิวัฒนาการจาก JS สู่ TypeScript และภาพรวมสู่วิชา Web/Mobile",
      "การติดตั้ง Node.js, VS Code, tsx (รัน TS โดยตรงไม่ต้องคอมไพล์มือ)",
      "จริยธรรมและข้อตกลงการใช้ AI (AI Disclosure Log) ในการเรียน"
    ],
    labWorksheet: "ใบงานที่ 1: ติดตั้งสภาพแวดล้อม รันโปรแกรมแรกด้วย tsx สร้าง repository บน GitHub และทดลองเขียน AI Disclosure บันทึกแรก",
    aiPromptTask: "ให้ AI อธิบายความแตกต่างระหว่าง Procedural Programming กับ OOP โดยยกตัวอย่างระบบร้านค้า จากนั้นบันทึกคำตอบและตรวจสอบความถูกต้อง",
    jsCode: `// === JavaScript (ES6) ===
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
    title: "พื้นฐานภาษา ชนิดข้อมูล และระบบ Type Safety",
    badge: "Type System",
    badgeType: "default",
    clos: ["CLO1", "CLO3"],
    theoryHours: 2,
    labHours: 2,
    summary: "เปรียบเทียบ Dynamic Typing ใน JS กับ Static Typing ใน TS, Primitive Types, Union Types, Functions และการคำนวณราคาสินค้าทางธุรกิจ",
    topics: [
      "Dynamic Types (JS) vs Static Types (TS)",
      "Primitive Types: string, number, boolean, any vs unknown",
      "Type Inference และ Type Annotations",
      "Function Parameters and Return Types"
    ],
    labWorksheet: "ใบงานที่ 2 ส่วนที่ 1: พัฒนาระบบคำนวณราคาสินค้า โปรโมชันส่วนลด และภาษีมูลค่าเพิ่ม (VAT 7%) ด้วยฟังก์ชันที่มี Type กำกับรัดกุม",
    aiPromptTask: "ส่งฟังก์ชันคำนวณที่เขียนใน JS ให้ AI วิเคราะห์ว่าหากผู้ใช้ส่ง string เข้ามาแทน number จะเกิดผลอย่างไร และขอให้ AI แปลงเป็น TypeScript ที่ปลอดภัย",
    jsCode: `// === JavaScript (ES6) ===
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
    labWorksheet: "ใบงานที่ 2 ส่วนที่ 2: เขียนโปรแกรมคัดกรองข้อมูลคำสั่งซื้อที่ผิดพลาด ป้องกันยอดติดลบ และทำแบบทดสอบย่อย 1 (15 นาที)",
    aiPromptTask: "ให้ AI ช่วยสร้างชุดข้อมูลทดสอบ (Edge Cases) เช่น ราคาสินค้าเป็นลบ, จำนวนศูนย์, ข้อความว่างเปล่า เพื่อนำมาใช้ทดสอบโค้ด",
    jsCode: `// === JavaScript (ES6) ===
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
      "Typed Arrays ใน TypeScript (เช่น string[], number[], Product[])",
      "การใช้งาน map, filter, find, reduce เพื่อวิเคราะห์ยอดขาย",
      "String formatting, Template literals, และการค้นหาข้อความ",
      "ความแตกต่างระหว่าง Value Equality กับ Reference Equality"
    ],
    labWorksheet: "ใบงานที่ 3: สร้างชุดข้อมูลสินค้า 8 รายการ ใช้ .filter() กรองสินค้าหมวด IT ที่ยอดขายเกิน 1,000 บาท ใช้ .map() สร้างรายงาน และใช้ .reduce() คำนวณยอดรวมพร้อม VAT 7% โดยคงหลัก Immutability",
    aiPromptTask: "ส่งโค้ดการคำนวณยอดขายด้วย for loop ธรรมดา ให้ AI แนะนำวิธีเขียนใหม่ด้วย modern functional methods (.filter, .reduce) แล้วเปรียบเทียบผล",
    jsCode: `// === JavaScript (ES6) ===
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
      "การติดตั้งและรัน Vitest ในโปรเจกต์ JavaScript (ES6+) เป็นหลัก และต่อยอดใน TypeScript",
      "โครงสร้างของ Test: describe, it, expect, toBe, toBeCloseTo, toThrowError",
      "การใช้ Unit Test ดักจับความผิดพลาด เช่น หารด้วย 0 (`Infinity`) และ MOD ด้วย 0 (`NaN`)"
    ],
    labWorksheet: "ใบงานที่ 4: สร้างคลาส Calculator ใน `calculator.js` (และต่อยอด TS) ที่มีเมธอด +, -, *, /, % (MOD) พร้อมป้องกันการหารด้วย 0 และเขียนชุดทดสอบ Vitest อย่างน้อย 7 เคส ให้รันผ่านทุกเคส",
    aiPromptTask: "ให้ AI สร้างเมธอดเครื่องคิดเลข (+, -, *, /, % MOD) แล้วรัน Vitest ทดสอบกรณี divide(10, 0) และ modulo(10, 0) เพื่อตรวจดูว่า AI ดัก Error ครบหรือไม่",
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
    labWorksheet: "ใบงานที่ 5 ส่วนที่ 1: วาด Class Diagram ระบบจัดการสินค้า (Product) และแปลงเป็นคลาสใน TypeScript พร้อมสร้าง Instance ทดสอบ 3 ชิ้น",
    aiPromptTask: "ให้ AI อ่านคำอธิบายโจทย์ร้านกาแฟ แล้วเสนอ Class Diagram ในรูปแบบ Mermaid.js จากนั้นนักศึกษาตรวจทานและปรับปรุงให้ตรงกับเงื่อนไข",
    jsCode: `// === JavaScript (ES6) ===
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
    summary: "หัวใจเสาหลักที่ 1 ของ OOP: การห่อหุ้มข้อมูล (Encapsulation), Access Modifiers (private, protected, public, readonly), Getters/Setters, การนำเสนอแบบร่างโครงงานครั้งที่ 1 และ Quiz 2",
    topics: [
      "แนวคิด Information Hiding และ Data Integrity",
      "Access Modifiers: public, private, protected, readonly",
      "การเขียน Getter และ Setter เพื่อตรวจสอบข้อมูลก่อนบันทึก",
      "ส่งแบบร่างโครงงานครั้งที่ 1 (Problem Domain & Initial Class Diagram)",
      "ทดสอบย่อยครั้งที่ 2: การออกแบบคลาสและการห่อหุ้มข้อมูล (ห้ามใช้ AI)"
    ],
    labWorksheet: "ใบงานที่ 5 ส่วนที่ 2: ปรับปรุงคลาสให้ข้อมูลสำคัญทั้งหมดเป็น private และเขียน Setter ตรวจสอบความถูกต้อง พร้อมส่งโครงงานร่าง 1",
    aiPromptTask: "ให้ AI ช่วยวิเคราะห์ว่า Class ของเรามีช่องโหว่ด้าน Data Integrity ตรงไหนบ้าง (เช่น ตัวแปรใดยังถูกแก้ไขจากภายนอกได้โดยตรง)",
    jsCode: `// === JavaScript (ES6 / ES2022) ===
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
      "เขียนโปรแกรมด้วย TypeScript/JS บังคับใช้ Encapsulation และ Methods",
      "เขียน Unit Test ด้วย Vitest ให้ผ่านตามข้อกำหนดที่กำหนดให้"
    ],
    labWorksheet: "ข้อสอบกลางภาค: พัฒนาระบบคำนวณและประมวลผลคำสั่งซื้อสินค้าตาม Spec ที่กำหนด พร้อม Unit Test ตรวจสอบ 4 เคส",
    aiPromptTask: "ไม่อนุญาตให้ใช้เครื่องมือ AI ในช่วงการสอบกลางภาค",
    jsCode: `// === ข้อสอบเน้นการเขียนฟังก์ชันและคลาสด้วยตนเอง ===
// ทดสอบความเข้าใจเรื่อง Scope, Reference และการจัดการข้อมูล`,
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
    summary: "เสาหลักที่ 2 ของ OOP: การสืบทอดคุณสมบัติ (Inheritance), คำสั่ง extends และ super, ความสัมพันธ์แบบ is-a vs has-a (Association & Composition)",
    topics: [
      "ความสัมพันธ์แบบ 'is-a' (Inheritance): แม่พิมพ์ทั่วไป สู่ แม่พิมพ์เฉพาะเจาะจง",
      "การเรียก Constructor คลาสแม่ด้วย super()",
      "ความสัมพันธ์แบบ 'has-a' (Composition & Aggregation) เช่น Order มี OrderItems",
      "ข้อควรระวัง: Composition over Inheritance ในการออกแบบซอฟต์แวร์ยุคใหม่"
    ],
    labWorksheet: "ใบงานที่ 6: สร้างคลาสแม่ Vehicle และคลาสลูก Car, ElectricCar พร้อมคลาส CustomerOrder ที่ประกอบด้วยสินค้าหลายรายการ",
    aiPromptTask: "ให้ AI อธิบายความแตกต่างระหว่าง is-a (Inheritance) กับ has-a (Composition) พร้อมยกตัวอย่างระบบร้านค้า E-Commerce",
    jsCode: `// === JavaScript (ES6) ===
class Account {
  constructor(accountNo, balance) {
    this.accountNo = accountNo;
    this.balance = balance;
  }
  deposit(amt) { this.balance += amt; }
}

class SavingsAccount extends Account {
  constructor(accountNo, balance, interestRate) {
    super(accountNo, balance);
    this.interestRate = interestRate;
  }
  addInterest() {
    this.balance += this.balance * (this.interestRate / 100);
  }
}`,
    tsCode: `// === TypeScript (TS) ===
class Account {
  public readonly accountNo: string;
  protected balance: number; // คลาสลูกเข้าถึงได้

  constructor(accountNo: string, balance: number) {
    this.accountNo = accountNo;
    this.balance = balance;
  }

  public deposit(amt: number): void {
    this.balance += amt;
  }

  public getBalance(): number {
    return this.balance;
  }
}

class SavingsAccount extends Account {
  private interestRate: number;

  constructor(accountNo: string, balance: number, interestRate: number) {
    super(accountNo, balance);
    this.interestRate = interestRate;
  }

  public addInterest(): void {
    this.balance += this.balance * (this.interestRate / 100);
  }
}`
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
    summary: "เสาหลักที่ 3 ของ OOP: การพ้องรูป (Polymorphism), Method Overriding, คีย์เวิร์ด override, และการสร้าง Abstract Classes เพื่อกำหนดมาตรฐานให้คลาสลูก",
    topics: [
      "แนวคิด Polymorphism: อินเทอร์เฟซเดียว มีหลายพฤติกรรม",
      "Method Overriding และคีย์เวิร์ด override ใน TypeScript",
      "Abstract Class และ Abstract Methods",
      "Dynamic Dispatch: การเรียกเมธอดผ่านตัวแปรประเภทคลาสแม่"
    ],
    labWorksheet: "ใบงานที่ 7 ส่วนที่ 1: สร้าง Abstract Class Employee และคลาสลูก FullTimeEmployee กับ HourlyEmployee ที่คำนวณเงินเดือนต่างกัน",
    aiPromptTask: "ให้ AI ช่วยตรวจสอบโค้ดการทำ Polymorphism ว่าเขียนได้ถูกต้องตามหลัก OOP หรือไม่ และมีข้อใดควรระวังเรื่อง Type",
    jsCode: `// === JavaScript (ES6) ===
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
    summary: "เสาหลักที่ 4 ของ OOP: Abstraction ผ่าน TypeScript Interfaces, คีย์เวิร์ด implements, การลดการผูกมัด (Loose Coupling) และปูพื้นฐานสู่ Props ใน React/Vue",
    topics: [
      "ความแตกต่างระหว่าง Class, Abstract Class และ Interface",
      "การใช้ implements สำหรับหลายอินเทอร์เฟซ (Multiple Interface Implementation)",
      "Dependency Inversion เบื้องต้น: ขึ้นกับ Abstraction ไม่ขึ้นกับ Concrete Class",
      "การนำ Interface ไปใช้กำหนด Data Models และ API Response สู่ Web/Mobile"
    ],
    labWorksheet: "ใบงานที่ 7 ส่วนที่ 2: สร้าง Interface IRepository และพัฒนาคลาส MockDataRepository กับ FileDataRepository ที่ทำตามสัญญาเดียวกัน",
    aiPromptTask: "ส่งข้อกำหนดระบบคลังสินค้าให้ AI ช่วยสกัด Interface ที่จำเป็น พร้อมอธิบายว่าแต่ละเมธอดควรรับ parameter อะไรและคืนค่าประเภทใด",
    jsCode: `// === JavaScript (ES6) ===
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
    summary: "การจัดเก็บและค้นหาข้อมูลด้วย Collections (Map, Set), แนวคิด Generics `<T>` เพื่อความยืดหยุ่นและปลอดภัยของ Type และการทดสอบย่อยครั้งที่ 3",
    topics: [
      "Collections ยุคใหม่: Map (Key-Value) และ Set (ข้อมูลไม่ซ้ำ)",
      "Generic Functions และ Generic Classes `<T>`",
      "การสร้าง Generic Repository สำหรับจัดการข้อมูล Entity ใดๆ ก็ได้",
      "ทดสอบย่อยครั้งที่ 3: Inheritance, Polymorphism และ Interface (ห้ามใช้ AI)"
    ],
    labWorksheet: "ใบงานที่ 8 ส่วนที่ 1: สร้างคลาส DataStore<T> ที่รองรับการเพิ่ม ค้นหาตาม id และลบข้อมูลของ Entity ใดๆ และทำ Quiz 3",
    aiPromptTask: "ให้ AI อธิบายแนวคิด Generics <T> โดยเปรียบเทียบกับกล่องพัสดุที่ใส่ของได้ทุกอย่างแต่ระบุประเภทของข้างในได้อย่างปลอดภัย",
    jsCode: `// === JavaScript (ES6) ===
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
    labWorksheet: "ใบงานที่ 8 ส่วนที่ 2: สร้าง Custom Errors สำหรับระบบ เช่น InsufficientFundsError, ProductNotFoundError และเขียน Unit Test ดักจับ",
    aiPromptTask: "ส่งโค้ดฟังก์ชันที่มี if-else ซ้อนกันหลายชั้นให้ AI ช่วย Refactor ให้อ่านง่ายขึ้นตามแนวทาง Clean Code แล้วทดสอบว่าผลลัพธ์ยังเหมือนเดิม",
    jsCode: `// === JavaScript (ES6) ===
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
    labWorksheet: "ใบงานที่ 9: สร้างหน้าเว็บ HTML/TS แสดงผลรายการสินค้าจาก ProductStore Class พร้อมปุ่มกดสั่งซื้อและตัดสต็อกแบบเรียลไทม์",
    aiPromptTask: "ให้ AI ช่วยแนะนำวิธีเขียน Service Class เพื่อทำหน้าที่สื่อสารระหว่าง UI กับ DataStore โดยไม่มีการผูกมัดโค้ดเข้าหากันแน่นเกินไป",
    jsCode: `// === JavaScript (ES6) ===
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
    labWorksheet: "ใบงานที่ 10: จัดทำคู่มือ README.md บน GitHub ตรวจสอบโค้ดด้วย Linter/Test Suite นำเสนอผลงาน และส่ง AI Disclosure Log ฉบับสมบูรณ์",
    aiPromptTask: "ให้นักศึกษาใช้ AI ช่วยสรุป Release Note และคู่มือการติดตั้งโปรแกรม จากนั้นตรวจทานความถูกต้องด้วยตนเองก่อนเผยแพร่",
    jsCode: `// === JavaScript (ES6) ===
// README.md Summary & Project Integration Check`,
    tsCode: `// === TypeScript (TS) ===
// Full Architecture: Domain Classes + Interfaces + Vitest Suite + AI Disclosure`
  }
];
