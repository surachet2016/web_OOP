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
      subtitle: "การสร้างคลาสที่ทำงานกับข้อมูลทุกประเภทอย่างปลอดภัย และการรับมือกับข้อผิดพลาดทางธุรกิจ",
      bullets: [
        "เมื่อระบบมีขนาดใหญ่ขึ้น Array ธรรมดาอาจไม่เพียงพอต่อการจัดเก็บและค้นหาข้อมูลอย่างรวดเร็ว",
        "เราจำเป็นต้องใช้ 'Collections' ขั้นสูง เช่น `Map` (Key-Value) และ `Set` (ข้อมูลไม่ซ้ำ)",
        "หัวใจสำคัญของบทนี้:",
        "1. Generics `<T>`: เทคนิคการสร้างแม่แบบฟังก์ชันและคลาสที่รองรับชนิดข้อมูลใดๆ ได้อย่างปลอดภัย",
        "2. Exception Handling: การจัดการข้อผิดพลาดทางธุรกิจด้วย Custom Error Classes",
        "3. การส่งมอบความก้าวหน้าโครงงานครั้งที่ 2 ในสัปดาห์ที่ 13"
      ]
    },
    {
      id: 2,
      title: "คอลเลกชันยุคใหม่: Map (Key-Value Pairs)",
      bullets: [
        "ใน JavaScript เดิมเราใช้ Object Literal `{}` เป็น Dictionary แต่มีข้อจำกัด:",
        "• Key ของ Object เป็นได้แค่ string หรือ symbol เท่านั้น",
        "• ไม่มีฟังก์ชันตรวจสอบขนาด `.size` ในตัว",
        "`Map` ใน JavaScript (ES6+) และ TypeScript:",
        "• รองรับ Key ทุกชนิด (รวมถึงออบเจกต์)",
        "• มีเมธอดประสิทธิภาพสูง: `.set(key, value)`, `.get(key)`, `.has(key)`, `.delete(key)`, `.clear()`",
        "• มี Property `.size` บอกจำนวนข้อมูลได้ทันที"
      ],
      hasCode: true,
      jsCode: `// JS: ใช้งาน Map
const userMap = new Map();
userMap.set("U01", { name: "สมเกียรติ" });
console.log(userMap.get("U01").name);`,
      tsCode: `// TS: ระบุ Type ของ Key และ Value ชัดเจน
interface UserProfile {
  name: string;
  role: string;
}

const userMap: Map<string, UserProfile> = new Map();
userMap.set("U01", { name: "สมเกียรติ", role: "Admin" });

const user = userMap.get("U01");
if (user) {
  console.log(\`ชื่อ: \${user.name}, สิทธิ์: \${user.role}\`);
}`
    },
    {
      id: 3,
      title: "คอลเลกชันยุคใหม่: Set (กลุ่มข้อมูลที่ไม่ซ้ำกัน)",
      bullets: [
        "`Set` คือคอลเลกชันที่จัดเก็บเฉพาะ 'ข้อมูลที่ไม่ซ้ำกัน (Unique Values)' เท่านั้น",
        "หากพยายามเพิ่มค่าที่มีอยู่แล้วลงไปใน Set ตัว Set จะเพิกเฉยโดยอัตโนมัติ",
        "การประยุกต์ในธุรกิจ: กำจัดหมวดหมู่สินค้าที่ซ้ำ, เก็บรหัสผู้ใช้งานที่กำลังออนไลน์, ตรวจสอบ Tag ของบทความ"
      ],
      hasCode: true,
      jsCode: `// JS: ลบข้อมูลซ้ำจาก Array
const tags = ["IT", "ลดราคา", "IT", "ขายดี"];
const uniqueTags = [...new Set(tags)];
console.log(uniqueTags); // ["IT", "ลดราคา", "ขายดี"]`,
      tsCode: `// TS: Set ที่มี Type ปลอดภัย
const allowedRoles: Set<string> = new Set(["ADMIN", "STAFF", "ACCOUNTANT"]);

function checkAccess(role: string): boolean {
  return allowedRoles.has(role); // ค้นหาได้เร็วระดับ O(1)
}`
    },
    {
      id: 4,
      title: "ทำไมระบบต้องมี 'Generics <T>'?",
      bullets: [
        "ลองจินตนาการว่าคุณต้องการสร้างคลาสคลังเก็บข้อมูล (Data Repository):",
        "• คุณอยากให้มันเก็บสินค้า `Product` ได้",
        "• คุณอยากให้มันเก็บลูกค้า `Customer` ได้ด้วย",
        "ทางเลือกที่แย่: ใช้ `any` -> โค้ดจะสูญเสียความปลอดภัยของ Type ทั้งหมด กลายเป็นหลุมพรางของบั๊ก",
        "ทางเลือกที่ยอดเยี่ยม: ใช้ **Generics `<T>`**!",
        "Generics ทำหน้าที่เป็น 'พารามิเตอร์ชนิดข้อมูล (Type Parameter)' ที่เราจะส่งชนิดข้อมูลเข้าไปตอนเรียกใช้งาน"
      ]
    },
    {
      id: 5,
      title: "ฟังก์ชันเจเนริกส์ (Generic Functions)",
      bullets: [
        "สัญลักษณ์ `<T>` นิยมใช้แทนคำว่า 'Type'",
        "TypeScript จะจำว่าคุณส่งชนิดข้อมูลใดเข้ามา และส่งมอบผลลัพธ์ที่เป็นชนิดข้อมูลนั้นกลับคืนให้อย่างแม่นยำ"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): ฟังก์ชันอเนกประสงค์ ใช้ได้กับอาเรย์ทุกชนิดข้อมูล
function getFirst(items) {
  if (!Array.isArray(items) || items.length === 0) return undefined;
  return items[0];
}

const num = getFirst([10, 20, 30]);       // 10
const str = getFirst(["ก", "ข", "ค"]);   // "ก"
console.log({ num, str });`,
      tsCode: `// TS: Generic Function <T>
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

// ใช้งาน: TS รู้ Type ทันทีโดยไม่ต้อง Cast
const num = getFirst<number>([10, 20, 30]); // คืนค่า number
const str = getFirst<string>(["ก", "ข", "ค"]); // คืนค่า string`
    },
    {
      id: 6,
      title: "คลาสเจเนริกส์ (Generic Classes)",
      bullets: [
        "สร้างแม่พิมพ์สำหรับคลาสที่ทำงานกับประเภทข้อมูลใดๆ ได้",
        "ตัวอย่าง: คลาส `DataStore<T>` ที่ทำหน้าที่เป็นคลังจัดเก็บข้อมูลในหน่วยความจำ"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): คลาส DataStore ห่อหุ้มข้อมูลด้วย Private Field (#items)
class DataStore {
  #items = [];

  add(item) {
    this.#items.push(item);
  }

  getAll() {
    return [...this.#items];
  }

  count() {
    return this.#items.length;
  }
}`,
      tsCode: `// TS: Generic Class <T>
class DataStore<T> {
  private items: T[] = [];

  public add(item: T): void {
    this.items.push(item);
  }

  public getAll(): T[] {
    return [...this.items];
  }
}

// คลังเก็บสินค้า
const productStore = new DataStore<Product>();
// productStore.add("ข้อความ"); // Error ทันที!`
    },
    {
      id: 7,
      title: "การจำกัดขอบเขตเจเนริกส์ (Generic Constraints)",
      bullets: [
        "บางครั้งเราไม่อยากให้ `<T>` เป็นอะไรก็ได้ แต่ต้องการให้เป็น 'ข้อมูลที่มีเงื่อนไขบางอย่าง'",
        "ใช้คำสั่ง `T extends InterfaceName`",
        "ตัวอย่าง: จำกัดว่า T ต้องเป็นออบเจกต์ที่มี property `id: string` เท่านั้น เพื่อให้สามารถเขียนเมธอดค้นหาตาม id ได้"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): ตรวจสอบเงื่อนไข .id ตอน Runtime ก่อนบันทึก
class Repository {
  #data = new Map();

  save(item) {
    if (!item || typeof item.id !== "string" || !item.id.trim()) {
      throw new Error("ข้อมูลต้องมี property id ที่เป็นข้อความ");
    }
    this.#data.set(item.id, item);
  }

  findById(id) {
    return this.#data.get(id);
  }
}`,
      tsCode: `// TS: กำหนด Generic Constraint
interface Identifiable {
  id: string;
}

class Repository<T extends Identifiable> {
  private data: Map<string, T> = new Map();

  public save(item: T): void {
    this.data.set(item.id, item); // ปลอดภัย 100% ว่ามี .id แน่นอน
  }

  public findById(id: string): T | undefined {
    return this.data.get(id);
  }
}`
    },
    {
      id: 8,
      title: "การจัดการข้อยกเว้นใน OOP (Exception Handling)",
      bullets: [
        "ในระบบจริง เหตุการณ์ผิดพลาดเกิดขึ้นได้เสมอ (เช่น เงินไม่พอ, สินค้าหมดสต็อก, รหัสผู้ใช้ผิด)",
        "โครงสร้างมาตรฐาน: `try ... catch ... finally`",
        "1. `try`: บล็อกที่บรรจุโค้ดที่มีความเสี่ยงจะเกิดข้อผิดพลาด",
        "2. `catch (error)`: บล็อกที่ทำงานเมื่อมี Error เกิดขึ้น เพื่อกอบกู้ระบบหรือแจ้งเตือนผู้ใช้",
        "3. `finally`: บล็อกที่จะ 'ทำงานเสมอ' ไม่ว่าจะเกิด Error หรือไม่ (เหมาะสำหรับการปิดการเชื่อมต่อหรือล้างหน่วยความจำ)"
      ]
    },
    {
      id: 9,
      title: "การสร้าง Custom Error Classes สำหรับธุรกิจ",
      bullets: [
        "การใช้ `throw new Error(\"พัง\")` แบบเดิมทำให้ไม่รู้ว่าเป็นข้อผิดพลาดประเภทใด และดักจับเฉพาะเจาะจงได้ยาก",
        "แนวทาง OOP สากล: สร้างคลาสข้อผิดพลาดเฉพาะทางโดยสืบทอดจาก `Error` (extends Error)",
        "ประโยชน์:",
        "• บรรจุข้อมูลบริบททางธุรกิจเพิ่มเติมได้ (เช่น ยอดเงินปัจจุบัน, ยอดที่ต้องการถอน)",
        "• สามารถใช้ `instanceof` ดักจับเฉพาะประเภท Error ที่ต้องการได้ในบล็อก catch"
      ],
      hasCode: true,
      jsCode: `// JS
class InsufficientFundsError extends Error {
  constructor(current, requested) {
    super("ยอดเงินในบัญชีไม่เพียงพอ");
    this.name = "InsufficientFundsError";
    this.current = current;
    this.requested = requested;
  }
}`,
      tsCode: `// TS: Custom Business Error
export class InsufficientFundsError extends Error {
  constructor(
    public readonly currentBalance: number,
    public readonly requestedAmount: number
  ) {
    super(\`ยอดเงินไม่พอ: มีอยู่ \${currentBalance} แต่ขอถอน \${requestedAmount}\`);
    this.name = "InsufficientFundsError";
    Object.setPrototypeOf(this, InsufficientFundsError.prototype);
  }
}`
    },
    {
      id: 10,
      title: "การใช้งาน Custom Error ในโมเดลธุรกิจ",
      bullets: [
        "ตัวอย่างการดักจับข้อผิดพลาดในระบบบัญชีธนาคาร"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): ดักจับ Error เฉพาะทางด้วย instanceof
try {
  account.withdraw(50000);
} catch (err) {
  if (err instanceof InsufficientFundsError) {
    console.warn(\`แจ้งเตือนลูกค้า: \${err.message}\`);
    console.info(\`ยอดเงินคงเหลือจริง: \${err.current} บาท\`);
  } else {
    console.error("เกิดข้อผิดพลาดที่ไม่คาดคิด:", err.message);
  }
} finally {
  console.log("บันทึกประวัติการทำรายการเสร็จสิ้น");
}`,
      tsCode: `// TS
try {
  account.withdraw(50000);
} catch (err) {
  if (err instanceof InsufficientFundsError) {
    console.warn(\`แจ้งเตือนลูกค้า: \${err.message}\`);
    console.info(\`ยอดเงินคงเหลือจริง: \${err.currentBalance} บาท\`);
  } else {
    console.error("เกิดข้อผิดพลาดที่ไม่คาดคิดในระบบ");
  }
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
        "เราต้องทดสอบว่าระบบสามารถโยน Custom Error ได้ถูกต้องเมื่อเกิดเหตุการณ์ผิดเงื่อนไข"
      ],
      hasCode: true,
      jsCode: `// exception.test.js
import { describe, it, expect } from "vitest";
import { BankAccount, InsufficientFundsError } from "./BankAccount.js";

describe("Exception Test (JS)", () => {
  it("ควรโยน InsufficientFundsError เมื่อถอนเงินเกินบัญชี", () => {
    const acc = new BankAccount(100);
    expect(() => acc.withdraw(500)).toThrowError(InsufficientFundsError);
  });
});`,
      tsCode: `// exception.test.ts
import { describe, it, expect } from "vitest";
import { BankAccount, InsufficientFundsError } from "./BankAccount";

describe("Exception Test (TypeScript)", () => {
  it("ควรโยน InsufficientFundsError เมื่อถอนเงินเกินบัญชี", () => {
    const acc = new BankAccount(100);
    expect(() => acc.withdraw(500)).toThrowError(InsufficientFundsError);
  });
});`
    },
    {
      id: 13,
      title: "หมุดหมายโครงงานที่ 2: ส่งความก้าวหน้า (สัปดาห์ที่ 13)",
      bullets: [
        "กำหนดส่ง: สัปดาห์ที่ 13 (น้ำหนัก 3% ของโครงงาน)",
        "สิ่งที่ต้องส่งมอบบน GitHub:",
        "1. คลาสหลักทั้งหมดของโครงงานที่เขียนด้วย JavaScript (ES6+) / TypeScript เสร็จสมบูรณ์",
        "2. มีการประยุกต์ใช้ Encapsulation, Inheritance, Interface และ Generics อย่างถูกต้อง",
        "3. มีการดักจับข้อผิดพลาดด้วย Custom Exception Classes",
        "4. มีชุดทดสอบ Unit Test (Vitest) ครอบคลุมการทำงานหลักทั้งหมด และรันผ่าน 100%"
      ]
    },
    {
      id: 14,
      title: "สรุปบทที่ 8 และกิจกรรมปฏิบัติการใบงานที่ 8",
      bullets: [
        "สรุป: คอลเลกชัน (`Map`, `Set`) และ Exception Handling ช่วยให้ระบบธุรกิจแข็งแกร่ง ส่วน TypeScript Generics `<T>` ช่วยเพิ่มความปลอดภัยของชนิดข้อมูล",
        "ใบงานที่ 8 ในห้องแล็บ (GenericRepository.js):",
        "• สร้างคลาส `InMemoryRepository` (ใช้ `#items = new Map()`) พร้อมเมธอด `add`, `getById`, `getAll`, `delete(id)`",
        "• สร้าง Custom Error สำหรับคลังข้อมูล (`ItemNotFoundError` และ `DuplicateItemError`)",
        "• เขียนชุดทดสอบ Vitest (`GenericRepository.test.js`) 5 กรณี + ส่วนเสริม TS Generic `<T extends Identifiable>`",
        "สัปดาห์หน้า: บทที่ 9 การนำสถาปัตยกรรม OOP เชื่อมต่อกับ Web UI และ API"
      ]
    }
  ]
};
