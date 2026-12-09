import { ChapterSlides } from './types';

export const CH6_SLIDES: ChapterSlides = {
  chapterId: "ch6",
  chapterNumber: 6,
  titleTh: "บทที่ 6: ความสัมพันธ์ระหว่างคลาสและการสืบทอด (Inheritance)",
  titleEn: "Association, Composition & Inheritance",
  weekRange: "สัปดาห์ที่ 9",
  description: "เสาหลักที่ 2: การสืบทอดคุณสมบัติด้วย extends และ super(), ความสัมพันธ์แบบ is-a vs has-a, Composition over Inheritance, และการนำโค้ดกลับมาใช้ใหม่ในระบบธุรกิจ",
  totalSlides: 14,
  slides: [
    {
      id: 1,
      title: "บทที่ 6: ความสัมพันธ์ระหว่างคลาสและการสืบทอด (Inheritance)",
      subtitle: "การสร้างสถาปัตยกรรมคลาสที่เชื่อมโยงกันอย่างมีระเบียบและนำโค้ดกลับมาใช้ใหม่",
      bullets: [
        "หลังจากการสอบกลางภาคในสัปดาห์ที่ 8 เราเข้าสู่เนื้อหา OOP ขั้นสูง (Advanced OOP)",
        "ในระบบซอฟต์แวร์จริง คลาสไม่ได้อยู่โดดเดี่ยวตัวเดียว แต่มีความสัมพันธ์และการทำงานร่วมกัน",
        "เป้าหมายของบทที่ 6:",
        "1. เข้าใจรูปแบบความสัมพันธ์หลัก 3 แบบ: Association, Composition, และ Inheritance",
        "2. เรียนรู้เสาหลักที่ 2 ของ OOP: การสืบทอดคุณสมบัติ (Inheritance)",
        "3. เข้าใจหลักการออกแบบ 'Favor Composition over Inheritance' เพื่อสร้างระบบที่ยืดหยุ่น"
      ]
    },
    {
      id: 2,
      title: "รูปแบบความสัมพันธ์ระหว่างคลาส (Class Relationships)",
      bullets: [
        "1. Association (ความสัมพันธ์แบบเรียกใช้ - 'uses-a'): คลาสหนึ่งส่งข้อความหรือเรียกใช้บริการของอีกคลาส เช่น พนักงาน ขับ รถยนต์",
        "2. Composition / Aggregation (ความสัมพันธ์แบบประกอบกัน - 'has-a'): ออบเจกต์หนึ่งเป็นส่วนประกอบของอีกออบเจกต์ เช่น คำสั่งซื้อ 'มี' รายการสินค้า",
        "3. Inheritance (ความสัมพันธ์แบบสืบทอด - 'is-a'): คลาสหนึ่งเป็นชนิดย่อยของอีกคลาส เช่น รถยนต์ไฟฟ้า 'เป็นชนิดหนึ่งของ' ยานพาหนะ"
      ],
      diagramMermaid: `flowchart TD
        Rel["ความสัมพันธ์ระหว่างคลาส"] --> Ass["🤝 Association (uses-a)<br/>เรียกใช้งานชั่วคราว"]
        Rel --> Comp["🧩 Composition (has-a)<br/>ประกอบเป็นส่วนหนึ่ง"]
        Rel --> Inh["🧬 Inheritance (is-a)<br/>สืบทอดสายเลือดเดียวกัน"]`
    },
    {
      id: 3,
      title: "ความสัมพันธ์แบบ Composition (has-a) ในธุรกิจ",
      bullets: [
        "ในโลกความจริง โครงสร้างธุรกิจส่วนใหญ่ถูกจำลองด้วย Composition:",
        "• ลูกค้า (Customer) มี บัญชีธนาคาร (BankAccount)",
        "• ใบสั่งซื้อ (Order) มี รายการสินค้า (OrderItem) หลายรายการ",
        "• รถยนต์ (Car) มี เครื่องยนต์ (Engine)",
        "จุดเด่น: เปลี่ยนแปลงส่วนประกอบภายในได้ง่าย โดยไม่ส่งผลกระทบต่อโครงสร้างระดับสูง"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): Composition (Order has OrderItem[])
class OrderItem {
  constructor(name, price, qty) {
    this.name = name;
    this.price = price;
    this.qty = qty;
  }
  getSubtotal() {
    return this.price * this.qty;
  }
}

class Order {
  #items = []; // Composition: Order has items
  constructor(orderId) {
    this.orderId = orderId;
  }
  addItem(item) {
    this.#items.push(item);
  }
  calculateTotal() {
    return this.#items.reduce((sum, item) => sum + item.getSubtotal(), 0);
  }
}`,
      tsCode: `// TS
class OrderItem {
  constructor(
    public readonly name: string,
    public readonly price: number,
    public readonly qty: number
  ) {}

  public getSubtotal(): number {
    return this.price * this.qty;
  }
}

class Order {
  private items: OrderItem[] = []; // Composition (has-a)

  constructor(public readonly orderId: string) {}

  public addItem(item: OrderItem): void {
    this.items.push(item);
  }

  public calculateTotal(): number {
    return this.items.reduce((sum, item) => sum + item.getSubtotal(), 0);
  }
}`
    },
    {
      id: 4,
      title: "เสาหลักที่ 2: การสืบทอดคุณสมบัติ (Inheritance - is-a)",
      bullets: [
        "แนวคิด: เมื่อเรามีกลุ่มของคลาสที่มีคุณลักษณะหรือพฤติกรรมพื้นฐานเหมือนกัน เราสามารถดึงส่วนที่เหมือนกันนั้นขึ้นไปสร้างเป็น 'คลาสแม่ (Superclass / Base Class / Parent Class)'",
        "จากนั้นให้ 'คลาสลูก (Subclass / Derived Class / Child Class)' ทำการสืบทอดคุณสมบัตินั้นลงมา",
        "ประโยชน์:",
        "• ลดการเขียนโค้ดซ้ำซ้อน (Code Reuse)",
        "• เมื่อแก้ไขบั๊กที่คลาสแม่ คลาสลูกทุกคลาสจะได้รับประโยชน์ทันทีโดยอัตโนมัติ"
      ]
    },
    {
      id: 5,
      title: "ไวยากรณ์การสืบทอด: extends และ super()",
      bullets: [
        "`extends`: คำสั่งที่ใช้บอกว่าคลาสนี้ต้องการสืบทอดมาจากคลาสแม่ใด",
        "`super(...)`: คำสั่งสำหรับ 'เรียก constructor ของคลาสแม่' เพื่อส่งผ่านค่าเริ่มต้น",
        "⚠️ กฎเหล็ก: ใน constructor ของคลาสลูก คุณ 'ต้องเรียก `super(...)` เป็นคำสั่งแรกสุด' ก่อนที่จะใช้คำสั่ง `this` เสมอ"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): extends & super()
class Person {
  constructor(name, nationalId) {
    this.name = name;
    this.nationalId = nationalId;
  }

  getBio() {
    return \`ชื่อ: \${this.name} (รหัส ปชช: \${this.nationalId})\`;
  }
}

class Student extends Person {
  constructor(name, nationalId, studentId, gpa) {
    super(name, nationalId); // เรียก constructor แม่เป็นคำสั่งแรก
    this.studentId = studentId;
    this.gpa = gpa;
  }
}

const std = new Student("สมหญิง", "1960100123456", "66010002", 3.65);
console.log(std.getBio(), "| GPA:", std.gpa);`,
      tsCode: `// TS
class Person {
  constructor(
    public readonly name: string,
    public readonly nationalId: string
  ) {}

  public getBio(): string {
    return \`ชื่อ: \${this.name} (รหัส ปชช: \${this.nationalId})\`;
  }
}

class Student extends Person {
  constructor(
    name: string,
    nationalId: string,
    public readonly studentId: string,
    public gpa: number
  ) {
    super(name, nationalId); // ส่งค่าให้คลาสแม่
  }
}`
    },
    {
      id: 6,
      title: "การเข้าถึงข้อมูลระหว่างแม่-ลูก (_protected ใน JS vs protected ใน TS)",
      bullets: [
        "ทบทวน: `#balance` ใน JavaScript (และ `private` ใน TS) ซ่อนจากคลาสลูกด้วย จึงเข้าถึงจาก `extends` ไม่ได้",
        "• ใน JavaScript (ES6+): นิยมใช้ `_balance` (Leading Underscore) หรือให้คลาสแม่เตรียม Getter/Setter ไว้ให้คลาสลูกใช้งาน",
        "• ต่อยอดใน TypeScript: มีคีย์เวิร์ด `protected` ให้คลาสลูกเข้าถึงได้โดยตรง แต่ยังห้ามบุคคลภายนอกเรียกใช้"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): ใช้ _balance ร่วมกับ protected helper method
class BankAccount {
  constructor() {
    this._balance = 0; // สัญลักษณ์สื่อสารว่าใช้ภายในแม่และคลาสลูกเท่านั้น
  }

  deposit(amount) {
    if (amount > 0) this._balance += amount;
  }

  get balance() {
    return this._balance;
  }
}

class SavingsAccount extends BankAccount {
  addMonthlyInterest(rate) {
    this._balance += this._balance * (rate / 100);
  }
}`,
      tsCode: `// TS: มี protected ชัดเจน
class BankAccount {
  protected balance: number = 0; // คลาสลูกใช้งานได้ แต่คนนอกแตะไม่ได้

  public deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }
}

class SavingsAccount extends BankAccount {
  public addMonthlyInterest(rate: number): void {
    // เข้าถึง this.balance ได้โดยตรงเพราะเป็น protected
    this.balance += this.balance * (rate / 100);
  }
}`
    },
    {
      id: 7,
      title: "การเขียนทับเมธอด (Method Overriding) และคีย์เวิร์ด override",
      bullets: [
        "Method Overriding คือการที่คลาสลูกสร้างเมธอดชื่อเดิม ซิกเนเจอร์เดิม เพื่อปรับเปลี่ยนพฤติกรรมให้เหมาะสมกับตัวเอง",
        "คลาสลูกสามารถเรียกพฤติกรรมเดิมของแม่มาใช้งานร่วมด้วยได้ผ่าน `super.methodName()`",
        "ใน TypeScript มีคีย์เวิร์ด `override` บังคับเช็คว่าเราสะกดชื่อเมธอดตรงกับคลาสแม่จริงหรือไม่ ป้องกันการสะกดชื่อผิดพลาดเงียบๆ"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): Method Overriding & super.method()
class Employee {
  calcSalary() {
    return 15000;
  }
}

class Manager extends Employee {
  constructor(bonus) {
    super();
    this.bonus = bonus;
  }

  // Override เมธอดของคลาสแม่
  calcSalary() {
    return super.calcSalary() + this.bonus;
  }
}

const mgr = new Manager(5000);
console.log("รายได้ผู้จัดการ:", mgr.calcSalary()); // 20000`,
      tsCode: `// TS: ชัดเจนและปลอดภัยด้วย keyword override
class Employee {
  public calcSalary(): number { return 15000; }
}

class Manager extends Employee {
  constructor(public bonus: number) {
    super();
  }

  // ใช้ override เพื่อยืนยันเจตนา
  public override calcSalary(): number {
    return super.calcSalary() + this.bonus;
  }
}`
    },
    {
      id: 8,
      title: "ทำไม JavaScript / TypeScript ถึงสืบทอดได้ทีละ 1 คลาสเท่านั้น?",
      bullets: [
        "ในบางภาษา (เช่น C++) ยอมให้คลาสหนึ่งสืบทอดจากแม่หลายคลาสพร้อมกันได้ (Multiple Inheritance)",
        "ปัญหา 'The Deadly Diamond Problem':",
        "• ถ้าคลาสแม่ A มีเมธอด `run()`, คลาส B และ C สืบทอดไปแล้วแก้เมธอด `run()` คนละแบบ",
        "• เมื่อคลาส D สืบทอดจากทั้ง B และ C แล้วสั่ง `d.run()` -> ระบบจะไม่รู้ว่าต้องเรียกของ B หรือ C กันแน่!",
        "ทางออกของ JavaScript / TypeScript:",
        "• อนุญาตให้ `extends` คลาสแม่ได้เพียง '1 คลาสเท่านั้น (Single Class Inheritance)'",
        "• และใช้ Composition (หรือหลาย Interface ใน TypeScript) แทนการสืบทอดหลายแม่ (จะเรียนในบทที่ 7)"
      ]
    },
    {
      id: 9,
      title: "หลักการ Liskov Substitution Principle (LSP) เบื้องต้น",
      bullets: [
        "LSP คือหนึ่งในหลักการ SOLID ที่มีชื่อเสียง:",
        "\"ออบเจกต์ของคลาสลูก จะต้องสามารถถูกนำไปใช้แทนที่ออบเจกต์ของคลาสแม่ได้เสมอ โดยไม่ทำให้โปรแกรมทำงานผิดพลาด\"",
        "ตัวอย่างคลาสสิกที่ผิด LSP: สี่เหลี่ยมจัตุรัส (Square) สืบทอดจาก สี่เหลี่ยมผืนผ้า (Rectangle)",
        "• เมื่อคนสั่ง `setHeight(10)` แล้วคาดหวังว่า `width` จะยังคงเดิม แต่ Square ดันไปเปลี่ยน `width` เป็น 10 ด้วย ทำให้ระบบคำนวณพื้นที่พัง!",
        "ข้อคิด: อย่าสืบทอดเพียงเพราะมันมีข้อมูลคล้ายกัน แต่ต้องเป็นชนิดเดียวกันในเชิงพฤติกรรมจริง"
      ]
    },
    {
      id: 10,
      title: "กฎเหล็กการออกแบบ: Favor Composition over Inheritance",
      bullets: [
        "ทำไมสถาปัตยกรรมซอฟต์แวร์สมัยใหม่จึงแนะนำให้ใช้ Composition มากกว่า Inheritance?",
        "1. Inheritance ผูกมัดแน่นเกินไป (Tight Coupling): หากเปลี่ยนโค้ดในคลาสแม่ อาจทำให้คลาสลูกทั้งหมดพังโดยไม่รู้ตัว (Fragile Base Class)",
        "2. Composition ยืดหยุ่นกว่า (Loose Coupling): สามารถสลับเปลี่ยนพฤติกรรมหรือชิ้นส่วนได้แบบไดนามิกตอนรันไทม์ (Dependency Injection)",
        "คำถามช่วยตัดสินใจ: คลาสลูก 'เป็นชนิดหนึ่งของแม่จริงหรือไม่ (is-a)' หรือแค่ 'อยากยืมโค้ดมาใช้ (has-a)'?"
      ]
    },
    {
      id: 11,
      title: "กรณีศึกษาทางธุรกิจ: ระบบคำนวณพนักงาน",
      bullets: [
        "ออกแบบโครงสร้างบริษัท:",
        "• Base Class: `Employee` (เก็บ id, name, baseSalary)",
        "• Subclass 1: `FullTimeEmployee` (มีประกันสังคม, โบนัสประจำปี)",
        "• Subclass 2: `HourlyEmployee` (คิดค่าจ้างตามชั่วโมงทำงาน)",
        "• Subclass 3: `CommissionEmployee` (คิดค่าคอมมิชชั่นตามยอดขาย)"
      ],
      diagramMermaid: `classDiagram
        Employee <|-- FullTimeEmployee
        Employee <|-- HourlyEmployee
        Employee <|-- CommissionEmployee
        class Employee {
          +string id
          +string name
          +number baseSalary
          +calculatePay() number
        }`
    },
    {
      id: 12,
      title: "การเขียน Unit Test ทดสอบ Inheritance ด้วย Vitest",
      bullets: [
        "ทดสอบว่าคลาสลูกคำนวณเงินเดือนตามสูตรของตนเองถูกต้อง และคุณสมบัติของคลาสแม่ยังคงทำงานได้ตามปกติ"
      ],
      hasCode: true,
      jsCode: `// Employee.test.js (JavaScript + Vitest)
import { describe, it, expect } from "vitest";
import { Employee, Manager } from "./Employee.js";

describe("Inheritance Test (JavaScript)", () => {
  it("Manager ควรได้รับเงินเดือนฐานบวกโบนัส", () => {
    const mgr = new Manager(5000);
    expect(mgr.calcSalary()).toBe(20000);
  });

  it("ควรเป็น Instance ของ Employee ด้วย", () => {
    const mgr = new Manager(5000);
    expect(mgr instanceof Employee).toBe(true);
  });
});`,
      tsCode: `// employee.test.ts
import { describe, it, expect } from "vitest";
import { Employee, Manager } from "./Employee";

describe("Inheritance Test (TypeScript)", () => {
  it("Manager ควรได้รับเงินเดือนฐานบวกโบนัส", () => {
    const mgr = new Manager(5000);
    expect(mgr.calcSalary()).toBe(20000);
  });

  it("ควรเป็น Instance ของ Employee ด้วย", () => {
    const mgr = new Manager(5000);
    expect(mgr instanceof Employee).toBe(true);
  });
});`
    },
    {
      id: 13,
      title: "ข้อควรระวังในการใช้ AI ออกแบบ Inheritance Hierarchy",
      bullets: [
        "เมื่อขอให้ AI ช่วยออกแบบระบบ AI มักจะเสนอการทำ Inheritance ที่ลึกเกินไป (เช่น A -> B -> C -> D -> E)",
        "คำแนะนำในการตรวจทาน:",
        "• ความลึกของ Inheritance ไม่ควรเกิน 2–3 ระดับ",
        "• หากพบว่าคลาสลูกมีเมธอดหลายตัวที่ 'ไม่ได้ใช้งาน' แต่ต้องรับมรดกมา ให้เปลี่ยนมาใช้ Interface หรือ Composition แทน"
      ]
    },
    {
      id: 14,
      title: "สรุปบทที่ 6 และกิจกรรมปฏิบัติการใบงานที่ 6",
      bullets: [
        "สรุป: Inheritance คือเสาหลักที่ 2 ช่วยนำโค้ดกลับมาใช้ซ้ำด้วย `extends` และ `super()` แต่ควรใช้ Composition เมื่อเป็นความสัมพันธ์แบบ `has-a`",
        "ใบงานที่ 6 ในห้องปฏิบัติการ (`Employee.js`):",
        "1. สร้างคลาสแม่ `Employee` และคลาสลูก `FullTimeEmployee` + `HourlyEmployee`",
        "2. ใช้ `super()` และเขียนทับเมธอด `calculatePay()` พร้อมดักค่าติดลบ",
        "3. เขียน Unit Test (`Employee.test.js`) ทดสอบทั้ง 4 เคสรวมถึง Polymorphic Payroll ด้วย `npx vitest run`",
        "สัปดาห์หน้า: บทที่ 7 การพ้องรูป (Polymorphism) และสัญญาเมธอด / อินเทอร์เฟซ"
      ]
    }
  ]
};
