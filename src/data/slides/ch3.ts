import { ChapterSlides } from './types';

export const CH3_SLIDES: ChapterSlides = {
  chapterId: "ch3",
  chapterNumber: 3,
  titleTh: "บทที่ 3: อาร์เรย์ ข้อความ และการประมวลผลข้อมูลทางธุรกิจ",
  titleEn: "Arrays, Strings & Modern Functional Processing",
  weekRange: "สัปดาห์ที่ 4",
  description: "Typed Arrays, Tuple, Higher-Order Functions (.map, .filter, .reduce), Immutability, String Manipulation, และการประมวลผลชุดข้อมูลทางธุรกิจ",
  totalSlides: 12,
  slides: [
    {
      id: 1,
      title: "บทที่ 3: อาร์เรย์ ข้อความ และการประมวลผลข้อมูลทางธุรกิจ",
      subtitle: "การประมวลผลข้อมูลจำนวนมากอย่างมีประสิทธิภาพ ปลอดภัย และไม่เกิดข้อผิดพลาด",
      bullets: [
        "ในระบบธุรกิจ เราไม่ได้ทำงานกับข้อมูลเดี่ยวๆ แต่ทำงานกับ 'กลุ่มข้อมูล' (Collections of Data)",
        "ตัวอย่าง: รายการสินค้าในตะกร้า, ประวัติการสั่งซื้อย้อนหลัง, รายชื่อลูกค้าในระบบ CRM",
        "TypeScript ช่วยให้เราสามารถกำหนด Typed Arrays ที่ป้องกันไม่ให้ข้อมูลแปลกปลอมหลุดเข้าไปในชุดข้อมูลได้",
        "การใช้ฟังก์ชันระดับสูง (Higher-Order Functions) ช่วยให้โค้ดสั้น กระชับ และไม่มี Side Effect"
      ]
    },
    {
      id: 2,
      title: "การประกาศ Typed Arrays ใน TypeScript",
      bullets: [
        "รูปแบบที่ 1 (นิยมใช้มากที่สุด): `ชนิดข้อมูล[]` เช่น `number[]`, `string[]`, `Product[]`",
        "รูปแบบที่ 2 (แบบ Generic Syntax): `Array<ชนิดข้อมูล>` เช่น `Array<number>`",
        "ทั้งสองรูปแบบทำงานเหมือนกัน 100% แต่ `Type[]` สั้นและอ่านง่ายกว่า",
        "ประโยชน์: ห้ามไม่ให้มีการเผลอนำข้อมูลผิดประเภทใส่เข้าไปในอาร์เรย์"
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
      jsCode: `// JavaScript: Array ทั่วไป ไม่มีการล็อกโครงสร้าง
const coordinate = [6.4255, 101.8253];`,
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
      jsCode: `// JavaScript
const availableItems = products.filter(p => p.stock > 0 && p.price < 1000);`,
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
      jsCode: `// JavaScript
const priceTags = products.map(p => \`\${p.name}: \${p.price * 1.07} บาท\`);`,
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
      jsCode: `// JavaScript
const totalSales = orders.reduce((sum, order) => sum + order.amount, 0);`,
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
        "สรุป: การประมวลผลชุดข้อมูลด้วย Typed Arrays และ Higher-Order Functions เป็นทักษะสำคัญในการพัฒนาแอปพลิเคชันยุคใหม่",
        "ใบงานที่ 3 ในห้องปฏิบัติการ:",
        "1. สร้างชุดข้อมูลจำลองสินค้า 10 รายการ พร้อมชนิดข้อมูลที่รัดกุม",
        "2. ใช้ `.filter()` คัดกรองสินค้าตามเงื่อนไขทางธุรกิจ",
        "3. ใช้ `.map()` แปลงสกุลเงินและคำนวณภาษี",
        "4. ใช้ `.reduce()` สรุปยอดขายแยกตามหมวดหมู่สินค้า",
        "สัปดาห์หน้า: บทที่ 4 การเขียนเมธอดและการทดสอบอัตโนมัติด้วย Vitest (JUnit Alternative)"
      ]
    }
  ]
};
