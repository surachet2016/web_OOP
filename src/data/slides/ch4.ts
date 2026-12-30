import { ChapterSlides } from './types';

export const CH4_SLIDES: ChapterSlides = {
  chapterId: "ch4",
  chapterNumber: 4,
  titleTh: "บทที่ 4: เมธอดและการทดสอบอัตโนมัติ (Automated Unit Testing)",
  titleEn: "Calculator Methods (+, -, *, /, % MOD) & Automated Testing with Vitest",
  weekRange: "สัปดาห์ที่ 5",
  description: "การออกแบบเมธอดอย่างง่ายผ่านตัวอย่างเครื่องคิดเลข (+, -, *, /, % MOD), Pure Functions, สถาปัตยกรรมการทดสอบอัตโนมัติด้วย Vitest (เทียบเคียง JUnit ใน Java), และการใช้ Unit Test ตรวจสอบโค้ดจาก AI",
  totalSlides: 12,
  slides: [
    {
      id: 1,
      title: "บทที่ 4: เมธอดและการทดสอบอัตโนมัติ (Automated Unit Testing)",
      subtitle: "ออกแบบเมธอดเครื่องคิดเลข (+, -, *, /, % MOD) และทดสอบอัตโนมัติด้วย Vitest",
      bullets: [
        "1. เมธอด (Method) คือการแยกการทำงานย่อย ๆ ออกมาเป็นหน่วยชัดเจน เช่น บวก (+), ลบ (-), คูณ (*), หาร (/), และหารเอาเศษ (% MOD)",
        "2. นักศึกษาส่วนใหญ่มักทดสอบโค้ดด้วยการพิมพ์ `console.log()` แล้วนั่งตรวจผลลัพธ์ด้วยตาตนเอง",
        "ข้อจำกัดของการทดสอบด้วยตา:",
        "• เสียเวลามากเมื่อเมธอดมีจำนวนมากขึ้นหรือต้องแก้โค้ดบ่อย ๆ",
        "• ไม่รู้เลยว่าการแก้โค้ดใหม่จะทำให้เมธอดเดิมพังหรือไม่ (Regression Bugs)",
        "ทางออกระดับมืออาชีพ: ออกแบบเมธอดที่สะอาด + เขียนชุดทดสอบอัตโนมัติ (`calculator.test.js` และต่อยอด `.test.ts`)",
        "ตรงตามผลลัพธ์การเรียนรู้ CLO4 (น้ำหนัก 18% ของคะแนนรายวิชา)"
      ]
    },
    {
      id: 2,
      title: "การออกแบบเมธอดเครื่องคิดเลขอย่างง่าย (+, -, *, /, % MOD)",
      subtitle: "ตัวอย่างใกล้ตัวที่เข้าใจโครงสร้าง Input -> Process -> Output ได้ชัดเจนที่สุด",
      bullets: [
        "องค์ประกอบของ 1 เมธอดประกอบด้วย: ชื่อเมธอด + พารามิเตอร์ `(a, b)` + ชนิดค่าส่งกลับ + เงื่อนไขป้องกัน Error",
        "5 เมธอดพื้นฐานในคลาส `Calculator`:",
        "• `add(a, b)` (+): คืนค่าผลบวก `a + b`",
        "• `subtract(a, b)` (-): คืนค่าผลลบ `a - b`",
        "• `multiply(a, b)` (*): คืนค่าผลคูณ `a * b`",
        "• `divide(a, b)` (/): คืนค่าผลหาร `a / b` (ต้องดัก Error ถ้า `b === 0`)",
        "• `modulo(a, b)` (% MOD): คืนค่าเศษจากการหาร `a % b` (ต้องดัก Error ถ้า `b === 0`)"
      ],
      hasCode: true,
      jsCode: `// calculator.js (Modern JavaScript)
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
console.log("10 + 5 =", calc.add(10, 5));       // 15
console.log("10 % 3 (MOD) =", calc.modulo(10, 3)); // 1`,
      tsCode: `// calculator.ts (TypeScript)
export class Calculator {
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
}`,
      codeExplanation: "ตัวดำเนินการ % (MOD) คืนค่าเป็น 'เศษเหลือจากการหารจำนวนเต็ม' เช่น 10 % 3 = 1 (นำไปใช้เช็กเลขคู่/คี่ `n % 2 === 0` หรือคำนวณรอบวนได้บ่อยมาก)"
    },
    {
      id: 3,
      title: "เมธอดบริสุทธิ์ (Pure Methods): หัวใจของโค้ดที่ทดสอบง่าย",
      bullets: [
        "Pure Method / Pure Function คือเมธอดที่:",
        "1. Deterministic: ส่ง Input เดิมเข้ามา (เช่น `add(2, 3)`) ต้องได้ผลลัพธ์เดิม (`5`) เสมอ",
        "2. No Side Effects: ไม่แอบเปลี่ยนค่าตัวแปรส่วนกลาง (`lastResult`) จากภายนอก",
        "เคล็ดลับ: เมธอดรับ `(a, b)` แล้วคืนคำตอบตรง ๆ จะเขียน Unit Test ตรวจสอบได้ง่ายและแม่นยำ 100%"
      ],
      hasCode: true,
      jsCode: `// Impure (ทดสอบยาก เพราะขึ้นกับค่าเก่าที่ค้างอยู่ในตัวแปรภายนอก)
let memory = 0;
function addToMemory(x) {
  memory += x;
  return memory;
}
console.log(addToMemory(5)); // 5
console.log(addToMemory(5)); // 10 (ส่ง 5 เหมือนกัน แต่ผลเปลี่ยน!)`,
      tsCode: `// Pure Methods (ทดสอบง่ายมาก ส่ง (10, 3) ได้ 13 และ 1 เสมอ)
export class PureCalculator {
  public add(a: number, b: number): number {
    return a + b;
  }

  public modulo(a: number, b: number): number {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    return a % b;
  }
}`,
      codeExplanation: "เมธอดแบบ Pure ไม่พึ่งพาตัวแปร Global ทำให้รัน Test ซ้ำกี่ครั้งผลลัพธ์ก็เหมือนเดิมทุกประการ"
    },
    {
      id: 4,
      title: "ทำไมโลก JavaScript/TypeScript ถึงเลือกใช้ 'Vitest' แทน JUnit?",
      bullets: [
        "ในรายวิชา Java เดิมใช้ JUnit แต่ในโลกของ JavaScript/TypeScript ยุคใหม่ เครื่องมือมาตรฐานสากลคือ 'Vitest'",
        "1. รวดเร็วระดับเสี้ยววินาที: พัฒนาบน Vite รันชุดทดสอบเครื่องคิดเลขได้ทันทีไม่ต้องรอบิลด์",
        "2. Zero Config สำหรับ JS/TS: ทดสอบไฟล์ `calculator.js` (และ `calculator.ts`) ได้ทันทีไม่ต้องตั้งค่าซับซ้อน",
        "3. Watch Mode อัจฉริยะ: ทุกครั้งที่กด Save โค้ด Vitest จะรันเฉพาะไฟล์ที่เกี่ยวข้องให้อัตโนมัติ",
        "4. ใช้ไวยากรณ์สากล (`describe`, `it`, `expect`) อ่านเข้าใจง่ายเหมือนประโยคภาษาอังกฤษ"
      ]
    },
    {
      id: 5,
      title: "กายวิภาคของไฟล์ทดสอบ (Anatomy of a Test Suite)",
      bullets: [
        "ไฟล์ทดสอบตั้งชื่อลงท้ายด้วย `.test.js` (หรือ `.test.ts` ใน TypeScript) เช่น `calculator.test.js`",
        "3 ฟังก์ชันหลักที่ต้องรู้จัก:",
        "• `describe('ชื่อชุดทดสอบ')`: จัดกลุ่มการทดสอบของคลาส `Calculator`",
        "• `it('สิ่งที่ควรเกิดขึ้น')`: ระบุกรณีทดสอบย่อย 1 เคส (เช่น ทดสอบ `+`, `-`, `*`, `/`, `%`)",
        "• `expect(ค่าจริง).toBe(ค่าที่คาดหวัง)`: ตรวจยืนยันคำตอบอัตโนมัติ (Assertion)"
      ],
      hasCode: true,
      jsCode: `// calculator.test.js
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator.js";

// describe = ชื่อชุดทดสอบ
describe("Calculator", () => {
  const calc = new Calculator();

  // it = สิ่งที่ควรเกิดขึ้น 1 เรื่อง
  it("ควรบวกได้ถูกต้อง", () => {
    // expect(ค่าจริง).toBe(ค่าที่คาดหวัง)
    expect(calc.add(10, 5)).toBe(15);
  });
});`,
      tsCode: `// calculator.test.ts
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator";

// describe = ชื่อชุดทดสอบ
describe("Calculator", () => {
  const calc = new Calculator();

  // it = สิ่งที่ควรเกิดขึ้น 1 เรื่อง
  it("ควรบวกได้ถูกต้อง", () => {
    // expect(ค่าจริง).toBe(ค่าที่คาดหวัง)
    expect(calc.add(10, 5)).toBe(15);
  });
});`
    },
    {
      id: 6,
      title: "ตัวดำเนินการเปรียบเทียบผลลัพธ์ (Common Matchers) กับเครื่องคิดเลข",
      bullets: [
        "• `.toBe(value)`: ตรวจค่าตัวเลขที่แน่นอน เช่น `expect(calc.add(10, 5)).toBe(15)` และ `expect(calc.modulo(10, 3)).toBe(1)`",
        "• `.toBeCloseTo(number, digits)`: ตรวจเลขทศนิยม (แก้ปัญหาคอมพิวเตอร์คำนวณ `0.1 + 0.2 === 0.30000000000000004` และ `divide(10, 3)`) เช่น `expect(calc.add(0.1, 0.2)).toBeCloseTo(0.3, 5)`",
        "• `.toEqual(obj)`: ตรวจความเท่ากันของ Object หรือ Array ผลลัพธ์",
        "• `.toThrowError(message)`: ยืนยันว่าเมธอดโยน Error เมื่อส่ง `b = 0` ให้ `divide` หรือ `modulo`"
      ]
    },
    {
      id: 7,
      title: "ตัวอย่างโค้ด: เขียน Vitest ทดสอบเมธอด +, -, *, /, % (MOD)",
      bullets: [
        "ทดลองเขียน Test Suite เดียวครอบคลุมครบทั้ง 5 ตัวดำเนินการ และกรณีหารด้วยศูนย์"
      ],
      hasCode: true,
      jsCode: `// calculator.test.js (JavaScript + Vitest)
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator.js";

describe("Calculator (JavaScript)", () => {
  const calc = new Calculator();

  it("ควรคำนวณ +, -, *, / ได้ถูกต้อง", () => {
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.subtract(10, 4)).toBe(6);
    expect(calc.multiply(6, 7)).toBe(42);
    expect(calc.divide(20, 4)).toBe(5);
  });

  it("ควรคำนวณหารเอาเศษ (% MOD) ได้ถูกต้อง", () => {
    expect(calc.modulo(10, 3)).toBe(1);  // 10 หาร 3 เศษ 1
    expect(calc.modulo(10, 5)).toBe(0);  // หารลงตัว เศษ 0
  });
});`,
      tsCode: `// calculator.test.ts (TypeScript + Vitest)
import { describe, it, expect } from "vitest";
import { Calculator } from "./calculator";

describe("Calculator (TypeScript)", () => {
  const calc = new Calculator();

  it("ควรคำนวณ +, -, *, / ได้ถูกต้อง", () => {
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.subtract(10, 4)).toBe(6);
    expect(calc.multiply(6, 7)).toBe(42);
    expect(calc.divide(20, 4)).toBe(5);
  });

  it("ควรคำนวณหารเอาเศษ (% MOD) ได้ถูกต้อง", () => {
    expect(calc.modulo(10, 3)).toBe(1);
    expect(calc.modulo(10, 5)).toBe(0);
  });

  it("ควรโยน Error เมื่อหารหรือ MOD ด้วย 0", () => {
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
    expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");
  });
});`,
      codeExplanation: "สังเกตว่าเมื่อทดสอบการโยน Error ต้องห่อคำสั่งด้วย Arrow Function `() => calc.divide(10, 0)` เพื่อให้ Vitest ดักจับ Error ที่เกิดขึ้นได้"
    },
    {
      id: 8,
      title: "การออกแบบกรณีทดสอบ: Happy Path, Edge Cases และ Error Cases",
      bullets: [
        "1. Happy Path (กรณีปกติ): `add(10, 5) = 15`, `subtract(10, 4) = 6`, `multiply(6, 7) = 42`, `divide(20, 4) = 5`, `modulo(10, 3) = 1`",
        "2. Edge Cases (กรณีขอบเขต):",
        "• เลขติดลบและศูนย์: `add(-5, 5) = 0`, `multiply(99, 0) = 0`, `divide(0, 5) = 0`",
        "• หารลงตัวใน MOD: `modulo(10, 2) = 0` และเศษตัวตั้งน้อยกว่าตัวหาร: `modulo(3, 10) = 3`",
        "• ทศนิยมใน JS: `add(0.1, 0.2)` ใช้ `.toBeCloseTo(0.3, 5)`",
        "3. Error Cases (กรณีผิดพลาด): `divide(10, 0)` และ `modulo(10, 0)` ต้องโยน Error (ห้ามคืนค่า `Infinity` หรือ `NaN`)"
      ]
    },
    {
      id: 9,
      title: "แนวคิด Test-Driven Development (TDD) กับเมธอด % (MOD)",
      bullets: [
        "TDD คือ 'เขียนชุดทดสอบก่อน แล้วค่อยเขียนเมธอดจริงตาม'",
        "วงจร Red-Green-Refactor:",
        "1. 🔴 Red: เขียนเทสต์ `expect(calc.modulo(10, 3)).toBe(1)` และ `expect(() => calc.modulo(10, 0)).toThrow()` ก่อน (รันแล้วแดงเพราะยังไม่ได้เขียน `modulo`)",
        "2. 🟢 Green: เขียนเมธอด `modulo(a, b)` ให้สั้นและตรงจุดจน Test ผ่านเป็นสีเขียว",
        "3. 🔵 Refactor: ปรับโค้ดและเพิ่มข้อความ Error ให้สื่อความหมายชัดเจน โดยมี Test คอยคุม"
      ],
      hasCode: true,
      jsCode: `// ขั้น Red -> Green ใน JS
// 1) เขียน Test ก่อน
// expect(calc.modulo(10, 3)).toBe(1);
// expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");

// 2) เขียนเมธอดจริงให้ผ่าน Test
modulo(a, b) {
  if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
  return a % b;
}`,
      tsCode: `// ขั้น Red -> Green ใน TS
// 1) เขียน Test ก่อนใน calculator.test.ts
// expect(calc.modulo(10, 3)).toBe(1);
// expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");

// 2) เขียนเมธอดจริงใน calculator.ts
public modulo(a: number, b: number): number {
  if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
  return a % b;
}`
    },
    {
      id: 10,
      title: "Setup and Teardown: beforeEach และ afterEach กับ Calculator",
      bullets: [
        "แทนที่จะสร้าง `new Calculator()` ซ้ำ ๆ ในทุก `it()` เราใช้ `beforeEach()` เตรียมออบเจกต์ใหม่ทุกครั้งก่อนเริ่มแต่ละเทสต์",
        "`beforeEach(() => { calc = new Calculator(); })`: ทำให้ทุกเคสเป็นอิสระต่อกัน ไม่กวนสถานะของกันและกัน",
        "`afterEach(() => { ... })`: ใช้ล้างค่าหรือรีเซ็ตข้อมูลจำลองหลังจบแต่ละเคส"
      ],
      hasCode: true,
      jsCode: `// ใช้ beforeEach ใน JavaScript
import { describe, it, expect, beforeEach } from "vitest";
import { Calculator } from "./calculator.js";

describe("Calculator with beforeEach", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  it("บวกและคูณถูกต้อง", () => {
    expect(calc.add(2, 3)).toBe(5);
    expect(calc.multiply(3, 4)).toBe(12);
  });
});`,
      tsCode: `// ใช้ beforeEach ใน TypeScript
import { describe, it, expect, beforeEach } from "vitest";
import { Calculator } from "./calculator";

describe("Calculator with beforeEach", () => {
  let calc: Calculator;

  beforeEach(() => {
    calc = new Calculator();
  });

  it("บวกและคูณถูกต้อง", () => {
    expect(calc.add(2, 3)).toBe(5);
    expect(calc.multiply(3, 4)).toBe(12);
  });
});`
    },
    {
      id: 11,
      title: "คำสั่งรัน Vitest และการใช้ Test ตรวจจับบั๊กจาก AI (CLO4)",
      bullets: [
        "คำสั่งรันในห้องปฏิบัติการ FMS504:",
        "• รันแบบเฝ้าดูการแก้โค้ด (Watch Mode): `npx vitest`",
        "• รันครั้งเดียวครบทุกเคส: `npx vitest run`",
        "• รันเฉพาะไฟล์เครื่องคิดเลข: `npx vitest run calculator.test.ts`",
        "เทคนิคจับบั๊กโค้ดที่ AI สร้าง (CLO4):",
        "• ใน JavaScript/TypeScript การหาร `10 / 0` จะได้ `Infinity` และ `10 % 0` จะได้ `NaN` โดยไม่ Error อัตโนมัติ",
        "• หาก AI ลืมเขียน `if (b === 0) throw ...` ชุดทดสอบ `.toThrowError()` ของเราจะฟ้องสีแดงทันที!"
      ]
    },
    {
      id: 12,
      title: "สรุปบทที่ 4 และกิจกรรมปฏิบัติการใบงานที่ 4",
      bullets: [
        "สรุป: การแบ่งงานคำนวณออกเป็นเมธอด (`+`, `-`, `*`, `/`, `% MOD`) คู่กับ Vitest ช่วยให้โค้ดอ่านง่าย ตรวจสอบไว และกันบั๊กจาก AI ได้จริง",
        "ใบงานที่ 4 ในห้องแล็บ:",
        "• สร้างคลาส `Calculator` ใน `calculator.js` (พร้อมต่อยอด `calculator.ts`) ให้ครบ 5 เมธอด (`add`, `subtract`, `multiply`, `divide`, `modulo`)",
        "• ดัก Error กรณีหารด้วย 0 และหารเอาเศษ (% MOD) ด้วย 0 ให้ถูกต้อง",
        "• ทดสอบรันด้วย `node calculator.js` และ `npx vitest run` ให้ผ่านทั้งหมด 7 เคส แล้วส่งขึ้น GitHub",
        "สัปดาห์หน้า: บทที่ 5 คลาส วัตถุ และการห่อหุ้มข้อมูล (Encapsulation)"
      ]
    }
  ]
};
