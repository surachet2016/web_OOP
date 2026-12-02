import { ChapterSlides } from './types';

export const CH5_SLIDES: ChapterSlides = {
  chapterId: "ch5",
  chapterNumber: 5,
  titleTh: "บทที่ 5: คลาส วัตถุ และการห่อหุ้มข้อมูล (Encapsulation)",
  titleEn: "Classes, Objects, UML Diagrams & Encapsulation",
  weekRange: "สัปดาห์ที่ 6 - 7",
  description: "แม่พิมพ์และออบเจกต์จริง, Constructor, Parameter Properties, เสาหลักที่ 1: Encapsulation, สิทธิ์การเข้าถึง (private, protected, public, readonly), Getters/Setters, UML Class Diagram, และส่งแบบร่างโครงงานครั้งที่ 1",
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
      jsCode: `// === JavaScript (ES6) ===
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
      title: "ทางลัดใน TypeScript: Parameter Properties",
      bullets: [
        "ในภาษาอย่าง Java หรือ TypeScript แบบเดิม เราต้องเขียนชื่อ Property ถึง 3 รอบ (ประกาศ, ใน parameter, และ `this.x = x`)",
        "TypeScript มีไวยากรณ์พิเศษที่เรียกว่า 'Parameter Properties':",
        "เพียงใส่ Access Modifier (`public`, `private`, `readonly`) หน้าพารามิเตอร์ใน constructor TypeScript จะสร้างฟิลด์และผูกค่าให้ทันทีในบรรทัดเดียว!",
        "ประโยชน์: โค้ดสั้นลง สะอาด และลดโอกาสลืมกำหนดค่า `this.x = x`"
      ],
      hasCode: true,
      jsCode: `// JS: ต้องเขียน this ทุกตัว
class User {
  constructor(id, email) {
    this.id = id;
    this.email = email;
  }
}`,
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
      title: "สิทธิ์การเข้าถึง (Access Modifiers) ใน TypeScript",
      bullets: [
        "1. `public`: เข้าถึงได้จากทุกที่ ทั้งภายในและภายนอกคลาส (เป็นค่า Default หากไม่ระบุ)",
        "2. `private`: เข้าถึงได้ 'เฉพาะภายในคลาสของตัวเองเท่านั้น' ห้ามภายนอกหรือคลาสลูกเข้าถึง",
        "3. `protected`: เข้าถึงได้เฉพาะ 'ภายในคลาสของตัวเอง' และ 'คลาสลูกที่สืบทอดไป (Subclasses)'",
        "4. `readonly`: กำหนดค่าได้เฉพาะตอนประกาศหรือภายใน constructor เท่านั้น หลังจากนั้นอ่านได้อย่างเดียว ห้ามแก้ไข"
      ]
    },
    {
      id: 7,
      title: "เปรียบเทียบการทำ Private: JS ES2022 (#) vs TypeScript (private)",
      bullets: [
        "ใน JavaScript ยุคใหม่ ใช้เครื่องหมาย `#` นำหน้าชื่อตัวแปร เช่น `#balance`",
        "ใน TypeScript ใช้คำว่า `private balance: number` ซึ่งตรงตามหลักทฤษฎี OOP สากล (เหมือน Java และ C#)",
        "VS Code จะขีดเส้นใต้สีแดงเตือนทันทีเมื่อมีโค้ดภายนอกพยายามแอบเข้าถึงตัวแปร private"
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
      jsCode: `// JS
class Employee {
  get salary() { return this._salary; }
  set salary(val) {
    if (val < 15000) throw new Error("เงินเดือนต่ำกว่าขั้นต่ำ");
    this._salary = val;
  }
}`,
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
      jsCode: `// JS
class Order {
  static orderCount = 0;
  constructor() { Order.orderCount++; }
}`,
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
      title: "การแปลง UML Class Diagram สู่โค้ด TypeScript",
      bullets: [
        "เมื่อเห็นแผนภาพ UML สามารถแปลงเป็นโค้ดได้อย่างตรงไปตรงมา:",
        "1. `-` กลายเป็น `private`",
        "2. `+` กลายเป็น `public`",
        "3. ชนิดข้อมูลหลังเครื่องหมาย `:` กลายเป็น Type Annotation ใน TypeScript"
      ],
      hasCode: true,
      jsCode: `// แปลงเป็น JS
class BankAccount {
  #accountNumber;
  #balance = 0;
  constructor(accountNumber) {
    this.#accountNumber = accountNumber;
  }
  deposit(amount) { this.#balance += amount; }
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
      jsCode: `// account.test.js
import { describe, it, expect } from "vitest";

describe("BankAccount Test", () => {
  it("ควรฝากเงินเข้าบัญชีได้ถูกต้อง", () => {
    const acc = new BankAccount("001");
    acc.deposit(500);
    expect(acc.getBalance()).toBe(500);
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
        "• การเขียน Class, Constructor และ Parameter Properties ใน TypeScript",
        "• การบังคับใช้ Encapsulation ด้วย `private` และการเขียน Getter/Setter",
        "• การอ่านแผนภาพ UML แล้วเขียนโค้ดตามที่กำหนดให้ถูกต้อง",
        "กติกา: สอบเดี่ยว ปิดการใช้ AI ทุกชนิด"
      ]
    },
    {
      id: 15,
      title: "เตรียมตัวสอบกลางภาค (Midterm Exam - 20%)",
      bullets: [
        "กำหนดการ: สัปดาห์ที่ 8 ในห้องแล็บ FMS504 (ระยะเวลา 2 ชั่วโมงเต็ม)",
        "ขอบเขตเนื้อหา: บทที่ 1 ถึง บทที่ 5 (การตั้งค่า, Type System, Arrays, Unit Testing, และ Class Design)",
        "รูปแบบข้อสอบ: สอบปฏิบัติการเขียนโปรแกรมบนเครื่องคอมพิวเตอร์ตามโจทย์สเปกระบบธุรกิจ",
        "เกณฑ์การให้คะแนน: โค้ดคอมไพล์ผ่าน, ออกแบบคลาสถูกต้อง, มีการห่อหุ้มข้อมูล, และชุดทดสอบ Vitest รันผ่านครบถ้วน"
      ]
    },
    {
      id: 16,
      title: "สรุปบทที่ 5 และข้อปฏิบัติประจำสัปดาห์",
      bullets: [
        "สรุป: คลาสคือพิมพ์เขียว ออบเจกต์คือของจริง และ Encapsulation คือเกราะป้องกันข้อมูลทางธุรกิจ",
        "สิ่งที่นักศึกษาต้องทำในสัปดาห์นี้:",
        "1. ทำใบงานที่ 5: ออกแบบคลาส Product และ BankAccount พร้อมเขียน Vitest",
        "2. ประชุมกับคู่โครงงาน เพื่อสรุปหัวข้อโครงงานและวาด UML Class Diagram ส่งในสัปดาห์ที่ 7",
        "3. ทบทวนเนื้อหาบทที่ 1–5 เพื่อเตรียมพร้อมสอบกลางภาคในสัปดาห์ที่ 8"
      ]
    }
  ]
};
