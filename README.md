# 📘 07-034-206 การเขียนโปรแกรมเชิงวัตถุ (Object-Oriented Programming)

> **เว็บไซต์ประกอบการเรียนการสอนรายวิชาการเขียนโปรแกรมเชิงวัตถุ (OOP)**  
> หลักสูตรบริหารธุรกิจบัณฑิต สาขาวิชาระบบสารสนเทศเพื่อการจัดการ (MIS)  
> คณะวิทยาการจัดการ มหาวิทยาลัยนราธิวาสราชนครินทร์ (FMS PNU)  
> **ผู้สอน:** อาจารย์ ดร.สุรเชษฐ์ สังขพันธ์ | ห้องปฏิบัติการ FMS504

---

## 🚀 ภาพรวมรายวิชาและการเปลี่ยนผ่าน (Modern OOP with JS & TS)

รายวิชานี้ได้รับการยกระดับจากภาษาเชิงวัตถุดั้งเดิม มาสู่ **Modern JavaScript (ES2015–ES2026) และ TypeScript (TS)** เพื่อสร้างสะพานเชื่อมต่อทักษะของนักศึกษาตลอด 4 ปีในหลักสูตร:

```
ปี 1: Python (Fundamental Programming & Problem Solving)
   ↓
ปี 2: OOP ด้วย Modern JavaScript & TypeScript (Strict OOP, Design Patterns & TDD)
   ↓
ปี 3: Web Application Development (React/Vue + Hono/Node.js + Supabase)
   ↓
ปี 4: Mobile Application & Enterprise Capstone (React Native + Cloudflare Workers)
```

---

## ✨ ฟีเจอร์หลักของระบบเว็บไซต์ (Features)

1. **4-Year Academic Pathway Bridge:** แสดงแผนที่ทักษะและการต่อยอดรายวิชาตลอด 4 ปี
2. **Interactive JS vs TS Comparison:** เปรียบเทียบหลักการ OOP 6 มิติหลัก (Class, Encapsulation, Inheritance, Polymorphism, Abstraction, Interface) แบบสลับแท็บอ่านได้ทันที
3. **Comprehensive Theory Slides (10 บทเรียน 136 สไลด์):**
   - โหมดนำเสนอเสมือนจริง **True Fullscreen (100vw × 100vh)**
   - รองรับการกดแป้นพิมพ์คีย์บอร์ด (Left, Right, Spacebar, ESC)
   - มีทั้งคำอธิบายเชิงลึก ตัวอย่างโค้ดสลับแท็บ JS/TS และบันทึกผู้สอน (Instructor Notes)
4. **Practical Lab Worksheets (10 ใบงานภาคปฏิบัติ):**
   - มีปุ่ม Fullscreen พร้อมตัวอักษรขยายรองรับหน้าจอทุกขนาด
   - ครบถ้วนด้วย Scenario ธุรกิจจริง, Starter Code (JS/TS), Vitest Test Suite, เกณฑ์การให้คะแนนรูบริก (10 คะแนน)
   - รองรับการสั่งพิมพ์ / ส่งออกเป็น PDF
5. **Interactive Code Playground:** เครื่องมือเขียนและรัน JavaScript สด ๆ บนเบราว์เซอร์ พร้อม Console Output
6. **15-Week Syllabus Roadmap:** แผนการสอนรายสัปดาห์ ผูกโยง CLO1–CLO6, PLO2, PLO5, PLO7 พร้อมลิงก์เปิดสไลด์และใบงานได้โดยตรง
7. **Mini-Project Hub (ทีมละ 1–2 คน):**
   - **6 โจทย์ทางธุรกิจจริง** (ระบบยืม-คืนอุปกรณ์, ประกันภัยพิบัติ, คัดกรองผู้ป่วยคลินิก, POS โชห่วย, ค่าจ้างพนักงาน, จองตั๋วภาพยนตร์)
   - **1 ตัวอย่างโครงงานต้นแบบฉบับสมบูรณ์** (*Smart Cafe & Membership System*) พร้อม UML Diagram, Source Code ทั้ง JS & TS และ Unit Tests
   - ปฏิทินส่งงาน 3 ช่วง (Milestones 1–3)
8. **AI Ethics & Traffic Light Policy:** กรอบจริยธรรมการใช้งาน Generative AI สำหรับนักศึกษา พร้อมแบบฟอร์ม AI Disclosure Log สำเร็จรูป

---

## 🛠️ เทคโนโลยีที่ใช้พัฒนา (Tech Stack)

- **Frontend Framework:** React 18 (TypeScript)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3.4
- **Icons:** Lucide React
- **Testing Framework:** Vitest
- **Deployment Ready:** Cloudflare Pages / Vercel / GitHub Pages

---

## 💻 วิธีการติดตั้งและรันในเครื่อง (Local Setup)

```bash
# 1. Clone repository
git clone https://github.com/surachet2016/web_OOP.git
cd web_OOP

# 2. ติดตั้ง Dependencies
npm install

# 3. รัน Development Server
npm run dev

# 4. ทดสอบ Build สำหรับ Production
npm run build

# 5. ดูตัวอย่าง Production Build
npm run preview
```

---

## 📂 โครงสร้างไดเรกทอรี (Project Structure)

```text
├── src/
│   ├── components/            # UI Components ทั้งหมด
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── PathwayBridge.tsx
│   │   ├── CodeComparisonTabs.tsx
│   │   ├── SlidesGallery.tsx
│   │   ├── SlideViewerModal.tsx
│   │   ├── PracticalHub.tsx
│   │   ├── LabWorksheetsSection.tsx
│   │   ├── LabWorksheetModal.tsx
│   │   ├── SyllabusRoadmap.tsx
│   │   ├── ClosAndAssessment.tsx
│   │   ├── ProjectAndAIEthics.tsx
│   │   └── ProjectTopicModal.tsx
│   ├── data/
│   │   ├── slides/            # ข้อมูลสไลด์บรรยาย 10 บทเรียน (136 สไลด์)
│   │   ├── cloData.ts         # CLOs, PLOs, สัดส่วนคะแนน, ช่วงเกรด
│   │   ├── comparisonData.ts  # ตัวอย่างโค้ดเปรียบเทียบ JS vs TS
│   │   ├── syllabusData.ts    # แผนการสอนรายสัปดาห์ 15 สัปดาห์
│   │   ├── labWorksheetsData.ts # ใบงานแล็บ 10 ชุด พร้อม Vitest
│   │   └── projectTopicsData.ts # โจทย์ 6 โครงงาน + 1 โปรเจกต์ต้นแบบ
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 📄 ลิขสิทธิ์และข้อมูลหลักสูตร (License & Accreditation)

จัดทำขึ้นเพื่อใช้ในการเรียนการสอนรายวิชา **07-034-206 การเขียนโปรแกรมเชิงวัตถุ**  
คณะวิทยาการจัดการ มหาวิทยาลัยนราธิวาสราชนครินทร์  
สงวนลิขสิทธิ์ © 2569 อาจารย์ ดร.สุรเชษฐ์ สังขพันธ์
