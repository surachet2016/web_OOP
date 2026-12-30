import { ChapterSlides, UmlClass } from './types';

const CALCULATOR_UML: UmlClass = {
  name: "Calculator",
  attributes: [
    { visibility: "-", text: "result: number" },
    { visibility: "-", text: "ownerName: string" },
    { visibility: "+", text: "totalCalculators: number", isStatic: true }
  ],
  methods: [
    { visibility: "+", text: "constructor(ownerName: string)" },
    { visibility: "+", text: "add(a: number, b: number): number" },
    { visibility: "+", text: "subtract(a: number, b: number): number" },
    { visibility: "+", text: "multiply(a: number, b: number): number" },
    { visibility: "+", text: "divide(a: number, b: number): number" },
    { visibility: "+", text: "modulo(a: number, b: number): number" },
    { visibility: "+", text: "clear(): void" }
  ]
};

export const CH5_SLIDES: ChapterSlides = {
  chapterId: "ch5",
  chapterNumber: 5,
  titleTh: "บทที่ 5: คลาส วัตถุ และการห่อหุ้มข้อมูล (Encapsulation)",
  titleEn: "Classes, Objects, UML Diagrams & Encapsulation",
  weekRange: "สัปดาห์ที่ 6 - 7",
  description: "แม่พิมพ์และออบเจกต์จริง, Constructor, เสาหลักที่ 1: Encapsulation (#private ใน JS ES2022+ และ private/protected/readonly ใน TS), Getters/Setters, UML Class Diagram และส่งแบบร่างโครงงานครั้งที่ 1",
  totalSlides: 21,
  slides: [
    {
      id: 1,
      title: "บทที่ 5: คลาส วัตถุ และการห่อหุ้มข้อมูล (Encapsulation)",
      subtitle: "เครื่องคิดเลขเครื่องเดิมจากบทที่ 4 ที่จำผลลัพธ์ได้และปลอดภัยขึ้น",
      bullets: [
        "บทที่ 4 เรามีเครื่องคิดเลขที่บวก ลบ คูณ หาร และ MOD ได้ พร้อมชุดทดสอบ",
        "บทนี้ใช้เครื่องคิดเลขเครื่องเดิม แต่ทำให้จำผลลัพธ์ได้ และป้องกันไม่ให้ใครแก้ผลลัพธ์มั่ว ๆ",
        "หัวใจสำคัญ:",
        "1. เข้าใจความสัมพันธ์ระหว่าง 'คลาส (Class)' และ 'ออบเจกต์ (Object)'",
        "2. เรียนรู้เสาหลักที่ 1 ของ OOP: การห่อหุ้มข้อมูล (Encapsulation)",
        "3. อ่านและเขียนแผนภาพ UML Class Diagram ก่อนลงมือเขียนโค้ด",
        "เตรียมพร้อมส่งแบบร่างโครงงานครั้งที่ 1 และสอบย่อย Quiz 2 ในสัปดาห์ที่ 7"
      ]
    },
    {
      id: 2,
      title: "แม่พิมพ์ (Class) vs วัตถุจริง (Object / Instance)",
      bullets: [
        "คลาส (Class): เหมือน 'แบบแปลน' ของเครื่องคิดเลข บอกว่าเครื่องต้องจำอะไร (Properties) และกดปุ่มอะไรได้บ้าง (Methods)",
        "ออบเจกต์ (Object / Instance): คือ 'เครื่องคิดเลขจริง' ที่ผลิตจากแบบแปลนนั้น สร้างด้วย `new Calculator()`",
        "แบบแปลนเดียวผลิตได้หลายเครื่อง และแต่ละเครื่องจำผลลัพธ์ของตัวเอง",
        "ดูโค้ด: สมหญิงกดบวกเลข แต่ผลลัพธ์ในเครื่องของสมชายยังเป็น 0"
      ],
      hasCode: true,
      jsCode: `// คลาส = แบบแปลน 1 ใบ
class Calculator {
  result = 0;
  add(a, b) {
    this.result = a + b;
    return this.result;
  }
}

// ออบเจกต์ = เครื่องจริง 2 เครื่อง
const calc1 = new Calculator(); // ของสมหญิง
const calc2 = new Calculator(); // ของสมชาย

calc1.add(10, 5);
console.log(calc1.result); // 15
console.log(calc2.result); // 0 (คนละเครื่องกัน)`,
      tsCode: `// คลาส = แบบแปลน 1 ใบ
class Calculator {
  public result: number = 0;
  public add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  }
}

// ออบเจกต์ = เครื่องจริง 2 เครื่อง
const calc1: Calculator = new Calculator(); // ของสมหญิง
const calc2: Calculator = new Calculator(); // ของสมชาย

calc1.add(10, 5);
console.log(calc1.result); // 15
console.log(calc2.result); // 0 (คนละเครื่องกัน)`
    },
    {
      id: 3,
      title: "โครงสร้างภายในของคลาส (Class Anatomy)",
      bullets: [
        "1. ฟิลด์หรือคุณลักษณะ (Properties / Fields): สิ่งที่เครื่องต้องจำ เช่น ชื่อเจ้าของและผลลัพธ์ล่าสุด",
        "2. คอนสตรักเตอร์ (Constructor): ทำงานทันทีที่สั่ง `new` เพื่อกำหนดค่าเริ่มต้น",
        "3. เมธอด (Methods): ปุ่มที่กดได้ เช่น `add` และ `clear`",
        "4. คีย์เวิร์ด `this`: หมายถึง 'เครื่องนี้' คือเครื่องที่กำลังถูกกดอยู่"
      ],
      hasCode: true,
      jsCode: `class Calculator {
  // 2. Constructor: ทำงานตอน new
  constructor(ownerName) {
    this.ownerName = ownerName; // 1. Property
    this.result = 0;            // 1. Property
  }
  // 3. Method: ปุ่มบวก
  add(a, b) {
    this.result = a + b; // 4. this = เครื่องนี้
    return this.result;
  }
  // 3. Method: ปุ่ม C
  clear() {
    this.result = 0;
  }
}
const calc = new Calculator("สมหญิง");
console.log(calc.add(10, 5)); // 15`,
      tsCode: `class Calculator {
  public ownerName: string;  // 1. Property
  public result: number = 0; // 1. Property

  // 2. Constructor: ทำงานตอน new
  constructor(ownerName: string) {
    this.ownerName = ownerName;
  }
  // 3. Method: ปุ่มบวก
  public add(a: number, b: number): number {
    this.result = a + b; // 4. this = เครื่องนี้
    return this.result;
  }
  // 3. Method: ปุ่ม C
  public clear(): void {
    this.result = 0;
  }
}
const calc = new Calculator("สมหญิง");
console.log(calc.add(10, 5)); // 15`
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
class Calculator {
  #result; // # = ใช้ได้เฉพาะในคลาส (อธิบายหน้า 6-7)

  constructor(ownerName, startValue = 0) {
    this.ownerName = ownerName;
    this.#result = startValue;
  }
  getSummary() {
    return \`เครื่องของ \${this.ownerName} ผลลัพธ์ \${this.#result}\`;
  }
}

const calc = new Calculator("สมหญิง");
console.log(calc.getSummary()); // เครื่องของ สมหญิง ผลลัพธ์ 0`,
      tsCode: `// TS: สั้น กระชับ ด้วย Parameter Properties
class Calculator {
  // สร้าง Property + กำหนด Type + ผูก this ให้อัตโนมัติ
  constructor(
    public readonly ownerName: string,
    private result: number = 0
  ) {}

  public getSummary(): string {
    return \`เครื่องของ \${this.ownerName} ผลลัพธ์ \${this.result}\`;
  }
}

const calc = new Calculator("สมหญิง");
console.log(calc.getSummary()); // เครื่องของ สมหญิง ผลลัพธ์ 0`
    },
    {
      id: 5,
      title: "เสาหลักที่ 1: การห่อหุ้มข้อมูล (Encapsulation)",
      bullets: [
        "ปัญหา: เครื่องคิดเลขในหน้า 3 ใครก็แก้ผลลัพธ์ได้โดยไม่ต้องกดปุ่ม",
        "ตัวอย่าง: กด 10 + 5 ได้ 15 แต่มีคนเขียน `calc.result = 999;` หน้าจอก็แสดง 999 ทั้งที่ไม่มีใครคำนวณ",
        "นึกถึงเครื่องจริง: วงจรอยู่ในตัวเครื่อง เรากดได้แค่ปุ่มและอ่านได้แค่หน้าจอ ไม่มีใครแกะเครื่องไปแก้ตัวเลขข้างใน",
        "หลักการ Encapsulation (Information Hiding):",
        "• ซ่อนข้อมูลสำคัญไว้ภายในคลาส เช่น `#result`",
        "• ให้ภายนอกใช้ผ่านช่องทางที่เราเตรียมไว้เท่านั้น คือเมธอด (ปุ่ม) และ Getter/Setter (หน้าจอและช่องกรอกที่ตรวจค่าแล้ว)"
      ]
    },
    {
      id: 6,
      title: "การควบคุมสิทธิ์เข้าถึงข้อมูล: JS (#private) vs TS Access Modifiers",
      bullets: [
        "ใน JavaScript (ES2022+) ใช้ `#` นำหน้าชื่อฟิลด์ เช่น `#result` -> ซ่อนจริงระดับภาษา โค้ดนอกคลาสที่เขียน `calc.#result` จะ Error ทันที",
        "ต่อยอดใน TypeScript ใช้คีย์เวิร์ดตามมาตรฐาน OOP สากล:",
        "• `public`: เข้าถึงได้จากทุกที่ (ค่า Default) เช่น ปุ่ม `add`",
        "• `private`: เข้าถึงได้เฉพาะภายในคลาสตัวเอง เช่น ผลลัพธ์ `result`",
        "• `protected`: เข้าถึงได้ในคลาสตัวเองและคลาสลูก (ใช้จริงในบทที่ 6)",
        "• `readonly`: อ่านได้อย่างเดียว ห้ามแก้ไขหลังสร้างออบเจกต์"
      ]
    },
    {
      id: 7,
      title: "เปรียบเทียบการทำ Private: JavaScript (#) vs TypeScript (private)",
      bullets: [
        "ใน JavaScript (ES2022+): ใช้ `#result = 0;` ป้องกันได้จริงตอนโปรแกรมทำงาน",
        "ต่อยอดใน TypeScript: ใช้ `private result: number = 0;` ให้ VS Code ขีดเส้นใต้สีแดงเตือนตั้งแต่ก่อนรันโปรแกรม",
        "ผลลัพธ์จึงเปลี่ยนได้ทางเดียว คือกดปุ่มคำนวณ"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ใช้เครื่องหมาย #)
class Calculator {
  #result = 0;
  add(a, b) {
    this.#result = a + b;
    return this.#result;
  }
  getResult() {
    return this.#result;
  }
}

const calc = new Calculator();
calc.add(10, 5);
console.log(calc.getResult()); // 15
// calc.#result = 999; // SyntaxError: แก้ไม่ได้`,
      tsCode: `// TypeScript (ใช้คีย์เวิร์ด private มาตรฐาน)
class Calculator {
  private result: number = 0;
  public add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  }
  public getResult(): number {
    return this.result;
  }
}

const calc = new Calculator();
calc.add(10, 5);
console.log(calc.getResult()); // 15
// calc.result = 999; // TS ขีดเส้นแดงเตือนก่อนรัน!`
    },
    {
      id: 8,
      title: "เกตเตอร์และเซตเตอร์ (Getters & Setters)",
      bullets: [
        "Getter (`get`): อ่านค่าเหมือนเป็น Property เช่น `calc.result` เปรียบเหมือนหน้าจอของเครื่อง",
        "Setter (`set`): กำหนดค่าโดยมี `if` ตรวจความถูกต้องก่อนบันทึก เช่น ชื่อเจ้าของต้องยาวอย่างน้อย 2 ตัวอักษร",
        "มี Getter แต่ไม่มี Setter = อ่านได้อย่างเดียว ดังนั้น `result` จึงแก้จากภายนอกไม่ได้"
      ],
      hasCode: true,
      jsCode: `class Calculator {
  #result = 0;
  #ownerName = "";

  // Getter อย่างเดียว = อ่านได้ แก้ไม่ได้
  get result() { return this.#result; }
  get ownerName() { return this.#ownerName; }

  // Setter: ตรวจก่อนบันทึก
  set ownerName(newName) {
    if (!newName || newName.trim().length < 2) {
      throw new Error("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    }
    this.#ownerName = newName.trim();
  }
}
const calc = new Calculator();
calc.ownerName = "  สมหญิง  "; // ผ่าน Setter ตัดช่องว่างให้
console.log(calc.ownerName, calc.result); // สมหญิง 0`,
      tsCode: `class Calculator {
  private _result: number = 0;
  private _ownerName: string = "";

  // Getter อย่างเดียว = อ่านได้ แก้ไม่ได้
  public get result(): number { return this._result; }
  public get ownerName(): string { return this._ownerName; }

  // Setter: ตรวจก่อนบันทึก
  public set ownerName(newName: string) {
    if (!newName || newName.trim().length < 2) {
      throw new Error("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    }
    this._ownerName = newName.trim();
  }
}
const calc = new Calculator();
calc.ownerName = "  สมหญิง  "; // ผ่าน Setter ตัดช่องว่างให้
console.log(calc.ownerName, calc.result); // สมหญิง 0`
    },
    {
      id: 9,
      title: "สมาชิกแบบสแตติก (Static Members)",
      bullets: [
        "Instance Member: เป็นของเครื่องแต่ละเครื่อง เช่น ผลลัพธ์และชื่อเจ้าของ",
        "Static Member (`static`): เป็นของ 'ตัวคลาส' มีชุดเดียวใช้ร่วมกัน เช่น โรงงานผลิตไปแล้วกี่เครื่อง",
        "เรียกผ่านชื่อคลาสโดยตรง เช่น `Calculator.totalCalculators` ไม่ใช่ `calc.totalCalculators`",
        "เมธอดก็เป็น static ได้ เช่น `Calculator.getReport()` เรียกได้โดยไม่ต้อง `new`"
      ],
      hasCode: true,
      jsCode: `// Modern JavaScript
class Calculator {
  static totalCalculators = 0; // ของคลาส มีชุดเดียว

  constructor(ownerName) {
    this.ownerName = ownerName; // ของแต่ละเครื่อง
    Calculator.totalCalculators++;
  }

  static getReport() {
    return \`ผลิตเครื่องคิดเลขแล้ว \${Calculator.totalCalculators} เครื่อง\`;
  }
}

new Calculator("สมหญิง");
new Calculator("สมชาย");
console.log(Calculator.getReport()); // ผลิตเครื่องคิดเลขแล้ว 2 เครื่อง`,
      tsCode: `// TS
class Calculator {
  public static totalCalculators: number = 0; // ของคลาส มีชุดเดียว

  constructor(public readonly ownerName: string) {
    Calculator.totalCalculators++;
  }

  public static getReport(): string {
    return \`ผลิตเครื่องคิดเลขแล้ว \${Calculator.totalCalculators} เครื่อง\`;
  }
}

new Calculator("สมหญิง");
new Calculator("สมชาย");
console.log(Calculator.getReport()); // ผลิตเครื่องคิดเลขแล้ว 2 เครื่อง`
    },
    {
      id: 10,
      title: "การออกแบบแผนภาพคลาส (UML Class Diagram)",
      bullets: [
        "UML (Unified Modeling Language): ภาษาสัญลักษณ์มาตรฐานสากลสำหรับสื่อสารการออกแบบซอฟต์แวร์",
        "กล่องคลาสแบ่งออกเป็น 3 ส่วน (ภาพขวาคือเครื่องคิดเลขแบบย่อ):",
        "1. ส่วนบน: ชื่อคลาส (Class Name)",
        "2. ส่วนกลาง: สิ่งที่ต้องจำ (Attributes / Properties)",
        "3. ส่วนล่าง: ปุ่มที่กดได้ (Methods / Operations)",
        "สัญลักษณ์การมองเห็น (Visibility Symbols):",
        "• `+` แทน `public`",
        "• `-` แทน `private`",
        "• `#` แทน `protected`"
      ],
      uml: {
        name: "Calculator",
        attributes: [
          { visibility: "-", text: "result: number" }
        ],
        methods: [
          { visibility: "+", text: "add(a: number, b: number): number" },
          { visibility: "+", text: "subtract(a: number, b: number): number" },
          { visibility: "+", text: "clear(): void" }
        ]
      }
    },
    {
      id: 11,
      title: "ลงมือออกแบบ UML: จากโจทย์เครื่องคิดเลขสู่ Class Diagram",
      subtitle: "ออกแบบบนกระดาษก่อน แล้วค่อยเขียนโค้ด",
      bullets: [
        "โจทย์: \"เครื่องคิดเลขบวก ลบ คูณ หาร และ MOD ได้ จำผลลัพธ์ล่าสุด บอกได้ว่าใครเป็นเจ้าของ และนับได้ว่าสร้างไปกี่เครื่อง\"",
        "ขั้นที่ 1 หาคลาส: ดูคำนามหลักของโจทย์ -> `Calculator`",
        "ขั้นที่ 2 หาข้อมูล: สิ่งที่ต้องจำ -> ผลลัพธ์ (`result`), เจ้าของ (`ownerName`) และจำนวนเครื่อง (`totalCalculators` เป็น static เพราะนับรวมทุกเครื่อง)",
        "ขั้นที่ 3 หาเมธอด: ดูคำกริยา -> บวก `add`, ลบ `subtract`, คูณ `multiply`, หาร `divide`, `modulo` และล้างค่า `clear`",
        "ขั้นที่ 4 ใส่ `+` หรือ `-`: ข้อมูลที่ห้ามแก้ตรง ๆ ใช้ `-` ส่วนเมธอดที่ให้คนอื่นเรียกใช้ `+`",
        "ระวัง! ใน UML เครื่องหมาย `#` คือ protected แต่ใน JavaScript `#` คือ private ดังนั้น `- result` จึงเขียนโค้ดเป็น `#result`"
      ],
      uml: CALCULATOR_UML,
      instructorNote: "ให้นักศึกษาร่างกล่อง 3 ส่วนลงกระดาษเองก่อน 5 นาที แล้วค่อยเทียบกับภาพนี้ ส่วน Getter/Setter (result, ownerName) ไม่ได้วาดแยกเพื่อให้แผนภาพอ่านง่าย"
    },
    {
      id: 12,
      title: "ใช้โปรแกรมอะไรวาด UML ได้บ้าง",
      subtitle: "เลือกอย่างใดอย่างหนึ่งก็พอ — ทุกตัวในหน้านี้เริ่มใช้ได้ฟรี",
      bullets: [],
      tools: [
        {
          name: "draw.io (diagrams.net)",
          tag: "แนะนำสำหรับมือใหม่",
          description: "ลากกล่องมาวางแล้วพิมพ์แก้ได้เลย ใช้ในเบราว์เซอร์ ไม่ต้องติดตั้ง ส่งออกเป็น PNG หรือ PDF ได้",
          url: "https://app.diagrams.net"
        },
        {
          name: "Mermaid Live Editor",
          tag: "แนะนำสำหรับส่งงาน GitHub",
          description: "พิมพ์ข้อความสั้น ๆ แล้วได้ภาพทันที แก้ไขง่าย ไม่ต้องจัดกล่องเอง",
          url: "https://mermaid.live"
        },
        {
          name: "GitHub README.md",
          tag: "ไม่ต้องแนบรูป",
          description: "วางโค้ด Mermaid ใน code block ที่ระบุภาษาเป็น mermaid แล้ว GitHub จะวาดเป็นภาพให้ในหน้า README",
          url: "https://github.com"
        },
        {
          name: "กระดาษกับดินสอ",
          tag: "ร่างแรก / ห้องสอบ",
          description: "เร็วที่สุดตอนคิดแบบ และเป็นการซ้อมก่อนสอบที่ไม่ให้ใช้ AI แล้วค่อยนำไปวาดในโปรแกรม"
        }
      ],
      instructorNote: "ทางเลือกอื่นที่นักศึกษาอาจเจอ: PlantUML, Lucidchart และ StarUML ใช้ส่งงานได้เช่นกัน ขอเพียงมีครบ 3 ส่วนและใส่ + / - ถูกต้อง"
    },
    {
      id: 13,
      title: "วิธีที่ 1: วาดด้วย draw.io (ลากวาง)",
      bullets: [
        "1. เปิด `app.diagrams.net` เลือกที่เก็บไฟล์ (เช่น Device) แล้วสร้างแผนภาพเปล่า (Blank Diagram)",
        "2. แถบซ้ายเปิดหมวด `UML` (ถ้าไม่เห็น กด `More Shapes` แล้วติ๊ก UML)",
        "3. ลากรูป `Class` ที่มี 3 ช่องมาวาง แล้วดับเบิลคลิกแก้ชื่อเป็น `Calculator`",
        "4. ช่องกลางพิมพ์ข้อมูลทีละบรรทัด เช่น `- result: number`",
        "5. ช่องล่างพิมพ์เมธอด เช่น `+ add(a: number, b: number): number`",
        "6. เลือกบรรทัด `totalCalculators` แล้วกด Ctrl+U (Mac: Cmd+U) เพื่อขีดเส้นใต้ แสดงว่าเป็น static",
        "7. เมนู `File > Export as > PNG` บันทึกเป็น `calculator-uml.png` แล้วใส่ในโฟลเดอร์ `oop-lab-05`"
      ],
      uml: CALCULATOR_UML,
      instructorNote: "สาธิตสดบนจอ 1 รอบแล้วให้นักศึกษาทำตาม ภาพทางขวาคือผลลัพธ์ที่ควรได้ (ป้าย 'ส่วนที่ 1-3' ใส่ไว้เพื่อการสอน นักศึกษาไม่ต้องพิมพ์)"
    },
    {
      id: 14,
      title: "วิธีที่ 2: พิมพ์ด้วย Mermaid (ได้ภาพทันที)",
      bullets: [
        "1. คัดลอกโค้ดด้านล่างไปวางที่ `mermaid.live` ภาพจะขึ้นทันที",
        "2. ท้ายบรรทัดใส่ `$` หมายถึง static",
        "3. ส่งงาน: วางใน `README.md` โดยเปิดด้วยเครื่องหมาย backtick 3 ตัวตามด้วยคำว่า `mermaid` ปิดท้ายด้วย backtick 3 ตัว แล้ว push ขึ้น GitHub"
      ],
      umlSource: `classDiagram
  class Calculator {
    -result: number
    -ownerName: string
    +totalCalculators: number$
    +constructor(ownerName: string)
    +add(a: number, b: number) number
    +subtract(a: number, b: number) number
    +multiply(a: number, b: number) number
    +divide(a: number, b: number) number
    +modulo(a: number, b: number) number
    +clear() void
  }`,
      uml: CALCULATOR_UML,
      instructorNote: "ใน Mermaid ชนิดข้อมูลที่คืนค่าเขียนต่อท้ายวงเล็บโดยไม่ต้องใส่ : โปรแกรมจะเติมให้เอง สีและฟอนต์ในภาพจริงอาจต่างจากภาพนี้"
    },
    {
      id: 15,
      title: "การแปลง UML Class Diagram สู่โค้ด JavaScript (และ TypeScript)",
      bullets: [
        "นำแผนภาพ `Calculator` จากหน้า 11 มาแปลงเป็นโค้ดทีละบรรทัด:",
        "1. `-` (private) -> ใช้ `#` ใน JavaScript หรือ `private` ใน TypeScript",
        "2. `+` (public) -> เมธอดปกติใน JavaScript หรือ `public` ใน TypeScript",
        "3. ขีดเส้นใต้ -> ใส่คำว่า `static`",
        "4. ชนิดข้อมูลหลัง `:` -> เขียนเป็น Type Annotation ใน TypeScript",
        "โค้ดนี้แสดงบางเมธอด ส่วนที่เหลือและ Getter/Setter ทำต่อในใบงานที่ 5"
      ],
      hasCode: true,
      jsCode: `// แปลงเป็น JavaScript (ES2022+) ตาม UML
class Calculator {
  static totalCalculators = 0; // + (ขีดเส้นใต้)
  #result = 0;                 // - result
  #ownerName;                  // - ownerName

  constructor(ownerName) {
    this.#ownerName = ownerName;
    Calculator.totalCalculators++;
  }

  // + add
  add(a, b) {
    this.#result = a + b;
    return this.#result;
  }

  // + divide (ตรวจก่อนเก็บผลลัพธ์)
  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    this.#result = a / b;
    return this.#result;
  }

  // + clear
  clear() {
    this.#result = 0;
  }
  // subtract, multiply, modulo เขียนแบบเดียวกัน
}`,
      tsCode: `// แปลงเป็น TypeScript ตาม UML
class Calculator {
  public static totalCalculators: number = 0;
  private result: number = 0;
  private ownerName: string;

  constructor(ownerName: string) {
    this.ownerName = ownerName;
    Calculator.totalCalculators++;
  }

  // + add
  public add(a: number, b: number): number {
    this.result = a + b;
    return this.result;
  }

  // + divide (ตรวจก่อนเก็บผลลัพธ์)
  public divide(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    this.result = a / b;
    return this.result;
  }

  // + clear
  public clear(): void {
    this.result = 0;
  }
  // subtract, multiply, modulo เขียนแบบเดียวกัน
}`
    },
    {
      id: 16,
      title: "การเขียน Unit Test เพื่อทดสอบคลาสด้วย Vitest",
      bullets: [
        "บทที่ 4 เราทดสอบว่า 'คำนวณถูกไหม' บทนี้ทดสอบเพิ่มว่า 'ข้อมูลข้างในปลอดภัยไหม'",
        "1. กดบวกแล้วเครื่องจำผลลัพธ์ล่าสุดได้",
        "2. ภายนอกแก้ `calc.result` ตรง ๆ ต้องเกิด `TypeError`",
        "3. หารด้วย 0 ต้อง Error และผลลัพธ์เดิมต้องไม่เปลี่ยน",
        "ชุดทดสอบเต็ม 7 เคสอยู่ในใบงานที่ 5"
      ],
      hasCode: true,
      jsCode: `// calculator.test.js (JavaScript + Vitest)
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator.js";

describe("Calculator Encapsulation", () => {
  it("ควรจำผลลัพธ์ล่าสุดได้", () => {
    const calc = new Calculator("สมหญิง");
    calc.add(10, 5);
    expect(calc.result).toBe(15);
  });

  it("ภายนอกต้องแก้ผลลัพธ์ตรง ๆ ไม่ได้", () => {
    const calc = new Calculator("สมหญิง");
    calc.add(10, 5);
    expect(() => { calc.result = 999; }).toThrow(TypeError);
    expect(calc.result).toBe(15);
  });

  it("หารด้วย 0 ต้อง Error และผลลัพธ์เดิมไม่เปลี่ยน", () => {
    const calc = new Calculator("สมหญิง");
    calc.add(10, 5);
    expect(() => calc.divide(10, 0)).toThrow("ห้ามหารด้วย 0");
    expect(calc.result).toBe(15);
  });
});`,
      tsCode: `// calculator.test.ts (TypeScript + Vitest)
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator";

describe("Calculator Encapsulation", () => {
  it("ควรจำผลลัพธ์ล่าสุดได้", () => {
    const calc: Calculator = new Calculator("สมหญิง");
    calc.add(10, 5);
    expect(calc.result).toBe(15);
  });

  it("ภายนอกต้องแก้ผลลัพธ์ตรง ๆ ไม่ได้", () => {
    const calc: Calculator = new Calculator("สมหญิง");
    calc.add(10, 5);
    expect(() => { (calc as any).result = 999; }).toThrow(TypeError);
    expect(calc.result).toBe(15);
  });

  it("หารด้วย 0 ต้อง Error และผลลัพธ์เดิมไม่เปลี่ยน", () => {
    const calc: Calculator = new Calculator("สมหญิง");
    calc.add(10, 5);
    expect(() => calc.divide(10, 0)).toThrow("ห้ามหารด้วย 0");
    expect(calc.result).toBe(15);
  });
});`
    },
    {
      id: 17,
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
      id: 18,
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
      id: 19,
      title: "เตรียมตัวสอบกลางภาค (Midterm Exam - 20%)",
      bullets: [
        "กำหนดการ: สัปดาห์ที่ 8 ในห้องแล็บ FMS504 (ระยะเวลา 2 ชั่วโมงเต็ม)",
        "ขอบเขตเนื้อหา: บทที่ 1 ถึง บทที่ 5 (Modern JS / OOP, Validation, Arrays, Unit Testing, และ Class Design)",
        "รูปแบบข้อสอบ: สอบปฏิบัติการเขียนโปรแกรมบนเครื่องคอมพิวเตอร์ตามโจทย์สเปกระบบธุรกิจ",
        "เกณฑ์การให้คะแนน: โค้ดรันผ่าน, ออกแบบคลาสถูกต้อง, มีการห่อหุ้มข้อมูล, และชุดทดสอบ Vitest รันผ่านครบถ้วน"
      ]
    },
    {
      id: 20,
      title: "สรุปบทที่ 5: 3 ข้อหัวใจหลัก",
      subtitle: "ออกแบบด้วย UML -> สร้างด้วย Class -> ป้องกันด้วย Encapsulation",
      bullets: [],
      keyPoints: [
        {
          title: "คลาส (Class) กับออบเจกต์ (Object)",
          description: "คลาสคือพิมพ์เขียว ออบเจกต์คือของจริง คลาสเดียวสร้างได้หลายออบเจกต์ และแต่ละตัวเก็บข้อมูลของตัวเอง",
          example: 'const calc = new Calculator("สมหญิง");'
        },
        {
          title: "การห่อหุ้มข้อมูล (Encapsulation)",
          description: "ซ่อนข้อมูลสำคัญไว้ข้างใน ภายนอกอ่านผ่าน Getter และแก้ผ่าน Setter หรือเมธอดที่ตรวจสอบแล้วเท่านั้น",
          example: "calc.result = 999; // TypeError แก้ตรง ๆ ไม่ได้"
        },
        {
          title: "แผนภาพ UML Class Diagram",
          description: "ออกแบบก่อนเขียนโค้ด กล่องมี 3 ส่วน คือ ชื่อคลาส ข้อมูล และเมธอด ใช้ + แทน public และ - แทน private",
          example: "UML: - result   ->   JavaScript: #result"
        }
      ],
      uml: CALCULATOR_UML,
      instructorNote: "ปิดท้ายคาบด้วยการชี้ที่แผนภาพแล้วถามนักศึกษา: ตรงไหนคือคลาส ตรงไหนถูกห่อหุ้ม และบรรทัดใดเป็น static"
    },
    {
      id: 21,
      title: "ข้อปฏิบัติประจำสัปดาห์ของบทที่ 5",
      bullets: [
        "สิ่งที่นักศึกษาต้องทำในสัปดาห์นี้:",
        "1. ทำใบงานที่ 5 (`calculator.js`): วาด UML ของ `Calculator` ด้วย draw.io หรือ Mermaid แล้วต่อยอดเครื่องคิดเลขจากใบงานที่ 4 ด้วย `#result`, Getter/Setter, `static` และรัน Vitest 7 เคส พร้อมโจทย์ออกแบบ UML เอง 1 ข้อ",
        "2. ประชุมกับคู่โครงงาน เพื่อสรุปหัวข้อโครงงานและวาด UML Class Diagram ส่งในสัปดาห์ที่ 7",
        "3. ทบทวนเนื้อหาบทที่ 1–5 เพื่อเตรียมพร้อมสอบกลางภาคในสัปดาห์ที่ 8"
      ]
    }
  ]
};
