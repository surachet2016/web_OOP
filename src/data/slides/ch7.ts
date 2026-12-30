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
        "แบบไม่มี: ต้องเขียน `if (type === '+') ... else if (type === '*') ...` เพิ่มปุ่มใหม่ทีไร ต้องกลับมาแก้ if-else ทุกครั้ง",
        "แบบมี: สั่ง `button.press(a, b)` คำสั่งเดียว ปุ่มแต่ละปุ่มรู้วิธีคำนวณของตัวเอง",
        "เพิ่มปุ่มใหม่ = เพิ่มคลาสใหม่ โดยไม่แตะโค้ดเดิม"
      ],
      hasCode: true,
      jsCode: `// ทุกปุ่มมีเมธอด press(a, b) เหมือนกัน
class AddButton {
  press(a, b) { return a + b; }
}
class MultiplyButton {
  press(a, b) { return a * b; }
}
class PowerButton {
  press(a, b) { return a ** b; }
}
// ไม่ต้องเขียน if-else แยกชนิดปุ่ม
const calculate = (button, a, b) => button.press(a, b);
console.log(calculate(new AddButton(), 2, 3)); // 5
console.log(calculate(new MultiplyButton(), 2, 3)); // 6
console.log(calculate(new PowerButton(), 2, 3)); // 8`,
      tsCode: `// สัญญา: ทุกปุ่มต้องมี press(a, b)
interface ICalculatorButton {
  press(a: number, b: number): number;
}
class AddButton implements ICalculatorButton {
  press(a: number, b: number): number { return a + b; }
}
class MultiplyButton implements ICalculatorButton {
  press(a: number, b: number): number { return a * b; }
}
class PowerButton implements ICalculatorButton {
  press(a: number, b: number): number { return a ** b; }
}
const buttons: ICalculatorButton[] = [
  new AddButton(), new MultiplyButton(), new PowerButton()
];
buttons.forEach((button) => console.log(button.press(2, 3))); // 5 6 8`
    },
    {
      id: 4,
      title: "Dynamic Method Dispatch: การเลือกเมธอดขณะรันไทม์",
      bullets: [
        "ในภาษาที่มี Type อย่าง TypeScript ตัวแปรประเภทคลาสแม่สามารถชี้ไปยังออบเจกต์ของคลาสลูกใดๆ ก็ได้",
        "เมื่อสั่งรันเมธอด คอมไพเลอร์จะดูที่ 'ชนิดจริงของออบเจกต์ในหน่วยความจำ (Actual Runtime Object)' ไม่ใช่ชนิดของตัวแปร",
        "ตัวอย่างจากบทที่ 6: `const calc: Calculator = new ScientificCalculator('สมชาย');` เมื่อเรียก `calc.describe()` ระบบจะใช้ `describe()` ของ ScientificCalculator ทันที"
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
        "คลาสแม่ `CalculatorButton` บอกว่า 'ปุ่มทุกปุ่มต้องกดได้' แต่ไม่บอกว่ากดแล้วคำนวณอย่างไร",
        "ไม่มีปุ่มเปล่า ๆ ที่ไม่รู้ว่าทำอะไร จึงห้าม `new CalculatorButton()`",
        "เมธอด `show()` เขียนครั้งเดียวที่แม่ ปุ่มทุกปุ่มใช้ร่วมกันได้"
      ],
      hasCode: true,
      jsCode: `// Modern JS: จำลอง Abstract Class ด้วย new.target
class CalculatorButton {
  constructor() {
    if (new.target === CalculatorButton) {
      throw new Error("ห้าม new CalculatorButton โดยตรง");
    }
  }
  press(a, b) { throw new Error("คลาสลูกต้อง override press()"); }
  show(a, b) { // ใช้ร่วมกันทุกปุ่ม
    return \`คำตอบคือ \${this.press(a, b)}\`;
  }
}
class AddButton extends CalculatorButton {
  press(a, b) { return a + b; }
}
console.log(new AddButton().show(10, 5)); // คำตอบคือ 15`,
      tsCode: `// ใน TypeScript มีคีย์เวิร์ด abstract แท้จริงเหมือน Java
abstract class CalculatorButton {
  // Abstract Method: บังคับคลาสลูกต้องเขียนเอง
  public abstract press(a: number, b: number): number;
  // เมธอดทั่วไปที่คลาสลูกใช้ร่วมกันได้
  public show(a: number, b: number): string {
    return \`คำตอบคือ \${this.press(a, b)}\`;
  }
}

class AddButton extends CalculatorButton {
  public override press(a: number, b: number): number {
    return a + b;
  }
}
console.log(new AddButton().show(10, 5)); // คำตอบคือ 15
// new CalculatorButton(); // Error: สร้างจาก abstract class ไม่ได้`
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
        "ตัวอย่าง: รายงานผลการคำนวณต้อง 'พิมพ์ได้ (Printable)' และ 'ส่งอีเมลได้ (Shareable)'",
        "เราสามารถแบ่ง Interface ออกเป็นชิ้นเล็ก ๆ ที่ชัดเจน (Interface Segregation Principle)"
      ],
      hasCode: true,
      jsCode: `// Modern JS: ใช้ Duck Typing — มีเมธอดครบตามข้อตกลงก็พอ
class CalculationReport {
  constructor(text) {
    this.text = text;
  }
  print() {
    return \`พิมพ์: \${this.text}\`;
  }
  shareViaEmail(email) {
    return \`ส่งไปที่ \${email}\`;
  }
}

const report = new CalculationReport("10 + 5 = 15");
console.log(report.print()); // พิมพ์: 10 + 5 = 15
console.log(report.shareViaEmail("a@example.com")); // ส่งไปที่ a@example.com`,
      tsCode: `// TS: แบ่งสัญญาเป็นชิ้นเล็ก ๆ
interface Printable {
  print(): string;
}
interface Shareable {
  shareViaEmail(email: string): string;
}
// คลาสเดียว นำ 2 สัญญาไปใช้งานพร้อมกัน
class CalculationReport implements Printable, Shareable {
  constructor(public readonly text: string) {}

  print(): string { return \`พิมพ์: \${this.text}\`; }
  shareViaEmail(email: string): string { return \`ส่งไปที่ \${email}\`; }
}
const report = new CalculationReport("10 + 5 = 15");
console.log(report.print()); // พิมพ์: 10 + 5 = 15
console.log(report.shareViaEmail("a@example.com")); // ส่งไปที่ a@example.com`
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
        "ตัวอย่าง: สัญญาของเครื่องวิทยาศาสตร์ = สัญญาของเครื่องพื้นฐาน + ปุ่มยกกำลัง",
        "ใน JavaScript ไม่มี Interface จึงขยายผ่านคลาสด้วย `extends` เหมือนบทที่ 6"
      ],
      hasCode: true,
      jsCode: `// Modern JS: ขยายความสามารถผ่านคลาสด้วย extends
class BasicCalculator {
  add(a, b) { return a + b; }
}

class PowerCalculator extends BasicCalculator {
  power(a, b) { return a ** b; }
}

const calc = new PowerCalculator();
console.log(calc.add(2, 3)); // 5 (ได้จากแม่)
console.log(calc.power(2, 3)); // 8`,
      tsCode: `// TS: สัญญาพื้นฐาน
interface CanAdd {
  add(a: number, b: number): number;
}

// ขยายจากสัญญาเดิม = ต้องมีทั้ง add และ power
interface CanPower extends CanAdd {
  power(a: number, b: number): number;
}

class PowerCalculator implements CanPower {
  public add(a: number, b: number): number { return a + b; }
  public power(a: number, b: number): number { return a ** b; }
}

const calc: CanPower = new PowerCalculator();
console.log(calc.add(2, 3)); // 5
console.log(calc.power(2, 3)); // 8`
    },
    {
      id: 11,
      title: "หลักการลดการผูกมัด (Loose Coupling & Dependency Inversion)",
      bullets: [
        "Tight Coupling (ไม่ดี): เครื่องคิดเลขที่ปุ่มติดตายกับตัวเครื่อง เช่น เขียน `new AddButton()` ไว้ข้างในคลาส",
        "• อยากเพิ่มปุ่มยกกำลัง ต้องแกะเครื่องแก้โค้ดทุกครั้ง",
        "Loose Coupling (ดีมาก): เครื่องที่มี 'ช่องเสียบปุ่ม' รับปุ่มใดก็ได้ที่ทำตามสัญญา `ICalculatorButton`",
        "• ส่งปุ่มเข้ามาทาง constructor: `new SmartCalculator([new AddButton(), new PowerButton()])`",
        "ในงานจริงใช้หลักเดียวกัน เช่น เปลี่ยนฐานข้อมูลจาก MySQL เป็น Supabase ได้โดยไม่ต้องรื้อระบบ"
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
      title: "กรณีศึกษา: เครื่องคิดเลขแบบเสียบปุ่มเพิ่มได้ (SmartCalculator)",
      bullets: [
        "สัญญาของปุ่ม `ICalculatorButton` มี 2 เมธอด: `press(a, b)` และ `getSymbol()`",
        "สร้างปุ่ม 3 คลาส:",
        "• `AddButton` เครื่องหมาย `+`",
        "• `MultiplyButton` เครื่องหมาย `*`",
        "• `DivideButton` เครื่องหมาย `/` (ดักตัวหารเป็น 0)",
        "`SmartCalculator` รับรายการปุ่ม แล้วหาปุ่มจากเครื่องหมายที่ผู้ใช้กด โดยไม่ต้องมี if-else สักบรรทัด",
        "ใบงานที่ 7 จะให้ลองเสียบปุ่มใหม่โดยไม่แก้ `SmartCalculator`"
      ]
    },
    {
      id: 14,
      title: "การเขียน Unit Test ทดสอบ Polymorphism ด้วย Vitest",
      bullets: [
        "วนลูปทดสอบปุ่มทุกชนิดด้วยคำสั่งเดียวกัน",
        "จุดสำคัญ: เสียบปุ่มใหม่ที่เพิ่งสร้างในไฟล์ทดสอบ แล้วเครื่องต้องใช้ได้ทันที"
      ],
      hasCode: true,
      jsCode: `// calculatorButtons.test.js
import { it, expect } from "vitest";
import { AddButton, SmartCalculator } from "./calculatorButtons.js";

class PowerButton { // ปุ่มใหม่ที่เครื่องไม่เคยรู้จัก
  press(a, b) { return a ** b; }
  getSymbol() { return "^"; }
}
const buttons = [new AddButton(), new PowerButton()];

it("ทุกปุ่มกดแล้วต้องได้ตัวเลข", () => {
  buttons.forEach((b) => expect(b.press(2, 3)).toBeTypeOf("number"));
});
it("เสียบปุ่มใหม่ได้โดยไม่ต้องแก้ SmartCalculator", () => {
  const calc = new SmartCalculator(buttons);
  expect(calc.calculate(2, "^", 3)).toBe(8);
});`,
      tsCode: `// calculatorButtons.test.ts
import { it, expect } from "vitest";
import {
  type ICalculatorButton, AddButton, SmartCalculator
} from "./calculatorButtons";

class PowerButton implements ICalculatorButton {
  press(a: number, b: number): number { return a ** b; }
  getSymbol(): string { return "^"; }
}
const buttons: ICalculatorButton[] = [new AddButton(), new PowerButton()];
it("ทุกปุ่มกดแล้วต้องได้ตัวเลข", () => {
  buttons.forEach((b) => expect(b.press(2, 3)).toBeTypeOf("number"));
});
it("เสียบปุ่มใหม่ได้โดยไม่ต้องแก้ SmartCalculator", () => {
  const calc = new SmartCalculator(buttons);
  expect(calc.calculate(2, "^", 3)).toBe(8);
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
        "ใบงานที่ 7 ในห้องแล็บ (`calculatorButtons.js`):",
        "1. สร้างปุ่ม `AddButton`, `MultiplyButton`, `DivideButton` ที่มี `press(a, b)` และ `getSymbol()` เหมือนกัน",
        "2. สร้าง `SmartCalculator` ที่รับปุ่มใดก็ได้แบบ Polymorphism",
        "3. เขียนชุดทดสอบ Vitest (`calculatorButtons.test.js`) ครบ 4 กรณีทดสอบ (และเทียบส่วนเสริม TypeScript Interface)",
        "สัปดาห์หน้า: บทที่ 8 การจัดการกลุ่มข้อมูล คอลเลกชัน เจเนริกส์ และการจัดการข้อยกเว้น"
      ]
    }
  ]
};
