import { ChapterSlides } from './types';

export const CH8_SLIDES: ChapterSlides = {
  chapterId: "ch8",
  chapterNumber: 8,
  titleTh: "บทที่ 8: คอลเลกชัน เจเนริกส์ และการจัดการข้อยกเว้น",
  titleEn: "Collections, Generics & Exception Handling",
  weekRange: "สัปดาห์ที่ 12 - 13",
  description: "การจัดการกลุ่มข้อมูลด้วย Map และ Set, แนวคิด Generics <T> เพื่อความยืดหยุ่นและปลอดภัยของ Type, Custom Exception Classes, การปรับปรุงโค้ด (Refactoring), และส่งความก้าวหน้าโครงงานครั้งที่ 2",
  totalSlides: 14,
  slides: [
    {
      id: 1,
      title: "บทที่ 8: คอลเลกชัน เจเนริกส์ และการจัดการข้อยกเว้น",
      subtitle: "คลังประวัติของเครื่องคิดเลข และการรับมือเมื่อคำนวณไม่ได้",
      bullets: [
        "เครื่องคิดเลขของเราเริ่มมีประวัติเยอะขึ้น การค้นหาใน Array ทีละรายการจึงไม่สะดวก",
        "เราจำเป็นต้องใช้ 'Collections' ขั้นสูง เช่น `Map` (Key-Value) และ `Set` (ข้อมูลไม่ซ้ำ)",
        "หัวใจสำคัญของบทนี้:",
        "1. Generics `<T>`: เทคนิคการสร้างแม่แบบฟังก์ชันและคลาสที่รองรับชนิดข้อมูลใด ๆ ได้อย่างปลอดภัย",
        "2. Exception Handling: การจัดการข้อผิดพลาดด้วย Custom Error Classes เช่น หารด้วย 0",
        "3. การส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 ในสัปดาห์ที่ 13"
      ]
    },
    {
      id: 2,
      title: "คอลเลกชันยุคใหม่: Map (Key-Value Pairs)",
      bullets: [
        "นึกถึงปุ่มหน่วยความจำ M1, M2 ของเครื่องคิดเลข: เก็บค่าไว้ใต้ชื่อ แล้วเรียกกลับด้วยชื่อ",
        "`Map` ดีกว่า Object `{}` ตรงที่ใช้ Key ได้ทุกชนิด และมี `.size` บอกจำนวน",
        "เมธอดหลัก: `.set(key, value)`, `.get(key)`, `.has(key)`, `.delete(key)`, `.clear()`"
      ],
      hasCode: true,
      jsCode: `// JS: หน่วยความจำของเครื่องคิดเลข
const memory = new Map();
memory.set("M1", 15);
memory.set("M2", 42);

console.log(memory.get("M1") + memory.get("M2")); // 57
console.log(memory.has("M3")); // false
console.log(memory.size); // 2

memory.delete("M1");
console.log(memory.size); // 1`,
      tsCode: `// TS: ระบุ Type ของ Key และ Value ชัดเจน
const memory: Map<string, number> = new Map();
memory.set("M1", 15);
memory.set("M2", 42);
// memory.set("M3", "ข้อความ"); // Error: ต้องเป็น number

// .get() อาจได้ undefined จึงใช้ ?? กำหนดค่าสำรอง
const m1: number = memory.get("M1") ?? 0;
const m2: number = memory.get("M2") ?? 0;
console.log(m1 + m2); // 57
console.log(memory.has("M3")); // false
console.log(memory.size); // 2

memory.delete("M1");
console.log(memory.size); // 1`
    },
    {
      id: 3,
      title: "คอลเลกชันยุคใหม่: Set (กลุ่มข้อมูลที่ไม่ซ้ำกัน)",
      bullets: [
        "`Set` คือคอลเลกชันที่จัดเก็บเฉพาะ 'ข้อมูลที่ไม่ซ้ำกัน (Unique Values)' เท่านั้น",
        "หากพยายามเพิ่มค่าที่มีอยู่แล้วลงไปใน Set ตัว Set จะเพิกเฉยโดยอัตโนมัติ",
        "ตัวอย่าง: วันนี้กดเครื่องหมายอะไรไปบ้าง (นับแบบไม่ซ้ำ) และเครื่องหมายใดที่เครื่องรองรับ"
      ],
      hasCode: true,
      jsCode: `// JS: วันนี้ใช้เครื่องหมายอะไรไปบ้าง (ไม่นับซ้ำ)
const pressed = ["+", "*", "+", "/", "+"];
const uniqueOperators = [...new Set(pressed)];
console.log(uniqueOperators.join(" ")); // + * /

// ตรวจเครื่องหมายที่รองรับได้รวดเร็ว
const supported = new Set(["+", "-", "*", "/", "%"]);
console.log(supported.has("+")); // true
console.log(supported.has("บวก")); // false`,
      tsCode: `// TS: Set ที่มี Type ปลอดภัย
const pressed: string[] = ["+", "*", "+", "/", "+"];
const uniqueOperators: string[] = [...new Set(pressed)];
console.log(uniqueOperators.join(" ")); // + * /

const supported: Set<string> = new Set(["+", "-", "*", "/", "%"]);

function isSupported(operator: string): boolean {
  return supported.has(operator); // ค้นหาได้เร็ว
}
console.log(isSupported("+")); // true
console.log(isSupported("บวก")); // false`
    },
    {
      id: 4,
      title: "ทำไมระบบต้องมี 'Generics <T>'?",
      bullets: [
        "ลองจินตนาการว่าต้องการสร้างคลาส 'คลังเก็บของ' ให้เครื่องคิดเลข:",
        "• บางครั้งเก็บตัวเลข เช่น ผลลัพธ์ `15`, `42`",
        "• บางครั้งเก็บข้อความ เช่น `10 + 5 = 15`",
        "ทางเลือกที่แย่: ใช้ `any` -> เก็บได้ทุกอย่าง แต่ TypeScript ไม่ช่วยตรวจอะไรเลย",
        "ทางเลือกที่ดี: ใช้ Generics `<T>` เขียนคลาสครั้งเดียว แล้วบอกตอนใช้งานว่าจะเก็บอะไร",
        "• `DataStore<number>` เก็บได้เฉพาะตัวเลข ส่วน `DataStore<string>` เก็บได้เฉพาะข้อความ"
      ]
    },
    {
      id: 5,
      title: "ฟังก์ชันเจเนริกส์ (Generic Functions)",
      bullets: [
        "สัญลักษณ์ `<T>` นิยมใช้แทนคำว่า 'Type'",
        "TypeScript จะจำว่าคุณส่งชนิดข้อมูลใดเข้ามา และคืนผลลัพธ์เป็นชนิดเดียวกันให้อย่างแม่นยำ",
        "ตัวอย่าง: `getLatest` หารายการล่าสุด ใช้ได้ทั้งกับตัวเลขและข้อความ"
      ],
      hasCode: true,
      jsCode: `// Modern JS: ใช้ได้กับอาร์เรย์ทุกชนิดข้อมูล
function getLatest(items) {
  return items.at(-1); // ตัวสุดท้าย ถ้าว่างได้ undefined
}

const latestResult = getLatest([15, 6, 42]);
const latestText = getLatest(["10 + 5 = 15", "6 * 7 = 42"]);

console.log(latestResult); // 42
console.log(latestText); // 6 * 7 = 42`,
      tsCode: `// TS: Generic Function <T>
function getLatest<T>(items: T[]): T | undefined {
  return items.at(-1);
}

// ใช้งาน: TS รู้ Type ของผลลัพธ์ทันที
const latestResult = getLatest<number>([15, 6, 42]); // number
const latestText = getLatest<string>(["10 + 5 = 15", "6 * 7 = 42"]); // string

console.log(latestResult); // 42
console.log(latestText); // 6 * 7 = 42`
    },
    {
      id: 6,
      title: "คลาสเจเนริกส์ (Generic Classes)",
      bullets: [
        "สร้างแม่พิมพ์สำหรับคลาสที่ทำงานกับประเภทข้อมูลใด ๆ ได้",
        "ตัวอย่าง: คลาส `DataStore<T>` ใช้เก็บผลลัพธ์หรือข้อความประวัติก็ได้"
      ],
      hasCode: true,
      jsCode: `// Modern JS: ห่อหุ้มข้อมูลด้วย Private Field (#items)
class DataStore {
  #items = [];

  add(item) {
    this.#items.push(item);
  }
  getAll() {
    return [...this.#items]; // คืนสำเนา ป้องกันการแก้ของจริง
  }
}

const results = new DataStore();
results.add(15);
results.add(42);
console.log(results.getAll().length); // 2`,
      tsCode: `// TS: Generic Class <T>
class DataStore<T> {
  private items: T[] = [];

  public add(item: T): void {
    this.items.push(item);
  }
  public getAll(): T[] {
    return [...this.items]; // คืนสำเนา ป้องกันการแก้ของจริง
  }
}

const results = new DataStore<number>(); // คลังนี้เก็บเฉพาะตัวเลข
results.add(15);
results.add(42);
// results.add("ข้อความ"); // Error ทันที!
console.log(results.getAll().length); // 2`
    },
    {
      id: 7,
      title: "การจำกัดขอบเขตเจเนริกส์ (Generic Constraints)",
      bullets: [
        "บางครั้งเราไม่อยากให้ `<T>` เป็นอะไรก็ได้ แต่ต้องการให้เป็น 'ข้อมูลที่มีเงื่อนไขบางอย่าง'",
        "ใช้คำสั่ง `T extends InterfaceName`",
        "ตัวอย่าง: ประวัติทุกรายการต้องมี `id` เพื่อให้ค้นหาย้อนหลังได้"
      ],
      hasCode: true,
      jsCode: `// Modern JS: ตรวจสอบเงื่อนไข .id ตอน Runtime
class Repository {
  #data = new Map();

  save(item) {
    if (typeof item?.id !== "string") {
      throw new Error("ข้อมูลต้องมี id ที่เป็นข้อความ");
    }
    this.#data.set(item.id, item);
  }
  findById(id) { return this.#data.get(id); }
}

const history = new Repository();
history.save({ id: "C01", text: "10 + 5 = 15" });
console.log(history.findById("C01").text); // 10 + 5 = 15`,
      tsCode: `// TS: กำหนด Generic Constraint
interface Identifiable {
  id: string;
}

class Repository<T extends Identifiable> {
  private data: Map<string, T> = new Map();

  public save(item: T): void {
    this.data.set(item.id, item); // มั่นใจว่ามี .id แน่นอน
  }
  public findById(id: string): T | undefined { return this.data.get(id); }
}

const history = new Repository<{ id: string; text: string }>();
history.save({ id: "C01", text: "10 + 5 = 15" });
console.log(history.findById("C01")?.text); // 10 + 5 = 15`
    },
    {
      id: 8,
      title: "การจัดการข้อยกเว้นใน OOP (Exception Handling)",
      bullets: [
        "เหตุการณ์ผิดพลาดเกิดขึ้นได้เสมอ เช่น ผู้ใช้หารด้วย 0 หรือกรอกข้อความแทนตัวเลข เครื่องต้องแจ้งเตือน ไม่ใช่ดับไปเฉย ๆ",
        "โครงสร้างมาตรฐาน: `try ... catch ... finally`",
        "1. `try`: บล็อกที่บรรจุโค้ดที่มีความเสี่ยงจะเกิดข้อผิดพลาด",
        "2. `catch (error)`: บล็อกที่ทำงานเมื่อมี Error เกิดขึ้น เพื่อกอบกู้ระบบหรือแจ้งเตือนผู้ใช้",
        "3. `finally`: บล็อกที่จะ 'ทำงานเสมอ' ไม่ว่าจะเกิด Error หรือไม่ (เหมาะสำหรับการปิดการเชื่อมต่อหรือล้างหน่วยความจำ)"
      ]
    },
    {
      id: 9,
      title: "การสร้าง Custom Error Classes ให้เครื่องคิดเลข",
      bullets: [
        "การใช้ `throw new Error(\"พัง\")` แบบเดิมทำให้ไม่รู้ว่าเป็นข้อผิดพลาดประเภทใด และดักจับเฉพาะเจาะจงได้ยาก",
        "แนวทาง OOP สากล: สร้างคลาสข้อผิดพลาดเฉพาะทางโดยสืบทอดจาก `Error` (ใช้ `extends` จากบทที่ 6)",
        "ประโยชน์:",
        "• เก็บข้อมูลเพิ่มเติมได้ เช่น ตัวตั้งที่ผู้ใช้กดไว้",
        "• ใช้ `instanceof` แยกได้ว่าเป็น Error ชนิดใด"
      ],
      hasCode: true,
      jsCode: `// JS: Error เฉพาะของเครื่องคิดเลข
class DivideByZeroError extends Error {
  constructor(dividend) {
    super(\`หาร \${dividend} ด้วย 0 ไม่ได้\`);
    this.name = "DivideByZeroError";
    this.dividend = dividend; // เก็บตัวตั้งไว้ใช้ต่อ
  }
}

const error = new DivideByZeroError(20);
console.log(error.name); // DivideByZeroError
console.log(error.message); // หาร 20 ด้วย 0 ไม่ได้
console.log(error instanceof Error); // true`,
      tsCode: `// TS: Error เฉพาะของเครื่องคิดเลข
class DivideByZeroError extends Error {
  constructor(public readonly dividend: number) {
    super(\`หาร \${dividend} ด้วย 0 ไม่ได้\`);
    this.name = "DivideByZeroError";
  }
}

const error = new DivideByZeroError(20);
console.log(error.name); // DivideByZeroError
console.log(error.message); // หาร 20 ด้วย 0 ไม่ได้
console.log(error instanceof Error); // true`
    },
    {
      id: 10,
      title: "การใช้งาน Custom Error ด้วย try / catch / finally",
      bullets: [
        "`try`: ลองคำนวณ",
        "`catch`: ถ้าเป็น `DivideByZeroError` ให้แจ้งผู้ใช้แบบเข้าใจง่าย ถ้าเป็นอย่างอื่นให้แจ้งว่าไม่คาดคิด",
        "`finally`: ทำงานเสมอ ไม่ว่าจะสำเร็จหรือไม่"
      ],
      hasCode: true,
      jsCode: `class DivideByZeroError extends Error {}

function divide(a, b) {
  if (b === 0) throw new DivideByZeroError(\`หาร \${a} ด้วย 0 ไม่ได้\`);
  return a / b;
}

try {
  console.log(divide(20, 0));
} catch (err) {
  if (err instanceof DivideByZeroError) {
    console.log("แจ้งผู้ใช้:", err.message); // แจ้งผู้ใช้: หาร 20 ด้วย 0 ไม่ได้
  } else console.log("ข้อผิดพลาดที่ไม่คาดคิด:", err.message);
} finally {
  console.log("พร้อมคำนวณครั้งต่อไป"); // พร้อมคำนวณครั้งต่อไป
}`,
      tsCode: `class DivideByZeroError extends Error {}

function divide(a: number, b: number): number {
  if (b === 0) throw new DivideByZeroError(\`หาร \${a} ด้วย 0 ไม่ได้\`);
  return a / b;
}

try {
  console.log(divide(20, 0));
} catch (err) { // TS มองว่า err เป็น unknown จึงต้องตรวจก่อน
  if (err instanceof DivideByZeroError) {
    console.log("แจ้งผู้ใช้:", err.message); // แจ้งผู้ใช้: หาร 20 ด้วย 0 ไม่ได้
  } else console.log("ข้อผิดพลาดที่ไม่คาดคิด");
} finally {
  console.log("พร้อมคำนวณครั้งต่อไป"); // พร้อมคำนวณครั้งต่อไป
}`
    },
    {
      id: 11,
      title: "หลักการปรับปรุงโครงสร้างโค้ด (Code Refactoring)",
      bullets: [
        "Refactoring: การปรับปรุงโครงสร้างภายในของโค้ดให้อ่านง่าย สะอาด และมีระเบียบ 'โดยไม่เปลี่ยนแปลงผลลัพธ์ภายนอก'",
        "หลักการสำคัญ:",
        "1. DRY (Don't Repeat Yourself): กำจัดโค้ดที่เขียนซ้ำๆ ดึงออกเป็นเมธอดกลาง",
        "2. Small Functions: ฟังก์ชันหรือเมธอดที่ดีควรสั้น ไม่ควรยาวเกิน 20-30 บรรทัด",
        "3. Meaningful Names: ตั้งชื่อคลาส ตัวแปร และเมธอดให้สื่อความหมาย โดยไม่ต้องเขียนคอมเมนต์อธิบายซ้ำ",
        "ใช้ชุดทดสอบ Vitest เป็นเกราะกำบัง: เมื่อทำการ Refactor โค้ดแล้ว Test ต้องยังคงเขียว (Passed) เสมอ"
      ]
    },
    {
      id: 12,
      title: "การเขียน Unit Test สำหรับทดสอบ Exception ด้วย Vitest",
      bullets: [
        "เราต้องทดสอบว่าระบบโยน Custom Error ได้ถูกชนิด เมื่อเกิดเหตุการณ์ผิดเงื่อนไข",
        "ต้องครอบด้วย Arrow Function `() => ...` เสมอ ไม่อย่างนั้น Error จะทำให้การทดสอบพังก่อน"
      ],
      hasCode: true,
      jsCode: `// GenericRepository.test.js
import { describe, it, expect } from "vitest";
import {
  InMemoryRepository, ItemNotFoundError, DuplicateItemError
} from "./GenericRepository.js";

describe("Exception Test: คลังประวัติ (JS)", () => {
  const history = new InMemoryRepository();
  it("ค้นหารายการที่ไม่มี", () => {
    expect(() => history.findById("C99")).toThrowError(ItemNotFoundError);
  });
  it("เพิ่มรหัสซ้ำ", () => {
    history.add({ id: "C01" });
    expect(() => history.add({ id: "C01" })).toThrowError(DuplicateItemError);
  });
});`,
      tsCode: `// GenericRepository.test.ts
import { describe, it, expect } from "vitest";
import {
  InMemoryRepository, ItemNotFoundError, DuplicateItemError
} from "./GenericRepository";

describe("Exception Test: คลังประวัติ (TypeScript)", () => {
  const history = new InMemoryRepository();
  it("ค้นหารายการที่ไม่มี", () => {
    expect(() => history.findById("C99")).toThrowError(ItemNotFoundError);
  });
  it("เพิ่มรหัสซ้ำ", () => {
    history.add({ id: "C01" });
    expect(() => history.add({ id: "C01" })).toThrowError(DuplicateItemError);
  });
});`
    },
    {
      id: 13,
      title: "หมุดหมายโครงงานที่ 2: ส่งความก้าวหน้า (สัปดาห์ที่ 13)",
      bullets: [
        "กำหนดส่ง: สัปดาห์ที่ 13 (น้ำหนัก 3% ของโครงงาน)",
        "สิ่งที่ต้องส่งมอบบน GitHub:",
        "1. คลาสหลักทั้งหมดของโครงงานที่เขียนด้วย Modern JavaScript / TypeScript เสร็จสมบูรณ์",
        "2. มีการประยุกต์ใช้ Encapsulation, Inheritance, Interface และ Generics อย่างถูกต้อง",
        "3. มีการดักจับข้อผิดพลาดด้วย Custom Exception Classes",
        "4. มีชุดทดสอบ Unit Test (Vitest) ครอบคลุมการทำงานหลักทั้งหมด และรันผ่าน 100%"
      ]
    },
    {
      id: 14,
      title: "สรุปบทที่ 8 และกิจกรรมปฏิบัติการใบงานที่ 8",
      bullets: [
        "สรุป: คอลเลกชัน (`Map`, `Set`) และ Exception Handling ช่วยให้โปรแกรมแข็งแรง ส่วน TypeScript Generics `<T>` ช่วยเพิ่มความปลอดภัยของชนิดข้อมูล",
        "ใบงานที่ 8 ในห้องแล็บ (`GenericRepository.js`): คลังประวัติของเครื่องคิดเลข",
        "• สร้างคลาส `InMemoryRepository` (ใช้ `#items = new Map()`) พร้อมเมธอด `add`, `findById`, `getAll`, `delete(id)`",
        "• สร้าง Custom Error สำหรับคลังประวัติ (`ItemNotFoundError` และ `DuplicateItemError`)",
        "• เขียนชุดทดสอบ Vitest (`GenericRepository.test.js`) 5 กรณี + ส่วนเสริม TS Generic `<T extends Identifiable>`",
        "สัปดาห์หน้า: บทที่ 9 การนำสถาปัตยกรรม OOP เชื่อมต่อกับ Web UI และ API"
      ]
    }
  ]
};
