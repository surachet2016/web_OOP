export interface OOPTopicComparison {
  id: string;
  titleTh: string;
  titleEn: string;
  category: string;
  conceptSummary: string;
  whyTsBetter: string;
  jsCode: string;
  tsCode: string;
  keyDifferences: string[];
}

export const OOP_COMPARISONS: OOPTopicComparison[] = [
  {
    id: "class-object",
    titleTh: "1. การสร้างคลาสและออบเจกต์",
    titleEn: "Class & Object Declaration",
    category: "Foundation",
    conceptSummary: "คลาส (Class) คือแม่พิมพ์สำหรับสร้างออบเจกต์ มี Constructor ทำหน้าที่กำหนดค่าเริ่มต้นให้คุณลักษณะ (Properties)",
    whyTsBetter: "ใน TS เราต้องประกาศ Property และชนิดข้อมูลให้ชัดเจนล่วงหน้า ทำให้ VS Code แนะนำ Autocomplete ได้แม่นยำ และป้องกันการสะกดชื่อตัวแปรผิดตั้งแต่ตอนพิมพ์",
    jsCode: `// === Modern JavaScript ===
class Product {
  // ไม่ต้องประกาศ properties ล่วงหน้า
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  getDetails() {
    return \`[\${this.id}] \${this.name} - \${this.price} บาท\`;
  }
}

// ใช้งาน
const item = new Product("P01", "คีย์บอร์ดไร้สาย", 1250);
console.log(item.getDetails());
// ข้อพึงระวัง: หากส่ง price เป็นข้อความ "1250" JS จะไม่เตือนเลย!`,
    tsCode: `// === TypeScript (TS) ===
class Product {
  // ต้องประกาศ Property และระบุ Type ชัดเจน
  public id: string;
  public name: string;
  public price: number;

  constructor(id: string, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  public getDetails(): string {
    return \`[\${this.id}] \${this.name} - \${this.price} บาท\`;
  }
}

// ใช้งาน
const item = new Product("P01", "คีย์บอร์ดไร้สาย", 1250);
console.log(item.getDetails());
// หากใส่ new Product("P01", "คีย์บอร์ด", "พันสอง") -> TS จะเตือน Error ทันที!`,
    keyDifferences: [
      "TS บังคับประกาศ Property Type ชัดเจน (Type Safety)",
      "TS รองรับ Parameter Properties (เขียน constructor สั้นลงได้ด้วย `constructor(public id: string...)`)",
      "มี Type Checking ป้องกันส่งข้อมูลผิดชนิดตั้งแต่ก่อนรัน"
    ]
  },
  {
    id: "encapsulation",
    titleTh: "2. การห่อหุ้มข้อมูลและสิทธิ์การเข้าถึง",
    titleEn: "Encapsulation & Access Modifiers",
    category: "Core OOP",
    conceptSummary: "การป้องกันไม่ให้ภายนอกแก้ไขข้อมูลสำคัญได้โดยตรง และตรวจสอบความถูกต้องผ่าน Getter/Setter",
    whyTsBetter: "TS รองรับคีย์เวิร์ดมาตรฐาน OOP สากล เช่น `private`, `protected`, `public` และ `readonly` ทำให้โค้ดอ่านเข้าใจง่ายเหมือน Java/C# ทันที",
    jsCode: `// === Modern JavaScript (ES2022) ===
class BankAccount {
  // ใน JS สมัยใหม่ต้องใช้เครื่องหมาย # นำหน้าเพื่อทำ private field
  #balance = 0;

  constructor(accountNumber, initialDeposit) {
    this.accountNumber = accountNumber;
    if (initialDeposit > 0) {
      this.#balance = initialDeposit;
    }
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("จำนวนเงินต้องมากกว่า 0");
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount("07-034", 1000);
// acc.#balance = 999999; // SyntaxError ตอนรัน`,
    tsCode: `// === TypeScript (TS) ===
class BankAccount {
  public readonly accountNumber: string; // อ่านได้อย่างเดียว ห้ามเปลี่ยนเลขบัญชี
  private balance: number = 0;           // ซ่อนจากภายนอกด้วย keyword private

  constructor(accountNumber: string, initialDeposit: number) {
    this.accountNumber = accountNumber;
    if (initialDeposit > 0) {
      this.balance = initialDeposit;
    }
  }

  public deposit(amount: number): void {
    if (amount <= 0) throw new Error("จำนวนเงินต้องมากกว่า 0");
    this.balance += amount;
  }

  public getBalance(): number {
    return this.balance;
  }
}

const acc = new BankAccount("07-034", 1000);
// acc.balance = 999999; // TS ขีดเส้นแดงเตือนทันทีใน editor!
// acc.accountNumber = "99"; // Error: Cannot assign to read-only property`,
    keyDifferences: [
      "TS ใช้คำว่า `private`, `protected`, `public` ตรงตามทฤษฎี OOP สากล ไม่ต้องใช้เครื่องหมาย `#` แปลกๆ",
      "TS มี `readonly` สำหรับค่าคงที่ของออบเจกต์",
      "มี `protected` สำหรับอนุญาตให้คลาสลูกสืบทอดไปใช้ได้เท่านั้น"
    ]
  },
  {
    id: "interface",
    titleTh: "3. อินเทอร์เฟซและสัญญาระบบ",
    titleEn: "Interfaces & Contracts",
    category: "Architecture",
    conceptSummary: "การกำหนดสัญญาระหว่างคลาส (Contract) ว่าคลาสใดๆ ที่นำอินเทอร์เฟซนี้ไปใช้ (implements) จะต้องมีเมธอดอะไรบ้าง",
    whyTsBetter: "ใน JavaScript ธรรมดาไม่มีแนวคิด Interface ในระดับภาษา ทำให้นักศึกษาไม่เห็นภาพการทำ Decoupling หรือ Dependency Inversion แต่ TS มี `interface` ที่สวยงามและเบากว่า Java",
    jsCode: `// === Modern JavaScript ===
// JS ไม่มี keyword interface! ต้องใช้ Duck Typing หรืออาศัยความจำ
// ว่าคลาสต้องมีฟังก์ชัน pay(amount)

class PromptPayPayment {
  pay(amount) {
    console.log(\`ชำระเงินผ่าน PromptPay: \${amount} บาท\`);
    return true;
  }
}

class CreditCardPayment {
  pay(amount) {
    console.log(\`ชำระเงินผ่านบัตรเครดิต: \${amount} บาท\`);
    return true;
  }
}

// ฟังก์ชันรับชำระเงิน (ต้องลุ้นว่า paymentMethod จะมี .pay() จริงไหม)
function processOrder(paymentMethod, total) {
  paymentMethod.pay(total);
}`,
    tsCode: `// === TypeScript (TS) ===
// กำหนด Contract ชัดเจนด้วย interface
interface IPaymentProcessor {
  pay(amount: number): boolean;
  getReceipt(): string;
}

// บังคับให้แต่ละคลาสทำตามสัญญาด้วย keyword "implements"
class PromptPayPayment implements IPaymentProcessor {
  public pay(amount: number): boolean {
    console.log(\`ชำระเงินผ่าน PromptPay: \${amount} บาท\`);
    return true;
  }
  public getReceipt(): string {
    return "สลิป PromptPay โอนสำเร็จ";
  }
}

class CreditCardPayment implements IPaymentProcessor {
  public pay(amount: number): boolean {
    console.log(\`ชำระเงินผ่านบัตรเครดิต: \${amount} บาท\`);
    return true;
  }
  public getReceipt(): string {
    return "ใบเสร็จบัตรเครดิตอนุมัติแล้ว";
  }
}

// ฟังก์ชันรับประกัน 100% ว่าวัตถุที่ส่งมาต้องมี .pay() แน่นอน
function processOrder(payment: IPaymentProcessor, total: number): void {
  payment.pay(total);
}`,
    keyDifferences: [
      "JS ไม่มี keyword `interface` หรือ `implements`",
      "TS มี `interface` ที่ช่วยสอนแนวคิดสถาปัตยกรรม OOP และนำไปใช้สร้าง Props ใน React/Vue ได้ทันที",
      "เมื่อ compile เป็น JavaScript ตัว interface จะหายไป เหลือแต่โค้ดที่รวดเร็ว ไม่มี overhead"
    ]
  },
  {
    id: "inheritance",
    titleTh: "4. การสืบทอดคุณสมบัติ",
    titleEn: "Inheritance & Code Reuse",
    category: "Core OOP",
    conceptSummary: "การสร้างคลาสลูก (Subclass) ที่ดึงคุณสมบัติและเมธอดจากคลาสแม่ (Superclass) ผ่านคำสั่ง `extends` และ `super`",
    whyTsBetter: "การใช้ `extends` มีโครงสร้างคล้ายกัน แต่ TS ช่วยตรวจสอบว่า arguments ที่ส่งเข้า `super(...)` ถูกต้องตรงตาม Signature ของคลาสแม่หรือไม่",
    jsCode: `// === Modern JavaScript ===
class Employee {
  constructor(name, baseSalary) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  calculateSalary() {
    return this.baseSalary;
  }
}

class Manager extends Employee {
  constructor(name, baseSalary, bonus) {
    super(name, baseSalary); // เรียก constructor คลาสแม่
    this.bonus = bonus;
  }

  // Override เมธอดของคลาสแม่
  calculateSalary() {
    return super.calculateSalary() + this.bonus;
  }
}`,
    tsCode: `// === TypeScript (TS) ===
class Employee {
  protected name: string;
  protected baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  public calculateSalary(): number {
    return this.baseSalary;
  }
}

class Manager extends Employee {
  private bonus: number;

  constructor(name: string, baseSalary: number, bonus: number) {
    super(name, baseSalary);
    this.bonus = bonus;
  }

  // Override เมธอดคลาสแม่ พร้อมตรวจสอบ type ของผลลัพธ์
  public override calculateSalary(): number {
    return super.calculateSalary() + this.bonus;
  }
}`,
    keyDifferences: [
      "TS มีคีย์เวิร์ด `override` เพื่อยืนยันว่าเราตั้งใจเขียนทับเมธอดของแม่ ป้องกันการพิมพ์ชื่อเมธอดผิด",
      "TS ใช้ `protected` เพื่อให้เฉพาะคลาสลูกเข้าถึงตัวแปรได้ แต่คนภายนอกเรียกไม่ได้",
      "Type checking ตรวจสอบความถูกต้องของการเรียก `super()`"
    ]
  },
  {
    id: "polymorphism",
    titleTh: "5. การพ้องรูปและคลาสนามธรรม",
    titleEn: "Polymorphism & Abstract Classes",
    category: "Advanced OOP",
    conceptSummary: "Polymorphism คือความสามารถในการมีหลายรูปแบบ โดยออบเจกต์ที่สืบทอดคลาสแม่เดียวกันสามารถตอบสนองต่อคำสั่งเดียวกันด้วยพฤติกรรมเฉพาะตัว",
    whyTsBetter: "TS มี `abstract class` แท้จริง ป้องกันไม่ให้ใครเผลอ `new AbstractClass()` ได้ และบังคับให้คลาสลูกต้อง implement เมธอด `abstract`",
    jsCode: `// === Modern JavaScript ===
// JS ไม่มี abstract class แท้ ต้องใช้วิธี throw Error ใน constructor เอาเอง
class Shape {
  constructor() {
    if (new.target === Shape) {
      throw new Error("คลาส Shape เป็น Abstract ห้ามสร้างออบเจกต์โดยตรง");
    }
  }

  calculateArea() {
    throw new Error("คลาสลูกต้อง override เมธอด calculateArea()");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
}`,
    tsCode: `// === TypeScript (TS) ===
// ประกาศ abstract class ได้โดยตรงเหมือน Java
abstract class Shape {
  // บังคับว่าคลาสลูกทุกคลาสต้องเขียน calculateArea ให้ตัวเอง
  abstract calculateArea(): number;

  // เมธอดทั่วไปที่ใช้ร่วมกันได้
  public printArea(): void {
    console.log(\`พื้นที่คือ: \${this.calculateArea()} ตร.หน่วย\`);
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  public calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super();
  }

  public calculateArea(): number {
    return this.width * this.height;
  }
}

// Polymorphism in action: เรียกเมธอดเดียวกัน แต่ทำงานคนละแบบตามชนิดจริงของวัตถุ
const shapes: Shape[] = [new Circle(5), new Rectangle(4, 6)];
shapes.forEach(s => s.printArea());`,
    keyDifferences: [
      "TS มีคีย์เวิร์ด `abstract class` และ `abstract method` ชัดเจน",
      "สามารถประกาศ Array ชนิด `Shape[]` เพื่อรองรับ Polymorphism ได้อย่างปลอดภัย",
      "หากคลาสลูกลืม implement เมธอด abstract ตัว Editor จะฟ้อง Error ทันที"
    ]
  },
  {
    id: "testing",
    titleTh: "6. การทดสอบอัตโนมัติ (Unit Testing)",
    titleEn: "Automated Testing with Vitest",
    category: "Quality & AI",
    conceptSummary: "การเขียนโค้ดทดสอบการทำงานของแต่ละ Class และ Method ว่าให้ผลลัพธ์ตรงตามที่คาดหวัง เพื่อยืนยันความถูกต้องก่อนส่งงานและตรวจจับข้อผิดพลาดจาก AI",
    whyTsBetter: "Vitest คือเครื่องมือทดสอบมาตรฐานยุคใหม่ที่เร็วและเบากว่า JUnit มาก รันผ่านคำสั่งเดียว และรองรับทั้ง JS และ TS ในตัว",
    jsCode: `// === JavaScript + Vitest (product.test.js) ===
import { describe, it, expect } from "vitest";
import { Product } from "./Product.js";

describe("Product Class Test", () => {
  it("ควรคำนวณราคาสุทธิหลังหักส่วนลดได้ถูกต้อง", () => {
    const p = new Product("P01", "เม้าส์", 500);
    const discounted = p.applyDiscount(10); // ลด 10%
    expect(discounted).toBe(450);
  });

  it("ควรแจ้งเตือนข้อผิดพลาดเมื่อราคาติดลบ", () => {
    expect(() => new Product("P02", "หูฟัง", -100)).toThrow();
  });
});`,
    tsCode: `// === TypeScript + Vitest (product.test.ts) ===
import { describe, it, expect } from "vitest";
import { Product } from "./Product";

describe("Product Class Test (TypeScript)", () => {
  it("ควรคำนวณราคาสุทธิหลังหักส่วนลดได้ถูกต้อง", () => {
    const p = new Product("P01", "เม้าส์", 500);
    const discounted: number = p.applyDiscount(10);
    expect(discounted).toBe(450);
  });

  it("ควรแจ้งเตือนข้อผิดพลาดเมื่อกำหนดราคาติดลบ", () => {
    expect(() => new Product("P02", "หูฟัง", -100)).toThrowError("ราคาต้องมากกว่า 0");
  });
});`,
    keyDifferences: [
      "Vitest ทำงานร่วมกับ TypeScript ได้ทันที ไม่ต้องตั้งค่า Babel หรือ Compiler เพิ่มเติม",
      "ให้ Feedback ทันทีแบบ Instant Reloading (Watch mode)",
      "สอดคล้องกับ CLO4: ใช้ตรวจจับและยืนยันว่าโค้ดที่ AI สร้างหรือแก้ไขถูกต้องตามโจทย์จริง"
    ]
  }
];
