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
class Calculator {
  // ไม่ต้องประกาศ properties ล่วงหน้า
  constructor(ownerName) {
    this.ownerName = ownerName;
    this.result = 0;
  }

  add(a, b) {
    this.result = a + b;
    return this.result;
  }
}

// ใช้งาน
const calc = new Calculator("สมหญิง");
console.log(calc.add(10, 5)); // 15
console.log(calc.add("10", 5)); // "105" ส่งข้อความเข้าไป JS ไม่เตือนเลย!`,
    tsCode: `// === TypeScript (TS) ===
class Calculator {
  // ต้องประกาศ Property และระบุ Type ชัดเจน
  public ownerName: string;
  public result: number;

  constructor(ownerName: string) {
    this.ownerName = ownerName;
    this.result = 0;
  }

  public add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  }
}

// ใช้งาน
const calc = new Calculator("สมหญิง");
console.log(calc.add(10, 5)); // 15
// calc.add("10", 5); -> TS เตือน Error ทันทีตั้งแต่ตอนพิมพ์!`,
    keyDifferences: [
      "TS บังคับประกาศ Property Type ชัดเจน (Type Safety)",
      "TS รองรับ Parameter Properties (เขียน constructor สั้นลงได้ด้วย `constructor(public ownerName: string)`)",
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
class Calculator {
  // ใน JS สมัยใหม่ใช้เครื่องหมาย # นำหน้าเพื่อทำ private field
  #result = 0;

  constructor(ownerName) {
    this.ownerName = ownerName;
  }

  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    this.#result = a / b;
    return this.#result;
  }

  // มีแต่ Getter จึงอ่านได้อย่างเดียว
  get result() {
    return this.#result;
  }
}

const calc = new Calculator("สมหญิง");
calc.divide(20, 4);
console.log(calc.result); // 5
// calc.#result = 999; // SyntaxError: แก้จากนอกคลาสไม่ได้`,
    tsCode: `// === TypeScript (TS) ===
class Calculator {
  public readonly ownerName: string; // อ่านได้อย่างเดียว ห้ามเปลี่ยนเจ้าของ
  private _result: number = 0;       // ซ่อนจากภายนอกด้วย keyword private

  constructor(ownerName: string) {
    this.ownerName = ownerName;
  }

  public divide(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    this._result = a / b;
    return this._result;
  }

  // มีแต่ Getter จึงอ่านได้อย่างเดียว
  public get result(): number {
    return this._result;
  }
}

const calc = new Calculator("สมหญิง");
calc.divide(20, 4);
console.log(calc.result); // 5
// calc._result = 999; // TS ขีดเส้นแดงเตือนทันทีใน editor!
// calc.ownerName = "สมชาย"; // Error: Cannot assign to read-only property`,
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
// JS ไม่มี keyword interface! ต้องอาศัยความจำ
// ว่าจอแสดงผลทุกแบบต้องมีเมธอด show(value)

class ScreenDisplay {
  show(value) {
    return \`หน้าจอแสดง: \${value}\`;
  }
}

class VoiceDisplay {
  show(value) {
    return \`เสียงพูด: คำตอบคือ \${value}\`;
  }
}

// เครื่องคิดเลขส่งคำตอบไปที่จอ (ต้องลุ้นว่า display จะมี .show() จริงไหม)
function showAnswer(display, value) {
  console.log(display.show(value));
}

showAnswer(new ScreenDisplay(), 10 + 5); // หน้าจอแสดง: 15
showAnswer(new VoiceDisplay(), 10 + 5);  // เสียงพูด: คำตอบคือ 15`,
    tsCode: `// === TypeScript (TS) ===
// กำหนด Contract ชัดเจนด้วย interface
interface ResultDisplay {
  show(value: number): string;
}

// บังคับให้แต่ละคลาสทำตามสัญญาด้วย keyword "implements"
class ScreenDisplay implements ResultDisplay {
  public show(value: number): string {
    return \`หน้าจอแสดง: \${value}\`;
  }
}

class VoiceDisplay implements ResultDisplay {
  public show(value: number): string {
    return \`เสียงพูด: คำตอบคือ \${value}\`;
  }
}

// TS ตรวจให้ว่าวัตถุที่ส่งมาต้องมี .show() ตามสัญญา
function showAnswer(display: ResultDisplay, value: number): void {
  console.log(display.show(value));
}

showAnswer(new ScreenDisplay(), 10 + 5); // หน้าจอแสดง: 15
showAnswer(new VoiceDisplay(), 10 + 5);  // เสียงพูด: คำตอบคือ 15`,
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
class Calculator {
  constructor(ownerName) {
    this.ownerName = ownerName;
  }

  add(a, b) {
    return a + b;
  }

  describe() {
    return \`เครื่องคิดเลขของ \${this.ownerName}\`;
  }
}

class MoneyCalculator extends Calculator {
  constructor(ownerName, vatRate) {
    super(ownerName); // เรียก constructor คลาสแม่
    this.vatRate = vatRate;
  }

  addVat(price) {
    return this.add(price, (price * this.vatRate) / 100); // ใช้ add ของแม่
  }

  // Override เมธอดของคลาสแม่
  describe() {
    return \`\${super.describe()} (คิดเงิน VAT \${this.vatRate}%)\`;
  }
}

const money = new MoneyCalculator("มานี", 10);
console.log(money.describe()); // เครื่องคิดเลขของ มานี (คิดเงิน VAT 10%)
console.log(money.addVat(200)); // 220`,
    tsCode: `// === TypeScript (TS) ===
class Calculator {
  protected ownerName: string; // คลาสลูกใช้ได้ แต่ภายนอกใช้ไม่ได้

  constructor(ownerName: string) {
    this.ownerName = ownerName;
  }

  public add(a: number, b: number): number {
    return a + b;
  }

  public describe(): string {
    return \`เครื่องคิดเลขของ \${this.ownerName}\`;
  }
}

class MoneyCalculator extends Calculator {
  private vatRate: number;

  constructor(ownerName: string, vatRate: number) {
    super(ownerName);
    this.vatRate = vatRate;
  }

  public addVat(price: number): number {
    return this.add(price, (price * this.vatRate) / 100); // ใช้ add ของแม่
  }

  // Override เมธอดคลาสแม่ พร้อมตรวจสอบ type ของผลลัพธ์
  public override describe(): string {
    return \`\${super.describe()} (คิดเงิน VAT \${this.vatRate}%)\`;
  }
}

const money = new MoneyCalculator("มานี", 10);
console.log(money.describe()); // เครื่องคิดเลขของ มานี (คิดเงิน VAT 10%)
console.log(money.addVat(200)); // 220`,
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
class CalculatorButton {
  constructor() {
    if (new.target === CalculatorButton) {
      throw new Error("CalculatorButton เป็น Abstract ห้ามสร้างโดยตรง");
    }
  }

  press(a, b) {
    throw new Error("คลาสลูกต้อง override เมธอด press()");
  }
}

class AddButton extends CalculatorButton {
  press(a, b) {
    return a + b;
  }
}

class MultiplyButton extends CalculatorButton {
  press(a, b) {
    return a * b;
  }
}

// Polymorphism: สั่ง press() เหมือนกัน แต่แต่ละปุ่มทำงานคนละแบบ
const buttons = [new AddButton(), new MultiplyButton()];
buttons.forEach(button => console.log(button.press(6, 7))); // 13 แล้ว 42`,
    tsCode: `// === TypeScript (TS) ===
// ประกาศ abstract class ได้โดยตรงเหมือน Java
abstract class CalculatorButton {
  // บังคับว่าปุ่มทุกชนิดต้องเขียน press ของตัวเอง
  public abstract press(a: number, b: number): number;
}

class AddButton extends CalculatorButton {
  public override press(a: number, b: number): number {
    return a + b;
  }
}

class MultiplyButton extends CalculatorButton {
  public override press(a: number, b: number): number {
    return a * b;
  }
}

// Polymorphism: สั่ง press() เหมือนกัน แต่แต่ละปุ่มทำงานคนละแบบ
const buttons: CalculatorButton[] = [new AddButton(), new MultiplyButton()];
buttons.forEach(button => console.log(button.press(6, 7))); // 13 แล้ว 42`,
    keyDifferences: [
      "TS มีคีย์เวิร์ด `abstract class` และ `abstract method` ชัดเจน",
      "สามารถประกาศ Array ชนิด `CalculatorButton[]` เพื่อรองรับ Polymorphism ได้อย่างปลอดภัย",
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
    jsCode: `// === JavaScript + Vitest (calculator.test.js) ===
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator.js";

describe("Calculator Class Test", () => {
  it("ควรบวกและจำผลลัพธ์ล่าสุดได้ถูกต้อง", () => {
    const calc = new Calculator("สมหญิง");
    const answer = calc.add(10, 5);
    expect(answer).toBe(15);
    expect(calc.result).toBe(15);
  });

  it("ควรแจ้งเตือนข้อผิดพลาดเมื่อหารด้วย 0", () => {
    const calc = new Calculator("สมหญิง");
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
  });
});`,
    tsCode: `// === TypeScript + Vitest (calculator.test.ts) ===
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator";

describe("Calculator Class Test", () => {
  it("ควรบวกและจำผลลัพธ์ล่าสุดได้ถูกต้อง", () => {
    const calc = new Calculator("สมหญิง");
    const answer: number = calc.add(10, 5);
    expect(answer).toBe(15);
    expect(calc.result).toBe(15);
  });

  it("ควรแจ้งเตือนข้อผิดพลาดเมื่อหารด้วย 0", () => {
    const calc = new Calculator("สมหญิง");
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
  });
});`,
    keyDifferences: [
      "Vitest ทำงานร่วมกับ TypeScript ได้ทันที ไม่ต้องตั้งค่า Babel หรือ Compiler เพิ่มเติม",
      "ให้ Feedback ทันทีแบบ Instant Reloading (Watch mode)",
      "สอดคล้องกับ CLO4: ใช้ตรวจจับและยืนยันว่าโค้ดที่ AI สร้างหรือแก้ไขถูกต้องตามโจทย์จริง"
    ]
  }
];
