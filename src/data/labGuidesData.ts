export interface LabCommandItem {
  label: string;
  command: string;
}

export interface LabTroubleshootingItem {
  problem: string;
  solution: string;
}

export interface FreeAiPromptItem {
  role: 'tutor' | 'debug' | 'challenge';
  title: string;
  whenToUse: string;
  promptText: string;
  verifyTip: string;
}

export interface LabGuideDetails {
  labNumber: number;
  folderName: string;
  fileStructure: string;
  setupCommands: LabCommandItem[];
  stepTips: string[];
  expectedOutput: string;
  troubleshooting: LabTroubleshootingItem[];
  freeAiPrompts: FreeAiPromptItem[];
  sampleAiLogRow: string;
}

export const LAB_GUIDES: Record<number, LabGuideDetails> = {
  1: {
    labNumber: 1,
    folderName: 'oop-lab-01',
    fileStructure: `oop-lab-01/
├── package.json       # มี "type": "module" เพื่อให้ใช้ import/export ได้
├── profile.js         # โค้ดหลัก Modern JavaScript
├── profile.test.js    # ชุดทดสอบ Vitest (2 กรณีทดสอบ)
├── README.md          # สรุปงาน + ตาราง AI Disclosure Log ฉบับแรก
└── (ทางเลือกต่อยอด TS) profile.ts`,
    setupCommands: [
      { label: '1. ตรวจสอบเวอร์ชัน Node.js (ควรเป็น v24+ LTS)', command: 'node -v' },
      { label: '2. สร้างโฟลเดอร์และเข้าสู่โปรเจกต์', command: 'mkdir oop-lab-01 && cd oop-lab-01' },
      { label: '3. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '4. รันโปรแกรม Modern JavaScript', command: 'node profile.js' },
      { label: '5. รันชุดทดสอบอัตโนมัติ (Vitest)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ใน VS Code กดเมนู Terminal → New Terminal แล้วพิมพ์ `node -v` ถ้าขึ้น Error แปลว่ายังไม่ได้ติดตั้ง Node.js ให้โหลดรุ่น LTS จาก nodejs.org แล้วเปิด VS Code ใหม่',
      'รันทีละคำสั่งตามกล่องด้านบนก็ได้ หลังรันเสร็จให้เปิดดูไฟล์ `package.json` จะต้องเห็นบรรทัด `"type": "module"` เพิ่มขึ้นมา',
      'คลิกไอคอน New File ใน VS Code ตั้งชื่อ `profile.js` (ตัวพิมพ์เล็กทั้งหมด) คัดลอกโค้ดเริ่มต้นจากแท็บ Modern JavaScript ไปวาง แล้วกด Ctrl+S (Mac: Cmd+S)',
      'หลังรัน `node profile.js` ต้องเห็นชื่อ-รหัสนักศึกษาแสดงบนหน้าจอ ลองแก้เป็นรหัส 8 หลักและชื่อของตัวเองแล้วรันใหม่อีกครั้ง',
      'สร้างไฟล์ `profile.test.js` คัดลอกชุดทดสอบไปวาง หากเปลี่ยนรหัส/ชื่อใน `profile.js` ให้แก้คำคาดหวังใน `expect(info).toContain(...)` ให้ตรงกันก่อนรัน `npx vitest run`',
      'สร้าง Repository ว่างบน github.com ก่อน แล้วค่อยรันคำสั่ง Git ตามที่ GitHub แสดง พร้อมเปิดไฟล์ `README.md` วางตาราง AI Disclosure Log ลงด้านล่างสุด',
    ],
    expectedOutput: `$ node profile.js
=== ข้อมูลนักศึกษา (Modern JavaScript) ===
[66010001] สมชาย ใจดี - เทคโนโลยีดิจิทัลเพื่อธุรกิจ (ปี 2)

$ npx vitest run
 ✓ profile.test.js (2 tests)
   ✓ Lab 1: Profile Test > 1. ควรมีรหัสนักศึกษา 8 หลักและชื่อเป็นข้อความ
   ✓ Lab 1: Profile Test > 2. เมธอด displayInfo() ควรแสดงข้อมูลนักศึกษาครบถ้วน
 Test Files  1 passed (1)
      Tests  2 passed (2)`,
    troubleshooting: [
      {
        problem: 'SyntaxError: Cannot use import statement outside a module',
        solution: 'ลืมตั้งค่า ES Module ให้รัน `npm pkg set type=module` ในโฟลเดอร์ `oop-lab-01` แล้วตรวจสอบว่ามี `"type": "module"` อยู่ใน `package.json`',
      },
      {
        problem: 'Error [ERR_MODULE_NOT_FOUND]: Cannot find module \'.../profile\'',
        solution: 'ใน JavaScript ES Module ของ Node.js ต้องใส่ `.js` ท้ายชื่อไฟล์เสมอ เช่น `import { studentProfile } from "./profile.js";`',
      },
      {
        problem: 'node: command not found หรือ npm: command not found',
        solution: 'ติดตั้ง Node.js รุ่น LTS จาก nodejs.org จากนั้นปิดและเปิดโปรแกรม VS Code ใหม่เพื่อให้ระบบรู้จักคำสั่ง',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจ ES Module และ Object ใน JS',
        whenToUse: 'ใช้ก่อนเริ่มเขียนโค้ด เพื่อให้เข้าใจว่า `"type": "module"` และ `export/import` ทำงานอย่างไร',
        promptText: `ฉันเป็นนักศึกษามือใหม่ กำลังเรียน OOP ด้วย Modern JavaScript บน Node.js
ช่วยอธิบายแบบภาษาไทยเข้าใจง่ายทีละข้อ (ห้ามเฉลยโค้ดใบงานทั้งไฟล์):
1. ทำไม Node.js จึงต้องตั้งค่า "type": "module" ใน package.json
2. คำสั่ง export และ import ต่างกันอย่างไร
3. this ในเมธอด displayInfo() ของ Object หมายถึงอะไร`,
        verifyTip: 'ลองสรุปด้วยภาษาของตัวเอง 2–3 บรรทัดแล้วทดสอบเปิด-ปิด `"type": "module"` เพื่อดู Error จริง',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: ส่งข้อความผิดพลาดให้ AI วิเคราะห์',
        whenToUse: 'ใช้เมื่อรัน `node profile.js` หรือ `npx vitest run` แล้วขึ้นข้อความสีแดง',
        promptText: `ฉันรันใบงานที่ 1 (Modern JavaScript + Vitest บน Node.js) แล้วพบ Error นี้:
--- ข้อความ Error ---
[วางข้อความ Error ที่คัดลอกจาก Terminal]
--- โค้ดที่ฉันเขียน ---
[วางเฉพาะส่วนที่สงสัย]
ช่วยชี้สาเหตุเป็นภาษาไทยและแนะนำวิธีแก้ทีละขั้น โดยไม่ต้องเขียนทับทั้งโปรเจกต์`,
        verifyTip: 'แก้โค้ดเองใน VS Code แล้วรัน `node profile.js` และ `npx vitest run` จนขึ้นสีเขียว',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: Modern JavaScript หลัก vs TypeScript ต่อยอด',
        whenToUse: 'ใช้ทำหัวข้อท้าทายประจำใบงานที่ 1 เพื่อบันทึกลง README.md',
        promptText: `ช่วยเปรียบเทียบสั้นๆ เป็นตารางสำหรับนักศึกษามือใหม่ที่เน้น Modern JavaScript เป็นหลัก:
เหตุใด Node.js ยุคใหม่จึงแนะนำ "type": "module" และถ้าอนาคตฉันอยากต่อยอดเป็น TypeScript (profile.ts) จะช่วยเพิ่มความปลอดภัยตรงจุดไหนบ้าง?`,
        verifyTip: 'คัดลอกประเด็นสำคัญที่ตรวจสอบแล้วไปสรุปลงใน AI Disclosure Log ใน `README.md`',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Google Gemini (Free) | "อธิบายว่าทำไม Node.js ต้องตั้ง type: module และต่างจาก CommonJS อย่างไร" | อธิบายการใช้ import/export ตามมาตรฐาน ES Module แทน require | ทดสอบรัน `node profile.js` และ `npx vitest run` ใน `oop-lab-01` ผ่านทั้ง 2 เคส |',
  },

  2: {
    labNumber: 2,
    folderName: 'oop-lab-02',
    fileStructure: `oop-lab-02/
├── package.json              # "type": "module"
├── orderCalculator.js        # โค้ดหลัก Modern JavaScript
├── orderCalculator.test.js   # ชุดทดสอบ Vitest (4 กรณีทดสอบ)
├── README.md                 # บันทึกผลและ AI Disclosure Log
└── (ทางเลือกต่อยอด TS) orderCalculator.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-02 && cd oop-lab-02' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันทดสอบผลลัพธ์ในคอนโซล', command: 'node orderCalculator.js' },
      { label: '4. รันชุดทดสอบ Vitest (4 เคส)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ตรวจสอบว่าคุณอยู่ในโฟลเดอร์ `oop-lab-02` แล้ว (ดูได้จากข้อความหน้าเคอร์เซอร์ใน Terminal) เพื่อไม่ให้ไฟล์ไปปนกับใบงานที่ 1',
      'สร้าง `orderCalculator.js` และดูค่าคงที่ `VALID_PAYMENT_TYPES` ซึ่งใช้เช็กช่องทางชำระเงินที่อนุญาตด้วย `.includes()`',
      'สังเกตการรับพารามิเตอร์แบบ Object (`order`) ใน `calculateOrder(order)` ทำให้ไม่ต้องจำลำดับพารามิเตอร์ และเขียนค่าคืนกลับครบ 5 ฟิลด์',
      'เงื่อนไข Defensive Validation ต้องอยู่ **บรรทัดบนสุดของฟังก์ชัน** (Guard Clauses) ก่อนเริ่มคำนวณเงิน ถ้าข้อมูลผิดให้ `throw new Error(...)` ทันที',
      'ทดสอบทั้ง 2 แบบ: รัน `node orderCalculator.js` ดูตัวเลขคำนวณจริง แล้วรัน `npx vitest run` ดูว่าผ่านครบทั้ง 4 เคส',
      'ทบทวนการเขียน if-else และการโยน Error ด้วยตัวเองโดยไม่เปิดแชท AI เพื่อเตรียมความพร้อมสอบ Quiz 1 สัปดาห์หน้า',
    ],
    expectedOutput: `$ node orderCalculator.js
=== ผลการคำนวณคำสั่งซื้อ (JS) ===
{
  orderId: 'ORD-001',
  subtotal: 200,
  discountAmount: 20,
  vatAmount: 12.6,
  grandTotal: 192.6
}

$ npx vitest run
 ✓ orderCalculator.test.js (4 tests)
   ✓ Lab 2: Order Calculator > ... (ผ่านครบทั้ง 4 เคส)
 Test Files  1 passed (1)
      Tests  4 passed (4)`,
    troubleshooting: [
      {
        problem: 'ได้ยอดสุทธิเป็น NaN หรือต่อสตริง เช่น "500" + "2"',
        solution: 'ตรวจชนิดข้อมูลด้วย `typeof order.price !== "number" || !Number.isFinite(order.price)` และตรวจสอบว่าส่งตัวเลขจริงๆ ไม่ใช่ข้อความในเครื่องหมายคำพูด',
      },
      {
        problem: 'ทศนิยมยาว เช่น 63.00000000000001 ทำให้ Vitest ไม่ตรง',
        solution: 'ปัดเศษ 2 ตำแหน่งด้วย `Number((value).toFixed(2))` หรือตรวจสอบด้วย `toBeCloseTo()` ตามที่ชุดทดสอบระบุ',
      },
      {
        problem: 'Vitest ฟ้องว่า Expected function to throw error แต่ไม่ throw',
        solution: 'เช็กว่าเรียกใช้ `throw new Error(...)` ก่อนบรรทัด `return` และในไฟล์ `.test.js` ต้องครอบด้วย Arrow Function `expect(() => calculateOrder(...)).toThrow()`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจ Defensive Validation ใน Modern JS',
        whenToUse: 'ใช้เมื่อยังไม่มั่นใจวิธีตรวจสอบข้อมูลก่อนคำนวณในฟังก์ชัน JavaScript',
        promptText: `ฉันกำลังเขียนฟังก์ชัน calculateOrder(order) ด้วย Modern JavaScript
ช่วยอธิบายแนวคิด Defensive Validation (Guard Clauses) และวิธีใช้ typeof, Number.isFinite, และ Array.includes() ในการดักข้อมูลผิดพลาด โดยยกตัวอย่างสั้นๆ ที่ไม่ใช่เฉลยใบงานของฉัน`,
        verifyTip: 'ลองใส่ค่า `price: -100` และ `paymentType: "BITCOIN"` ในเครื่องตัวเองแล้วดูว่า Error ขึ้นข้อความชัดเจนหรือไม่',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: วิเคราะห์บั๊กสูตรคำนวณหรือ Validation',
        whenToUse: 'ใช้เมื่อ Test ข้อใดข้อหนึ่งขึ้น Failed หรือตัวเลขยอดสุทธิไม่ตรง',
        promptText: `ฟังก์ชัน calculateOrder ในไฟล์ orderCalculator.js (Modern JavaScript) รัน Vitest ไม่ผ่าน:
--- ข้อความ Error / Test ที่ไม่ผ่าน ---
[วางผลลัพธ์จาก Terminal]
--- ฟังก์ชันของฉัน ---
[วางเฉพาะฟังก์ชัน calculateOrder]
ช่วยอธิบายว่าเงื่อนไขหรือลำดับการคำนวณจุดไหนผิด และควรแก้อย่างไร (ห้ามเพิ่ม TypeScript)`,
        verifyTip: 'หลังแก้สูตรหรือเงื่อนไข ให้รัน `npx vitest run` ตรวจซ้ำทั้ง 4 เคส',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: คิด Edge Cases สำหรับ Vitest',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 2 เพื่อฝึกออกแบบเคสทดสอบขอบเขต',
        promptText: `นี่คือฟังก์ชันคำนวณราคาสินค้า Modern JavaScript ของฉัน:
[วางโค้ด calculateOrder]
ช่วยเสนอ Edge Cases เพิ่มอีก 4 เคสที่คนมักลืมทดสอบ (เช่น discountPercent = 100, discountPercent = 0, ส่ง null/undefined, หรือราคาเป็นทศนิยม) พร้อมอธิบายว่าแต่ละเคสควรคืนค่าหรือโยน Error`,
        verifyTip: 'เลือกอย่างน้อย 2 เคสที่ AI เสนอมาเขียนเพิ่มใน `orderCalculator.test.js` และรันทดสอบจริง',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | ChatGPT (Free) | "ช่วยเสนอ Edge Cases สำหรับทดสอบ calculateOrder ใน Modern JavaScript" | แนะนำทดสอบ discountPercent = 100, 0 และกรณี order เป็น null | เพิ่มเงื่อนไขเช็ก `!order` และเขียน Test เพิ่ม 2 ข้อใน `orderCalculator.test.js` รันผ่านทั้งหมด |',
  },

  3: {
    labNumber: 3,
    folderName: 'oop-lab-03',
    fileStructure: `oop-lab-03/
├── package.json            # "type": "module"
├── salesAnalytics.js       # โค้ดหลัก Modern JavaScript + TODO 1-2
├── salesAnalytics.test.js  # ชุดทดสอบ Vitest (5 กรณีทดสอบ)
├── README.md               # สรุปผล + AI Disclosure Log
└── (ทางเลือกต่อยอด TS) salesAnalytics.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-03 && cd oop-lab-03' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันดูรายงานยอดขายบน Terminal', command: 'node salesAnalytics.js' },
      { label: '4. รันชุดทดสอบ Vitest (5 เคส)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ตรวจสอบว่า `package.json` มี `"type": "module"` และติดตั้ง `vitest` ครบก่อนเริ่มสร้างไฟล์โค้ด',
      'ดูโครงสร้างข้อมูล `salesData` ทั้ง 8 รายการให้ดีว่ามีชื่อฟิลด์ `price` และ `quantity` (ยอดขายต่อรายการคือ `item.price * item.quantity`)',
      'อ่านฟังก์ชันตัวอย่าง `getHighValueITSales` จะเห็นว่า `.filter()` สร้าง **อาร์เรย์ใหม่** โดยไม่แก้ไข `salesData` ต้นฉบับ (Immutability)',
      'ใน `// TODO 1` ของ `formatSalesReport(sales)` ใช้ `sales.map(item => ...)` กับ Template Literal `` `${item.name} (${item.quantity} ชิ้น): ${item.price * item.quantity} บาท` ``',
      'ใน `// TODO 2` ของ `calculateTotalWithVat(sales, vatRate = 0.07)` ใช้ `sales.reduce((sum, item) => sum + item.price * item.quantity, 0)` แล้วค่อยคำนวณ `vat` และ `grandTotal` พร้อมปัดทศนิยมด้วย `Number((...).toFixed(2))`',
      'รัน `node salesAnalytics.js` ตรวจตัวเลข: รายการ IT เกิน 1,000 บาทมี 3 รายการ (จอมอนิเตอร์ 9,000 + เมาส์ไร้สาย 1,300 + คีย์บอร์ดเกมมิ่ง 1,700 = **12,000 บาท**, VAT 7% = **840 บาท**, สุทธิ = **12,840 บาท**)',
      'สร้าง `salesAnalytics.test.js` รัน `npx vitest run` ให้ผ่านครบ 5 เคส โดยเฉพาะเคสเช็กว่า `salesData.length` ยังเท่ากับ 8 เท่าเดิม (ไม่ถูกแก้ระหว่างทาง)',
    ],
    expectedOutput: `$ node salesAnalytics.js
=== รายงานสินค้า IT ยอดขายเกิน 1,000 บาท ===
[
  'จอมอนิเตอร์ 27 นิ้ว (2 ชิ้น): 9000 บาท',
  'เมาส์ไร้สาย (2 ชิ้น): 1300 บาท',
  'คีย์บอร์ดเกมมิ่ง (1 ชิ้น): 1700 บาท'
]
=== สรุปยอดขายรวม VAT 7% ===
{ subtotal: 12000, vat: 840, grandTotal: 12840 }

$ npx vitest run
 ✓ salesAnalytics.test.js (5 tests)
 Test Files  1 passed (1)
      Tests  5 passed (5)`,
    troubleshooting: [
      {
        problem: 'ได้ยอดรวมก่อน VAT ไม่เท่ากับ 12000 (เช่น ได้ 6850)',
        solution: 'มักเกิดจากการลืมคูณ `item.quantity`! ต้องคำนวณเป็น `item.price * item.quantity` ทั้งใน `.filter()`, `.map()`, และ `.reduce()`',
      },
      {
        problem: 'reduce() คืนค่า [object Object]650 หรือ NaN',
        solution: 'ลืมใส่ค่าเริ่มต้น `0` ตัวที่สองของ `.reduce((sum, item) => ..., 0)` ทำให้รอบแรก `sum` กลายเป็น Object แทนตัวเลข',
      },
      {
        problem: 'ข้อความใน formatSalesReport() ไม่ตรงกับ Test',
        solution: 'ตรวจช่องว่าง เครื่องหมายวงเล็บ และโคลอนให้ตรงทุกตัวอักษร: `ชื่อสินค้า (จำนวน ชิ้น): ยอดรวม บาท`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจ filter / map / reduce และ Immutability',
        whenToUse: 'ใช้เมื่อสับสนว่าเมื่อไรควรใช้ `.filter()`, `.map()`, หรือ `.reduce()`',
        promptText: `ช่วยอธิบายความแตกต่างระหว่าง .filter(), .map(), และ .reduce() ใน Modern JavaScript แบบเห็นภาพสั้นๆ ด้วยตัวอย่างตะกร้าผลไม้ (ไม่ใช้โจทย์ salesData ของใบงานฉัน) และอธิบายว่าทำไมวิธีนี้จึงปลอดภัยเรื่อง Immutability มากกว่าการใช้ .push() แก้ไข Array เดิม`,
        verifyTip: 'ลองอธิบายให้เพื่อนฟังว่า input → output ของแต่ละเมธอดเป็น Array หรือค่าเดียว',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: ตรวจ TODO 1 หรือ TODO 2',
        whenToUse: 'ใช้เมื่อผลลัพธ์ `formatSalesReport` หรือ `calculateTotalWithVat` ไม่ตรงกับที่คาดไว้',
        promptText: `ฉันทำ TODO ใน salesAnalytics.js (Modern JavaScript) แล้วผลลัพธ์ไม่ตรง:
--- ผลลัพธ์ที่ได้ / Error ---
[วางข้อความจาก Terminal]
--- โค้ดเฉพาะฟังก์ชันที่ติดปัญหา ---
[วางโค้ด]
ช่วยชี้จุดผิดให้ฉันแก้ไขเอง (เช่น ลืม quantity, ลืมค่าเริ่มต้น 0 ใน reduce, หรือ format ข้อความผิด)`,
        verifyTip: 'แก้ไขแล้วรัน `node salesAnalytics.js` ตรวจว่ายอดรวมคือ 12000 / 840 / 12840',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: เปรียบเทียบ for-loop กับ Higher-Order Functions',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 3 หลังทำ Test ผ่านครบแล้ว',
        promptText: `ฉันเขียนโค้ดคำนวณยอดขายใน Modern JavaScript ด้วย for-loop แบบดั้งเดิมดังนี้:
[วางโค้ด for-loop ของฉัน]
ช่วยแปลงเป็นแนวทาง .filter().map().reduce() แล้วทำตารางเปรียบเทียบเรื่อง Immutability, ความสั้นกระชับ และความอ่านง่าย`,
        verifyTip: 'นำผลการเปรียบเทียบและตรวจสอบว่าทั้งสองแบบให้ผลลัพธ์ 12,840 เท่ากัน บันทึกใน AI Disclosure Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Google Gemini (Free) | "ช่วยอธิบายสาเหตุที่ reduce คืนค่า [object Object] ใน Modern JavaScript" | ชี้ว่าลืมใส่ค่าเริ่มต้น 0 เป็นอาร์กิวเมนต์ตัวที่ 2 ของ reduce | แก้ไข `calculateTotalWithVat` ใน `salesAnalytics.js` และรัน `npx vitest run` ผ่านครบ 5 เคส |',
  },

  4: {
    labNumber: 4,
    folderName: 'oop-lab-04',
    fileStructure: `oop-lab-04/
├── package.json          # "type": "module"
├── calculator.js         # คลาส Calculator (+, -, *, /, % MOD)
├── calculator.test.js    # ชุดทดสอบ Vitest (7 กรณีทดสอบ)
├── README.md             # บันทึกผลและ AI Disclosure Log
└── (ทางเลือกต่อยอด TS) calculator.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-04 && cd oop-lab-04' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันทดสอบเครื่องคิดเลขบน Terminal', command: 'node calculator.js' },
      { label: '4. รันชุดทดสอบ Vitest (7 เคส)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ตั้งชื่อโฟลเดอร์ `oop-lab-04` และตรวจว่ามี `"type": "module"` ใน `package.json` ก่อนเขียนไฟล์ เพื่อรองรับ `export class Calculator`',
      'สังเกต 3 เมธอดแรก (`add`, `subtract`, `multiply`) ที่เขียนไว้เป็นต้นแบบว่าเขียนภายในปีกกา `{ ... }` ของ `class Calculator` โดยไม่ต้องใส่คำว่า `function` หน้าชื่อเมธอด',
      'ใน `// TODO 1` เมธอด `divide(a, b)`: เขียน `if (b === 0) throw new Error("ห้ามหารด้วย 0");` ก่อน `return a / b;`',
      'ใน `// TODO 2` เมธอด `modulo(a, b)`: เขียน `if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");` ก่อน `return a % b;` (ข้อความต้องตรงเพื่อให้ Test ผ่าน)',
      'รัน `node calculator.js` แล้วตรวจผลลัพธ์ทีละบรรทัด: `10 + 5 = 15`, `10 - 4 = 6`, `6 * 7 = 42`, `20 / 4 = 5`, `10 % 3 (MOD) = 1`',
      'สร้าง `calculator.test.js` ใส่ทั้ง 7 กรณีทดสอบแล้วรัน `npx vitest run` ให้ขึ้นสีเขียว `7 passed (7)`',
    ],
    expectedOutput: `$ node calculator.js
=== ทดสอบเมธอดเครื่องคิดเลข (JS) ===
10 + 5 = 15
10 - 4 = 6
6 * 7 = 42
20 / 4 = 5
10 % 3 (MOD) = 1

$ npx vitest run
 ✓ calculator.test.js (7 tests)
 Test Files  1 passed (1)
      Tests  7 passed (7)`,
    troubleshooting: [
      {
        problem: 'divide(10, 0) ได้ค่า Infinity หรือ modulo(10, 0) ได้ NaN',
        solution: 'JavaScript ไม่โยน Error อัตโนมัติเมื่อหารด้วย 0 ต้องเพิ่ม `if (b === 0) throw new Error(...)` ดักไว้ก่อนคำนวณ',
      },
      {
        problem: 'Test ข้อ 6–7 ไม่ผ่านเพราะข้อความ Error ไม่ตรง',
        solution: 'เช็กตัวสะกดภาษาไทยให้ตรงเป๊ะ: `"ห้ามหารด้วย 0"` และ `"ห้ามหารเอาเศษ (MOD) ด้วย 0"`',
      },
      {
        problem: 'ReferenceError: add is not defined หรือ SyntaxError',
        solution: 'เมธอดในคลาสต้องเรียกผ่านออบเจกต์ เช่น `calc.add(10, 5)` และห้ามเขียนคำว่า `function` หน้าชื่อเมธอดใน `class`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจการทำงานของ MOD (%) และหารด้วย 0',
        whenToUse: 'ใช้เมื่อยังไม่เข้าใจเครื่องหมาย `%` (MOD) หรือวิธีเขียน `throw new Error()` ใน JavaScript',
        promptText: `ช่วยอธิบายให้นักศึกษามือใหม่เข้าใจเป็นภาษาไทย (ใช้ Modern JavaScript):
1. เครื่องหมาย % (MOD) ใช้แก้ปัญหาจริงอะไรได้บ้าง เช่น เลขคู่/คี่ หรือแบ่งรอบ
2. ทำไมใน JavaScript 10 / 0 ได้ Infinity และ 10 % 0 ได้ NaN แทนที่จะพัง
3. เราใช้ throw new Error(...) เพื่อป้องกันปัญหานี้ร่วมกับ Vitest อย่างไร`,
        verifyTip: 'ลองเปิด node ใน Terminal แล้วพิมพ์ `10 / 0` และ `10 % 0` ดูผลจริงด้วยตัวเอง',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: เช็กเมธอด divide/modulo ที่ไม่ผ่าน Test',
        whenToUse: 'ใช้เมื่อ `calculator.test.js` ข้อใดข้อหนึ่งใน 7 ข้อขึ้น Failed',
        promptText: `ฉันรัน npx vitest run สำหรับใบงานที่ 4 (Calculator ใน Modern JavaScript) แล้วติดข้อนี้:
--- ผลลัพธ์จาก Vitest ---
[วางเฉพาะส่วนที่ Failed]
--- โค้ดเฉพาะเมธอดที่มีปัญหา ---
[วางโค้ด]
ช่วยอธิบายว่าควรแก้ตรงไหนโดยไม่ต้องแก้โค้ดส่วนอื่น`,
        verifyTip: 'แก้เสร็จแล้วรัน `npx vitest run` ให้ผ่านครบทั้ง 7 เคส',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: ทดสอบจับผิดโค้ดที่ AI ลืมดักหารด้วย 0',
        whenToUse: 'ใช้ทำโจทย์ท้าทายประจำใบงานที่ 4 โดยตั้งใจไม่บอกเงื่อนไขเลข 0',
        promptText: `ช่วยเขียนเมธอด divide(a, b) และ modulo(a, b) ใน Modern JavaScript แบบสั้นที่สุด`,
        verifyTip: 'นำโค้ดที่ได้มาทดลองเสียบกับ `calculator.test.js` ข้อ 6–7 ดูว่า Test ฟ้องสีแดงเพราะได้ Infinity/NaN หรือไม่ แล้วบันทึกสิ่งที่พบลงใน AI Disclosure Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Claude (Free) | "ช่วยเขียนเมธอด divide และ modulo ใน Modern JavaScript แบบสั้นที่สุด" | คืน `return a / b;` และ `return a % b;` โดยไม่ดักกรณี `b === 0` | นำมาเสียบ `calculator.test.js` ข้อ 6–7 ขึ้น Failed (ได้ Infinity/NaN) จึงเพิ่ม `if (b === 0) throw new Error(...)` จนผ่านครบ 7 เคส |',
  },

  5: {
    labNumber: 5,
    folderName: 'oop-lab-05',
    fileStructure: `oop-lab-05/
├── package.json          # "type": "module"
├── calculator.js         # คลาส Calculator ต่อยอดจากใบงานที่ 4 (#private, get/set, static)
├── calculator.test.js    # ชุดทดสอบ Vitest (7 กรณีทดสอบ)
├── README.md             # แผนภาพ UML, สรุปผล และ AI Disclosure Log
└── (ทางเลือกต่อยอด TS) calculator.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-05 && cd oop-lab-05' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันทดสอบเครื่องคิดเลขบน Terminal', command: 'node calculator.js' },
      { label: '4. รันชุดทดสอบ Vitest (7 เคส)', command: 'npx vitest run' },
    ],
    stepTips: [
      'สร้างโฟลเดอร์ใหม่ `oop-lab-05` แยกจากใบงานที่ 4 และตรวจว่ามี `"type": "module"` ใน `package.json` (ใช้ Node.js v24+ เพื่อรองรับ `#private` field)',
      'วาด UML ด้วย draw.io (`app.diagrams.net`) หรือ Mermaid (`mermaid.live`) ดูวิธีทำทีละขั้นในสไลด์บทที่ 5 หน้า 11–14 โดยใช้ `-` แทน private (`result`, `ownerName`) และ `+` แทน public ส่วนสมาชิก `static` ให้ขีดเส้นใต้ เมื่อแปลงเป็น JavaScript เครื่องหมาย `-` จะกลายเป็น `#` หน้าชื่อฟิลด์',
      'ประกาศ `#result = 0;`, `#ownerName = "";` และ `static totalCalculators = 0;` ไว้บนสุดภายใน `class Calculator { ... }` ก่อน `constructor`',
      'เปลี่ยน `return a + b;` ของใบงานที่ 4 เป็น `this.#result = a + b;` แล้ว `return this.#result;` ส่วน `divide`/`modulo` ให้บรรทัด `if (b === 0) throw ...` อยู่ก่อนเสมอ',
      '`get result()` คืนค่า `this.#result` โดยไม่ต้องเขียน `set result` เพื่อให้อ่านได้อย่างเดียว ส่วน `set ownerName(newName)` ต้องเก็บลง `this.#ownerName`',
      'รัน `node calculator.js` เทียบกับผลลัพธ์ตัวอย่าง แล้วรัน `npx vitest run` ให้ขึ้นสีเขียว `7 passed (7)`',
      'โจทย์ออกแบบเอง: เริ่มจากถามว่า "ต้องจำอะไรเพิ่ม" (ข้อมูล) และ "ต้องทำอะไรได้เพิ่ม" (เมธอด) แล้วค่อยใส่ `+` หรือ `-` ลองคิดเองก่อนโดยไม่ถาม AI จะได้เห็นแนวเฉลยในบทที่ 6',
      'สัปดาห์ที่ 7 เตรียมส่งแบบร่างโครงงาน (ปัญหา + UML Class Diagram) และทบทวนความต่างระหว่าง `#private` กับ `static` สำหรับสอบ Quiz 2 (ห้ามใช้ AI)',
    ],
    expectedOutput: `$ node calculator.js
=== เครื่องคิดเลขของ สมหญิง มีสุข ===
10 + 5 = 15
10 - 4 = 6
6 * 7 = 42
20 / 4 = 5
10 % 3 (MOD) = 1
ผลลัพธ์ล่าสุด = 1
หลังล้างค่า = 0
จำนวนเครื่องคิดเลขทั้งหมด = 1

$ npx vitest run
 ✓ calculator.test.js (7 tests)
 Test Files  1 passed (1)
      Tests  7 passed (7)`,
    troubleshooting: [
      {
        problem: 'SyntaxError: Private field \'#result\' must be declared in an enclosing class',
        solution: 'ต้องประกาศ `#result = 0;` และ `#ownerName = "";` ไว้ด้านบนภายใน `class Calculator` ก่อนเรียกใช้ใน `constructor` หรือเมธอด และห้ามเรียก `calc.#result` จากนอกคลาส',
      },
      {
        problem: 'Setter ทำงานวนลูปไม่จบ (RangeError: Maximum call stack size exceeded)',
        solution: 'ใน `set ownerName(newName)` ต้องกำหนดค่าเข้า `this.#ownerName = newName.trim();` ไม่ใช่ `this.ownerName = ...` (ซึ่งจะเรียก Setter ตัวเดิมซ้ำ)',
      },
      {
        problem: 'TypeError: calc.result is not a function',
        solution: 'Getter เรียกเหมือนอ่านตัวแปร ให้เขียน `calc.result` โดยไม่ต้องใส่วงเล็บ `()`',
      },
      {
        problem: 'calc.totalCalculators ได้ undefined',
        solution: 'สมาชิก `static` เป็นของคลาส ไม่ใช่ของ Instance ให้เรียกผ่านชื่อคลาส: `Calculator.totalCalculators`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจ #private Field, Getter/Setter และ static',
        whenToUse: 'ใช้ก่อนลงมือต่อยอด `calculator.js` เพื่อทำความเข้าใจหลัก Encapsulation ใน JavaScript',
        promptText: `ช่วยอธิบายหลัก Encapsulation ใน Modern JavaScript (ES2022) ด้วยตัวอย่างสั้นๆ ที่ไม่ใช่เครื่องคิดเลข:
1. #private field ช่วยป้องกันการแก้ไขข้อมูลจากภายนอกอย่างไร
2. get และ set ทำงานต่างจากเมธอดธรรมดาอย่างไร
3. static property ใช้เก็บข้อมูลอะไรและเรียกใช้อย่างไร`,
        verifyTip: 'ลองพิมพ์ `console.log(calc.#result)` นอกคลาสแล้วดูว่า JavaScript ปฏิเสธการเข้าถึงจริงหรือไม่',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: วิเคราะห์บั๊ก Private Field หรือ Setter',
        whenToUse: 'ใช้เมื่อเจอ `Private field must be declared`, `Maximum call stack size exceeded` หรือ Test ข้อใดข้อหนึ่งใน 7 ข้อขึ้น Failed',
        promptText: `ฉันเขียนคลาส Calculator ด้วย JavaScript (#private field) สำหรับใบงานที่ 5 แล้วเจอ Error นี้:
--- ข้อความ Error ---
[วาง Error จาก Terminal]
--- โค้ดในคลาสที่มีปัญหา ---
[วางเฉพาะ constructor/เมธอด/getter/setter ที่เกี่ยวข้อง]
ช่วยชี้จุดผิดเป็นภาษาไทยสั้นๆ และอธิบายวิธีแก้`,
        verifyTip: 'แก้แล้วรัน `npx vitest run` ให้ผ่านครบ 7 เคส',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: เทียบ #result (JS) กับ private (TS)',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 5 เพื่อเข้าใจข้อดีของ ES2022 Private Field',
        promptText: `ช่วยเปรียบเทียบแบบชัดเจนระหว่างการใช้ #result ใน JavaScript (ES2022+) กับการใช้ private _result ใน TypeScript เมื่อโค้ดถูกรันจริง (Runtime): อันไหนป้องกันการแอบแก้ค่าได้จริงกว่า และเพราะเหตุใด?`,
        verifyTip: 'บันทึกข้อสรุปและผลการทดลองเข้าถึงจากภายนอกลงใน AI Disclosure Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Google Gemini (Free) | "เปรียบเทียบ #result ใน JS กับ private _result ใน TS ตอน Runtime" | ชี้ว่า #result ล็อกจริงตอน Runtime ส่วน TS private ถูกลบหลังแปลงเป็น JS | ทดลองเขียน `calc.result = 999` และ `calc.#result` ใน `calculator.js` พบว่า Error ทั้งคู่ และรัน Test ผ่านครบ 7 เคส |',
  },

  6: {
    labNumber: 6,
    folderName: 'oop-lab-06',
    fileStructure: `oop-lab-06/
├── package.json          # "type": "module"
├── calculator.js         # คลาสแม่ Calculator (จากใบงานที่ 5) + คลาสลูก 2 คลาส
├── calculator.test.js    # ชุดทดสอบ Vitest (7 กรณีทดสอบ)
├── README.md             # แผนภาพ UML, โจทย์ออกแบบเอง และ AI Disclosure Log
└── (ทางเลือกต่อยอด TS) calculator.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-06 && cd oop-lab-06' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันทดสอบครอบครัวเครื่องคิดเลขบน Terminal', command: 'node calculator.js' },
      { label: '4. รันชุดทดสอบ Vitest (7 เคส)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ถ้าโฟลเดอร์ `oop-lab-05` อยู่ข้างกัน ให้คัดลอกไฟล์ด้วย `cp ../oop-lab-05/calculator.js .` (หรือคัดลอกผ่าน VS Code) แล้วแก้ต่อจากของเดิม',
      'วาด UML ด้วย draw.io หรือ Mermaid เหมือนใบงานที่ 5 ใน Mermaid ลูกศรสืบทอดเขียนว่า `Calculator <|-- ScientificCalculator` กล่องลูกเขียนเฉพาะสิ่งที่เพิ่มหรือเขียนทับ',
      'คลาสลูกเขียน `this.#result` ไม่ได้ เพราะ `#result` เป็น private ของแม่ จึงเปลี่ยนทุกเมธอดในแม่เป็น `return this._saveResult(a + b);` แล้วให้ลูกเรียก `this._saveResult(...)` เช่นกัน',
      '`ScientificCalculator` ไม่มีข้อมูลเพิ่ม จึงไม่ต้องเขียน `constructor` ส่วน `describe()` ให้เรียก `super.describe()` มาต่อข้อความ',
      'ใน `MoneyCalculator` ต้องเรียก `super(ownerName);` เป็นบรรทัดแรกของ `constructor` ก่อน `this.vatRate = vatRate;` เสมอ',
      'รัน `node calculator.js` เทียบกับผลลัพธ์ตัวอย่าง แล้วรัน `npx vitest run` ให้ขึ้นสีเขียว `7 passed (7)`',
      'โจทย์ออกแบบเอง: ลองพูดว่า "... เป็น เครื่องคิดเลข" ถ้าฟังแล้วจริงคือ is-a ถ้าต้องพูดว่า "เครื่องคิดเลข มี ..." คือ has-a ให้เปลี่ยนไอเดีย',
    ],
    expectedOutput: `$ node calculator.js
=== ครอบครัวเครื่องคิดเลข ===
เครื่องคิดเลขของ สมหญิง | 10 + 5 = 15
เครื่องคิดเลขของ สมชาย (แบบวิทยาศาสตร์) | 10 + 5 = 15
เครื่องคิดเลขของ มานี (คิดเงิน VAT 7%) | 10 + 5 = 15
2 ยกกำลัง 3 = 8
รากที่สองของ 81 = 9
100 บาท รวม VAT = 107
ผลลัพธ์ล่าสุดของแต่ละเครื่อง = 15 9 107
จำนวนเครื่องคิดเลขทั้งหมด = 3

$ npx vitest run
 ✓ calculator.test.js (7 tests)
 Test Files  1 passed (1)
      Tests  7 passed (7)`,
    troubleshooting: [
      {
        problem: 'ReferenceError: Must call super constructor in derived class before accessing \'this\'',
        solution: 'ใน `constructor` ของ `MoneyCalculator` ต้องเรียก `super(ownerName);` ก่อนเขียน `this.vatRate = ...`',
      },
      {
        problem: 'SyntaxError: Private field \'#result\' must be declared in an enclosing class',
        solution: 'คลาสลูกแตะ `#result` ของแม่ไม่ได้ ให้เปลี่ยนเป็น `return this._saveResult(...)` แทน',
      },
      {
        problem: 'RangeError: Maximum call stack size exceeded ตอนเรียก describe()',
        solution: 'ในคลาสลูกต้องเขียน `super.describe()` ไม่ใช่ `this.describe()` (ซึ่งจะเรียกตัวเองวนไม่จบ)',
      },
      {
        problem: 'TypeError: calc.power is not a function',
        solution: '`power` มีเฉพาะใน `ScientificCalculator` ลูกใช้ของแม่ได้ แต่แม่ใช้ของลูกไม่ได้ ให้ตรวจว่าสร้างด้วย `new ScientificCalculator(...)`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจ extends, super() และ Method Overriding',
        whenToUse: 'ใช้ก่อนลงมือสร้างคลาสลูก หรือเมื่อสับสนลำดับการทำงานของ `constructor` แม่-ลูก',
        promptText: `ช่วยอธิบายหลัก Inheritance ใน Modern JavaScript ด้วยตัวอย่างสั้นๆ ที่ไม่ใช่เครื่องคิดเลข:
1. คำสั่ง extends ทำหน้าที่อะไร
2. ทำไมต้องเรียก super() ก่อนใช้ this เสมอ
3. Method Overriding ต่างจากการสร้างเมธอดใหม่อย่างไร`,
        verifyTip: 'ลองอธิบายให้เพื่อนฟังว่า `MoneyCalculator` ใช้ `super` ส่งอะไรกลับไปให้คลาสแม่',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: วิเคราะห์บั๊ก super() หรือ Overriding',
        whenToUse: 'ใช้เมื่อเจอ `Must call super constructor`, `Private field` หรือ Test ข้อใดข้อหนึ่งใน 7 ข้อขึ้น Failed',
        promptText: `ฉันเขียนคลาสลูกสืบทอดจาก Calculator ด้วย Modern JavaScript สำหรับใบงานที่ 6 แล้วติดปัญหานี้:
--- ข้อความ Error / Test Failed ---
[วางจาก Terminal]
--- โค้ดคลาสลูก ---
[วางเฉพาะคลาสที่มีปัญหา]
ช่วยบอกสาเหตุและจุดที่ควรแก้ไขด้วยภาษาไทยเข้าใจง่าย`,
        verifyTip: 'แก้แล้วรัน `npx vitest run` ให้ผ่านครบ 7 เคส',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: ให้ AI สร้าง BmiCalculator แล้วจับผิด',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 6 เรื่อง Liskov Substitution Principle',
        promptText: `ฉันมีคลาส Calculator ใน Modern JavaScript ที่มี constructor(ownerName), add, subtract, multiply, divide, modulo, _saveResult(value) และ describe()
ช่วยเขียนคลาสลูก BmiCalculator ที่เพิ่มเมธอด bmi(weightKg, heightCm) และเขียนทับ describe() พร้อมอธิบายว่าใช้แทน Calculator ได้โดยไม่ละเมิด Liskov Substitution Principle หรือไม่`,
        verifyTip: 'ใส่ `new BmiCalculator("ชื่อ")` ลงในอาร์เรย์เดียวกับเครื่องอื่น แล้วเรียก `add(10, 5)` กับ `describe()` ดูว่าทำงานได้จริงก่อนบันทึก AI Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | DeepSeek (Free) | "ช่วยอธิบายว่าทำไมต้องเรียก super() ก่อน this ในคลาสลูก Modern JavaScript" | อธิบายว่าต้องให้คลาสแม่สร้าง `this` ให้เสร็จก่อน ลูกจึงเพิ่มข้อมูลของตัวเองได้ | ลองสลับบรรทัดใน `MoneyCalculator` แล้วเจอ ReferenceError จริง จึงแก้กลับและรัน `npx vitest run` ผ่านครบ 7 เคส |',
  },

  7: {
    labNumber: 7,
    folderName: 'oop-lab-07',
    fileStructure: `oop-lab-07/
├── package.json              # "type": "module"
├── PaymentGateway.js         # 3 Gateways + CheckoutManager (Polymorphism)
├── PaymentGateway.test.js    # ชุดทดสอบ Vitest (4 กรณีทดสอบ)
├── README.md                 # สรุปผล + AI Disclosure Log
└── (ทางเลือกต่อยอด TS) PaymentGateway.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-07 && cd oop-lab-07' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันทดสอบชำระเงินทั้ง 3 ช่องทาง', command: 'node PaymentGateway.js' },
      { label: '4. รันชุดทดสอบ Vitest (4 เคส)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ตรวจสอบว่าอยู่ในโฟลเดอร์ `oop-lab-07` และมี `"type": "module"` พร้อม `vitest` ครบถ้วนก่อนสร้างไฟล์',
      'สังเกตแนวคิดหลักของ JavaScript: **Duck Typing** — คลาสทั้ง 3 ไม่ต้อง `implements` แต่ต้องมีชื่อเมธอดและพารามิเตอร์เหมือนกันคือ `pay(amount)` และ `getReceipt()`',
      'เช็กชื่อคลาสทั้ง 3 ให้ตรงทุกตัวอักษร: `PromptPayPayment`, `CreditCardPayment`, และ `TrueMoneyPayment` โดยถ้า `amount <= 0` ให้ `pay(amount)` คืนค่า `false`',
      'ใน `CheckoutManager` รับออบเจกต์ `gateway` ผ่าน `constructor(gateway)` และเรียก `this.gateway.pay(totalAmount)` กับ `this.gateway.getReceipt()` โดยห้ามเขียน `if (type === "PROMPTPAY")`',
      'ลองรัน `node PaymentGateway.js` เพื่อดูว่าวนลูปชำระเงินครบทั้ง 3 ช่องทางได้ด้วยโค้ดเรียกชุดเดียว แล้วเขียน `PaymentGateway.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส',
      'สัปดาห์ที่ 12 ทบทวน Inheritance, Method Overriding และ Duck Typing / Polymorphism ด้วยตนเองเพื่อเตรียมสอบ Quiz 3 (ห้ามใช้ AI)',
    ],
    expectedOutput: `$ node PaymentGateway.js
=== ทดสอบชำระเงินแบบ Polymorphism (JS) ===
{
  success: true,
  receipt: 'สลิป PromptPay เบอร์ 081-897-2515 โอนสำเร็จ'
}
{
  success: true,
  receipt: 'ใบเสร็จบัตรเครดิตเลขที่ลงท้าย 4444 อนุมัติแล้ว'
}
{
  success: true,
  receipt: 'สลิป TrueMoney Wallet (TMN-9988) ชำระสำเร็จ'
}

$ npx vitest run
 ✓ PaymentGateway.test.js (4 tests)
 Test Files  1 passed (1)
      Tests  4 passed (4)`,
    troubleshooting: [
      {
        problem: 'TypeError: this.gateway.pay is not a function',
        solution: 'คลาสที่ส่งเข้า `CheckoutManager` สะกดชื่อเมธอดผิด (เช่น `processPayment` แทน `pay`) หรือส่งค่า `undefined` เข้าไปใน `new CheckoutManager(...)`',
      },
      {
        problem: 'TrueMoneyPayment ไม่ผ่านเพราะข้อความใบเสร็จไม่ตรง',
        solution: 'ตรวจสอบว่า `getReceipt()` คืนข้อความที่มีคำว่าช่องทางชำระเงินชัดเจนตามที่ Test ตรวจสอบด้วย `.toContain(...)`',
      },
      {
        problem: 'ลืม export คลาสใดคลาสหนึ่งใน PaymentGateway.js',
        solution: 'ต้องใส่ `export` หน้าคลาสทั้ง 4 ได้แก่ `PromptPayPayment`, `CreditCardPayment`, `TrueMoneyPayment`, และ `CheckoutManager`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจ Polymorphism และ Duck Typing ใน JS',
        whenToUse: 'ใช้เมื่อสงสัยว่าใน JavaScript ไม่มีคำว่า `interface` แล้วเราทำ Polymorphism ได้อย่างไร',
        promptText: `ช่วยอธิบายให้นักศึกษามือใหม่เข้าใจ Polymorphism และ Duck Typing ใน Modern JavaScript โดยยกตัวอย่างการเปลี่ยนช่องทางส่งข้อความ (เช่น Email/SMS) และอธิบายข้อดีที่คลาสผู้เรียกไม่ต้องเขียน if-else แยกประเภท`,
        verifyTip: 'สังเกตใน `CheckoutManager` ว่าเราสามารถเพิ่ม `BitcoinPayment` ได้ในอนาคตโดยไม่ต้องแก้โค้ด `CheckoutManager` เลย',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: วิเคราะห์บั๊ก CheckoutManager หรือ Gateway',
        whenToUse: 'ใช้เมื่อเจอ `is not a function` หรือ Test ชำระเงินช่องทางใดช่องทางหนึ่งไม่ผ่าน',
        promptText: `ฉันรัน PaymentGateway.test.js (Modern JavaScript) แล้วเจอ Error นี้:
--- Error จาก Vitest ---
[วางข้อความจาก Terminal]
--- โค้ด CheckoutManager และ Gateway ที่มีปัญหา ---
[วางเฉพาะส่วนที่เกี่ยวข้อง]
ช่วยชี้จุดผิดให้ฉันแก้ไขเอง (ไม่ต้องแปลงเป็น TypeScript)`,
        verifyTip: 'แก้ชื่อเมธอดหรือเงื่อนไขคืนค่า `false` แล้วรัน `npx vitest run` ตรวจทั้ง 4 เคส',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: เทียบ Duck Typing (JS) กับ Interface (TS)',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 7 เพื่อบันทึกความเข้าใจลง README.md',
        promptText: `ในกรณีระบบ Payment Gateway ที่มี PromptPay, CreditCard และ TrueMoney:
Duck Typing ใน Modern JavaScript แตกต่างจากการบังคับสัญญาด้วย Interface ใน TypeScript อย่างไร ทั้งด้านความยืดหยุ่นและความปลอดภัยก่อนรันโปรแกรม?`,
        verifyTip: 'สรุปข้อดี-ข้อเสียอย่างน้อย 2 ข้อและบันทึกลงตาราง AI Disclosure Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Microsoft Copilot (Free) | "Duck Typing ใน JavaScript ต่างจาก Interface ใน TypeScript อย่างไรกรณี Payment Gateway" | อธิบายว่า JS ตรวจเมธอดตอนรัน ส่วน TS ตรวจก่อนรันโปรแกรม | ทดสอบส่ง Gateway ที่ไม่มี `pay()` เข้า `CheckoutManager` ดู Error จริง แล้วรัน Test ผ่านครบ 4 เคส |',
  },

  8: {
    labNumber: 8,
    folderName: 'oop-lab-08',
    fileStructure: `oop-lab-08/
├── package.json                # "type": "module"
├── GenericRepository.js        # Custom Errors + InMemoryRepository (Map)
├── GenericRepository.test.js   # ชุดทดสอบ Vitest (5 กรณีทดสอบ)
├── README.md                   # สรุปผล + AI Disclosure Log
└── (ทางเลือกต่อยอด TS) GenericRepository.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-08 && cd oop-lab-08' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันทดสอบคลังข้อมูลและ Custom Errors', command: 'node GenericRepository.js' },
      { label: '4. รันชุดทดสอบ Vitest (5 เคส)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ใบงานนี้รวมคลาสทั้งหมดไว้ในไฟล์เดียวชื่อ `GenericRepository.js` เพื่อไม่ให้สับสนเรื่องการเชื่อมไฟล์ข้ามกัน',
      'สร้าง Custom Error 2 คลาส ได้แก่ `ItemNotFoundError` และ `DuplicateItemError` โดย `extends Error` พร้อมตั้ง `this.name = ...` และเก็บ `this.id = id`',
      'ใน `InMemoryRepository` ใช้ `#items = new Map();` (ค้นหา/ลบด้วย id เร็วกว่า Array) และใช้ `.has()`, `.set()`, `.get()`, `.delete()`, `.values()`',
      'เช็กชื่อเมธอดให้ตรงกับชุดทดสอบ: `add(item)` (โยน `DuplicateItemError` ถ้ามี id ซ้ำ), `findById(id)` (โยน `ItemNotFoundError` ถ้าไม่พบ), `delete(id)` (โยน `ItemNotFoundError` ถ้าไม่พบ), และ `getAll()` (คืน Array ใหม่ด้วย `Array.from(this.#items.values())`)',
      'รัน `node GenericRepository.js` และเขียน `GenericRepository.test.js` รัน `npx vitest run` ให้ผ่านครบทั้ง 5 เคส',
      'สัปดาห์ที่ 13 นำแนวคิด Repository และ Custom Error นี้ไปใช้จริงในโครงงานกลุ่มเพื่อส่งความก้าวหน้าครั้งที่ 2 บน GitHub',
    ],
    expectedOutput: `$ node GenericRepository.js
=== สินค้าในคลัง (JS) === [ { id: 'P01', name: 'เมาส์ไร้สาย', price: 450 } ]
[ItemNotFoundError] ไม่พบข้อมูลรหัส: P999 ในระบบ

$ npx vitest run
 ✓ GenericRepository.test.js (5 tests)
 Test Files  1 passed (1)
      Tests  5 passed (5)`,
    troubleshooting: [
      {
        problem: 'err instanceof ItemNotFoundError คืนค่า false',
        solution: 'เช็กว่าคลาส Error สืบทอดด้วย `extends Error` และเรียก `super(message)` ครบแล้ว และในไฟล์ Test ต้อง `import { ItemNotFoundError }` ตัวเดียวกัน',
      },
      {
        problem: 'getAll() คืนค่าเป็น MapIterator ไม่ใช่ Array',
        solution: 'ต้องแปลงด้วย `Array.from(this.#items.values())` หรือ `[...this.#items.values()]` เพื่อให้เช็ก `.length` และใช้ `.map()` ต่อได้',
      },
      {
        problem: 'add(item) เขียนทับข้อมูลเดิมแทนที่จะโยน DuplicateItemError',
        solution: '`Map.set()` จะเขียนทับค่าเดิมเสมอหาก key ซ้ำ ต้องเช็ก `if (this.#items.has(item.id)) throw new DuplicateItemError(item.id);` ก่อนเรียก `.set()`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจ Map และ Custom Error ใน JavaScript',
        whenToUse: 'ใช้เมื่อยังไม่คุ้นเคยกับการใช้ `new Map()` หรือการสร้างคลาส `extends Error`',
        promptText: `ช่วยอธิบายให้นักศึกษามือใหม่ที่ใช้ Modern JavaScript:
1. new Map() มีข้อดีอย่างไรเทียบกับ Array เมื่อเก็บข้อมูลที่มี id ไม่ซ้ำกัน
2. เมธอด .set(), .get(), .has(), .delete(), .values() ใช้งานอย่างไร
3. ทำไมเราจึงควรสร้าง Custom Error (extends Error) แทนการใช้ throw new Error("พัง")`,
        verifyTip: 'ลองทดลองเก็บข้อมูลสินค้าใน `Map` ผ่าน Terminal แล้วเรียก `.has()` ดูค่าที่ได้',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: วิเคราะห์ปัญหา Repository หรือ Custom Error',
        whenToUse: 'ใช้เมื่อ `toThrow(ItemNotFoundError)` หรือ `toThrow(DuplicateItemError)` ไม่ผ่าน',
        promptText: `ฉันเขียน InMemoryRepository และ Custom Error ใน GenericRepository.js (Modern JavaScript) แล้วติดปัญหานี้:
--- ข้อความ Error / Test Failed ---
[วางจาก Terminal]
--- โค้ดเฉพาะเมธอดที่มีปัญหา ---
[วางโค้ด]
ช่วยอธิบายจุดที่พลาดและวิธีแก้ไขให้ฉันทำตามเองได้`,
        verifyTip: 'แก้ไขแล้วรัน `npx vitest run` ให้ผ่านครบ 5 เคส',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: เพิ่มเมธอด update(item) พร้อม Vitest',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 8 เพื่อฝึกต่อยอดคลาส Repository',
        promptText: `จากคลาส InMemoryRepository ที่ใช้ #items = new Map() ใน Modern JavaScript:
ช่วยแนะนำแนวคิดและโครงสร้างเมธอด update(item) ที่มีเงื่อนไขว่าถ้าไม่มี item.id อยู่ใน Map ให้โยน ItemNotFoundError พร้อมแนวทางเขียน Test ด้วย Vitest 2 เคส (กรณีสำเร็จและกรณีไม่พบ id)`,
        verifyTip: 'นำเมธอด `update` มาลองเขียนเองและทดสอบรันด้วย `npx vitest run` ก่อนบันทึก AI Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | ChatGPT (Free) | "ช่วยแนะนำโครงสร้างเมธอด update(item) ใน InMemoryRepository (JS Map)" | แนะนำเช็ก `!this.#items.has(item.id)` ก่อนโยน `ItemNotFoundError` | เพิ่ม `update(item)` ทดสอบทั้งกรณีพบและไม่พบ id ใน `GenericRepository.test.js` ผ่านทั้งหมด |',
  },

  9: {
    labNumber: 9,
    folderName: 'oop-lab-09',
    fileStructure: `oop-lab-09/
├── package.json       # "type": "module"
├── posService.js      # Service Layer แยก Business Logic ออกจาก UI
├── posService.test.js # ชุดทดสอบ Vitest (4 กรณีทดสอบ โดยไม่เปิดเว็บ)
├── index.html         # หน้าเว็บ Mini POS Dashboard
├── app.js             # เชื่อมปุ่มกด/DOM เข้ากับ PosService
├── README.md          # สรุปผล + AI Disclosure Log
└── (ทางเลือกต่อยอด TS) posService.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์', command: 'mkdir oop-lab-09 && cd oop-lab-09' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันทดสอบ Service Layer ผ่าน Terminal', command: 'node posService.js' },
      { label: '4. รันชุดทดสอบ Vitest (4 เคส)', command: 'npx vitest run' },
      { label: '5. เปิดหน้าเว็บทดสอบ (ใช้ Vite หรือ Live Server)', command: 'npx vite' },
    ],
    stepTips: [
      'สังเกตหลัก Separation of Concerns (SoC): สูตรคำนวณยอดเงินอยู่ใน `posService.js` เท่านั้น ห้ามเอาไปเขียนปนใน Event Listener ของ `app.js`',
      'ตรวจสอบเมธอดทั้ง 5 ของ `PosService`: `addItem(item)`, `removeItem(id)`, `getCartItems()`, `calculateTotal()`, และ `clearCart()`',
      'ทดสอบตรรกะของ `posService.js` ใน Terminal ให้ผ่านทั้ง `node posService.js` และ `npx vitest run` (4 เคส) **ก่อน** ลงมือทำหน้าเว็บ',
      'สร้าง `index.html` และ `app.js` โดยต้องใส่ `type="module"` ในแท็ก `<script type="module" src="./app.js"></script>` เพื่อให้ `import { PosService } from "./posService.js"` ทำงานบนเบราว์เซอร์ได้',
      'ห้ามดับเบิลคลิกเปิด `index.html` แบบ `file://` เพราะเบราว์เซอร์จะบล็อก ES Module! ให้เปิดผ่านส่วนเสริม Live Server ใน VS Code หรือรัน `npx vite` แล้วคลิกลิงก์ localhost',
    ],
    expectedOutput: `$ node posService.js
=== รายการในตะกร้า (JS) === [ { id: 'P1', name: 'กาแฟเย็น', price: 50, qty: 2 } ]
=== สรุปยอด (JS) === { subtotal: 100, vat: 7, grandTotal: 107 }

$ npx vitest run
 ✓ posService.test.js (4 tests)
 Test Files  1 passed (1)
      Tests  4 passed (4)

(เมื่อเปิดผ่าน Live Server หรือ npx vite)
หน้าเว็บแสดงรายการสินค้า ปุ่มเพิ่ม/ลบ และยอดสุทธิอัปเดตทันทีเมื่อกดปุ่ม`,
    troubleshooting: [
      {
        problem: 'CORS policy error เมื่อเปิด index.html บนเบราว์เซอร์',
        solution: 'เกิดจากการดับเบิลคลิกเปิดไฟล์ `file://` โดยตรง ให้เปิดผ่าน VS Code Live Server หรือรัน `npx vite` เพื่อใช้งานผ่าน `http://localhost`',
      },
      {
        problem: 'Cannot use import statement outside a module (ใน Browser Console)',
        solution: 'ในไฟล์ `index.html` ต้องเขียน `<script type="module" src="./app.js"></script>` (ลืมใส่ `type="module"`)',
      },
      {
        problem: 'กดปุ่มแล้วหน้าจอไม่เปลี่ยนหรือเกิด Cannot read properties of null',
        solution: 'เช็กค่า `id="..."` ใน `index.html` ว่าสะกดตรงกับ `document.getElementById("...")` ใน `app.js` หรือไม่ และเรียกฟังก์ชันวาดรายการใหม่หลัง `addItem`/`removeItem`',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: เข้าใจการแยก Service Layer ออกจาก DOM',
        whenToUse: 'ใช้ก่อนสร้าง `app.js` เพื่อให้เข้าใจว่าทำไมจึงต้องแยก `posService.js` ออกจากโค้ดหน้าเว็บ',
        promptText: `ช่วยอธิบายให้นักศึกษามือใหม่ที่ใช้ Modern JavaScript เข้าใจว่าทำไมระบบ Mini POS จึงแยกไฟล์ posService.js (Service Layer) ออกจาก app.js (DOM/UI) และยกตัวอย่างวิธีผูกปุ่ม addEventListener('click', ...) แบบสะอาดที่สุด`,
        verifyTip: 'สังเกตว่าแม้ยังไม่มีหน้าเว็บ `index.html` เราก็ยังทดสอบคำนวณเงินด้วย Vitest ได้ครบ 100%',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: วิเคราะห์บั๊ก DOM หรือ ES Module บนเว็บ',
        whenToUse: 'ใช้เมื่อกดปุ่มบนหน้าเว็บแล้วไม่ทำงาน หรือมีข้อความสีแดงใน DevTools Console (F12)',
        promptText: `หน้าเว็บ Mini POS (HTML + app.js แบบ ES Module) ของฉันพบ Error นี้ใน Console:
--- Error จาก Browser DevTools (F12) ---
[วางข้อความ Error]
--- โค้ดใน app.js / index.html ---
[วางเฉพาะส่วนที่เกี่ยวข้อง]
ช่วยชี้จุดผิดและแนะนำวิธีแก้ทีละข้อ`,
        verifyTip: 'รีเฟรชหน้าเว็บผ่าน Live Server / `npx vite` แล้วลองกดเพิ่ม-ลบสินค้าซ้ำอีกครั้ง',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: ให้ AI ช่วยร่าง HTML/CSS ที่เชื่อมต่อกับ PosService',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 9 เพื่อให้ได้หน้าตา Mini POS ที่สะอาดขึ้น',
        promptText: `ฉันมีคลาส PosService ใน Modern JavaScript ที่มีเมธอด:
- addItem(item)
- removeItem(id)
- getCartItems()
- calculateTotal()
- clearCart()
ช่วยร่างโครง HTML + Tailwind CSS (CDN) หน้าจอ Mini POS แบบเรียบง่าย พร้อมบอกว่าควรผูก id ของปุ่ม/กล่องใดเข้ากับ app.js บ้าง (ห้ามใส่สูตรคำนวณเงินลงใน HTML)`,
        verifyTip: 'ตรวจโค้ดที่ AI ร่างให้ดีว่าไม่ได้แอบแก้ `posService.js` และทดสอบจริงบนเบราว์เซอร์ก่อนบันทึก AI Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Google Gemini (Free) | "ช่วยร่าง HTML/Tailwind CSS หน้า Mini POS สำหรับผูกกับ PosService (Modern JS)" | ได้โครงฟอร์มเพิ่มสินค้า รายการตะกร้า และกล่องแสดงยอดรวม | ปรับ `id` ให้ตรงกับ `app.js`, ตรวจว่าไม่มีสูตรคำนวณปนใน UI และรัน `posService.test.js` ผ่านครบ 4 เคส |',
  },

  10: {
    labNumber: 10,
    folderName: 'oop-lab-10',
    fileStructure: `oop-lab-10/
├── package.json              # "type": "module"
├── integrationCheck.js       # ฟังก์ชัน runPreDeliveryAudit ตรวจความพร้อม
├── integrationCheck.test.js  # ชุดทดสอบ Vitest (3 กรณีทดสอบ)
├── README.md                 # คู่มือระบบ + UML + วิธีรัน + AI Log ฉบับสมบูรณ์
└── (ทางเลือกต่อยอด TS) integrationCheck.ts`,
    setupCommands: [
      { label: '1. สร้างโฟลเดอร์โปรเจกต์ (หรือใช้โฟลเดอร์โครงงานหลัก)', command: 'mkdir oop-lab-10 && cd oop-lab-10' },
      { label: '2. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '3. รันตรวจความพร้อมก่อนส่งมอบ', command: 'node integrationCheck.js' },
      { label: '4. รันชุดทดสอบ Vitest ทั้งหมด (ต้องผ่าน 100%)', command: 'npx vitest run' },
    ],
    stepTips: [
      'รัน `npx vitest run` ให้ผ่านทั้งหมด (สีเขียว 100%) หากโปรเจกต์ของคุณมีไฟล์ TypeScript ต่อยอด ให้รัน `npx tsc --noEmit` เพิ่มเติมด้วย',
      'สร้างไฟล์ `integrationCheck.js` เขียนฟังก์ชัน `runPreDeliveryAudit` ตรวจสอบเงื่อนไขส่งมอบ (เช่น README, AI Log, ชุดทดสอบ, คลาส OOP) แล้วทดลองรัน `node integrationCheck.js`',
      'เปิดตรวจ `README.md` บน GitHub จริงด้วยเบราว์เซอร์ เพื่อยืนยันว่าหัวข้อ แผนภาพ Mermaid UML คำสั่งรัน และตาราง AI Disclosure Log แสดงผลสวยงามไม่เพี้ยน',
      'จับคู่กับเพื่อนต่างกลุ่ม ตรวจโค้ดตาม Peer Code Review Checklist ทั้ง 5 ข้อ และจดข้อเสนอแนะที่สร้างสรรค์ (ระบุชื่อไฟล์และบรรทัดที่พบ)',
      'ซ้อมนำเสนอ 5–7 นาทีในกลุ่ม เน้นอธิบาย **ปัญหาธุรกิจ → แผนภาพคลาส → Demo สด → ผลรัน Vitest → ส่วนที่ใช้ AI แชทฟรีและตรวจสอบเอง**',
      'ตรวจซ้ำว่า Push โค้ดล่าสุดขึ้น GitHub แล้ว (`git status` ต้องขึ้น `nothing to commit, working tree clean`) และไม่มีไฟล์ `.env` หรือข้อมูลส่วนตัวหลุดขึ้น Repo',
    ],
    expectedOutput: `$ node integrationCheck.js
=== ตรวจสอบความพร้อมก่อนส่งมอบโครงงาน (JS) ===
{
  timestamp: '2026-12-30T03:00:00.000Z',
  lintPassed: true,
  unitTestsPassed: 12,
  minRequiredTests: 10,
  aiDisclosureCompleted: true,
  readyForProduction: true
}
(timestamp จะเป็นวันเวลาที่รันจริง จึงไม่ตรงกับตัวอย่าง)

$ npx vitest run
 ✓ integrationCheck.test.js (3 tests)
 Test Files  1 passed (1)
      Tests  3 passed (3)`,
    troubleshooting: [
      {
        problem: 'git push ถูกปฏิเสธหรือมีไฟล์ยังไม่ได้ commit',
        solution: 'รัน `git status` ดูไฟล์ที่ค้าง จากนั้นรัน `git add . && git commit -m "Complete Lab 10"` แล้วค่อย `git push`',
      },
      {
        problem: 'แผนภาพ Mermaid ใน README.md ไม่แสดงผลบน GitHub',
        solution: 'เช็กว่าใช้ code block เปิด-ปิดด้วย backtick 3 ตัว ```` ```mermaid ```` และห้ามมีวงเล็บซ้อนในชื่อ Node ที่ไม่ได้ครอบด้วยเครื่องหมายคำพูด',
      },
      {
        problem: 'Vitest รันผ่านในเครื่องเราแต่ขึ้น Error ในเครื่องเพื่อน',
        solution: 'มักเกิดจากการลืม commit `package.json` หรือตั้งชื่อไฟล์ตัวพิมพ์ใหญ่/เล็กไม่ตรงกับคำสั่ง `import` (เช่น `BankAccount.js` vs `bankaccount.js`)',
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: 'โหมดติวเตอร์: ฝึกตอบคำถาม Peer Review และนำเสนอโครงงาน',
        whenToUse: 'ใช้ก่อนวันนำเสนอในสัปดาห์ที่ 15 เพื่อซ้อมอธิบายโค้ดด้วยตนเอง',
        promptText: `ฉันกำลังจะนำเสนอมินิโปรเจกต์ OOP ที่เขียนด้วย Modern JavaScript ระยะเวลา 5–7 นาที
ช่วยถามคำถามจำลอง 5 ข้อที่อาจารย์มักถามเกี่ยวกับ Encapsulation (#private), Inheritance, Polymorphism, Custom Error และการทดสอบ Vitest พร้อมแนะนำแนวทางตอบให้กระชับและตรงประเด็น`,
        verifyTip: 'ลองตอบปากเปล่าทีละข้อโดยไม่อ่านสคริปต์ เพื่อเตรียมพร้อมสำหรับช่วงตอบคำถามจริง (ห้ามใช้ AI)',
      },
      {
        role: 'debug',
        title: 'โหมดช่วยอ่าน Error: ตรวจสคริปต์ Integration หรือ README.md',
        whenToUse: 'ใช้เมื่อฟังก์ชัน `runPreDeliveryAudit` หรือการตรวจโครงสร้างโปรเจกต์ติดปัญหา',
        promptText: `ฉันรัน integrationCheck.js / integrationCheck.test.js (Modern JavaScript) แล้วไม่ผ่าน:
--- ข้อความ Error / Test Failed ---
[วางจาก Terminal]
--- โค้ดฟังก์ชัน runPreDeliveryAudit ---
[วางเฉพาะฟังก์ชัน]
ช่วยชี้จุดผิดและแนะนำวิธีแก้เป็นภาษาไทย`,
        verifyTip: 'แก้ไขแล้วรัน `npx vitest run` ให้ผ่านครบ 3 เคส และเช็กบนหน้า GitHub จริงอีกครั้ง',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: ร่าง Release Notes และคู่มือส่งมอบใน README.md',
        whenToUse: 'ใช้ทำโจทย์ท้าทายใบงานที่ 10 หลังโค้ดและ Test ผ่านครบ 100%',
        promptText: `นี่คือสรุปฟีเจอร์และรายชื่อไฟล์หลักของโปรเจกต์ Modern JavaScript ของกลุ่มฉัน:
[วางรายการไฟล์ .js และคำสั่งรัน]
ช่วยร่างหัวข้อ Release Notes (v1.0.0) และ Changelog แบบมืออาชีพสำหรับใส่ใน README.md บน GitHub เป็นภาษาไทย`,
        verifyTip: 'ตรวจสอบคำสั่งรันทุกบรรทัดใน README.md ด้วยการทดลองทำตามจริงก่อนส่งมอบและบันทึกใน AI Disclosure Log',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Claude (Free) | "ช่วยร่าง Release Notes v1.0.0 และโครงสร้าง README.md สำหรับโครงงาน Modern JS" | เสนอหัวข้อ Overview, UML, Install, Test และ AI Log | ตรวจสอบคำสั่งติดตั้งและ `npx vitest run` ตาม README จริงทุกบรรทัด ผ่าน 100% ก่อน Push ขึ้น GitHub |',
  },
};
