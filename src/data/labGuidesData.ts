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
├── package.json          # มี "type": "module" เพื่อให้ใช้ import/export ได้
├── myCalculator.js       # เครื่องคิดเลขเครื่องแรก (Modern JavaScript)
├── myCalculator.test.js  # ชุดทดสอบ Vitest (2 กรณีทดสอบ)
├── README.md             # สรุปงาน + ตาราง AI Disclosure Log ฉบับแรก
└── (ทางเลือกต่อยอด TS) myCalculator.ts`,
    setupCommands: [
      { label: '1. ตรวจสอบเวอร์ชัน Node.js (ควรเป็น v24+ LTS)', command: 'node -v' },
      { label: '2. สร้างโฟลเดอร์และเข้าสู่โปรเจกต์', command: 'mkdir oop-lab-01 && cd oop-lab-01' },
      { label: '3. ตั้งค่า ES Module และติดตั้ง Vitest', command: 'npm init -y && npm pkg set type=module && npm install -D vitest' },
      { label: '4. รันโปรแกรม Modern JavaScript', command: 'node myCalculator.js' },
      { label: '5. รันชุดทดสอบอัตโนมัติ (Vitest)', command: 'npx vitest run' },
    ],
    stepTips: [
      'ใน VS Code กดเมนู Terminal → New Terminal แล้วพิมพ์ `node -v` ถ้าขึ้น Error แปลว่ายังไม่ได้ติดตั้ง Node.js ให้โหลดรุ่น LTS จาก nodejs.org แล้วเปิด VS Code ใหม่',
      'รันทีละคำสั่งตามกล่องด้านบนก็ได้ หลังรันเสร็จให้เปิดดูไฟล์ `package.json` จะต้องเห็นบรรทัด `"type": "module"` เพิ่มขึ้นมา',
      'คลิกไอคอน New File ใน VS Code ตั้งชื่อ `myCalculator.js` (ตัว C พิมพ์ใหญ่ตัวเดียว) คัดลอกโค้ดเริ่มต้นจากแท็บ Modern JavaScript ไปวาง แล้วกด Ctrl+S (Mac: Cmd+S)',
      'หลังรัน `node myCalculator.js` ต้องเห็น `10 + 5 = 15` และชื่อเจ้าของเครื่องบนหน้าจอ ลองแก้เป็นรหัส 8 หลักและชื่อของตัวเองแล้วรันใหม่อีกครั้ง',
      'สร้างไฟล์ `myCalculator.test.js` คัดลอกชุดทดสอบไปวางได้เลย ถึงจะเปลี่ยนรหัสและชื่อเป็นของตัวเองแล้ว ชุดทดสอบก็ยังผ่าน ขอแค่รหัสมี 8 หลัก แล้วรัน `npx vitest run`',
      'สร้าง Repository ว่างบน github.com ก่อน แล้วค่อยรันคำสั่ง Git ตามที่ GitHub แสดง พร้อมเปิดไฟล์ `README.md` วางตาราง AI Disclosure Log ลงด้านล่างสุด',
    ],
    expectedOutput: `$ node myCalculator.js
=== เครื่องคิดเลขเครื่องแรกของฉัน (Modern JavaScript) ===
10 + 5 = 15
[66010001] เครื่องคิดเลขของ สมชาย ใจดี | ผลลัพธ์ล่าสุด: 15

$ npx vitest run
 ✓ myCalculator.test.js (2 tests)
   ✓ Lab 1: My First Calculator Test > 1. ควรมีรหัสนักศึกษา 8 หลักและชื่อเจ้าของเป็นข้อความ
   ✓ Lab 1: My First Calculator Test > 2. เมธอด add() ควรบวกถูกต้อง และ displayInfo() ควรแสดงผลลัพธ์ล่าสุด
 Test Files  1 passed (1)
      Tests  2 passed (2)`,
    troubleshooting: [
      {
        problem: 'SyntaxError: Cannot use import statement outside a module',
        solution: 'ลืมตั้งค่า ES Module ให้รัน `npm pkg set type=module` ในโฟลเดอร์ `oop-lab-01` แล้วตรวจสอบว่ามี `"type": "module"` อยู่ใน `package.json`',
      },
      {
        problem: 'Error [ERR_MODULE_NOT_FOUND]: Cannot find module \'.../myCalculator\'',
        solution: 'ใน JavaScript ES Module ของ Node.js ต้องใส่ `.js` ท้ายชื่อไฟล์เสมอ เช่น `import { myCalculator } from "./myCalculator.js";`',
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
        whenToUse: 'ใช้เมื่อรัน `node myCalculator.js` หรือ `npx vitest run` แล้วขึ้นข้อความสีแดง',
        promptText: `ฉันรันใบงานที่ 1 (Modern JavaScript + Vitest บน Node.js) แล้วพบ Error นี้:
--- ข้อความ Error ---
[วางข้อความ Error ที่คัดลอกจาก Terminal]
--- โค้ดที่ฉันเขียน ---
[วางเฉพาะส่วนที่สงสัย]
ช่วยชี้สาเหตุเป็นภาษาไทยและแนะนำวิธีแก้ทีละขั้น โดยไม่ต้องเขียนทับทั้งโปรเจกต์`,
        verifyTip: 'แก้โค้ดเองใน VS Code แล้วรัน `node myCalculator.js` และ `npx vitest run` จนขึ้นสีเขียว',
      },
      {
        role: 'challenge',
        title: 'โหมดโจทย์ท้าทาย: Modern JavaScript หลัก vs TypeScript ต่อยอด',
        whenToUse: 'ใช้ทำหัวข้อท้าทายประจำใบงานที่ 1 เพื่อบันทึกลง README.md',
        promptText: `ช่วยเปรียบเทียบสั้นๆ เป็นตารางสำหรับนักศึกษามือใหม่ที่เน้น Modern JavaScript เป็นหลัก:
เหตุใด Node.js ยุคใหม่จึงแนะนำ "type": "module" และถ้าอนาคตฉันอยากต่อยอดเป็น TypeScript (myCalculator.ts) จะช่วยเพิ่มความปลอดภัยตรงจุดไหนบ้าง?`,
        verifyTip: 'คัดลอกประเด็นสำคัญที่ตรวจสอบแล้วไปสรุปลงใน AI Disclosure Log ใน `README.md`',
      },
    ],
    sampleAiLogRow: '| 23/12/69 | Google Gemini (Free) | "อธิบายว่าทำไม Node.js ต้องตั้ง type: module และต่างจาก CommonJS อย่างไร" | อธิบายการใช้ import/export ตามมาตรฐาน ES Module แทน require | ทดสอบรัน `node myCalculator.js` และ `npx vitest run` ใน `oop-lab-01` ผ่านทั้ง 2 เคส |',
  },

  2: {
    labNumber: 2,
    folderName: 'oop-lab-02',
    fileStructure: `oop-lab-02/
├── package.json             # "type": "module"
├── safeCalculator.js        # โค้ดหลัก Modern JavaScript
├── safeCalculator.test.js   # ชุดทดสอบ Vitest (4 กรณีทดสอบ)
├── README.md                # บันทึกผลและ AI Disclosure Log
└── (ทางเลือกต่อยอด TS) safeCalculator.ts`,
    setupCommands: [
      { label: "1. สร้างโฟลเดอร์โปรเจกต์", command: "mkdir oop-lab-02 && cd oop-lab-02" },
      { label: "2. ตั้งค่า ES Module และติดตั้ง Vitest", command: "npm init -y && npm pkg set type=module && npm install -D vitest" },
      { label: "3. รันทดสอบผลลัพธ์ในคอนโซล", command: "node safeCalculator.js" },
      { label: "4. รันชุดทดสอบ Vitest (4 เคส)", command: "npx vitest run" },
    ],
    stepTips: [
      "ตรวจสอบว่าคุณอยู่ในโฟลเดอร์ `oop-lab-02` แล้ว (ดูได้จากข้อความหน้าเคอร์เซอร์ใน Terminal) เพื่อไม่ให้ไฟล์ไปปนกับใบงานที่ 1",
      "สร้าง `safeCalculator.js` และดูค่าคงที่ `VALID_OPERATORS` ซึ่งใช้เช็กเครื่องหมายที่อนุญาตด้วย `.includes()`",
      "สังเกตการรับพารามิเตอร์แบบ Object (`input`) ทำให้ไม่ต้องจำลำดับ และใช้ `input?.a` กันโปรแกรมพังเมื่อไม่ได้ส่งอะไรมาเลย",
      "เงื่อนไข Defensive Validation ต้องอยู่ **ก่อนเริ่มคำนวณ** (Guard Clauses) ถ้าข้อมูลผิดให้ `throw new Error(...)` ทันที และใช้ `??` ไม่ใช่ `||` กับ `decimals` เพราะ 0 เป็นค่าที่ใช้ได้",
      "ทดสอบทั้ง 2 แบบ: รัน `node safeCalculator.js` ดูผลคำนวณจริง แล้วรัน `npx vitest run` ดูว่าผ่านครบทั้ง 4 เคส",
      "ทบทวนการเขียน if-else และการโยน Error ด้วยตัวเองโดยไม่เปิดแชท AI เพื่อเตรียมความพร้อมสอบ Quiz 1 สัปดาห์หน้า"
    ],
    expectedOutput: `$ node safeCalculator.js
=== เครื่องคิดเลขที่ตรวจข้อมูลก่อนคำนวณ (JS) ===
{ expression: '10 + 5 = 15', result: 15 }
{ expression: '10 / 3 = 3.33', result: 3.33 }
{ expression: '10 / 3 = 3.3333', result: 3.3333 }

$ npx vitest run
 ✓ safeCalculator.test.js (4 tests)
 Test Files  1 passed (1)
      Tests  4 passed (4)`,
    troubleshooting: [
      {
        problem: "ได้คำตอบเป็น \"105\" แทนที่จะเป็น 15",
        solution: "ค่าที่ส่งมาเป็นข้อความ `\"10\"` ไม่ใช่ตัวเลข ให้ตรวจด้วย `Number.isFinite(a)` ซึ่งจะไม่ยอมรับข้อความ",
      },
      {
        problem: "ส่ง decimals: 0 แล้วยังได้ทศนิยม 2 ตำแหน่ง",
        solution: "ใช้ `||` แทน `??` อยู่ ให้เปลี่ยนเป็น `input?.decimals ?? 2` เพราะ `||` มองว่า 0 เป็นค่าว่าง",
      },
      {
        problem: "Vitest ฟ้องว่า Expected function to throw error แต่ไม่ throw",
        solution: "เช็กว่าเรียกใช้ `throw new Error(...)` ก่อนบรรทัด `return` และในไฟล์ `.test.js` ต้องครอบด้วย Arrow Function `expect(() => calculate(...)).toThrow()`",
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: "โหมดติวเตอร์: เข้าใจ Defensive Validation ใน Modern JS",
        whenToUse: "ใช้เมื่อยังไม่มั่นใจวิธีตรวจสอบข้อมูลก่อนคำนวณในฟังก์ชัน JavaScript",
        promptText: `ฉันกำลังเขียนฟังก์ชันเครื่องคิดเลข calculate(input) ด้วย Modern JavaScript
ช่วยอธิบายแนวคิด Defensive Validation (Guard Clauses) และวิธีใช้ Number.isFinite, Array.includes() และ ?? ในการดักข้อมูลผิดพลาด โดยยกตัวอย่างสั้นๆ ที่ไม่ใช่เฉลยใบงานของฉัน`,
        verifyTip: "ลองใส่ค่า `a: \"10\"` และ `operator: \"บวก\"` ในเครื่องตัวเองแล้วดูว่า Error ขึ้นข้อความชัดเจนหรือไม่",
      },
      {
        role: 'debug',
        title: "โหมดช่วยอ่าน Error: วิเคราะห์บั๊กการคำนวณหรือ Validation",
        whenToUse: "ใช้เมื่อ Test ข้อใดข้อหนึ่งขึ้น Failed หรือคำตอบไม่ตรง",
        promptText: `ฟังก์ชัน calculate ในไฟล์ safeCalculator.js (Modern JavaScript) รัน Vitest ไม่ผ่าน:
--- ข้อความ Error / Test ที่ไม่ผ่าน ---
[วางผลลัพธ์จาก Terminal]
--- ฟังก์ชันของฉัน ---
[วางเฉพาะฟังก์ชัน calculate]
ช่วยอธิบายว่าเงื่อนไขหรือลำดับการตรวจจุดไหนผิด และควรแก้อย่างไร (ห้ามเพิ่ม TypeScript)`,
        verifyTip: "หลังแก้เงื่อนไข ให้รัน `npx vitest run` ตรวจซ้ำทั้ง 4 เคส",
      },
      {
        role: 'challenge',
        title: "โหมดโจทย์ท้าทาย: คิด Edge Cases สำหรับ Vitest",
        whenToUse: "ใช้ทำโจทย์ท้าทายใบงานที่ 2 เพื่อฝึกออกแบบเคสทดสอบขอบเขต",
        promptText: `นี่คือฟังก์ชันเครื่องคิดเลข Modern JavaScript ของฉัน:
[วางโค้ด calculate]
ช่วยเสนอ Edge Cases เพิ่มอีก 4 เคสที่คนมักลืมทดสอบ (เช่น ตัวเลขติดลบ, 0.1 + 0.2, decimals = 10, หรือส่ง null) พร้อมอธิบายว่าแต่ละเคสควรคืนค่าหรือโยน Error`,
        verifyTip: "เลือกอย่างน้อย 2 เคสที่ AI เสนอมาเขียนเพิ่มใน `safeCalculator.test.js` และรันทดสอบจริง",
      },
    ],
    sampleAiLogRow: "| 23/12/69 | ChatGPT (Free) | \"ช่วยเสนอ Edge Cases สำหรับทดสอบฟังก์ชันเครื่องคิดเลข calculate ใน Modern JavaScript\" | แนะนำทดสอบตัวเลขติดลบ, 0.1 + 0.2 และกรณีส่ง null | เขียน Test เพิ่ม 2 ข้อใน `safeCalculator.test.js` รันผ่านทั้งหมด |",
  },
  3: {
    labNumber: 3,
    folderName: 'oop-lab-03',
    fileStructure: `oop-lab-03/
├── package.json              # "type": "module"
├── historyAnalytics.js       # โค้ดหลัก Modern JavaScript + TODO 1-2
├── historyAnalytics.test.js  # ชุดทดสอบ Vitest (5 กรณีทดสอบ)
├── README.md                 # สรุปผล + AI Disclosure Log
└── (ทางเลือกต่อยอด TS) historyAnalytics.ts`,
    setupCommands: [
      { label: "1. สร้างโฟลเดอร์โปรเจกต์", command: "mkdir oop-lab-03 && cd oop-lab-03" },
      { label: "2. ตั้งค่า ES Module และติดตั้ง Vitest", command: "npm init -y && npm pkg set type=module && npm install -D vitest" },
      { label: "3. รันดูประวัติที่วิเคราะห์แล้วบน Terminal", command: "node historyAnalytics.js" },
      { label: "4. รันชุดทดสอบ Vitest (5 เคส)", command: "npx vitest run" },
    ],
    stepTips: [
      "ตรวจสอบว่า `package.json` มี `\"type\": \"module\"` และติดตั้ง `vitest` ครบก่อนเริ่มสร้างไฟล์โค้ด",
      "ดูโครงสร้างข้อมูล `historyData` ทั้ง 8 รายการ แต่ละรายการคือโจทย์ 1 ข้อที่เคยกด: `a`, `operator`, `b` และ `result`",
      "อ่านฟังก์ชันตัวอย่าง `getLargeSums` จะเห็นว่า `.filter()` สร้าง **อาร์เรย์ใหม่** โดยไม่แก้ไข `historyData` ต้นฉบับ (Immutability)",
      "ใน `// TODO 1` ของ `formatHistory(history)` ใช้ `history.map(item => ...)` กับ Template Literal ต่อ `item.a`, `item.operator`, `item.b` และ `item.result` เข้าด้วยกัน",
      "ใน `// TODO 2` ของ `summarizeResults(history)` ใช้ `history.reduce((sum, item) => sum + item.result, 0)` แล้วหารด้วยจำนวนรายการ อย่าลืมกรณีไม่มีรายการเลย เพราะ 0 / 0 จะได้ `NaN`",
      "รัน `node historyAnalytics.js` ตรวจตัวเลข: การบวกที่เกิน 100 มี 2 รายการ (200 และ 300) ผลรวม = **500** ค่าเฉลี่ย = **250** ส่วน `60 + 40 = 100` ไม่ติดมา เพราะเงื่อนไขคือ 'มากกว่า' ไม่ใช่ 'มากกว่าหรือเท่ากับ'",
      "สร้าง `historyAnalytics.test.js` รัน `npx vitest run` ให้ผ่านครบ 5 เคส โดยเฉพาะเคสที่ 5 ซึ่งเช็กว่าข้อมูลต้นฉบับไม่ถูกแก้ระหว่างทาง"
    ],
    expectedOutput: `$ node historyAnalytics.js
=== การบวกที่ได้ผลลัพธ์มากกว่า 100 ===
[ '120 + 80 = 200', '250 + 50 = 300' ]
=== สรุปผล ===
{ count: 2, total: 500, average: 250 }

$ npx vitest run
 ✓ historyAnalytics.test.js (5 tests)
 Test Files  1 passed (1)
      Tests  5 passed (5)`,
    troubleshooting: [
      {
        problem: "ได้ผลรวม 600 แทนที่จะเป็น 500",
        solution: "เงื่อนไขใช้ `>=` แทน `>` ทำให้รายการ `60 + 40 = 100` ติดมาด้วย",
      },
      {
        problem: "reduce() คืนค่า [object Object]300 หรือ NaN",
        solution: "ลืมใส่ค่าเริ่มต้น `0` ตัวที่สองของ `.reduce((sum, item) => ..., 0)` ทำให้รอบแรก `sum` กลายเป็น Object แทนตัวเลข",
      },
      {
        problem: "เคสที่ 4 ได้ average เป็น NaN",
        solution: "อาร์เรย์ว่างทำให้คำนวณ 0 / 0 ให้เช็ก `count === 0 ? 0 : ...` ก่อนหาร",
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: "โหมดติวเตอร์: เข้าใจ filter / map / reduce และ Immutability",
        whenToUse: "ใช้เมื่อสับสนว่าเมื่อไรควรใช้ `.filter()`, `.map()`, หรือ `.reduce()`",
        promptText: "ช่วยอธิบายความแตกต่างระหว่าง .filter(), .map(), และ .reduce() ใน Modern JavaScript แบบเห็นภาพสั้นๆ ด้วยตัวอย่างตะกร้าผลไม้ (ไม่ใช้โจทย์ historyData ของใบงานฉัน) และอธิบายว่าทำไมวิธีนี้จึงปลอดภัยเรื่อง Immutability มากกว่าการใช้ .push() แก้ไข Array เดิม",
        verifyTip: "ลองอธิบายให้เพื่อนฟังว่า input → output ของแต่ละเมธอดเป็น Array หรือค่าเดียว",
      },
      {
        role: 'debug',
        title: "โหมดช่วยอ่าน Error: ตรวจ TODO 1 หรือ TODO 2",
        whenToUse: "ใช้เมื่อผลลัพธ์ `formatHistory` หรือ `summarizeResults` ไม่ตรงกับที่คาดไว้",
        promptText: `ฉันทำ TODO ใน historyAnalytics.js (Modern JavaScript) แล้วผลลัพธ์ไม่ตรง:
--- ผลลัพธ์ที่ได้ / Error ---
[วางข้อความจาก Terminal]
--- โค้ดเฉพาะฟังก์ชันที่ติดปัญหา ---
[วางโค้ด]
ช่วยชี้จุดผิดให้ฉันแก้ไขเอง (เช่น ลืมค่าเริ่มต้น 0 ใน reduce, ลืมกรณีอาร์เรย์ว่าง, หรือ format ข้อความผิด)`,
        verifyTip: "แก้ไขแล้วรัน `node historyAnalytics.js` ตรวจว่าผลรวมคือ 500 และค่าเฉลี่ยคือ 250",
      },
      {
        role: 'challenge',
        title: "โหมดโจทย์ท้าทาย: เปรียบเทียบ for-loop กับ Higher-Order Functions",
        whenToUse: "ใช้ทำโจทย์ท้าทายใบงานที่ 3 หลังทำ Test ผ่านครบแล้ว",
        promptText: `ฉันเขียนโค้ดวิเคราะห์ประวัติเครื่องคิดเลขใน Modern JavaScript ด้วย for-loop แบบดั้งเดิมดังนี้:
[วางโค้ด for-loop ของฉัน]
ช่วยแปลงเป็นแนวทาง .filter().map().reduce() แล้วทำตารางเปรียบเทียบเรื่อง Immutability, ความสั้นกระชับ และความอ่านง่าย`,
        verifyTip: "ตรวจสอบว่าทั้งสองแบบให้ผลรวม 500 เท่ากัน แล้วบันทึกใน AI Disclosure Log",
      },
    ],
    sampleAiLogRow: "| 23/12/69 | Google Gemini (Free) | \"ช่วยอธิบายสาเหตุที่ reduce คืนค่า [object Object] ใน Modern JavaScript\" | ชี้ว่าลืมใส่ค่าเริ่มต้น 0 เป็นอาร์กิวเมนต์ตัวที่ 2 ของ reduce | แก้ไข `summarizeResults` ใน `historyAnalytics.js` และรัน `npx vitest run` ผ่านครบ 5 เคส |",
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
├── package.json                # "type": "module"
├── calculatorButtons.js        # ปุ่ม 3 ชนิด + SmartCalculator (Polymorphism)
├── calculatorButtons.test.js   # ชุดทดสอบ Vitest (4 กรณีทดสอบ)
├── README.md                   # สรุปผล + AI Disclosure Log
└── (ทางเลือกต่อยอด TS) calculatorButtons.ts`,
    setupCommands: [
      { label: "1. สร้างโฟลเดอร์โปรเจกต์", command: "mkdir oop-lab-07 && cd oop-lab-07" },
      { label: "2. ตั้งค่า ES Module และติดตั้ง Vitest", command: "npm init -y && npm pkg set type=module && npm install -D vitest" },
      { label: "3. รันทดสอบปุ่มทั้ง 3 ชนิด", command: "node calculatorButtons.js" },
      { label: "4. รันชุดทดสอบ Vitest (4 เคส)", command: "npx vitest run" },
    ],
    stepTips: [
      "ตรวจสอบว่าอยู่ในโฟลเดอร์ `oop-lab-07` และมี `\"type\": \"module\"` พร้อม `vitest` ครบถ้วนก่อนสร้างไฟล์",
      "สังเกตแนวคิดหลักของ JavaScript: **Duck Typing** — คลาสปุ่มทั้ง 3 ไม่ต้อง `implements` แต่ต้องมีชื่อเมธอดและพารามิเตอร์เหมือนกันคือ `press(a, b)` และ `getSymbol()`",
      "เช็กชื่อคลาสให้ตรงทุกตัวอักษร: `AddButton`, `MultiplyButton` และ `DivideButton` โดย `DivideButton` ต้องดัก `b === 0` ก่อนหาร",
      "ใน `SmartCalculator` ใช้ `.find()` หาปุ่มที่ `getSymbol()` ตรงกับเครื่องหมาย แล้วสั่ง `button.press(a, b)` ห้ามเขียน `if (symbol === \"+\")` เพราะจะต้องกลับมาแก้ทุกครั้งที่มีปุ่มใหม่",
      "ลองรัน `node calculatorButtons.js` เพื่อดูว่าโค้ดเรียกชุดเดียวใช้ได้กับทุกปุ่ม แล้วเขียน `calculatorButtons.test.js` รัน `npx vitest run` ให้ผ่านครบ 4 เคส",
      "ลองสร้างปุ่มของตัวเอง เช่น `SubtractButton` แล้วใส่เพิ่มใน `new SmartCalculator([...])` ถ้าใช้ได้โดยไม่ต้องแก้ตัวเครื่อง แปลว่าเข้าใจ Polymorphism แล้ว",
      "สัปดาห์ที่ 12 ทบทวน Inheritance, Method Overriding และ Duck Typing / Polymorphism ด้วยตนเองเพื่อเตรียมสอบ Quiz 3 (ห้ามใช้ AI)"
    ],
    expectedOutput: `$ node calculatorButtons.js
=== ทดสอบปุ่มแบบ Polymorphism (JS) ===
20 + 4 = 24
20 * 4 = 80
20 / 4 = 5

$ npx vitest run
 ✓ calculatorButtons.test.js (4 tests)
 Test Files  1 passed (1)
      Tests  4 passed (4)`,
    troubleshooting: [
      {
        problem: "TypeError: button.press is not a function",
        solution: "คลาสปุ่มสะกดชื่อเมธอดผิด (เช่น `click` แทน `press`) หรือลืมตรวจสัญญาของปุ่มใน constructor ของ `SmartCalculator`",
      },
      {
        problem: "Error: ปุ่มต้องมีเมธอด press() และ getSymbol()",
        solution: "ส่งชื่อคลาสแทนออบเจกต์ เช่น `[AddButton]` ต้องสร้างด้วย `new` ก่อน: `[new AddButton()]`",
      },
      {
        problem: "ลืม export คลาสใดคลาสหนึ่งใน calculatorButtons.js",
        solution: "ต้องใส่ `export` หน้าคลาสทั้ง 4 ได้แก่ `AddButton`, `MultiplyButton`, `DivideButton`, และ `SmartCalculator`",
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: "โหมดติวเตอร์: เข้าใจ Polymorphism และ Duck Typing ใน JS",
        whenToUse: "ใช้เมื่อสงสัยว่าใน JavaScript ไม่มีคำว่า `interface` แล้วเราทำ Polymorphism ได้อย่างไร",
        promptText: "ช่วยอธิบายให้นักศึกษามือใหม่เข้าใจ Polymorphism และ Duck Typing ใน Modern JavaScript โดยยกตัวอย่างการเปลี่ยนช่องทางส่งข้อความ (เช่น Email/SMS) และอธิบายข้อดีที่คลาสผู้เรียกไม่ต้องเขียน if-else แยกประเภท",
        verifyTip: "เทียบกับใบงาน: `SmartCalculator` คือผู้เรียก ส่วนปุ่มแต่ละชนิดคือช่องทางที่เปลี่ยนได้",
      },
      {
        role: 'debug',
        title: "โหมดช่วยอ่าน Error: วิเคราะห์บั๊ก SmartCalculator หรือปุ่ม",
        whenToUse: "ใช้เมื่อเจอ `is not a function` หรือ Test ของปุ่มใดปุ่มหนึ่งไม่ผ่าน",
        promptText: `ฉันรัน calculatorButtons.test.js (Modern JavaScript) แล้วเจอ Error นี้:
--- Error จาก Vitest ---
[วางข้อความจาก Terminal]
--- โค้ด SmartCalculator และปุ่มที่มีปัญหา ---
[วางเฉพาะส่วนที่เกี่ยวข้อง]
ช่วยชี้จุดผิดให้ฉันแก้ไขเอง (ไม่ต้องแปลงเป็น TypeScript)`,
        verifyTip: "แก้ชื่อเมธอดหรือเครื่องหมายแล้วรัน `npx vitest run` ตรวจทั้ง 4 เคส",
      },
      {
        role: 'challenge',
        title: "โหมดโจทย์ท้าทาย: เทียบ Duck Typing (JS) กับ Interface (TS)",
        whenToUse: "ใช้ทำโจทย์ท้าทายใบงานที่ 7 เพื่อบันทึกความเข้าใจลง README.md",
        promptText: `ในกรณีเครื่องคิดเลขที่มีปุ่มบวก คูณ และหาร เป็นคนละคลาส:
Duck Typing ใน Modern JavaScript แตกต่างจากการบังคับสัญญาด้วย Interface ใน TypeScript อย่างไร ทั้งด้านความยืดหยุ่นและความปลอดภัยก่อนรันโปรแกรม?`,
        verifyTip: "สรุปข้อดี-ข้อเสียอย่างน้อย 2 ข้อและบันทึกลงตาราง AI Disclosure Log",
      },
    ],
    sampleAiLogRow: "| 23/12/69 | Microsoft Copilot (Free) | \"Duck Typing ใน JavaScript ต่างจาก Interface ใน TypeScript อย่างไรกรณีปุ่มเครื่องคิดเลข\" | อธิบายว่า JS ตรวจเมธอดตอนรัน ส่วน TS ตรวจก่อนรันโปรแกรม | ทดสอบส่งปุ่มที่ไม่มี `press()` เข้า `SmartCalculator` ดู Error จริง แล้วรัน Test ผ่านครบ 4 เคส |",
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
      { label: '3. รันทดสอบคลังประวัติและ Custom Errors', command: 'node GenericRepository.js' },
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
=== ประวัติในคลัง (JS) === [ { id: 'C01', text: '10 + 5 = 15', result: 15 } ]
[ItemNotFoundError] ไม่พบข้อมูลรหัส: C99 ในระบบ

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
        verifyTip: 'ลองเก็บประวัติเครื่องคิดเลขใน `Map` ผ่าน Terminal แล้วเรียก `.has()` ดูค่าที่ได้',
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
├── package.json               # "type": "module"
├── calculatorService.js       # Service Layer แยกการคำนวณออกจาก UI
├── calculatorService.test.js  # ชุดทดสอบ Vitest (4 กรณีทดสอบ โดยไม่เปิดเว็บ)
├── index.html                 # หน้าเว็บเครื่องคิดเลข
├── app.js                     # เชื่อมปุ่มกด/DOM เข้ากับ CalculatorService
├── README.md                  # สรุปผล + AI Disclosure Log
└── (ทางเลือกต่อยอด TS) calculatorService.ts`,
    setupCommands: [
      { label: "1. สร้างโฟลเดอร์โปรเจกต์", command: "mkdir oop-lab-09 && cd oop-lab-09" },
      { label: "2. ตั้งค่า ES Module และติดตั้ง Vitest", command: "npm init -y && npm pkg set type=module && npm install -D vitest" },
      { label: "3. รันทดสอบ Service Layer ผ่าน Terminal", command: "node calculatorService.js" },
      { label: "4. รันชุดทดสอบ Vitest (4 เคส)", command: "npx vitest run" },
      { label: "5. เปิดหน้าเว็บทดสอบ (ใช้ Vite หรือ Live Server)", command: "npx vite" },
    ],
    stepTips: [
      "สังเกตหลัก Separation of Concerns (SoC): การคำนวณอยู่ใน `calculatorService.js` เท่านั้น ห้ามเอาไปเขียนปนใน Event Listener ของ `app.js`",
      "ตรวจสอบเมธอดทั้ง 5 ของ `CalculatorService`: `calculate(a, operator, b)`, `getHistory()`, `removeHistory(id)`, `getSummary()`, และ `clearHistory()`",
      "ทดสอบ `calculatorService.js` ใน Terminal ให้ผ่านทั้ง `node calculatorService.js` และ `npx vitest run` (4 เคส) **ก่อน** ลงมือทำหน้าเว็บ",
      "สร้าง `index.html` และ `app.js` โดยต้องใส่ `type=\"module\"` ในแท็ก `<script type=\"module\" src=\"./app.js\"></script>` เพื่อให้ `import { CalculatorService } from \"./calculatorService.js\"` ทำงานบนเบราว์เซอร์ได้ ค่าจากช่องกรอกเป็นข้อความเสมอ ต้องแปลงด้วย `Number(input.value)` ก่อนส่งเข้า Service",
      "ห้ามดับเบิลคลิกเปิด `index.html` แบบ `file://` เพราะเบราว์เซอร์จะบล็อก ES Module! ให้เปิดผ่านส่วนเสริม Live Server ใน VS Code หรือรัน `npx vite` แล้วคลิกลิงก์ localhost ส่วนข้อความเตือนหารด้วย 0 ใช้ `try/catch` จากบทที่ 8 แล้วนำ `err.message` ไปแสดงบนหน้าจอ"
    ],
    expectedOutput: `$ node calculatorService.js
=== ประวัติการคำนวณ (JS) ===
10 + 5 = 15
6 * 7 = 42
=== สรุป (JS) === { count: 2, total: 57 }

$ npx vitest run
 ✓ calculatorService.test.js (4 tests)
 Test Files  1 passed (1)
      Tests  4 passed (4)

(เมื่อเปิดผ่าน Live Server หรือ npx vite)
หน้าเว็บแสดงคำตอบและเพิ่มรายการในประวัติทันทีเมื่อกดปุ่มเครื่องหมาย`,
    troubleshooting: [
      {
        problem: "CORS policy error เมื่อเปิด index.html บนเบราว์เซอร์",
        solution: "เกิดจากการดับเบิลคลิกเปิดไฟล์ `file://` โดยตรง ให้เปิดผ่าน VS Code Live Server หรือรัน `npx vite` เพื่อใช้งานผ่าน `http://localhost`",
      },
      {
        problem: "ReferenceError: process is not defined (ใน Browser Console)",
        solution: "เบราว์เซอร์ไม่มี `process` ของ Node.js ต้องเช็ก `typeof process !== \"undefined\"` ก่อนใช้ `process.env.VITEST` ตามโค้ดเริ่มต้น",
      },
      {
        problem: "Cannot use import statement outside a module (ใน Browser Console)",
        solution: "ในไฟล์ `index.html` ต้องเขียน `<script type=\"module\" src=\"./app.js\"></script>` (ลืมใส่ `type=\"module\"`)",
      },
      {
        problem: "กดปุ่มแล้วหน้าจอไม่เปลี่ยนหรือเกิด Cannot read properties of null",
        solution: "เช็กค่า `id=\"...\"` ใน `index.html` ว่าสะกดตรงกับ `document.getElementById(\"...\")` ใน `app.js` หรือไม่ และเรียกฟังก์ชันวาดประวัติใหม่หลัง `calculate`/`removeHistory`",
      },
    ],
    freeAiPrompts: [
      {
        role: 'tutor',
        title: "โหมดติวเตอร์: เข้าใจการแยก Service Layer ออกจาก DOM",
        whenToUse: "ใช้ก่อนสร้าง `app.js` เพื่อให้เข้าใจว่าทำไมจึงต้องแยก `calculatorService.js` ออกจากโค้ดหน้าเว็บ",
        promptText: "ช่วยอธิบายให้นักศึกษามือใหม่ที่ใช้ Modern JavaScript เข้าใจว่าทำไมเครื่องคิดเลขบนเว็บจึงแยกไฟล์ calculatorService.js (Service Layer) ออกจาก app.js (DOM/UI) และยกตัวอย่างวิธีผูกปุ่ม addEventListener('click', ...) แบบสะอาดที่สุด",
        verifyTip: "สังเกตว่าแม้ยังไม่มีหน้าเว็บ `index.html` เราก็ยังทดสอบการคำนวณด้วย Vitest ได้ครบทุกเคส",
      },
      {
        role: 'debug',
        title: "โหมดช่วยอ่าน Error: วิเคราะห์บั๊ก DOM หรือ ES Module บนเว็บ",
        whenToUse: "ใช้เมื่อกดปุ่มบนหน้าเว็บแล้วไม่ทำงาน หรือมีข้อความสีแดงใน DevTools Console (F12)",
        promptText: `หน้าเว็บเครื่องคิดเลข (HTML + app.js แบบ ES Module) ของฉันพบ Error นี้ใน Console:
--- Error จาก Browser DevTools (F12) ---
[วางข้อความ Error]
--- โค้ดใน app.js / index.html ---
[วางเฉพาะส่วนที่เกี่ยวข้อง]
ช่วยชี้จุดผิดและแนะนำวิธีแก้ทีละข้อ`,
        verifyTip: "รีเฟรชหน้าเว็บผ่าน Live Server / `npx vite` แล้วลองกดคำนวณและลบประวัติซ้ำอีกครั้ง",
      },
      {
        role: 'challenge',
        title: "โหมดโจทย์ท้าทาย: ให้ AI ช่วยร่าง HTML/CSS ที่เชื่อมต่อกับ CalculatorService",
        whenToUse: "ใช้ทำโจทย์ท้าทายใบงานที่ 9 เพื่อให้ได้หน้าตาเครื่องคิดเลขที่สวยขึ้น",
        promptText: `ฉันมีคลาส CalculatorService ใน Modern JavaScript ที่มีเมธอด:
- calculate(a, operator, b)
- getHistory()
- removeHistory(id)
- getSummary()
- clearHistory()
ช่วยร่างโครง HTML + Tailwind CSS (CDN) หน้าจอเครื่องคิดเลขแบบเรียบง่าย พร้อมบอกว่าควรผูก id ของปุ่ม/กล่องใดเข้ากับ app.js บ้าง (ห้ามใส่สูตรคำนวณลงใน HTML)`,
        verifyTip: "ตรวจโค้ดที่ AI ร่างให้ดีว่าไม่ได้แอบแก้ `calculatorService.js` และทดสอบจริงบนเบราว์เซอร์ก่อนบันทึก AI Log",
      },
    ],
    sampleAiLogRow: "| 23/12/69 | Google Gemini (Free) | \"ช่วยร่าง HTML/Tailwind CSS หน้าเครื่องคิดเลขสำหรับผูกกับ CalculatorService (Modern JS)\" | ได้ช่องกรอก 2 ช่อง ปุ่มเครื่องหมาย และรายการประวัติ | ปรับ `id` ให้ตรงกับ `app.js`, ตรวจว่าไม่มีสูตรคำนวณปนใน UI และรัน `calculatorService.test.js` ผ่านครบ 4 เคส |",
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
        solution: 'มักเกิดจากการลืม commit `package.json` หรือตั้งชื่อไฟล์ตัวพิมพ์ใหญ่/เล็กไม่ตรงกับคำสั่ง `import` (เช่น `Calculator.js` vs `calculator.js`)',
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
