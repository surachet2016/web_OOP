import React, { useState } from 'react';
import { Play, RotateCcw, Terminal, CheckCircle2, Copy, Check, Sparkles, BookOpen, Layers, Laptop, ShieldCheck, FileCode } from 'lucide-react';

interface PracticalExercise {
  id: string;
  labNumber: number;
  title: string;
  description: string;
  defaultJsCode: string;
  defaultTsCode: string;
  expectedOutput: string;
  hint: string;
}

const PRACTICAL_EXERCISES: PracticalExercise[] = [
  {
    id: "ex1",
    labNumber: 2,
    title: "แล็บ 2: ระบบคำนวณและตรวจสอบราคาสินค้า",
    description: "ทดลองสร้างฟังก์ชันคำนวณราคาสินค้าสุทธิ พร้อมดักจับเงื่อนไขราคาติดลบ",
    defaultJsCode: `// ทดสอบภาคปฏิบัติ: Data Validation & Calculation
function calculateNetPrice(price, qty, discountPercent = 0) {
  if (price <= 0 || qty <= 0) {
    throw new Error("ราคาและจำนวนสินค้าต้องมากกว่า 0");
  }
  const subtotal = price * qty;
  const discount = subtotal * (discountPercent / 100);
  const vat = (subtotal - discount) * 0.07;
  return (subtotal - discount) + vat;
}

try {
  console.log("ซื้อสินค้า 500 บาท จำนวน 2 ชิ้น ลด 10%:");
  const net = calculateNetPrice(500, 2, 10);
  console.log("ยอดสุทธิรวม VAT 7% =", net.toFixed(2), "บาท");
} catch (err) {
  console.error("ข้อผิดพลาด:", err.message);
}`,
    defaultTsCode: `// TypeScript Equivalent Syntax
interface OrderItem {
  price: number;
  qty: number;
  discountPercent?: number;
}

function calculateNetPrice(item: OrderItem): number {
  if (item.price <= 0 || item.qty <= 0) {
    throw new Error("ราคาและจำนวนสินค้าต้องมากกว่า 0");
  }
  const subtotal = item.price * item.qty;
  const discount = subtotal * ((item.discountPercent ?? 0) / 100);
  const vat = (subtotal - discount) * 0.07;
  return (subtotal - discount) + vat;
}

const net = calculateNetPrice({ price: 500, qty: 2, discountPercent: 10 });
console.log("ยอดสุทธิรวม VAT (TS) =", net.toFixed(2), "บาท");`,
    expectedOutput: `ซื้อสินค้า 500 บาท จำนวน 2 ชิ้น ลด 10%:
ยอดสุทธิรวม VAT 7% = 963.00 บาท`,
    hint: "ลองแก้ไขราคาเป็น -100 เพื่อดูว่าระบบโยน Error ออกมาอย่างถูกต้องหรือไม่"
  },
  {
    id: "ex-lab3",
    labNumber: 3,
    title: "แล็บ 3: วิเคราะห์ยอดขายด้วย filter, map & reduce",
    description: "กรองสินค้าหมวด IT ที่มียอดขายต่อรายการเกิน 1,000 บาท สร้างรายงานสรุปด้วย map และคำนวณยอดสุทธิรวม VAT 7% ด้วย reduce",
    defaultJsCode: `// ทดสอบภาคปฏิบัติ แล็บ 3: Higher-Order Functions & Immutability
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

function getHighValueITSales(sales, minTotal = 1000) {
  return sales.filter(
    (item) => item.category === "IT" && item.price * item.quantity > minTotal
  );
}

function formatSalesReport(sales) {
  return sales.map(
    (item) => \`\${item.name} (\${item.quantity} ชิ้น): \${item.price * item.quantity} บาท\`
  );
}

function calculateTotalWithVat(sales, vatRate = 0.07) {
  const subtotal = sales.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const vat = Number((subtotal * vatRate).toFixed(2));
  const grandTotal = Number((subtotal + vat).toFixed(2));
  return { subtotal, vat, grandTotal };
}

const highValueIT = getHighValueITSales(salesData, 1000);
console.log("=== รายการสินค้า IT ยอดขายเกิน 1,000 บาท ===");
formatSalesReport(highValueIT).forEach((line) => console.log("-", line));

const summary = calculateTotalWithVat(highValueIT);
console.log("ยอดรวมก่อน VAT:", summary.subtotal, "บาท");
console.log("VAT 7%:", summary.vat, "บาท");
console.log("ยอดสุทธิ:", summary.grandTotal, "บาท");`,
    defaultTsCode: `// TypeScript Equivalent (salesAnalytics.ts)
type ProductCategory = "IT" | "FOOD" | "OFFICE";

interface ProductSale {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  quantity: number;
}

interface SalesSummary {
  subtotal: number;
  vat: number;
  grandTotal: number;
}

function getHighValueITSales(sales: ProductSale[], minTotal = 1000): ProductSale[] {
  return sales.filter(
    (item: ProductSale): boolean =>
      item.category === "IT" && item.price * item.quantity > minTotal
  );
}

function formatSalesReport(sales: ProductSale[]): string[] {
  return sales.map(
    (item: ProductSale): string =>
      \`\${item.name} (\${item.quantity} ชิ้น): \${item.price * item.quantity} บาท\`
  );
}

function calculateTotalWithVat(sales: ProductSale[], vatRate = 0.07): SalesSummary {
  const subtotal = sales.reduce(
    (sum: number, item: ProductSale): number => sum + item.price * item.quantity,
    0
  );
  const vat = Number((subtotal * vatRate).toFixed(2));
  const grandTotal = Number((subtotal + vat).toFixed(2));
  return { subtotal, vat, grandTotal };
}`,
    expectedOutput: `=== รายการสินค้า IT ยอดขายเกิน 1,000 บาท ===
- จอมอนิเตอร์ 27 นิ้ว (2 ชิ้น): 9000 บาท
- เมาส์ไร้สาย (2 ชิ้น): 1300 บาท
- คีย์บอร์ดเกมมิ่ง (1 ชิ้น): 1700 บาท
ยอดรวมก่อน VAT: 12000 บาท
VAT 7%: 840 บาท
ยอดสุทธิ: 12840 บาท`,
    hint: "ลองเปลี่ยน minTotal จาก 1000 เป็น 500 ใน getHighValueITSales(salesData, 500) เพื่อดูรายการ 'สายชาร์จ USB-C (750 บาท)' เพิ่มเข้ามาในรายงาน"
  },
  {
    id: "ex-lab4",
    labNumber: 4,
    title: "แล็บ 4: เมธอดเครื่องคิดเลข (+, -, *, /, % MOD)",
    description: "ทดลองสร้างคลาส Calculator ที่มี 5 เมธอดพื้นฐาน (add, subtract, multiply, divide, modulo) พร้อมดัก Error กรณีหารด้วย 0",
    defaultJsCode: `// ทดสอบภาคปฏิบัติ แล็บ 4: เมธอดเครื่องคิดเลขอย่างง่าย (+, -, *, /, % MOD)
class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }

  modulo(a, b) {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return a % b;
  }
}

const calc = new Calculator();
console.log("10 + 5 =", calc.add(10, 5));
console.log("10 - 4 =", calc.subtract(10, 4));
console.log("6 * 7 =", calc.multiply(6, 7));
console.log("20 / 4 =", calc.divide(20, 4));
console.log("10 % 3 (MOD) =", calc.modulo(10, 3));

try {
  console.log("ทดลองหารด้วย 0:");
  calc.divide(10, 0);
} catch (err) {
  console.error("จับ Error ได้:", err.message);
}

try {
  console.log("ทดลอง MOD ด้วย 0:");
  calc.modulo(10, 0);
} catch (err) {
  console.error("จับ Error ได้:", err.message);
}`,
    defaultTsCode: `// TypeScript Equivalent (Calculator.ts)
class Calculator {
  public add(a: number, b: number): number {
    return a + b;
  }

  public subtract(a: number, b: number): number {
    return a - b;
  }

  public multiply(a: number, b: number): number {
    return a * b;
  }

  public divide(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }

  public modulo(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return a % b;
  }
}

const calc = new Calculator();
console.log("10 + 5 =", calc.add(10, 5));
console.log("10 % 3 (MOD) =", calc.modulo(10, 3));`,
    expectedOutput: `10 + 5 = 15
10 - 4 = 6
6 * 7 = 42
20 / 4 = 5
10 % 3 (MOD) = 1
ทดลองหารด้วย 0:
จับ Error ได้: ห้ามหารด้วย 0
ทดลอง MOD ด้วย 0:
จับ Error ได้: ห้ามหารเอาเศษ (MOD) ด้วย 0`,
    hint: "ลองเปลี่ยนตัวเลขใน calc.modulo(10, 3) เป็น (10, 2) เพื่อดูเศษเป็น 0 หรือลองคอมเมนต์บรรทัด if (b === 0) ออกแล้วดูผลลัพธ์ Infinity / NaN"
  },
  {
    id: "ex2",
    labNumber: 5,
    title: "แล็บ 5: คลาสเครื่องคิดเลขและ Encapsulation",
    description: "ต่อยอดเครื่องคิดเลขจากแล็บ 4 ให้จำผลลัพธ์ล่าสุดไว้ใน #result ที่ภายนอกแก้ไขไม่ได้ พร้อม Getter/Setter และ static",
    defaultJsCode: `"use strict";
// ทดสอบภาคปฏิบัติ แล็บ 5: Calculator + Encapsulation
class Calculator {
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

const calc = new Calculator("สมหญิง มีสุข");
console.log("เจ้าของเครื่อง:", calc.ownerName);
console.log("10 + 5 =", calc.add(10, 5));
console.log("10 % 3 (MOD) =", calc.modulo(10, 3));
console.log("6 * 7 =", calc.multiply(6, 7));
console.log("ผลลัพธ์ล่าสุด =", calc.result);

try {
  calc.result = 999; // แอบแก้ผลลัพธ์จากภายนอก
} catch (err) {
  console.log("แก้ result จากภายนอกไม่ได้:", err.name);
}

try {
  calc.divide(10, 0);
} catch (err) {
  console.log("จับ Error ได้:", err.message);
}
console.log("ผลลัพธ์เดิมยังอยู่ครบ =", calc.result);

calc.clear();
console.log("หลังล้างค่า =", calc.result);
console.log("จำนวนเครื่องคิดเลขทั้งหมด =", Calculator.totalCalculators);`,
    defaultTsCode: `// TypeScript Equivalent (calculator.ts)
class Calculator {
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

const calc = new Calculator("สมหญิง มีสุข");
console.log("10 + 5 =", calc.add(10, 5));
console.log("ผลลัพธ์ล่าสุด =", calc.result);`,
    expectedOutput: `เจ้าของเครื่อง: สมหญิง มีสุข
10 + 5 = 15
10 % 3 (MOD) = 1
6 * 7 = 42
ผลลัพธ์ล่าสุด = 42
แก้ result จากภายนอกไม่ได้: TypeError
จับ Error ได้: ห้ามหารด้วย 0
ผลลัพธ์เดิมยังอยู่ครบ = 42
หลังล้างค่า = 0
จำนวนเครื่องคิดเลขทั้งหมด = 1`,
    hint: "ลองเปลี่ยนชื่อใน new Calculator(\"สมหญิง มีสุข\") เป็น \"\" เพื่อดูว่า Setter โยน Error หรือไม่ หรือลองเขียน calc.#result นอกคลาสแล้วสังเกต SyntaxError"
  },
  {
    id: "ex3",
    labNumber: 6,
    title: "แล็บ 6: ครอบครัวเครื่องคิดเลข (extends & super)",
    description: "ใช้ Calculator จากแล็บ 5 เป็นคลาสแม่ แล้วสร้างคลาสลูก ScientificCalculator กับ MoneyCalculator โดยไม่ต้องเขียนบวก ลบ คูณ หาร ซ้ำ",
    defaultJsCode: `// ทดสอบภาคปฏิบัติ แล็บ 6: Calculator + Inheritance
class Calculator {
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

class ScientificCalculator extends Calculator {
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

class MoneyCalculator extends Calculator {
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
console.log("จำนวนเครื่องคิดเลขทั้งหมด =", Calculator.totalCalculators);`,
    defaultTsCode: `// TypeScript Equivalent (calculator.ts)
class Calculator {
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

class ScientificCalculator extends Calculator {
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

class MoneyCalculator extends Calculator {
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
}`,
    expectedOutput: `=== ครอบครัวเครื่องคิดเลข ===
เครื่องคิดเลขของ สมหญิง | 10 + 5 = 15
เครื่องคิดเลขของ สมชาย (แบบวิทยาศาสตร์) | 10 + 5 = 15
เครื่องคิดเลขของ มานี (คิดเงิน VAT 7%) | 10 + 5 = 15
2 ยกกำลัง 3 = 8
รากที่สองของ 81 = 9
100 บาท รวม VAT = 107
ผลลัพธ์ล่าสุดของแต่ละเครื่อง = 15 9 107
จำนวนเครื่องคิดเลขทั้งหมด = 3`,
    hint: "ลองลบบรรทัด super(ownerName); ใน MoneyCalculator แล้วกดรัน จะเห็น ReferenceError หรือลองเรียก basic.power(2, 3) เพื่อดูว่าแม่ใช้เมธอดของลูกไม่ได้"
  },
  {
    id: "ex4",
    labNumber: 7,
    title: "แล็บ 7: การพ้องรูป (Polymorphism) ในระบบชำระเงิน",
    description: "ทดสอบการเรียกใช้เมธอด pay() แบบ Polymorphic ผ่านอาร์เรย์ของช่องทางชำระเงินต่างๆ",
    defaultJsCode: `// ทดสอบภาคปฏิบัติ: Polymorphism
class PromptPay {
  constructor(phone) { this.phone = phone; }
  pay(amount) {
    console.log(\`[PromptPay \${this.phone}] ชำระสำเร็จ: \${amount} บาท\`);
    return true;
  }
}

class CreditCard {
  constructor(cardNo) { this.cardNo = cardNo; }
  pay(amount) {
    console.log(\`[บัตรเครดิต \${this.cardNo}] ชำระสำเร็จ: \${amount} บาท\`);
    return true;
  }
}

// ฟังก์ชัน Checkout ไม่ต้องสนว่าช่องทางใด ทำตามสัญญาเดียวกัน
function processCheckout(paymentGateway, total) {
  paymentGateway.pay(total);
}

const pp = new PromptPay("081-897-2515");
const cc = new CreditCard("4111-xxxx-xxxx-1234");

console.log("=== จำลองการจ่ายเงินผ่าน Polymorphism ===");
processCheckout(pp, 500);
processCheckout(cc, 1250);`,
    defaultTsCode: `// TypeScript Interface Contract
interface PaymentGateway {
  pay(amount: number): boolean;
}

class PromptPay implements PaymentGateway {
  constructor(public phone: string) {}
  public pay(amount: number): boolean { return true; }
}`,
    expectedOutput: `=== จำลองการจ่ายเงินผ่าน Polymorphism ===
[PromptPay 081-897-2515] ชำระสำเร็จ: 500 บาท
[บัตรเครดิต 4111-xxxx-xxxx-1234] ชำระสำเร็จ: 1250 บาท`,
    hint: "กระบวนการ Checkout ไม่ต้องมีคำสั่ง if-else ดักประเภท gateway เลยแม้แต่น้อย"
  }
];

export const PracticalHub: React.FC = () => {
  const [selectedEx, setSelectedEx] = useState<PracticalExercise>(PRACTICAL_EXERCISES[0]);
  const [code, setCode] = useState<string>(PRACTICAL_EXERCISES[0].defaultJsCode);
  const [activeCodeLang, setActiveCodeLang] = useState<'js' | 'ts'>('js');
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSelectExercise = (ex: PracticalExercise) => {
    setSelectedEx(ex);
    setCode(activeCodeLang === 'js' ? ex.defaultJsCode : ex.defaultTsCode);
    setConsoleOutput([]);
    setHasError(false);
  };

  const handleLangSwitch = (lang: 'js' | 'ts') => {
    setActiveCodeLang(lang);
    setCode(lang === 'js' ? selectedEx.defaultJsCode : selectedEx.defaultTsCode);
  };

  const runCodeInSandbox = () => {
    setIsRunning(true);
    setHasError(false);
    const logs: string[] = [];

    // Custom console wrapper
    const customConsole = {
      log: (...args: any[]) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      warn: (...args: any[]) => logs.push('[WARN] ' + args.join(' ')),
      error: (...args: any[]) => logs.push('[ERROR] ' + args.join(' ')),
      info: (...args: any[]) => logs.push('[INFO] ' + args.join(' ')),
    };

    try {
      // Execute in isolated function context
      const runFn = new Function('console', code);
      runFn(customConsole);
      setConsoleOutput(logs.length > 0 ? logs : ["(โปรแกรมทำงานสำเร็จ ไม่มีการแสดงผลผ่าน console.log)"]);
    } catch (err: any) {
      setHasError(true);
      setConsoleOutput([`[Runtime Exception] ${err.name}: ${err.message}`]);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(activeCodeLang === 'js' ? selectedEx.defaultJsCode : selectedEx.defaultTsCode);
    setConsoleOutput([]);
    setHasError(false);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="practical" className="py-14 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-2">
            <Laptop className="w-3.5 h-3.5" />
            <span>Practical Live Sandbox & Lab Workflow</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            ศูนย์ฝึกภาคปฏิบัติ (Hands-on OOP Playground)
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            ห้องทดลองฝึกเขียนและรันโค้ดจริงบนหน้าเว็บทันที พร้อมคู่มือและกระบวนการทำงานในห้องแล็บคอมพิวเตอร์ FMS504 (30 ชั่วโมงปฏิบัติการ)
          </p>
        </div>

        {/* 5-Step Lab Workflow Pipeline */}
        <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 shadow-xl mb-10">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>กระบวนการปฏิบัติการ 5 ขั้นตอนในห้องแล็บ FMS504 (Lab Workflow)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="font-mono text-emerald-400 font-bold block mb-1">01. Checklist & Setup</span>
              <strong className="text-white block mb-1">อ่านใบงานและตั้งโปรเจกต์</strong>
              <span className="text-slate-400">คัดลอกคำสั่งเตรียมโฟลเดอร์ (`type=module`) และไล่ติ๊กเช็กลิสต์ทีละขั้น</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="font-mono text-blue-400 font-bold block mb-1">02. Modern JS Design</span>
              <strong className="text-white block mb-1">ออกแบบคลาส JS หลัก</strong>
              <span className="text-slate-400">ออกแบบคลาสและเมธอดด้วย Modern JavaScript เป็นหลัก (TS ต่อยอดทีหลังได้)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="font-mono text-purple-400 font-bold block mb-1">03. Free Chat AI Tutor</span>
              <strong className="text-white block mb-1">ติด Error ถามแชทฟรี</strong>
              <span className="text-slate-400">ก๊อปปี้ Prompt + Error ไปถาม Gemini/ChatGPT/Claude ฟรีบนเว็บ แล้วแก้เอง</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="font-mono text-amber-400 font-bold block mb-1">04. Automated Test</span>
              <strong className="text-white block mb-1">รัน Vitest ให้ผ่าน</strong>
              <span className="text-slate-400">รัน `node file.js` และ `npx vitest run` ให้ขึ้นสีเขียวครบ 100%</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="font-mono text-rose-400 font-bold block mb-1">05. Push & AI Log</span>
              <strong className="text-white block mb-1">ส่งงาน & บันทึก Log</strong>
              <span className="text-slate-400">Push ขึ้น GitHub พร้อมแถว AI Disclosure Log ใน `README.md`</span>
            </div>
          </div>
        </div>

        {/* Interactive Live Playground Container */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          {/* Top Bar: Exercises Selector & Controls */}
          <div className="p-4 sm:p-5 bg-slate-900/90 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block mb-0.5">
                เลือกโจทย์ฝึกภาคปฏิบัติ (Pre-loaded Lab Exercises)
              </span>
              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                {PRACTICAL_EXERCISES.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => handleSelectExercise(ex)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      selectedEx.id === ex.id
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {ex.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Language & Action Controls */}
            <div className="flex flex-wrap items-center gap-2 self-start lg:self-center w-full lg:w-auto">
              <div className="flex flex-wrap items-center bg-slate-950 p-0.5 rounded-xl border border-slate-800">
                <button
                  onClick={() => handleLangSwitch('js')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    activeCodeLang === 'js' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Modern JavaScript ⭐ (รันสด)
                </button>
                <button
                  onClick={() => handleLangSwitch('ts')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    activeCodeLang === 'ts' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  TypeScript (ต่อยอด)
                </button>
              </div>

              <button
                onClick={resetCode}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
                title="รีเซ็ตโค้ดเริ่มต้น"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={handleCopyCode}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
                title="คัดลอกโค้ด"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>

              <button
                onClick={runCodeInSandbox}
                disabled={isRunning}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition transform active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>รันโค้ดทันที (Run)</span>
              </button>
            </div>
          </div>

          {/* Description & Hint Banner */}
          <div className="px-4 sm:px-5 py-3 bg-slate-900/50 border-b border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0">
              <strong className="text-white">คำอธิบายโจทย์:</strong> {selectedEx.description}
            </div>
            <div className="text-amber-300 italic min-w-0">
              💡 {selectedEx.hint}
            </div>
          </div>

          {/* Editor & Console Split View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[400px]">
            {/* Left: Code Editor Area */}
            <div className="lg:col-span-7 min-w-0 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col">
              <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                <span>📝 แก้ไขโค้ดและทดสอบตรรกะ:</span>
                <span className="text-brand-400">{activeCodeLang === 'js' ? 'executable: main.js' : 'definition: main.ts'}</span>
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full flex-1 p-4 bg-slate-950 font-mono text-xs sm:text-sm text-slate-200 resize-none focus:outline-none focus:ring-1 focus:ring-brand-500 leading-relaxed min-h-[350px]"
                spellCheck={false}
              />
            </div>

            {/* Right: Output Console Area */}
            <div className="lg:col-span-5 min-w-0 bg-slate-950 flex flex-col">
              <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>คอนโซลแสดงผล (Terminal Output):</span>
                </span>
                <button
                  onClick={() => setConsoleOutput([])}
                  className="hover:text-white transition"
                >
                  ล้างคอนโซล
                </button>
              </div>

              <div className="p-4 flex-1 font-mono text-xs overflow-y-auto max-h-[400px] space-y-1 break-words whitespace-pre-wrap">
                {consoleOutput.length === 0 ? (
                  <div className="text-slate-600 italic py-10 text-center">
                    กดปุ่ม <span className="text-emerald-400 font-bold">"▶️ รันโค้ดทันที (Run)"</span> เพื่อดูผลลัพธ์การทำงานของโปรแกรม
                  </div>
                ) : (
                  consoleOutput.map((line, idx) => (
                    <div
                      key={idx}
                      className={
                        hasError || line.includes('[ERROR]') || line.includes('[Runtime Exception]')
                          ? 'text-rose-400'
                          : line.includes('[WARN]')
                          ? 'text-amber-400'
                          : 'text-emerald-300'
                      }
                    >
                      {line}
                    </div>
                  ))
                )}
              </div>

              {/* Expected Output Reference */}
              <div className="p-3 bg-slate-900 border-t border-slate-800 text-[11px] font-mono text-slate-400">
                <span className="font-bold text-slate-300 block mb-0.5">ผลลัพธ์ที่คาดหวังตามโจทย์ (Expected Output):</span>
                <pre className="text-slate-400 whitespace-pre-wrap">{selectedEx.expectedOutput}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
