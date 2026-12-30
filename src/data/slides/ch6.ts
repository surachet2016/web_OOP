import { ChapterSlides, UmlClass, UmlRelation } from './types';

// ย่อ 5 เมธอดคำนวณไว้บรรทัดเดียวเพื่อให้แผนภาพหลายคลาสอ่านง่ายบนจอ
const CALCULATOR: UmlClass = {
  name: "Calculator",
  attributes: [
    { visibility: "-", text: "result: number" },
    { visibility: "-", text: "ownerName: string" },
    { visibility: "+", text: "totalCalculators: number", isStatic: true }
  ],
  methods: [
    { visibility: "+", text: "constructor(ownerName: string)" },
    { visibility: "#", text: "_saveResult(value: number): number" },
    { visibility: "+", text: "add / subtract / multiply / divide / modulo" },
    { visibility: "+", text: "clear(): void" },
    { visibility: "+", text: "describe(): string" }
  ]
};

const CALCULATOR_FAMILY: UmlRelation = {
  kind: "inheritance",
  parent: CALCULATOR,
  children: [
    {
      name: "ScientificCalculator",
      attributes: [],
      methods: [
        { visibility: "+", text: "power(a, b): number" },
        { visibility: "+", text: "squareRoot(a): number" },
        { visibility: "+", text: "describe(): string" }
      ]
    },
    {
      name: "MoneyCalculator",
      attributes: [{ visibility: "+", text: "vatRate: number" }],
      methods: [
        { visibility: "+", text: "constructor(ownerName, vatRate)" },
        { visibility: "+", text: "addVat(price): number" },
        { visibility: "+", text: "describe(): string" }
      ]
    }
  ]
};

const CALCULATOR_HISTORY: UmlRelation = {
  kind: "composition",
  parent: {
    name: "Calculator",
    attributes: [{ visibility: "-", text: "history: CalculationHistory" }],
    methods: [
      { visibility: "+", text: "add(a: number, b: number): number" },
      { visibility: "+", text: "showHistory(): string[]" }
    ]
  },
  children: [
    {
      name: "CalculationHistory",
      attributes: [{ visibility: "-", text: "items: string[]" }],
      methods: [
        { visibility: "+", text: "add(text: string): void" },
        { visibility: "+", text: "getAll(): string[]" }
      ]
    }
  ]
};

export const CH6_SLIDES: ChapterSlides = {
  chapterId: "ch6",
  chapterNumber: 6,
  titleTh: "บทที่ 6: ความสัมพันธ์ระหว่างคลาสและการสืบทอด (Inheritance)",
  titleEn: "Association, Composition & Inheritance",
  weekRange: "สัปดาห์ที่ 9",
  description: "เสาหลักที่ 2: ต่อยอดเครื่องคิดเลขจากบทที่ 5 เป็นครอบครัวด้วย extends และ super(), ความสัมพันธ์แบบ is-a vs has-a, Method Overriding, Composition over Inheritance และแผนภาพ UML หลายคลาส",
  totalSlides: 16,
  slides: [
    {
      id: 1,
      title: "บทที่ 6: ความสัมพันธ์ระหว่างคลาสและการสืบทอด (Inheritance)",
      subtitle: "จากเครื่องคิดเลขเครื่องเดียว สู่ครอบครัวเครื่องคิดเลข",
      bullets: [
        "บทที่ 5 เราสร้าง `Calculator` ได้ 1 คลาส บทนี้จะทำให้มันมี 'ครอบครัว'",
        "โจทย์ใหม่: นักวิทยาศาสตร์อยากได้ปุ่มยกกำลัง ส่วนแม่ค้าอยากได้ปุ่มบวก VAT จะทำอย่างไรโดยไม่ต้องเขียนเครื่องคิดเลขใหม่ทั้งหมด?",
        "เป้าหมายของบทที่ 6:",
        "1. แยกความสัมพันธ์ระหว่างคลาสได้ 3 แบบ: uses-a, has-a และ is-a",
        "2. ใช้เสาหลักที่ 2 ของ OOP: การสืบทอด (Inheritance) ด้วย `extends` และ `super`",
        "3. เลือกได้ว่าเมื่อไรควรสืบทอด และเมื่อไรควรประกอบ (Composition)"
      ]
    },
    {
      id: 2,
      title: "ความสัมพันธ์ระหว่างคลาส 3 แบบ",
      subtitle: "ถามตัวเองว่า: ใช้? มี? หรือ เป็น?",
      bullets: [],
      keyPoints: [
        {
          title: "Association (uses-a) = ใช้",
          description: "คลาสหนึ่งยืมอีกคลาสมาใช้ชั่วคราว ใช้เสร็จก็แยกกัน เช่น แคชเชียร์ ใช้ เครื่องคิดเลข",
          example: "cashier.checkout(calculator);"
        },
        {
          title: "Composition (has-a) = มี",
          description: "คลาสหนึ่งเป็นชิ้นส่วนข้างในของอีกคลาส เช่น เครื่องคิดเลข มี ประวัติการคำนวณ",
          example: "#history = new CalculationHistory();"
        },
        {
          title: "Inheritance (is-a) = เป็น",
          description: "คลาสหนึ่งเป็นชนิดย่อยของอีกคลาส เช่น เครื่องคิดเลขวิทยาศาสตร์ เป็น เครื่องคิดเลขชนิดหนึ่ง",
          example: "class ScientificCalculator extends Calculator { }"
        }
      ],
      instructorNote: "ให้นักศึกษาลองจัดกลุ่มเอง: โทรศัพท์กับแบตเตอรี่ (has-a), แมวกับสัตว์ (is-a), คนขับกับรถเช่า (uses-a)"
    },
    {
      id: 3,
      title: "Composition (has-a): เครื่องคิดเลข มี ประวัติการคำนวณ",
      bullets: [
        "โจทย์ออกแบบจากใบงานที่ 5: ทำอย่างไรให้เครื่องคิดเลขจำประวัติได้?",
        "วิธีคิดแบบ has-a: แยกงานจำประวัติออกเป็นคลาส `CalculationHistory` แล้วใส่ไว้ข้างใน `Calculator`",
        "ประวัติไม่ใช่เครื่องคิดเลข จึงไม่ใช้ `extends` แต่เก็บไว้ในตัวแปร `#history`",
        "ข้อดี: แก้วิธีเก็บประวัติได้โดยไม่ต้องแตะสูตรคำนวณ"
      ],
      hasCode: true,
      jsCode: `class CalculationHistory {
  #items = [];

  add(text) {
    this.#items.push(text);
  }

  getAll() {
    return [...this.#items]; // ส่งสำเนา กันภายนอกแก้ของจริง
  }
}

class Calculator {
  #history = new CalculationHistory(); // has-a

  add(a, b) {
    const answer = a + b;
    this.#history.add(\`\${a} + \${b} = \${answer}\`);
    return answer;
  }

  showHistory() {
    return this.#history.getAll();
  }
}

const calc = new Calculator();
calc.add(10, 5);
calc.add(1, 2);
console.log(calc.showHistory()); // [ '10 + 5 = 15', '1 + 2 = 3' ]`,
      tsCode: `class CalculationHistory {
  private items: string[] = [];

  public add(text: string): void {
    this.items.push(text);
  }

  public getAll(): string[] {
    return [...this.items]; // ส่งสำเนา กันภายนอกแก้ของจริง
  }
}

class Calculator {
  private history = new CalculationHistory(); // has-a

  public add(a: number, b: number): number {
    const answer = a + b;
    this.history.add(\`\${a} + \${b} = \${answer}\`);
    return answer;
  }

  public showHistory(): string[] {
    return this.history.getAll();
  }
}

const calc = new Calculator();
calc.add(10, 5);
calc.add(1, 2);
console.log(calc.showHistory()); // [ '10 + 5 = 15', '1 + 2 = 3' ]`,
      instructorNote: "เชื่อมกับโจทย์ออกแบบ UML ในใบงานที่ 5: ชมคนที่ออกแบบเก็บไว้ใน Calculator โดยตรงด้วย แล้วชี้ว่าการแยกคลาสช่วยเมื่อระบบโตขึ้น"
    },
    {
      id: 4,
      title: "เสาหลักที่ 2: การสืบทอด (Inheritance)",
      subtitle: "เขียนครั้งเดียวที่แม่ ใช้ได้ทุกเครื่องที่เป็นลูก",
      bullets: [
        "คลาสแม่ (Superclass): เก็บสิ่งที่ทุกเครื่องต้องมี เช่น บวก ลบ คูณ หาร และผลลัพธ์ล่าสุด",
        "คลาสลูก (Subclass): ได้ของแม่มาครบ แล้วเพิ่มเฉพาะของตัวเอง",
        "`ScientificCalculator` เพิ่มยกกำลังและรากที่สอง",
        "`MoneyCalculator` เพิ่มอัตรา VAT และคิดราคารวม VAT",
        "ประโยชน์: ไม่ต้องเขียน `add` ซ้ำ 3 รอบ และถ้าแก้บั๊กที่แม่ ลูกทุกคลาสได้รับการแก้ไปด้วย"
      ],
      umlRelation: CALCULATOR_FAMILY,
      instructorNote: "ชี้ที่ภาพ: ลูกศรชี้จากลูกขึ้นไปหาแม่เสมอ นักศึกษามักวาดกลับทิศ เพื่อให้อ่านง่าย ภาพนี้ย่อ 5 เมธอดคำนวณไว้บรรทัดเดียว"
    },
    {
      id: 5,
      title: "ไวยากรณ์การสืบทอด: extends และ super()",
      bullets: [
        "`extends`: บอกว่าคลาสนี้สืบทอดจากคลาสใด",
        "`super(...)`: เรียก constructor ของคลาสแม่ให้ตั้งค่าส่วนของแม่",
        "กฎเหล็ก: ถ้าลูกมี constructor ต้องเรียก `super(...)` ก่อนใช้ `this` เสมอ ไม่เช่นนั้นจะเกิด ReferenceError",
        "ถ้าลูกไม่มีข้อมูลเพิ่ม ไม่ต้องเขียน constructor เลย จะใช้ของแม่ให้อัตโนมัติ (เช่น `ScientificCalculator`)"
      ],
      hasCode: true,
      jsCode: `class Calculator {
  constructor(ownerName) {
    this.ownerName = ownerName;
  }

  add(a, b) {
    return a + b;
  }
}

class MoneyCalculator extends Calculator {
  constructor(ownerName, vatRate) {
    super(ownerName); // 1. ให้แม่ตั้งค่าส่วนของแม่ก่อน
    this.vatRate = vatRate; // 2. แล้วลูกตั้งค่าส่วนของตัวเอง
  }

  addVat(price) {
    return price + price * (this.vatRate / 100);
  }
}

const money = new MoneyCalculator("มานี", 10);
console.log(money.ownerName); // มานี (ได้มาจากแม่)
console.log(money.add(10, 5)); // 15 (ได้มาจากแม่)
console.log(money.addVat(200)); // 220 (ของลูกเอง)`,
      tsCode: `class Calculator {
  public ownerName: string;

  constructor(ownerName: string) {
    this.ownerName = ownerName;
  }

  public add(a: number, b: number): number {
    return a + b;
  }
}

class MoneyCalculator extends Calculator {
  public vatRate: number;

  constructor(ownerName: string, vatRate: number) {
    super(ownerName); // 1. ให้แม่ตั้งค่าส่วนของแม่ก่อน
    this.vatRate = vatRate; // 2. แล้วลูกตั้งค่าส่วนของตัวเอง
  }

  public addVat(price: number): number {
    return price + price * (this.vatRate / 100);
  }
}

const money = new MoneyCalculator("มานี", 10);
console.log(money.ownerName); // มานี (ได้มาจากแม่)
console.log(money.add(10, 5)); // 15 (ได้มาจากแม่)
console.log(money.addVat(200)); // 220 (ของลูกเอง)`
    },
    {
      id: 6,
      title: "ลูกแตะ #result ของแม่ไม่ได้ แล้วจะบันทึกผลอย่างไร?",
      bullets: [
        "ทบทวนบทที่ 5: `#result` เป็น private ของ `Calculator` เท่านั้น แม้แต่คลาสลูกก็แตะไม่ได้",
        "ทางออก: ให้แม่เตรียมเมธอด `_saveResult(value)` ไว้ให้ลูกเรียกใช้",
        "ใน JavaScript เครื่องหมาย `_` เป็นแค่ข้อตกลงว่า 'ใช้ภายในแม่-ลูก' ภาษาไม่ได้ห้ามคนนอกจริง",
        "ใน TypeScript มีคำว่า `protected` ช่วยเตือนให้ ส่วนใน UML ใช้เครื่องหมาย `#`"
      ],
      hasCode: true,
      jsCode: `class Calculator {
  #result = 0; // private: ลูกก็แตะไม่ได้

  // ช่องทางที่แม่เปิดให้ลูก (_ = ใช้กันในครอบครัว)
  _saveResult(value) {
    this.#result = value;
    return this.#result;
  }

  get result() {
    return this.#result;
  }
}

class ScientificCalculator extends Calculator {
  power(a, b) {
    // this.#result = a ** b; // SyntaxError!
    return this._saveResult(a ** b); // ถูกต้อง
  }
}

const sci = new ScientificCalculator();
sci.power(2, 3);
console.log(sci.result); // 8`,
      tsCode: `class Calculator {
  private _result: number = 0; // ลูกก็แตะไม่ได้

  // ช่องทางที่แม่เปิดให้ลูก (protected = ใช้กันในครอบครัว)
  protected _saveResult(value: number): number {
    this._result = value;
    return this._result;
  }

  public get result(): number {
    return this._result;
  }
}

class ScientificCalculator extends Calculator {
  public power(a: number, b: number): number {
    // this._result = a ** b; // TS ขีดเส้นแดง
    return this._saveResult(a ** b); // ถูกต้อง
  }
}

const sci = new ScientificCalculator();
sci.power(2, 3);
console.log(sci.result); // 8`,
      instructorNote: "จุดที่สับสนที่สุดของบท: # ใน JavaScript = private แต่ # ใน UML = protected"
    },
    {
      id: 7,
      title: "การเขียนทับเมธอด (Method Overriding)",
      bullets: [
        "Overriding คือลูกสร้างเมธอดชื่อเดียวกับแม่ เพื่อเปลี่ยนพฤติกรรมให้เหมาะกับตัวเอง",
        "`super.describe()` คือการเรียกเมธอดเดิมของแม่มาใช้ต่อ ไม่ต้องเขียนใหม่ทั้งหมด",
        "สั่ง `describe()` เหมือนกัน แต่ได้ผลตามชนิดของเครื่อง (ปูทางไปบทที่ 7 Polymorphism)",
        "ใน TypeScript ใส่ `override` เพื่อให้ช่วยตรวจว่าสะกดชื่อตรงกับของแม่"
      ],
      hasCode: true,
      jsCode: `class Calculator {
  constructor(ownerName) {
    this.ownerName = ownerName;
  }

  describe() {
    return \`เครื่องคิดเลขของ \${this.ownerName}\`;
  }
}

class ScientificCalculator extends Calculator {
  // เขียนทับของแม่ โดยเรียกของแม่มาต่อยอด
  describe() {
    return \`\${super.describe()} (แบบวิทยาศาสตร์)\`;
  }
}

const basic = new Calculator("สมหญิง");
const sci = new ScientificCalculator("สมชาย");
console.log(basic.describe()); // เครื่องคิดเลขของ สมหญิง
console.log(sci.describe()); // เครื่องคิดเลขของ สมชาย (แบบวิทยาศาสตร์)`,
      tsCode: `class Calculator {
  public ownerName: string;

  constructor(ownerName: string) {
    this.ownerName = ownerName;
  }

  public describe(): string {
    return \`เครื่องคิดเลขของ \${this.ownerName}\`;
  }
}

class ScientificCalculator extends Calculator {
  // เขียนทับของแม่ โดยเรียกของแม่มาต่อยอด
  public override describe(): string {
    return \`\${super.describe()} (แบบวิทยาศาสตร์)\`;
  }
}

const basic = new Calculator("สมหญิง");
const sci = new ScientificCalculator("สมชาย");
console.log(basic.describe()); // เครื่องคิดเลขของ สมหญิง
console.log(sci.describe()); // เครื่องคิดเลขของ สมชาย (แบบวิทยาศาสตร์)`
    },
    {
      id: 8,
      title: "ทำไมสืบทอดได้ทีละ 1 คลาสเท่านั้น?",
      bullets: [
        "สมมติอยากได้เครื่องที่เป็นทั้ง `ScientificCalculator` และ `MoneyCalculator` พร้อมกัน",
        "ทั้งสองคลาสเขียนทับ `describe()` ไว้คนละแบบ ถ้าสืบทอดจากทั้งคู่ จะไม่รู้ว่าต้องใช้ของใคร",
        "ปัญหานี้เรียกว่า Diamond Problem",
        "JavaScript และ TypeScript จึงให้ `extends` ได้เพียง 1 คลาส",
        "ทางออก: ใช้ Composition คือสร้างเครื่องใหม่ที่ 'มี' ทั้งสองเครื่องอยู่ข้างใน (หรือใช้ Interface ในบทที่ 7)"
      ]
    },
    {
      id: 9,
      title: "ลูกต้องใช้แทนแม่ได้เสมอ (Liskov Substitution Principle)",
      bullets: [
        "หลัก LSP: ที่ไหนใช้ `Calculator` ได้ ต้องใช้คลาสลูกแทนได้โดยโปรแกรมไม่พัง",
        "ตัวอย่างที่ผิด: `TalkingCalculator` เขียนทับ `divide()` ให้คืนข้อความแทนตัวเลข โค้ดที่เอาผลไปบวกต่อจึงได้คำตอบเพี้ยน",
        "วิธีที่ถูก: คง `divide()` ให้คืนตัวเลขเหมือนแม่ แล้วเพิ่มเมธอดใหม่ชื่อ `sayDivide()` แทน",
        "จำง่าย ๆ: เขียนทับได้ แต่ห้ามผิดสัญญาที่แม่ให้ไว้"
      ],
      hasCode: true,
      jsCode: `class Calculator {
  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }
}

// ผิดหลัก LSP: แม่คืนตัวเลข แต่ลูกคืนข้อความ
class TalkingCalculator extends Calculator {
  divide(a, b) {
    return \`คำตอบคือ \${a / b}\`;
  }
}

function half(calc, value) {
  return calc.divide(value, 2) + 1;
}

console.log(half(new Calculator(), 10)); // 6
console.log(half(new TalkingCalculator(), 10)); // คำตอบคือ 51 (พัง!)`,
      tsCode: `class Calculator {
  public divide(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    return a / b;
  }
}

// TS ช่วยจับได้: ลูกต้องคืน number เหมือนแม่
class TalkingCalculator extends Calculator {
  // public override divide(a: number, b: number): string { ... }
  // Error: Type 'string' is not assignable to type 'number'

  // วิธีที่ถูก: คง divide() ไว้ แล้วเพิ่มเมธอดใหม่
  public sayDivide(a: number, b: number): string {
    return \`คำตอบคือ \${this.divide(a, b)}\`;
  }
}

console.log(new TalkingCalculator().sayDivide(10, 2)); // คำตอบคือ 5`
    },
    {
      id: 10,
      title: "เลือกอย่างไร: สืบทอด (is-a) หรือ ประกอบ (has-a)?",
      subtitle: "ภาพขวา: Calculator มี CalculationHistory (has-a)",
      bullets: [
        "ลองพูดเป็นประโยค ถ้าฟังแล้วจริง ให้ใช้แบบนั้น:",
        "• 'เครื่องคิดเลขวิทยาศาสตร์ เป็น เครื่องคิดเลข' -> จริง ใช้ `extends`",
        "• 'ประวัติการคำนวณ เป็น เครื่องคิดเลข' -> ไม่จริง ใช้ Composition",
        "Favor Composition over Inheritance: ถ้าไม่แน่ใจ ให้เลือก has-a ก่อน",
        "เหตุผล: ลูกผูกกับแม่แน่นมาก แก้แม่ครั้งเดียวอาจกระทบลูกทุกคลาส ส่วนชิ้นส่วนข้างในถอดเปลี่ยนได้ง่ายกว่า"
      ],
      umlRelation: CALCULATOR_HISTORY
    },
    {
      id: 11,
      title: "อ่านแผนภาพ UML ของครอบครัวเครื่องคิดเลข",
      bullets: [
        "ลูกศรหัวสามเหลี่ยมโปร่ง (△) ชี้จากลูกไปหาแม่ อ่านว่า 'เป็นชนิดหนึ่งของ'",
        "กล่องลูกเขียนเฉพาะสิ่งที่เพิ่มหรือเขียนทับ ไม่ต้องลอกของแม่มาซ้ำ",
        "`# _saveResult` เครื่องหมาย `#` ใน UML คือ protected: แม่กับลูกใช้ได้",
        "`- result` เป็น private: ลูกแตะตรง ๆ ไม่ได้",
        "`describe()` อยู่ทั้งในแม่และลูก แปลว่าลูกเขียนทับ (Override)"
      ],
      umlRelation: CALCULATOR_FAMILY,
      instructorNote: "ถามนักศึกษา: ScientificCalculator มีเมธอด add หรือไม่? (มี เพราะได้มาจากแม่ แม้ในกล่องไม่ได้เขียนไว้)"
    },
    {
      id: 12,
      title: "วาดแผนภาพสืบทอดด้วยโปรแกรมเดิมจากบทที่ 5",
      bullets: [
        "Mermaid: `แม่ <|-- ลูก` คือสืบทอด และ `*--` คือ has-a",
        "draw.io: ลากเส้นจากลูกไปหาแม่ แล้วเปลี่ยนหัวลูกศรเป็นสามเหลี่ยมโปร่ง",
        "โค้ดนี้ย่อไว้ ตอนส่งใบงานที่ 6 ให้เติมสมาชิกให้ครบ"
      ],
      umlSource: `classDiagram
  Calculator <|-- ScientificCalculator
  Calculator <|-- MoneyCalculator
  class Calculator {
    -result: number
    #_saveResult(value: number) number
    +add(a: number, b: number) number
    +describe() string
  }
  class ScientificCalculator {
    +power(a: number, b: number) number
  }
  class MoneyCalculator {
    +vatRate: number
    +addVat(price: number) number
  }`,
      umlRelation: CALCULATOR_FAMILY,
      instructorNote: "ให้นักศึกษาคัดลอกโค้ดไปวางที่ mermaid.live แล้วเทียบกับภาพทางขวาว่ายังขาดสมาชิกตัวใดบ้าง เช่น subtract, squareRoot และ describe() ของคลาสลูก"
    },
    {
      id: 13,
      title: "การเขียน Unit Test ทดสอบการสืบทอดด้วย Vitest",
      bullets: [
        "ทดสอบ 3 เรื่อง: ของแม่ยังใช้ได้, ของใหม่ของลูกถูกต้อง และเมธอดที่เขียนทับได้ผลตามต้องการ",
        "`instanceof` ใช้ตรวจว่าออบเจกต์ลูก 'เป็น' ชนิดเดียวกับแม่จริง",
        "รันด้วย `npx vitest run` เหมือนใบงานที่ 4 และ 5"
      ],
      hasCode: true,
      jsCode: `// calculator.test.js (Vitest) — ตัวอย่าง 3 ใน 7 เคสของใบงานที่ 6
import { describe, it, expect } from "vitest";
import { Calculator, ScientificCalculator } from "./calculator.js";

describe("Calculator Inheritance", () => {
  it("ลูกต้องได้ความสามารถของแม่มาด้วย", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci instanceof Calculator).toBe(true);
    expect(sci.add(10, 5)).toBe(15);
  });

  it("ลูกต้องทำสิ่งที่แม่ทำไม่ได้", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci.power(2, 3)).toBe(8);
    expect(sci.result).toBe(8);
  });

  it("ลูกต้องเขียนทับ describe() ได้", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci.describe()).toBe("เครื่องคิดเลขของ สมชาย (แบบวิทยาศาสตร์)");
  });
});`,
      tsCode: `// calculator.test.ts (Vitest) — ตัวอย่าง 3 ใน 7 เคสของใบงานที่ 6
import { describe, it, expect } from "vitest";
import { Calculator, ScientificCalculator } from "./calculator";

describe("Calculator Inheritance", () => {
  it("ลูกต้องได้ความสามารถของแม่มาด้วย", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci instanceof Calculator).toBe(true);
    expect(sci.add(10, 5)).toBe(15);
  });

  it("ลูกต้องทำสิ่งที่แม่ทำไม่ได้", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci.power(2, 3)).toBe(8);
    expect(sci.result).toBe(8);
  });

  it("ลูกต้องเขียนทับ describe() ได้", () => {
    const sci = new ScientificCalculator("สมชาย");
    expect(sci.describe()).toBe("เครื่องคิดเลขของ สมชาย (แบบวิทยาศาสตร์)");
  });
});`
    },
    {
      id: 14,
      title: "ข้อควรระวังเมื่อให้ AI ช่วยออกแบบการสืบทอด",
      bullets: [
        "AI มักเสนอการสืบทอดหลายชั้นเกินไป เช่น Calculator -> Scientific -> Graphing -> Programmable",
        "ตรวจด้วยตัวเอง 3 ข้อ:",
        "• ลึกไม่เกิน 2–3 ชั้น",
        "• พูดประโยค '... เป็น เครื่องคิดเลข' แล้วจริงทุกคลาส",
        "• ไม่มีคลาสลูกที่ได้เมธอดมาแล้วไม่ได้ใช้ ถ้ามีให้เปลี่ยนเป็น Composition"
      ]
    },
    {
      id: 15,
      title: "สรุปบทที่ 6: 3 ข้อหัวใจหลัก",
      subtitle: "มี = Composition | เป็น = Inheritance | ปรับ = Override",
      bullets: [],
      keyPoints: [
        {
          title: "เลือกความสัมพันธ์ให้ถูก (is-a / has-a)",
          description: "ถ้า 'เป็น' ให้สืบทอด ถ้า 'มี' ให้ประกอบไว้ข้างใน",
          example: "เป็น: extends Calculator   มี: #history"
        },
        {
          title: "สืบทอดด้วย extends และ super",
          description: "ลูกได้ของแม่มาครบ และต้องเรียก super() ก่อนใช้ this",
          example: "super(ownerName);"
        },
        {
          title: "เขียนทับได้ แต่ห้ามผิดสัญญาของแม่",
          description: "ใช้ super.method() ต่อยอดของเดิม และลูกต้องใช้แทนแม่ได้เสมอ",
          example: "return `${super.describe()} (แบบวิทยาศาสตร์)`;"
        }
      ],
      umlRelation: CALCULATOR_FAMILY,
      instructorNote: "ปิดท้ายคาบ: ให้นักศึกษาคิดเครื่องคิดเลขลูกชนิดใหม่ของตัวเองคนละ 1 ชนิด แล้วใช้ต่อในโจทย์ออกแบบของใบงานที่ 6"
    },
    {
      id: 16,
      title: "ข้อปฏิบัติประจำสัปดาห์ของบทที่ 6",
      bullets: [
        "1. ทำใบงานที่ 6 (`calculator.js`): คัดลอก `Calculator` จากใบงานที่ 5 แล้วเพิ่ม `_saveResult()` กับ `describe()`",
        "2. สร้างคลาสลูก `ScientificCalculator` และ `MoneyCalculator` แล้วรัน `npx vitest run` ให้ผ่าน 7 เคส",
        "3. วาด UML ครอบครัวเครื่องคิดเลข และออกแบบคลาสลูกชนิดใหม่ของตัวเอง 1 คลาส",
        "4. สัปดาห์หน้า: บทที่ 7 การพ้องรูป (Polymorphism) และสัญญาเมธอด / อินเทอร์เฟซ"
      ]
    }
  ]
};
