import { ChapterSlides } from './types';

export const CH5_SLIDES: ChapterSlides = {
  chapterId: "ch5",
  chapterNumber: 5,
  titleTh: "บทที่ 5: คลาส วัตถุ และการห่อหุ้มข้อมูล (Encapsulation)",
  titleEn: "Classes, Objects, UML Diagrams & Encapsulation",
  weekRange: "สัปดาห์ที่ 6 - 7",
  description: "แม่พิมพ์และออบเจกต์จริง, Constructor, เสาหลักที่ 1: Encapsulation (#private ใน JS ES2022+ และ private/protected/readonly ใน TS), Getters/Setters, UML Class Diagram และส่งแบบร่างโครงงานครั้งที่ 1",
  totalSlides: 16,
  slides: [
    {
      id: 1,
      title: "บทที่ 5: คลาส วัตถุ และการห่อหุ้มข้อมูล (Encapsulation)",
      subtitle: "การสร้างแม่พิมพ์ทางธุรกิจและการควบคุมความถูกต้องของข้อมูล",
      bullets: [
        "ในบทที่ 1–4 เราได้เรียนรู้ชนิดข้อมูล ฟังก์ชัน และการเขียน Unit Test ไปแล้ว",
        "บทที่ 5 คือจุดเริ่มต้นของการสร้างระบบเชิงวัตถุ (OOP) อย่างเป็นทางการ",
        "หัวใจสำคัญ:",
        "1. เข้าใจความสัมพันธ์ระหว่าง 'คลาส (Class)' และ 'ออบเจกต์ (Object)'",
        "2. เรียนรู้เสาหลักที่ 1 ของ OOP: การห่อหุ้มข้อมูล (Encapsulation)",
        "3. การอ่านและเขียนแผนภาพ UML Class Diagram เพื่อสื่อสารสถาปัตยกรรมระบบ",
        "เตรียมพร้อมส่งแบบร่างโครงงานครั้งที่ 1 และสอบย่อย Quiz 2 ในสัปดาห์ที่ 7"
      ]
    },
    {
      id: 2,
      title: "แม่พิมพ์ (Class) vs วัตถุจริง (Object / Instance)",
      bullets: [
        "คลาส (Class): เปรียบเสมือน 'พิมพ์เขียว (Blueprint)' ของบ้าน หรือ 'แบบแปลน' ของรถยนต์",
        "• กำหนดว่าสิ่งนี้จะมีข้อมูลอะไร (Properties) และทำอะไรได้บ้าง (Methods)",
        "• ตัวคลาสเองไม่ได้กินพื้นที่เก็บข้อมูลในหน่วยความจำจริงสำหรับตัวข้อมูล",
        "ออบเจกต์ (Object / Instance): คือ 'บ้านจริง' หรือ 'รถยนต์จริง' ที่ถูกสร้างขึ้นจากพิมพ์เขียวนั้น",
        "• สร้างขึ้นด้วยคำสั่ง `new ClassName()`",
        "• เราสามารถสร้างออบเจกต์ได้นับพันชิ้นจากคลาสเดียวกัน โดยแต่ละชิ้นมีข้อมูลของตนเองเป็นอิสระ"
      ],
      diagramMermaid: `flowchart LR
        Class["📐 Class Product<br/>(พิมพ์เขียว)"] -->|new Product()| Obj1["📦 Instance 1<br/>id: 'P01'<br/>name: 'เม้าส์'<br/>price: 450"]
        Class -->|new Product()| Obj2["📦 Instance 2<br/>id: 'P02'<br/>name: 'คีย์บอร์ด'<br/>price: 1200"]`
    },
    {
      id: 3,
      title: "โครงสร้างภายในของคลาส (Class Anatomy)",
      bullets: [
        "1. ฟิลด์หรือคุณลักษณะ (Properties / Fields): ตัวแปรประจำออบเจกต์",
        "2. คอนสตรักเตอร์ (Constructor): เมธอดพิเศษที่ทำงานทันทีที่มีการ `new` เพื่อกำหนดค่าเริ่มต้น",
        "3. เมธอด (Methods): ฟังก์ชันประจำคลาสที่ทำหน้าที่จัดการหรือประมวลผลข้อมูล",
        "4. คีย์เวิร์ด `this`: ตัวแทนชี้ไปยังออบเจกต์ตัวปัจจุบันที่กำลังถูกเรียกใช้งาน"
      ],
      hasCode: true,
      jsCode: `// === Modern JavaScript ===
class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
  display() {
    return \`[\${this.id}] \${this.name} (\${this.price} บาท)\`;
  }
}`,
      tsCode: `// === TypeScript (TS) ===
class Product {
  public id: string;
  public name: string;
  public price: number;

  constructor(id: string, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
  public display(): string {
    return \`[\${this.id}] \${this.name} (\${this.price} บาท)\`;
  }
}`
    },
    {
      id: 4,
      title: "การประกาศ Properties: Modern JavaScript vs Parameter Properties ใน TypeScript",
      bullets: [
        "ใน Modern JavaScript: กำหนด Property ด้วย `this.x = x` ภายใน `constructor` อย่างตรงไปตรงมา",
        "ต่อยอดใน TypeScript (Parameter Properties): เพียงใส่ `public`, `private` หรือ `readonly` หน้าพารามิเตอร์ใน constructor",
        "TypeScript จะสร้างฟิลด์ + กำหนด Type + ผูก `this.x = x` ให้ทันทีในบรรทัดเดียว ลดโอกาสลืมกำหนดค่า"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript: กำหนดฟิลด์ใน constructor ชัดเจน
class User {
  #age;
  constructor(id, email, age) {
    this.id = id;
    this.email = email;
    this.#age = age;
  }
  getSummary() {
    return \`\${this.id}: \${this.email} (อายุ \${this.#age})\`;
  }
}
const u = new User("U01", "somchai@pnu.ac.th", 20);
console.log(u.getSummary());`,
      tsCode: `// TS: สั้น กระชับ ด้วย Parameter Properties
class User {
  // บรรทัดเดียวสร้าง Property + กำหนด Type + ผูก this อัตโนมัติ!
  constructor(
    public readonly id: string,
    public email: string,
    private age: number
  ) {}
}`
    },
    {
      id: 5,
      title: "เสาหลักที่ 1: การห่อหุ้มข้อมูล (Encapsulation)",
      bullets: [
        "ปัญหาใหญ่ของการเขียนโปรแกรมทั่วไป: ถ้าใครๆ ก็เข้าถึงและแก้ไขตัวแปรข้างในออบเจกต์ได้โดยตรง จะทำให้ข้อมูลเสียหาย (Data Corruption)",
        "ตัวอย่าง: มีคนเขียนคำสั่ง `account.balance = -999999;` หรือ `product.price = -50;`",
        "หลักการ Encapsulation (Information Hiding):",
        "• ซ่อนข้อมูลสำคัญไว้เป็นความลับภายในคลาส (Information Hiding)",
        "• อนุญาตให้คนภายนอกเข้าถึงหรือแก้ไขผ่าน 'ช่องทางควบคุม (Public Methods หรือ Getters/Setters)' ที่มีตรรกะตรวจสอบความถูกต้องแล้วเท่านั้น"
      ]
    },
    {
      id: 6,
      title: "การควบคุมสิทธิ์เข้าถึงข้อมูล: JS (#private) vs TS Access Modifiers",
      bullets: [
        "ใน JavaScript (ES2022+) ใช้ `#` นำหน้าชื่อฟิลด์ เช่น `#balance` -> บังคับซ่อนจริงในระดับ Runtime (ใครแอบเข้าถึงจะ Error ทันที)",
        "ต่อยอดใน TypeScript ใช้คีย์เวิร์ดตามมาตรฐาน OOP สากล:",
        "• `public`: เข้าถึงได้จากทุกที่ (ค่า Default)",
        "• `private`: เข้าถึงได้เฉพาะภายในคลาสตัวเองเท่านั้น",
        "• `protected`: เข้าถึงได้ในคลาสตัวเองและคลาสลูกที่สืบทอดไป",
        "• `readonly`: อ่านได้อย่างเดียว ห้ามแก้ไขหลังสร้างออบเจกต์"
      ]
    },
    {
      id: 7,
      title: "เปรียบเทียบการทำ Private: JavaScript (#) vs TypeScript (private)",
      bullets: [
        "ใน JavaScript (ES2022+): ใช้ `#balance = 0;` — ปลอดภัยระดับ Runtime จริง ๆ",
        "ต่อยอดใน TypeScript: ใช้ `private balance: number = 0;` ให้ VS Code ขีดเส้นใต้สีแดงเตือนตั้งแต่ก่อนรันโปรแกรม"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ใช้เครื่องหมาย #)
class BankAccount {
  #balance = 0;
  deposit(amount) {
    if (amount <= 0) throw new Error("ยอดเงินต้องมากกว่า 0");
    this.#balance += amount;
  }
}
const acc = new BankAccount();
// acc.#balance = 500; // SyntaxError ตอนรัน`,
      tsCode: `// TypeScript (ใช้คีย์เวิร์ด private มาตรฐาน)
class BankAccount {
  private balance: number = 0;

  public deposit(amount: number): void {
    if (amount <= 0) throw new Error("ยอดเงินต้องมากกว่า 0");
    this.balance += amount;
  }
}
const acc = new BankAccount();
// acc.balance = 500; // TS ขีดเส้นแดงเตือนทันทีตั้งแต่ยังไม่ได้รัน!`
    },
    {
      id: 8,
      title: "เกตเตอร์และเซตเตอร์ (Getters & Setters)",
      bullets: [
        "Getter (`get`): เมธอดสำหรับอ่านค่าข้อมูล โดยภายนอกเรียกใช้เสมือนเป็น Property ตัวหนึ่ง",
        "Setter (`set`): เมธอดสำหรับกำหนดค่าข้อมูล โดยเราสามารถเขียนคำสั่ง `if` ตรวจสอบความถูกต้องก่อนบันทึกจริงได้",
        "ประโยชน์: ป้องกันไม่ให้ข้อมูลที่ไม่สมเหตุสมผลหลุดรอดเข้าไปในระบบ"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES2022+ #salary)
class Employee {
  #salary = 15000;

  get salary() {
    return this.#salary;
  }

  set salary(newSalary) {
    if (newSalary < 15000) {
      throw new Error("เงินเดือนต้องไม่ต่ำกว่าค่าจ้างขั้นต่ำ 15,000 บาท");
    }
    this.#salary = newSalary;
  }
}

const emp = new Employee();
emp.salary = 18000;
console.log("เงินเดือนล่าสุด:", emp.salary); // 18000`,
      tsCode: `// TS
class Employee {
  private _salary: number = 15000;

  public get salary(): number {
    return this._salary;
  }

  public set salary(newSalary: number) {
    if (newSalary < 15000) {
      throw new Error("เงินเดือนต้องไม่ต่ำกว่าค่าจ้างขั้นต่ำ 15,000 บาท");
    }
    this._salary = newSalary;
  }
}`
    },
    {
      id: 9,
      title: "สมาชิกแบบสแตติก (Static Members)",
      bullets: [
        "Instance Member: เป็นของออบเจกต์แต่ละตัว แต่ละตัวมีค่าไม่เกี่ยวข้องกัน",
        "Static Member (`static`): เป็นของ 'ตัวคลาสโดยตรง' มีชุดเดียวในหน่วยความจำตลอดการทำงานของโปรแกรม",
        "การเรียกใช้งาน: เรียกผ่านชื่อคลาสโดยตรง เช่น `ClassName.staticProperty` หรือ `ClassName.staticMethod()` โดยไม่ต้อง `new`",
        "ตัวอย่างการใช้งาน: เก็บค่านับจำนวนออบเจกต์ที่ถูกสร้างขึ้นทั้งหมด, หรือสร้าง Factory / Helper Methods"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript
class Order {
  static totalOrders = 0;

  constructor(orderId) {
    this.orderId = orderId;
    Order.totalOrders++;
  }

  static getReport() {
    return \`ยอดคำสั่งซื้อสะสมทั้งหมด: \${Order.totalOrders} รายการ\`;
  }
}

new Order("ORD-01");
new Order("ORD-02");
console.log(Order.getReport()); // 2 รายการ`,
      tsCode: `// TS
class Order {
  public static totalOrders: number = 0;

  constructor(public readonly orderId: string) {
    Order.totalOrders++;
  }

  public static getReport(): string {
    return \`ยอดคำสั่งซื้อสะสมทั้งหมด: \${Order.totalOrders} รายการ\`;
  }
}`
    },
    {
      id: 10,
      title: "การออกแบบแผนภาพคลาส (UML Class Diagram)",
      bullets: [
        "UML (Unified Modeling Language): ภาษาสัญลักษณ์มาตรฐานสากลสำหรับสื่อสารการออกแบบซอฟต์แวร์",
        "กล่องคลาสแบ่งออกเป็น 3 ส่วน (3 Compartments):",
        "1. ส่วนบน: ชื่อคลาส (Class Name)",
        "2. ส่วนกลาง: รายการคุณลักษณะ (Attributes / Properties)",
        "3. ส่วนล่าง: รายการพฤติกรรมหรือเมธอด (Methods / Operations)",
        "สัญลักษณ์การมองเห็น (Visibility Symbols):",
        "• `+` แทน `public`",
        "• `-` แทน `private`",
        "• `#` แทน `protected`"
      ],
      diagramMermaid: `classDiagram
        class BankAccount {
          -string accountNumber
          -number balance
          +deposit(amount: number) void
          +withdraw(amount: number) boolean
          +getBalance() number
        }`
    },
    {
      id: 11,
      title: "การแปลง UML Class Diagram สู่โค้ด JavaScript (และ TypeScript)",
      bullets: [
        "เมื่อเห็นแผนภาพ UML สามารถแปลงเป็นโค้ด Modern JavaScript (ES2022) และ TypeScript ได้ตรงไปตรงมา:",
        "1. `-` (`private`) -> ใช้ `#` ใน JavaScript (หรือ `private` ใน TypeScript)",
        "2. `+` (`public`) -> เมธอด/พร็อพเพอร์ตี้ปกติใน JavaScript (หรือ `public` ใน TypeScript)",
        "3. ชนิดข้อมูลหลังเครื่องหมาย `:` นำไปใช้ตรวจสอบค่าใน JS และเขียน Type Annotation ใน TS"
      ],
      hasCode: true,
      jsCode: `// แปลงเป็น JavaScript (ES2022+) ตรงตาม UML
class BankAccount {
  #accountNumber;
  #balance = 0;

  constructor(accountNumber) {
    this.#accountNumber = accountNumber;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("ยอดเงินต้องมากกว่า 0");
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount > this.#balance) return false;
    this.#balance -= amount;
    return true;
  }

  getBalance() {
    return this.#balance;
  }
}`,
      tsCode: `// แปลงเป็น TypeScript ตรงตาม UML เป๊ะๆ
class BankAccount {
  private accountNumber: string;
  private balance: number = 0;

  constructor(accountNumber: string) {
    this.accountNumber = accountNumber;
  }

  public deposit(amount: number): void {
    if (amount <= 0) throw new Error("ยอดเงินต้องมากกว่า 0");
    this.balance += amount;
  }

  public withdraw(amount: number): boolean {
    if (amount > this.balance) return false;
    this.balance -= amount;
    return true;
  }

  public getBalance(): number {
    return this.balance;
  }
}`
    },
    {
      id: 12,
      title: "การเขียน Unit Test เพื่อทดสอบคลาสด้วย Vitest",
      bullets: [
        "คลาสที่มีการทำ Encapsulation จะสามารถเขียน Unit Test ยืนยันกฎเกณฑ์ทางธุรกิจได้อย่างแม่นยำ",
        "ทดสอบว่าเมธอด `deposit` เพิ่มเงินถูกต้อง และทดสอบว่าเมธอด `withdraw` ปฏิเสธเมื่อเงินไม่พอ"
      ],
      hasCode: true,
      jsCode: `// BankAccount.test.js (JavaScript + Vitest)
import { describe, it, expect } from "vitest";
import { BankAccount } from "./BankAccount.js";

describe("BankAccount Test (JavaScript)", () => {
  it("ควรฝากเงินเข้าบัญชีได้ถูกต้อง", () => {
    const acc = new BankAccount("001");
    acc.deposit(500);
    expect(acc.getBalance()).toBe(500);
  });

  it("ควรปฏิเสธการถอนเงินเกินบัญชี", () => {
    const acc = new BankAccount("001");
    acc.deposit(200);
    expect(acc.withdraw(500)).toBe(false);
    expect(acc.getBalance()).toBe(200);
  });
});`,
      tsCode: `// account.test.ts
import { describe, it, expect } from "vitest";
import { BankAccount } from "./BankAccount";

describe("BankAccount Test (TypeScript)", () => {
  it("ควรฝากเงินเข้าบัญชีได้ถูกต้อง", () => {
    const acc = new BankAccount("001");
    acc.deposit(500);
    expect(acc.getBalance()).toBe(500);
  });

  it("ควรปฏิเสธการถอนเงินเกินบัญชี", () => {
    const acc = new BankAccount("001");
    acc.deposit(200);
    const success: boolean = acc.withdraw(500);
    expect(success).toBe(false);
    expect(acc.getBalance()).toBe(200);
  });
});`
    },
    {
      id: 13,
      title: "หมุดหมายโครงงานที่ 1: ส่งแบบร่างโครงงาน (สัปดาห์ที่ 7)",
      bullets: [
        "กำหนดส่ง: ปลายสัปดาห์ที่ 7 (น้ำหนัก 3% ของโครงงาน)",
        "สิ่งที่นักศึกษา (กลุ่มละ 2 คน) ต้องส่งมอบ:",
        "1. เอกสาร Problem Domain: เลือกโจทย์ระบบธุรกิจ 1 ระบบ (เช่น ระบบห้องสมุด, โรงแรม, คลินิก, คลังสินค้า)",
        "2. แผนภาพ UML Class Diagram: ออกแบบคลาสที่เกี่ยวข้องอย่างน้อย 4 คลาส พร้อมระบุ Properties, Methods, และ Visibility (+, -)",
        "3. แผนภาพแสดงความสัมพันธ์เบื้องต้นระหว่างคลาส",
        "รูปแบบการส่ง: ส่งไฟล์ PDF หรือลิงก์ Mermaid Diagram ใน GitHub Repository"
      ]
    },
    {
      id: 14,
      title: "เตรียมตัวสอบย่อยครั้งที่ 2 (Quiz 2 - ไม่ใช้ AI)",
      bullets: [
        "กำหนดการ: สัปดาห์ที่ 7 ในห้องปฏิบัติการ FMS504 (20 นาที)",
        "หัวข้อที่ออกสอบ:",
        "• การเขียน Class, Constructor และเมธอดใน Modern JavaScript",
        "• การบังคับใช้ Encapsulation ด้วย `#private` และการเขียน Getter/Setter ตรวจสอบค่า",
        "• การอ่านแผนภาพ UML แล้วเขียนโค้ดตามที่กำหนดให้ถูกต้อง",
        "กติกา: สอบเดี่ยว ปิดการใช้ AI ทุกชนิด"
      ]
    },
    {
      id: 15,
      title: "เตรียมตัวสอบกลางภาค (Midterm Exam - 20%)",
      bullets: [
        "กำหนดการ: สัปดาห์ที่ 8 ในห้องแล็บ FMS504 (ระยะเวลา 2 ชั่วโมงเต็ม)",
        "ขอบเขตเนื้อหา: บทที่ 1 ถึง บทที่ 5 (Modern JS / OOP, Validation, Arrays, Unit Testing, และ Class Design)",
        "รูปแบบข้อสอบ: สอบปฏิบัติการเขียนโปรแกรมบนเครื่องคอมพิวเตอร์ตามโจทย์สเปกระบบธุรกิจ",
        "เกณฑ์การให้คะแนน: โค้ดรันผ่าน, ออกแบบคลาสถูกต้อง, มีการห่อหุ้มข้อมูล, และชุดทดสอบ Vitest รันผ่านครบถ้วน"
      ]
    },
    {
      id: 16,
      title: "สรุปบทที่ 5 และข้อปฏิบัติประจำสัปดาห์",
      bullets: [
        "สรุป: คลาสคือพิมพ์เขียว ออบเจกต์คือของจริง และ Encapsulation (`#private` + Getter/Setter) คือเกราะป้องกันข้อมูลทางธุรกิจ",
        "สิ่งที่นักศึกษาต้องทำในสัปดาห์นี้:",
        "1. ทำใบงานที่ 5 (`calculator.js`): ต่อยอดเครื่องคิดเลขจากใบงานที่ 4 ด้วย `#result`, Getter/Setter, `static` และรัน Vitest 7 เคส",
        "2. ประชุมกับคู่โครงงาน เพื่อสรุปหัวข้อโครงงานและวาด UML Class Diagram ส่งในสัปดาห์ที่ 7",
        "3. ทบทวนเนื้อหาบทที่ 1–5 เพื่อเตรียมพร้อมสอบกลางภาคในสัปดาห์ที่ 8"
      ]
    }
  ]
};
