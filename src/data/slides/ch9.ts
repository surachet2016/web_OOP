import { ChapterSlides } from './types';

export const CH9_SLIDES: ChapterSlides = {
  chapterId: "ch9",
  chapterNumber: 9,
  titleTh: "บทที่ 9: สถาปัตยกรรม OOP สู่การเชื่อมต่อ Web UI และ API",
  titleEn: "Layered Architecture, Web UI & API Integration",
  weekRange: "สัปดาห์ที่ 14",
  description: "การแยกชั้นสถาปัตยกรรม (Separation of Concerns), การนำคลาส OOP ไปเชื่อมต่อกับหน้าเว็บจริง (Modern Web แทน JavaFX), การสร้าง Service Layer เพื่อปูทางสู่ React/Vue, Hono API และ Supabase ในปี 3",
  totalSlides: 14,
  slides: [
    {
      id: 1,
      title: "บทที่ 9: สถาปัตยกรรม OOP สู่การเชื่อมต่อ Web UI และ API",
      subtitle: "การเชื่อมต่อสถาปัตยกรรมเชิงวัตถุเข้ากับหน้าเว็บและระบบส่วนติดต่อผู้ใช้งาน",
      bullets: [
        "ในบทที่ 1–8 เราได้พัฒนาคลาสและทดสอบผลลัพธ์ผ่าน Terminal และ Vitest",
        "ในอดีต วิชา OOP มักใช้ JavaFX หรือ Swing ในการสร้างหน้าต่างเดสก์ท็อป ซึ่งปัจจุบันแทบไม่มีการใช้งานในตลาดงานแล้ว",
        "ในหลักสูตรปรับปรุงปี 2569 เรานำคลาส JavaScript (ES6+) และ TypeScript ที่เขียนไว้ไปเชื่อมต่อกับ **Modern Web Interface (HTML/CSS/JS)** ทันที",
        "นี่คือสะพานเชื่อมที่ส่งตรงสู่วิชา 'การพัฒนาเว็บแอปพลิเคชัน (React/Vue + Hono)' ในเทอมถัดไปอย่างไร้รอยต่อ!"
      ]
    },
    {
      id: 2,
      title: "สถาปัตยกรรม 3 ชั้น (3-Tier Layered Architecture)",
      bullets: [
        "ระบบซอฟต์แวร์ระดับองค์กรจะแบ่งโค้ดออกเป็นชั้นๆ ตามความรับผิดชอบ (Separation of Concerns):",
        "1. Presentation Layer (UI): ส่วนติดต่อผู้ใช้งาน (ปุ่มกด, ตาราง, ฟอร์มกรอกข้อมูล)",
        "2. Service / Business Logic Layer: ส่วนประมวลผลกฎทางธุรกิจ คำนวณเงิน ตรวจสอบสิทธิ์",
        "3. Domain Model & Data Layer: ออบเจกต์ข้อมูล (Entity) และคลังจัดเก็บข้อมูล (Repository)"
      ],
      diagramMermaid: `flowchart TD
        UI["🖥️ Presentation Layer<br/>(Web UI / DOM Events / Form)"]
        Svc["⚙️ Service Layer<br/>(CartService, PaymentService)"]
        Model["📦 Domain Models<br/>(Product, Order, Customer)"]
        DB["💾 Data Persistence<br/>(Repository / Supabase)"]

        UI <--> Svc
        Svc <--> Model
        Svc <--> DB`
    },
    {
      id: 3,
      title: "หลักการแบ่งแยกหน้าที่ (Separation of Concerns - SoC)",
      bullets: [
        "กฎเหล็กของการออกแบบซอฟต์แวร์:",
        "• หน้าจอ (UI) ห้ามมีสูตรคำนวณภาษีหรือคำนวณส่วนลดเด็ดขาด! หน้าที่มีแค่รับค่าและวาดหน้าจอ",
        "• กฎธุรกิจ (Business Rules) ต้องอยู่ข้างใน Service Class หรือ Domain Class เท่านั้น",
        "ประโยชน์: หากวันหนึ่งเปลี่ยนหน้าจอจาก Web เป็น Mobile App (React Native) เราสามารถยกก้อน Service และ Model ไปใช้ต่อได้ทันที 100%!"
      ]
    },
    {
      id: 4,
      title: "การสร้างโมเดลบริการ (Service Layer) ใน JS และ TS",
      bullets: [
        "แยก Business Logic ออกจาก UI ด้วย Service Class (ใน JS เขียนคลาสตรงๆ และเพิ่ม Interface `CheckoutResult` ได้ใน TS)"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): Service Layer แยกการคำนวณออกจากหน้าเว็บ
export class CartService {
  #cart;

  constructor(cart) {
    this.#cart = cart;
  }

  checkout() {
    const total = this.#cart.calculateTotal();
    return {
      success: true,
      total,
      transactionTime: new Date().toISOString()
    };
  }
}`,
      tsCode: `// TS: มี Interface ควบคุมผลลัพธ์
export interface CheckoutResult {
  success: boolean;
  total: number;
  transactionTime: string;
}

export class CartService {
  constructor(private cart: ShoppingCart) {}

  public checkout(): CheckoutResult {
    const total = this.cart.calculateTotal();
    return {
      success: true,
      total: total,
      transactionTime: new Date().toISOString()
    };
  }
}`
    },
    {
      id: 5,
      title: "การเชื่อมต่อกับ DOM (Document Object Model)",
      bullets: [
        "ใช้ JavaScript ดึง Element จากหน้าเว็บและผูก Event Listener เข้ากับเมธอดของ Service Class:",
        "• `const btn = document.getElementById('checkout-btn');` (ใน TS ระบุ Type เพิ่มด้วย `as HTMLButtonElement | null`)",
        "• `const input = document.getElementById('qty-input');`",
        "ผูก Event Listener เช่น `click` หรือ `submit` เข้ากับเมธอดของ Service Class โดยไม่เขียนสูตรคำนวณปนใน Event Handler"
      ],
      hasCode: true,
      jsCode: `// JS (ES6+): เชื่อมต่อ DOM เข้ากับ Service Layer
const checkoutBtn = document.getElementById("checkout-btn");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    const result = cartService.checkout();
    alert(\`ชำระเงินสำเร็จ ยอดรวม \${result.total} บาท\`);
  });
}`,
      tsCode: `// TS
const checkoutBtn = document.getElementById("checkout-btn") as HTMLButtonElement | null;

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", (): void => {
    const result = cartService.checkout();
    alert(\`ชำระเงินสำเร็จ: \${result.total} บาท\`);
  });
}`
    },
    {
      id: 6,
      title: "การจำลอง Web API (RESTful API Simulation)",
      bullets: [
        "ในโลกจริง Frontend ไม่ได้คุยกับ Class ตรงๆ เสมอไป แต่คุยผ่าน HTTP API",
        "เราสามารถจำลอง Endpoint พื้นฐานตามมาตรฐาน REST:",
        "• `GET /api/products`: ดึงรายการสินค้าทั้งหมด",
        "• `POST /api/orders`: ส่งคำสั่งซื้อใหม่",
        "• `GET /api/orders/:id`: ดูรายละเอียดคำสั่งซื้อ",
        "ปูทางสู่วิชาถัดไป: ซึ่งนักศึกษาจะได้เขียน API จริงด้วย Framework **Hono** บน **Cloudflare Workers**!"
      ]
    },
    {
      id: 7,
      title: "ความเชื่อมโยงกับ Hono API และ Backend ยุคใหม่",
      bullets: [
        "Hono เป็น Web Framework ยุคใหม่ที่เขียนด้วย TypeScript โดยกำเนิดและเร็วที่สุดในโลก",
        "สังเกตว่าเมื่อเราออกแบบ Interface ในวิชานี้ไว้แล้ว ในวิชา Web Application เราเพียงนำ Interface เดิมไปใส่เป็น Schema ของ Hono ได้ทันที:",
        "`app.post('/api/order', (c) => { const body = await c.req.json<OrderInput>(); ... })`"
      ]
    },
    {
      id: 8,
      title: "ความเชื่อมโยงกับ React Components",
      bullets: [
        "ในวิชาการพัฒนาเว็บแอปพลิเคชัน (React):",
        "• Component ของ React คือฟังก์ชันที่คืนค่า UI",
        "• ข้อมูลที่ส่งเข้ามาใน Component จะถูกควบคุมด้วย TypeScript `interface Props`",
        "• การเขียน Class และ Type ให้แน่นในวิชา OOP จะทำให้นักศึกษาเขียน React ได้อย่างมั่นใจ ไม่เกิดปัญหา Type Error กวนใจ"
      ]
    },
    {
      id: 9,
      title: "การเก็บรักษาข้อมูล (Data Persistence) สู่ Supabase",
      bullets: [
        "ที่ผ่านมาข้อมูลที่เราสร้างถูกเก็บในแรม (In-Memory) เมื่อปิดโปรแกรม ข้อมูลจะหายไป",
        "ในระบบจริง เราจะเชื่อมต่อเข้ากับฐานข้อมูลคลาวด์ เช่น **Supabase (PostgreSQL)**",
        "โครงสร้างคลาสในวิชานี้ (เช่น `Product`, `Customer`, `Order`) จะแปลงไปเป็น Table ในฐานข้อมูลอย่างสมบูรณ์แบบ 1 ต่อ 1"
      ]
    },
    {
      id: 10,
      title: "กรณีศึกษา: สร้าง Mini POS Dashboard หน้าร้าน",
      bullets: [
        "ระบบจุดขายหน้าร้าน (Point of Sale):",
        "1. แสดงการ์ดรายการสินค้าจาก `ProductRepository`",
        "2. มีปุ่มกดเพิ่มสินค้าเข้าสู่ `ShoppingCart`",
        "3. อัปเดตยอดรวมและภาษีมูลค่าเพิ่มบนหน้าจอแบบ Real-time",
        "4. เมื่อกดปุ่ม 'ชำระเงิน' จะเรียก `CartService.checkout()` และแสดงสลิปใบเสร็จ"
      ]
    },
    {
      id: 11,
      title: "การทดสอบ Service Layer โดยไม่ต้องพึ่งหน้าจอ UI",
      bullets: [
        "ข้อดีอันทรงพลังของการแยกชั้น SoC: เราสามารถเขียน Unit Test ทดสอบ Logic ทั้งหมดของ `CartService` ได้โดยไม่ต้องเปิดหน้าเว็บเลยแม้แต่วินาทีเดียว",
        "หน้าเว็บพังหรือปุ่มกดไม่ติด เป็นเรื่องของ UI แต่สมองการคำนวณเงินได้รับการรับรองว่าถูกต้อง 100% ผ่าน Vitest"
      ]
    },
    {
      id: 12,
      title: "การใช้ AI ช่วยสร้างส่วนติดต่อผู้ใช้ (UI Prototyping)",
      bullets: [
        "นักศึกษาสามารถนำคลาส JavaScript (ES6+) / TypeScript ที่ออกแบบเสร็จแล้ว ป้อนให้ AI แล้วขอให้ AI ช่วยออกแบบหน้าจอ HTML/CSS เบื้องต้นสำหรับทดสอบได้",
        "เงื่อนไข: ต้องเข้าใจโค้ดที่ AI สร้าง และผูก Event Listener กับคลาสของตนเองอย่างถูกต้อง พร้อมบันทึกใน AI Disclosure Log"
      ]
    },
    {
      id: 13,
      title: "สรุปบทที่ 9 และกิจกรรมปฏิบัติการใบงานที่ 9",
      bullets: [
        "สรุป: สถาปัตยกรรม 3 ชั้น (Presentation, Service, Data) ทำให้ซอฟต์แวร์มีความยืดหยุ่นสูง พร้อมเชื่อมต่อกับ Web, Mobile และ Database",
        "ใบงานที่ 9 ในห้องแล็บ (posService.js):",
        "• สร้าง Service Class `PosService` (มี `#cart`, `addItem`, `removeItem`, `getCartItems`, `calculateTotal`, `clearCart`)",
        "• เชื่อมต่อกับหน้าเว็บ `index.html` และ `app.js` ผ่าน DOM Events",
        "• เขียนชุดทดสอบ Vitest (`posService.test.js`) 4 กรณีทดสอบโดยไม่ต้องเปิดเบราว์เซอร์",
        "สัปดาห์หน้า: บทที่ 10 การบูรณาการระบบ การตรวจทานโค้ด (Peer Review) และส่งมอบผลงาน"
      ]
    },
    {
      id: 14,
      title: "เตรียมความพร้อมสัปดาห์ที่ 15 (Final Project Showcase)",
      bullets: [
        "สัปดาห์ที่ 15 จะเป็นการนำเสนอผลงานโครงงานของแต่ละกลุ่มในห้องแล็บ FMS504",
        "สิ่งที่ต้องเตรียมพร้อม:",
        "1. สไลด์นำเสนอสั้นๆ 5 นาที (ภาพรวมระบบ, Class Diagram, จุดเด่นของสถาปัตยกรรม)",
        "2. การสาธิตการทำงานจริงของโปรแกรม (Live Demo)",
        "3. แสดงผลการรันชุดทดสอบ Vitest และตาราง AI Disclosure Log ฉบับสมบูรณ์"
      ]
    }
  ]
};
