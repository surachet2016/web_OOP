import { ChapterSlides } from './types';

export const CH3_SLIDES: ChapterSlides = {
  chapterId: "ch3",
  chapterNumber: 3,
  titleTh: "บทที่ 3: อาร์เรย์ ข้อความ และการประมวลผลข้อมูลทางธุรกิจ",
  titleEn: "Arrays, Strings & Modern Functional Processing",
  weekRange: "สัปดาห์ที่ 4",
  description: "การจัดการอาร์เรย์และออบเจกต์ใน JavaScript (ES6+), Higher-Order Functions (.map, .filter, .reduce), Immutability, String Manipulation, Reference vs Value และต่อยอด Typed Arrays / Tuple ใน TypeScript",
  totalSlides: 12,
  slides: [
    {
      id: 1,
      title: "บทที่ 3: อาร์เรย์ ข้อความ และการประมวลผลข้อมูลทางธุรกิจ",
      subtitle: "ประมวลผลชุดข้อมูลทางธุรกิจใน JavaScript (ES6+) ด้วย .filter(), .map(), .reduce() และ Immutability",
      bullets: [
        "ในระบบธุรกิจ เราไม่ได้ทำงานกับข้อมูลเดี่ยว ๆ แต่ทำงานกับ 'กลุ่มข้อมูล' (Collections of Data)",
        "ตัวอย่าง: รายการสินค้าในตะกร้า, ประวัติการสั่งซื้อย้อนหลัง, รายชื่อลูกค้าในระบบ CRM",
        "การใช้ Higher-Order Functions ใน JavaScript ช่วยให้จัดการชุดข้อมูลได้สั้น กระชับ และไม่แก้ข้อมูลเดิม (Immutable)",
        "ต่อยอดใน TypeScript: เพิ่ม Typed Arrays (`Product[]`) และ Tuple เพื่อป้องกันข้อมูลผิดชนิดหลุดเข้าอาร์เรย์"
      ]
    },
    {
      id: 2,
      title: "อาร์เรย์ใน JavaScript และ การต่อยอด Typed Arrays ใน TypeScript",
      bullets: [
        "ใน JavaScript (ES6+): อาร์เรย์เก็บข้อมูลหลายชนิดปนกันได้ แต่ในงานธุรกิจควรเก็บชนิดเดียวกันและตรวจด้วย `typeof` / `every()`",
        "ต่อยอดใน TypeScript: กำหนด `ชนิดข้อมูล[]` เช่น `number[]`, `string[]`, `Product[]` หรือ `Array<ชนิดข้อมูล>`",
        "ประโยชน์ของ Typed Array: ห้ามไม่ให้เผลอ `.push()` ข้อมูลผิดประเภทเข้าไปในอาร์เรย์"
      ],
      hasCode: true,
      jsCode: `// JavaScript: เก็บอะไรปนกันก็ได้ เสี่ยงบั๊ก
const prices = [100, 250, "สามร้อย", false];
const total = prices.reduce((sum, p) => sum + p, 0);
console.log(total); // "350สามร้อยfalse" (ผลลัพธ์เพี้ยน!)`,
      tsCode: `// TypeScript: บังคับประเภทชัดเจน
const prices: number[] = [100, 250];
// prices.push("สามร้อย"); // Error: Type 'string' is not assignable to parameter of type 'number'.
// prices.push(false);     // Error ทันที! ป้องกันบั๊กได้อย่างสมบูรณ์`
    },
    {
      id: 3,
      title: "ทูเพิล (Tuple): อาร์เรย์ที่มีโครงสร้างคงที่",
      bullets: [
        "Tuple คืออาร์เรย์ที่ระบุทั้ง 'จำนวนสมาชิก' และ 'ชนิดข้อมูลของแต่ละตำแหน่ง' อย่างชัดเจน",
        "ตัวอย่างการใช้งาน:",
        "• พิกัดทางภูมิศาสตร์: `[number, number]` (ละติจูด, ลองจิจูด)",
        "• รหัสและชื่อสาขา: `[number, string]` เช่น `[101, 'สาขานราธิวาส']`",
        "• ผลลัพธ์สถานะและการทำงาน: `[boolean, string]` (สำเร็จหรือไม่, ข้อความอธิบาย)"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): Array ที่มีโครงสร้างตำแหน่งคงที่ + Destructuring
const coordinate = [6.4255, 101.8253];
const [lat, lng] = coordinate;
console.log(\`พิกัด: \${lat}, \${lng}\`);

function processPayment() {
  return [true, "การชำระเงินสำเร็จ"];
}
const [isSuccess, message] = processPayment();
console.log(isSuccess, message);`,
      tsCode: `// TypeScript: Tuple กำหนดลำดับประเภท
type GeoPoint = [number, number];
const location: GeoPoint = [6.4255, 101.8253];

type ServiceResult = [boolean, string];
function processPayment(): ServiceResult {
  return [true, "การชำระเงินสำเร็จ"];
}`
    },
    {
      id: 4,
      title: "อาร์เรย์ของออบเจกต์ (Array of Custom Objects)",
      bullets: [
        "การผสมผสาน Interface เข้ากับ Array: สร้าง Typed Collection สำหรับธุรกิจ",
        "ทุก Element ในอาร์เรย์จะต้องมีโครงสร้างตรงตาม Interface ที่กำหนดไว้เป๊ะๆ"
      ],
      hasCode: true,
      jsCode: `// JavaScript
const products = [
  { id: "P1", name: "เม้าส์", price: 450 },
  { id: "P2", name: "คีย์บอร์ด" } // ลืมใส่ price แต่ JS ไม่เตือน
];`,
      tsCode: `// TypeScript
interface Product {
  id: string;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: "P1", name: "เม้าส์", price: 450 },
  // { id: "P2", name: "คีย์บอร์ด" } // Error: Property 'price' is missing!
  { id: "P2", name: "คีย์บอร์ด", price: 1200 }
];`
    },
    {
      id: 5,
      title: "แนวคิด Immutability (การไม่แก้ไขข้อมูลเดิมโดยตรง)",
      bullets: [
        "Mutable: การใช้คำสั่งอย่าง `.push()`, `.pop()`, `.splice()` จะทำให้ข้อมูลในอาร์เรย์เดิมเปลี่ยนแปลง ซึ่งอาจส่งผลข้างเคียง (Side Effects) กับส่วนอื่นๆ ของระบบ",
        "Immutable: สร้างอาร์เรย์ใหม่ขึ้นมาแทนที่โดยไม่แตะต้องอาร์เรย์เดิม (เช่น ใช้ Spread Operator `[...]` หรือ `.concat()`)",
        "ความสำคัญ: เป็นหัวใจสำคัญของ State Management ใน React และ Vue ที่จะได้เรียนในชั้นปีถัดไป!"
      ]
    },
    {
      id: 6,
      title: "สามทหารเสือแห่งการประมวลผลข้อมูล: filter, map, reduce",
      bullets: [
        "1. `.filter()`: คัดกรองข้อมูล คืนค่าเป็นอาร์เรย์ใหม่ที่มีเฉพาะสมาชิกที่ผ่านเงื่อนไข (คืนค่าเป็น boolean)",
        "2. `.map()`: แปลงข้อมูลแต่ละตัวในอาร์เรย์ให้กลายเป็นรูปแบบใหม่ (จำนวนสมาชิกเท่าเดิม)",
        "3. `.reduce()`: ประมวลผลรวบยอดทั้งอาร์เรย์ให้กลายเป็นค่าผลลัพธ์เพียงค่าเดียว (เช่น ผลรวม, ค่าเฉลี่ย, สรุปสถิติ)",
        "ทำไมโปรแกรมเมอร์ยุคใหม่ไม่ใช้ for-loop ธรรมดา? -> เพราะ Higher-Order Functions อ่านเข้าใจง่ายและลดบั๊กเรื่อง Index เกินขอบเขต"
      ]
    },
    {
      id: 7,
      title: "เจาะลึกการใช้งาน .filter()",
      bullets: [
        "โจทย์: คัดกรองเฉพาะสินค้าที่มีสต็อกมากกว่า 0 และราคาต่ำกว่า 1,000 บาท"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): คัดกรองด้วย .filter() โดยไม่แก้ไขอาร์เรย์เดิม
const products = [
  { id: "P1", name: "เมาส์ไร้สาย", price: 650, stock: 12 },
  { id: "P2", name: "คีย์บอร์ดเกมมิ่ง", price: 1500, stock: 5 },
  { id: "P3", name: "สายชาร์จ", price: 250, stock: 0 }
];

const availableItems = products.filter(
  (p) => p.stock > 0 && p.price < 1000
);
console.log(availableItems); // ได้เฉพาะเมาส์ไร้สาย`,
      tsCode: `// TypeScript: มี Type ช่วยแนะนำชื่อ Property
interface InventoryItem {
  id: string;
  name: string;
  price: number;
  stock: number;
}

const availableItems: InventoryItem[] = products.filter(
  (p: InventoryItem): boolean => p.stock > 0 && p.price < 1000
);`
    },
    {
      id: 8,
      title: "เจาะลึกการใช้งาน .map()",
      bullets: [
        "โจทย์: ต้องการสกัดเฉพาะ 'ชื่อสินค้าและราคาพร้อมภาษี' เพื่อนำไปแสดงผลบนหน้าเว็บ"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): แปลงโครงสร้างข้อมูลด้วย .map()
const products = [
  { id: "P1", name: "เมาส์ไร้สาย", price: 650 },
  { id: "P2", name: "คีย์บอร์ด", price: 1200 }
];

const tags = products.map((p) => ({
  title: p.name,
  priceWithVat: Number((p.price * 1.07).toFixed(2))
}));
console.log(tags);`,
      tsCode: `// TypeScript
interface DisplayTag {
  title: string;
  priceWithVat: number;
}

const tags: DisplayTag[] = products.map((p: InventoryItem): DisplayTag => ({
  title: p.name,
  priceWithVat: Number((p.price * 1.07).toFixed(2))
}));`
    },
    {
      id: 9,
      title: "เจาะลึกการใช้งาน .reduce()",
      bullets: [
        "โจทย์: คำนวณยอดขายรวมของใบสั่งซื้อทั้งหมด โดยเริ่มต้นที่ 0 บาท",
        "รูปแบบ: `array.reduce((accumulator, currentItem) => ..., initialValue)`"
      ],
      hasCode: true,
      jsCode: `// JavaScript (ES6+): สรุปยอดรวมด้วย .reduce() เริ่มต้นที่ 0
const orders = [
  { orderId: "O1", amount: 1500 },
  { orderId: "O2", amount: 2500 }
];

const totalSales = orders.reduce((sum, order) => sum + order.amount, 0);
console.log("ยอดขายรวม:", totalSales, "บาท"); // 4000 บาท`,
      tsCode: `// TypeScript: ระบุ Type ของ accumulator ป้องกันผิดพลาด
interface OrderRecord {
  orderId: string;
  amount: number;
}

const totalSales: number = orders.reduce(
  (sum: number, order: OrderRecord): number => sum + order.amount,
  0
);`
    },
    {
      id: 10,
      title: "การจัดการข้อความ (Strings) & Regular Expressions พื้นฐาน",
      bullets: [
        "Template Literals: ใช้เครื่องหมาย Backtick (`) เพื่อแทรกตัวแปรและรองรับการขึ้นบรรทัดใหม่ได้หลายบรรทัด",
        "เมธอดที่พบบ่อย:",
        "• `.trim()`: ลบช่องว่างหัว-ท้าย",
        "• `.includes()`, `.startsWith()`, `.endsWith()`: ตรวจสอบคำ",
        "• `.replace()` และ `.replaceAll()`: แทนที่ข้อความ",
        "การใช้ Regex พื้นฐานตรวจสอบรูปแบบอีเมลหรือรหัสนักศึกษา: `/^[0-9]{2}-[0-9]{3}-[0-9]{3}$/`"
      ]
    },
    {
      id: 11,
      title: "ความเข้าใจเรื่อง Reference vs Value ในหน่วยความจำ",
      bullets: [
        "Primitive Types (string, number, boolean): ส่งผ่านแบบ Pass by Value (คัดลอกค่าแยกกัน)",
        "Reference Types (Array, Object): ส่งผ่านแบบ Pass by Reference (ชี้ไปยังตำแหน่งเดียวกันในหน่วยความจำ)",
        "⚠️ ข้อควรระวัง: `const b = a;` เมื่อเป็นอาร์เรย์ การแก้ `b` จะทำให้ `a` เปลี่ยนตามไปด้วย!",
        "วิธีแก้ไข: ใช้ Shallow Copy ด้วย Spread Operator `const b = [...a];`"
      ]
    },
    {
      id: 12,
      title: "สรุปบทที่ 3 และกิจกรรมปฏิบัติการใบงานที่ 3",
      bullets: [
        "สรุป: การประมวลผลชุดข้อมูลใน JavaScript ด้วย `.filter()`, `.map()`, `.reduce()` และ Immutability คือรากฐานสำคัญของเว็บแอปพลิเคชันยุคใหม่",
        "ใบงานที่ 3 ในห้องปฏิบัติการ (`salesAnalytics.js`):",
        "1. สร้างชุดข้อมูลจำลองสินค้า 8 รายการ (IT, FOOD, OFFICE)",
        "2. ใช้ `.filter()` กรองเฉพาะสินค้าหมวด IT ที่ยอดขายเกิน 1,000 บาท",
        "3. ใช้ `.map()` จัดรูปแบบรายงานสรุปเป็นข้อความรายบรรทัด",
        "4. ใช้ `.reduce()` คำนวณยอดรวม + VAT 7% พร้อมรัน Vitest 5 เคส (รวมเคส Immutability)",
        "สัปดาห์หน้า: บทที่ 4 การออกแบบเมธอดเครื่องคิดเลข (+, -, *, /, % MOD) และ Vitest"
      ]
    }
  ]
};
