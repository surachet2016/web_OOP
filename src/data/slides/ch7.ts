import { ChapterSlides } from './types';

export const CH7_SLIDES: ChapterSlides = {
  chapterId: "ch7",
  chapterNumber: 7,
  titleTh: "บทที่ 7: การพ้องรูป คลาสนามธรรม และอินเทอร์เฟซ",
  titleEn: "Polymorphism, Abstract Classes & Interfaces",
  weekRange: "สัปดาห์ที่ 10 - 11",
  description: "เสาหลักที่ 3 และ 4: การพ้องรูป (Polymorphism), คลาสนามธรรม (Abstract Class), สัญญาระบบด้วย Interface, Loose Coupling, และการเชื่อมต่อสู่ Props ใน React/Vue และ Schema ใน Hono API",
  totalSlides: 16,
  slides: [
    {
      id: 1,
      title: "บทที่ 7: การพ้องรูป คลาสนามธรรม และอินเทอร์เฟซ",
      subtitle: "การพ้องรูป (Polymorphism) และอินเทอร์เฟซ (Interfaces) สู่การสร้างสถาปัตยกรรมระดับสากล",
      bullets: [
        "ในบทนี้ เราจะเรียนรู้ 2 เสาหลักสุดท้ายที่ทำให้ OOP ทรงพลังที่สุด:",
        "1. Polymorphism (การพ้องรูป): ความสามารถในการตอบสนองคำสั่งเดียวกันด้วยพฤติกรรมเฉพาะตัว",
        "2. Abstraction ผ่าน Duck Typing / Contract (JS) และ Interface (TS): การกำหนด 'สัญญาข้อตกลง (Contract)' โดยไม่ผูกติดกับการทำงานภายใน",
        "ความรู้ในบทนี้คือ 'แก่นแท้' ที่จะนำไปใช้โดยตรงในวิชา Web Application (React/Vue + Hono) ในชั้นปีที่ 3!"
      ]
    },
    {
      id: 2,
      title: "เสาหลักที่ 3: การพ้องรูป (Polymorphism)",
      bullets: [
        "Polymorphism มาจากภาษากรีก: Poly (หลาย) + Morph (รูปแบบ)",
        "ความหมายใน OOP: ออบเจกต์ที่มีชนิดต่างกัน สามารถถูกปฏิบัติผ่าน 'อินเทอร์เฟซหรือคลาสแม่ตัวเดียวกัน' ได้อย่างราบรื่น",
        "ประโยชน์มหาศาล:",
        "• โค้ดส่วนควบคุมหลักไม่จำเป็นต้องเขียน `if-else` หรือ `switch-case` เพื่อตรวจสอบว่าออบเจกต์นี้เป็นชนิดใด",
        "• เมื่อมีชนิดข้อมูลใหม่เพิ่มเข้ามาในระบบ โค้ดส่วนหลักไม่ต้องแก้ไขแม้แต่บรรทัดเดียว (ตรงตามหลัก Open-Closed Principle)"
      ]
    },
    {
      id: 3,
      title: "เปรียบเทียบ: โค้ดที่ไม่มี Polymorphism vs มี Polymorphism",
      bullets: [
        "แบบไม่มี Polymorphism: ต้องเขียน if-else ดักชนิด เช่น `if (type === 'VIP') ... else if (type === 'GOLD') ...` เมื่อเพิ่มสมาชิกประเภทใหม่ ต้องมาไล่แก้ if-else ทั่วโปรแกรม",
        "แบบมี Polymorphism: สั่ง `customer.calculateDiscount()` คำสั่งเดียว จบ! ออบเจกต์แต่ละตัวจะรู้สูตรคำนวณของตัวเองโดยอัตโนมัติ"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): ใช้ Polymorphism (ทุกคลาสมี getDiscount(price) เหมือนกัน)
class VipCustomer {
  getDiscount(price) { return price * 0.8; }
}
class GoldCustomer {
  getDiscount(price) { return price * 0.9; }
}
class RegularCustomer {
  getDiscount(price) { return price; }
}

// ฟังก์ชันเรียกใช้เมธอดเดียว ไม่ต้องเขียน if-else แยกประเภท
function checkout(customer, price) {
  return customer.getDiscount(price);
}`,
      tsCode: `// แบบ Polymorphism: เรียกเมธอดเดียวกัน พฤติกรรมต่างกัน
interface Customer {
  calculateDiscount(price: number): number;
}

class VipCustomer implements Customer {
  public calculateDiscount(price: number): number { return price * 0.8; }
}

class GoldCustomer implements Customer {
  public calculateDiscount(price: number): number { return price * 0.9; }
}

// ใช้งาน: รับ Customer ชนิดใดก็ได้ โค้ดนี้ไม่ต้องแก้ตลอดกาล!
function checkout(c: Customer, total: number): number {
  return c.calculateDiscount(total);
}`
    },
    {
      id: 4,
      title: "Dynamic Method Dispatch: การเลือกเมธอดขณะรันไทม์",
      bullets: [
        "ในภาษาที่มี Type อย่าง TypeScript ตัวแปรประเภทคลาสแม่สามารถชี้ไปยังออบเจกต์ของคลาสลูกใดๆ ก็ได้",
        "เมื่อสั่งรันเมธอด คอมไพเลอร์จะดูที่ 'ชนิดจริงของออบเจกต์ในหน่วยความจำ (Actual Runtime Object)' ไม่ใช่ชนิดของตัวแปร",
        "ตัวอย่าง: `const shape: Shape = new Circle();` เมื่อเรียก `shape.draw()` ระบบจะเรียก `draw()` ของ Circle ทันที"
      ]
    },
    {
      id: 5,
      title: "คลาสนามธรรม (Abstract Classes)",
      bullets: [
        "Abstract Class คือคลาสแม่ที่กำหนดโครงสร้างและพฤติกรรมพื้นฐานไว้ แต่ 'ห้ามสร้างออบเจกต์โดยตรง (ห้าม new)'",
        "Abstract Method: เมธอดที่มีแต่ 'ชื่อ พารามิเตอร์ และชนิดผลลัพธ์' แต่ไม่มีปีกกาโค้ดภายใน",
        "คลาสลูกใดๆ ที่สืบทอดจาก Abstract Class 'ถูกบังคับ 100% ว่าต้องเขียนโค้ด (implement) ให้กับ Abstract Method ทุกตัว'",
        "หากคลาสลูกลืมเขียนเมธอดใดเมธอดหนึ่ง TypeScript จะแจ้งเตือน Error ทันทีตั้งแต่ตอนเขียนโค้ด"
      ]
    },
    {
      id: 6,
      title: "ตัวอย่างโค้ด: Abstract Class ใน TypeScript",
      bullets: [
        "สร้างคลาสแม่ `PaymentProcessor` และมี abstract method `processPayment`"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): จำลอง Abstract Class ด้วย new.target และต่อยอดด้วย extends
class PaymentProcessor {
  constructor() {
    if (new.target === PaymentProcessor) {
      throw new Error("ห้าม new Abstract Class โดยตรง");
    }
  }
  process(amount) {
    throw new Error("คลาสลูกต้อง override เมธอด process()");
  }
}

class PromptPayProcessor extends PaymentProcessor {
  process(amount) {
    console.log(\`ชำระผ่าน PromptPay ยอด \${amount} บาท\`);
    return true;
  }
}`,
      tsCode: `// ใน TypeScript มีคีย์เวิร์ด abstract แท้จริงเหมือน Java
abstract class PaymentProcessor {
  constructor(public readonly merchantId: string) {}

  // Abstract Method: บังคับคลาสลูกต้องเขียนเอง
  abstract processPayment(amount: number): boolean;

  // เมธอดทั่วไปที่คลาสลูกใช้ร่วมกันได้
  public logTransaction(amount: number): void {
    console.log(\`[ร้านค้า: \${this.merchantId}] ทำรายการ \${amount} บาท\`);
  }
}`
    },
    {
      id: 7,
      title: "เสาหลักที่ 4: อินเทอร์เฟซ (Interfaces) และสัญญาระบบ",
      bullets: [
        "Interface คือ 'พิมพ์เขียวของสัญญา (Contract Blueprint)' ในระดับสถาปัตยกรรม",
        "Interface สนใจเฉพาะ 'ต้องทำอะไรได้บ้าง (What to do)' แต่ไม่สนใจว่า 'จะทำอย่างไรข้างใน (How to do)'",
        "คลาสที่นำ Interface ไปใช้ จะต้องใช้คีย์เวิร์ด `implements`",
        "ข้อแตกต่างจากคลาส: คลาสหนึ่งสามารถ `implements` ได้หลาย Interface พร้อมกันได้โดยไม่มีขีดจำกัด!"
      ]
    },
    {
      id: 8,
      title: "การนำหลาย Interface ไปใช้พร้อมกัน (Multiple Interfaces)",
      bullets: [
        "ตัวอย่าง: เอกสารใบกำกับภาษี (TaxInvoice) ต้องสามารถ 'พิมพ์ได้ (Printable)' และ 'ส่งอีเมลได้ (Emailable)'",
        "เราสามารถแบ่ง Interface ออกเป็นชิ้นเล็กๆ ที่ชัดเจน (Interface Segregation Principle)"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): ใช้ Duck Typing — คลาสที่มีเมธอด print() และ shareViaEmail() ครบตามข้อตกลง
class TaxInvoice {
  constructor(invoiceNumber) {
    this.invoiceNumber = invoiceNumber;
  }

  print() {
    console.log(\`กำลังพิมพ์ใบแจ้งหนี้: \${this.invoiceNumber}\`);
  }

  shareViaEmail(email) {
    console.log(\`ส่งใบเสร็จ \${this.invoiceNumber} ไปยัง \${email}\`);
    return true;
  }
}`,
      tsCode: `// TS: แบ่งสัญญาเป็นชิ้นเล็กๆ
interface Printable {
  print(): void;
}

interface Shareable {
  shareViaEmail(targetEmail: string): boolean;
}

// คลาสเดียว นำ 2 สัญญาไปใช้งานพร้อมกัน
class TaxInvoice implements Printable, Shareable {
  constructor(public invoiceNumber: string) {}

  public print(): void {
    console.log(\`กำลังพิมพ์ใบแจ้งหนี้: \${this.invoiceNumber}\`);
  }

  public shareViaEmail(email: string): boolean {
    console.log(\`ส่งใบเสร็จ \${this.invoiceNumber} ไปยัง \${email}\`);
    return true;
  }
}`
    },
    {
      id: 9,
      title: "เปรียบเทียบชัดๆ: Abstract Class vs Interface",
      bullets: [
        "1. Abstract Class:",
        "• สามารถมีโค้ดการทำงานจริงบางส่วนได้ (Partial Implementation)",
        "• มีตัวแปร (Fields) และ Constructor ได้",
        "• คลาสลูกสืบทอดได้เพียง 1 คลาสเท่านั้น (`extends`)",
        "2. Interface:",
        "• มีเฉพาะลายเซ็นต์ของเมธอดและชนิดข้อมูล ไม่มีโค้ดทำงานจริงอยู่เลย",
        "• ไม่มี Constructor",
        "• คลาสหนึ่งสามารถทำตามได้หลายสัญญาพร้อมกัน (`implements A, B, C`)"
      ]
    },
    {
      id: 10,
      title: "การสืบทอดระหว่าง Interface (Interface Inheritance)",
      bullets: [
        "Interface สามารถขยายคุณสมบัติจากอีก Interface หนึ่งได้ผ่านคำสั่ง `extends`",
        "ช่วยให้เราสามารถสร้างสัญญาระดับสูงที่ต่อยอดจากสัญญาระดับพื้นฐานได้"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): ขยายคุณสมบัติและพฤติกรรมผ่าน extends
class User {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}

class AdminUser extends User {
  constructor(id, name, role, permissions = []) {
    super(id, name);
    this.role = role; // "SUPER_ADMIN" | "MANAGER"
    this.permissions = permissions;
  }

  hasPermission(action) {
    return this.permissions.includes(action);
  }
}`,
      tsCode: `// TS
interface User {
  id: string;
  name: string;
}

// ขยายคุณสมบัติจาก User เดิม
interface AdminUser extends User {
  role: "SUPER_ADMIN" | "MANAGER";
  permissions: string[];
}`
    },
    {
      id: 11,
      title: "หลักการลดการผูกมัด (Loose Coupling & Dependency Inversion)",
      bullets: [
        "Tight Coupling (ไม่ดี): โค้ดส่วนหลักผูกติดกับคลาสใดคลาสหนึ่งโดยตรง เช่น `new MySQLDatabase()`",
        "• หากวันหนึ่งต้องการเปลี่ยนเป็น MongoDB หรือ Supabase จะต้องแก้โค้ดกระจุยกระจาย",
        "Loose Coupling (ดีมาก): โค้ดส่วนหลักผูกติดกับ 'Interface' เช่น `IDatabase`",
        "• ไม่ว่าข้างในจะเป็น MySQL, PostgreSQL, หรือ Mock Data ก็ทำงานผ่านสัญญาเดียวกันได้ทันที"
      ]
    },
    {
      id: 12,
      title: "สะพานเชื่อมสู่ปี 3: Interface ใน React และ Hono",
      bullets: [
        "ทำไมอาจารย์จึงเน้นสอน Interface ในวิชา OOP อย่างจริงจัง?",
        "1. ใน React / Vue (วิชา Web Application): เราใช้ `interface Props { ... }` ในการส่งผ่านข้อมูลระหว่าง UI Components",
        "2. ใน Hono / Supabase (Backend API): เราใช้ `interface RequestBody { ... }` ในการตรวจสอบ Payload ของ API",
        "นักศึกษาที่แม่นยำเรื่อง Interface ในวิชานี้ จะเข้าใจการสร้าง Fullstack Web Apps ได้อย่างรวดเร็วและไม่สับสน"
      ]
    },
    {
      id: 13,
      title: "กรณีศึกษา: ระบบช่องทางการชำระเงิน (Payment Gateways)",
      bullets: [
        "สร้าง Interface `IPaymentGateway` มีเมธอด `pay(amount: number): boolean`",
        "สร้าง 3 คลาสย่อย:",
        "• `CreditCardGateway`",
        "• `PromptPayQRCodeGateway`",
        "• `TrueMoneyWalletGateway`",
        "ระบบตะกร้าสินค้าเรียกผ่าน `IPaymentGateway` โดยไม่สนว่าลูกค้าเลือกจ่ายด้วยวิธีใด"
      ]
    },
    {
      id: 14,
      title: "การเขียน Unit Test ทดสอบ Polymorphism ด้วย Vitest",
      bullets: [
        "สร้างอาร์เรย์ของ Interface `IPaymentGateway[]` แล้ววนลูปสั่งชำระเงินทุกช่องทาง พร้อมตรวจผลลัพธ์"
      ],
      hasCode: true,
      jsCode: `// PaymentGateway.test.js
import { describe, it, expect } from "vitest";
import { PromptPayPayment, CreditCardPayment, TrueMoneyPayment } from "./PaymentGateway.js";

describe("Polymorphism Payment Test (JS)", () => {
  it("ทุกช่องทางชำระเงินต้องมีเมธอด processPayment และคืนค่าบูลีน", () => {
    const gateways = [
      new PromptPayPayment("0812345678"),
      new CreditCardPayment("4111-xxxx-1111"),
      new TrueMoneyPayment("0899999999")
    ];
    gateways.forEach((g) => {
      expect(typeof g.processPayment(100)).toBe("boolean");
    });
  });
});`,
      tsCode: `// payment.test.ts
import { describe, it, expect } from "vitest";
import { IPaymentGateway, PromptPay, CreditCard } from "./Payment";

describe("Polymorphism Test (TypeScript)", () => {
  it("ทุกช่องทางต้องทำตามสัญญา IPaymentGateway และคืนค่า true เมื่อจ่ายสำเร็จ", () => {
    const gateways: IPaymentGateway[] = [
      new PromptPay("081-897-2515"),
      new CreditCard("4111-xxxx-xxxx-1111")
    ];

    gateways.forEach((gw: IPaymentGateway) => {
      const isSuccess: boolean = gw.pay(500);
      expect(isSuccess).toBe(true);
    });
  });
});`
    },
    {
      id: 15,
      title: "เตรียมตัวสอบย่อยครั้งที่ 3 (Quiz 3 - ไม่ใช้ AI)",
      bullets: [
        "กำหนดการ: สัปดาห์ที่ 12 ในห้องปฏิบัติการ FMS504 (ระยะเวลา 20 นาที)",
        "หัวข้อที่ออกสอบ:",
        "• การสร้างและการสืบทอดด้วย `extends` และ `super` ใน JS/TS",
        "• การเขียน Method Overriding และการจำลองสัญญาข้อตกลง (Duck Typing) ใน JS",
        "• ส่วนเสริม TS: `abstract class`, `override` และ `interface` + `implements`",
        "กติกา: สอบเดี่ยวในห้องแล็บ ปิดการใช้ AI ทุกชนิด"
      ]
    },
    {
      id: 16,
      title: "สรุปบทที่ 7 และกิจกรรมปฏิบัติการใบงานที่ 7",
      bullets: [
        "สรุป: Polymorphism และสัญญาข้อตกลง (Contract / Interface) คือหัวใจของการออกแบบระบบที่ยืดหยุ่นและต่อขยายได้",
        "ใบงานที่ 7 ในห้องแล็บ (PaymentGateway.js):",
        "1. สร้างคลาสฐาน `PaymentGateway` และคลาสลูก `PromptPayPayment`, `CreditCardPayment`, `TrueMoneyPayment`",
        "2. สร้าง `CheckoutManager` ที่รับช่องทางชำระเงินใดก็ได้แบบ Polymorphism",
        "3. เขียนชุดทดสอบ Vitest (`PaymentGateway.test.js`) ครบ 4 กรณีทดสอบ (และเทียบส่วนเสริม TypeScript Interface)",
        "สัปดาห์หน้า: บทที่ 8 การจัดการกลุ่มข้อมูล คอลเลกชัน เจเนริกส์ และการจัดการข้อยกเว้น"
      ]
    }
  ]
};
