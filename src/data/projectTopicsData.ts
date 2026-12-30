export interface ProjectTopic {
  id: string;
  titleTh: string;
  titleEn: string;
  category: string;
  businessContext: string;
  coreRequirements: string[];
  oopApplication: {
    encapsulation: string;
    inheritance: string;
    polymorphism: string;
    interfaces: string;
    genericsAndExceptions: string;
  };
  sampleClasses: string[];
  suggestedTests: string[];
}

export interface PrototypeModule {
  fileName: string;
  role: string;
  jsCode: string;
  tsCode: string;
  explanation: string;
}

export interface ReferenceProject {
  titleTh: string;
  titleEn: string;
  domain: string;
  overview: string;
  mermaidDiagram: string;
  modules: PrototypeModule[];
  vitestCode: string;
  sampleAiLog: string;
}

export const MINI_PROJECT_TOPICS: ProjectTopic[] = [
  {
    id: "topic-1",
    titleTh: "ระบบบริหารจัดการร้านกาแฟและเบเกอรี่ (Smart Cafe & Bakery POS)",
    titleEn: "Smart Cafe & Bakery POS System",
    category: "ร้านค้าและบริการ (F&B)",
    businessContext: "ร้านกาแฟต้องการระบบรับออเดอร์หน้าร้าน คิดราคาเครื่องดื่มตามขนาดแก้ว (S, M, L) ท็อปปิ้ง และประเภทขนมเบเกอรี่ พร้อมระบบสมาชิกสะสมแต้มและช่องทางชำระเงิน",
    coreRequirements: [
      "มีระบบเพิ่ม/ลดรายการเครื่องดื่มและเบเกอรี่ลงในบิลออเดอร์",
      "คำนวณราคาตามขนาดแก้ว ท็อปปิ้ง และส่วนลดสมาชิกตามระดับ",
      "มีระบบตัดสต็อกสินค้าและแจ้งเตือนเมื่อวัตถุดิบหมด",
      "รองรับการชำระเงินผ่านเงินสดและ PromptPay พร้อมออกใบเสร็จ"
    ],
    oopApplication: {
      encapsulation: "ซ่อนยอดเงินในลิ้นชัก (cashDrawer) และสูตรคำนวณส่วนลดไว้ในคลาส",
      inheritance: "คลาสแม่ `MenuItem` มีคลาสลูก `Beverage` (เพิ่มขนาดแก้ว/ความหวาน) และ `Bakery` (เพิ่มการอุ่นร้อน)",
      polymorphism: "เมธอด `calculatePrice()` คืนราคาตามขนาดแก้วและท็อปปิ้งของแต่ละเมนู",
      interfaces: "กำหนดสัญญา `IPaymentMethod` สำหรับตัดเงินสดและสแกน PromptPay",
      genericsAndExceptions: "สร้าง `OutOfIngredientError` และใช้ `Repository<MenuItem>` สำหรับเมนู"
    },
    sampleClasses: ["MenuItem", "Beverage", "Bakery", "Order", "OrderItem", "Customer", "CashPayment", "PromptPayPayment", "CafeService"],
    suggestedTests: ["คำนวณราคาแก้วไซส์ L ถูกต้อง", "สมาชิก VIP ได้ลด 10%", "ปฏิเสธการสั่งเมื่อสต็อกหมดและโยน OutOfIngredientError"]
  },
  {
    id: "topic-2",
    titleTh: "ระบบจองห้องพักโรงแรมและโฮมสเตย์ (Hotel & Homestay Booking Hub)",
    titleEn: "Hotel & Homestay Booking Management System",
    category: "การท่องเที่ยวและการบริการ (Hospitality)",
    businessContext: "โรงแรมในจังหวัดนราธิวาสต้องการระบบจองห้องพักออนไลน์ รองรับห้องหลายประเภท (Standard, Deluxe, Suite) พร้อมคิดค่าบริการเสริม เช่น เตียงเสริม และอาหารเช้า",
    coreRequirements: [
      "ค้นหาและตรวจสอบห้องพักว่างตามช่วงเวลา",
      "คำนวณราคาห้องพักตามประเภท วันธรรมดา/วันหยุด และจำนวนคืน",
      "จัดการสถานะการจอง (จองแล้ว, ชำระเงินแล้ว, เช็คอินแล้ว, ยกเลิก)",
      "ออกเอกสารยืนยันการจอง (Booking Confirmation Voucher)"
    ],
    oopApplication: {
      encapsulation: "ซ่อนสถานะห้องพัก (`private isOccupied`) แก้ไขผ่านเมธอดเช็คอิน/เช็คเอาท์",
      inheritance: "คลาสแม่ `Room` มีคลาสลูก `StandardRoom`, `DeluxeRoom`, และ `SuiteRoom`",
      polymorphism: "เมธอด `calculateNightlyRate(isWeekend)` คิดราคาตามประเภทห้องและวันหยุด",
      interfaces: "กำหนดสัญญา `ICancellable` สำหรับกฎการคืนเงินค่าจอง",
      genericsAndExceptions: "สร้าง `RoomUnavailableError` และใช้ `DataStore<Room>`"
    },
    sampleClasses: ["Room", "StandardRoom", "DeluxeRoom", "SuiteRoom", "Booking", "Guest", "HotelService"],
    suggestedTests: ["คำนวณราคาห้อง Suite วันหยุด 2 คืนถูกต้อง", "ป้องกันการจองห้องที่ถูกจองแล้วซ้ำ", "คิดค่าปรับกรณียกเลิกกระชั้นชิด"]
  },
  {
    id: "topic-3",
    titleTh: "ระบบคลังสินค้าและคำสั่งซื้อออนไลน์ (E-Commerce Inventory & Order Hub)",
    titleEn: "E-Commerce Inventory & Order Fulfillment Hub",
    category: "โลจิสติกส์และการค้าออนไลน์ (Supply Chain)",
    businessContext: "ธุรกิจจัดส่งสินค้าออนไลน์ต้องการระบบจัดการสต็อกสินค้าในคลัง รองรับการตัดสต็อกอัตโนมัติเมื่อลูกค้าสั่งซื้อ และติดตามสถานะการจัดส่งพัสดุ",
    coreRequirements: [
      "ระบบเพิ่ม ลด และปรับปรุงสต็อกสินค้าในคลัง",
      "ระบบสร้างคำสั่งซื้อ คัดแยกหมวดหมู่สินค้า และคำนวณค่าจัดส่งตามน้ำหนัก",
      "ป้องกันไม่ให้ลูกค้าสั่งซื้อสินค้าเกินจำนวนที่มีอยู่ในคลัง",
      "ออกใบปะหน้าพัสดุ (Shipping Label) พร้อมเลขพัสดุจำลอง"
    ],
    oopApplication: {
      encapsulation: "ซ่อนจำนวนสต็อกสินค้า (`private stockCount`) ป้องกันการแก้ไขตัวเลขโดยตรง",
      inheritance: "คลาสแม่ `Product` มีคลาสลูก `PhysicalProduct` (มีน้ำหนักและค่าส่ง) และ `DigitalProduct` (ส่งผ่านอีเมล ไม่มีค่าส่ง)",
      polymorphism: "เมธอด `calculateShippingCost()` คำนวณตามน้ำหนักและระยะทาง",
      interfaces: "กำหนดสัญญา `ITrackable` สำหรับอัปเดตสถานะการขนส่งพัสดุ",
      genericsAndExceptions: "สร้าง `InsufficientStockError` และใช้ `GenericWarehouse<T>`"
    },
    sampleClasses: ["Product", "PhysicalProduct", "DigitalProduct", "Warehouse", "Order", "Customer", "ShippingService"],
    suggestedTests: ["คำนวณค่าส่งตามน้ำหนักถูกต้อง", "ตัดสต็อกสินค้าสำเร็จหลังชำระเงิน", "โยน InsufficientStockError เมื่อสินค้าไม่พอ"]
  },
  {
    id: "topic-4",
    titleTh: "ระบบยืม-คืนอุปกรณ์และทรัพยากรส่วนกลาง (University Resource & Equipment Loan)",
    titleEn: "Campus Equipment & Resource Loan Management",
    category: "บริหารจัดการสถาบันการศึกษา (Education/Campus)",
    businessContext: "คณะวิทยาการจัดการต้องการระบบยืม-คืนอุปกรณ์การเรียนการสอน (เช่น โน้ตบุ๊ก, โปรเจกเตอร์, กล้องถ่ายภาพ, อุปกรณ์แล็บ) พร้อมระบบคำนวณค่าปรับส่งคืนล่าช้า",
    coreRequirements: [
      "บันทึกข้อมูลอุปกรณ์ สถานะความพร้อม และผู้ครอบครอง",
      "สร้างใบยืมอุปกรณ์ ตรวจสอบสิทธิ์นักศึกษา (ยืมได้ไม่เกิน 3 ชิ้น)",
      "คำนวณค่าปรับกรณีส่งคืนเกินกำหนดเวลา (คิดเป็นรายวันตามประเภทอุปกรณ์)",
      "ออกรายงานอุปกรณ์ที่ถูกยืมบ่อยและอุปกรณ์ที่ชำรุด"
    ],
    oopApplication: {
      encapsulation: "ซ่อนประวัติการยืมและสถานะอุปกรณ์ แก้ไขผ่านเมธอด `borrow()` และ `return()`",
      inheritance: "คลาสแม่ `Equipment` มีคลาสลูก `ElectronicDevice` (มีค่าเสื่อมและประกัน) และ `GeneralAccessory`",
      polymorphism: "เมธอด `calculateLateFee(daysLate)` คิดค่าปรับต่างกันตามความสำคัญของอุปกรณ์",
      interfaces: "กำหนดสัญญา `IInspectable` สำหรับการตรวจเช็คสภาพก่อนรับคืน",
      genericsAndExceptions: "สร้าง `DeviceAlreadyLoanedError`, `MaxLoanLimitExceededError`"
    },
    sampleClasses: ["Equipment", "ElectronicDevice", "Accessory", "LoanRecord", "StudentBorrower", "EquipmentService"],
    suggestedTests: ["นักศึกษายืมเกิน 3 ชิ้นไม่ได้", "คำนวณค่าปรับส่งคืนช้า 3 วันถูกต้อง", "เปลี่ยนสถานะอุปกรณ์เป็น AVAILABLE หลังรับคืน"]
  },
  {
    id: "topic-5",
    titleTh: "ระบบคลินิกเวชกรรมและนัดหมายแพทย์ (Clinic Appointment & Patient Billing)",
    titleEn: "Clinic Appointment & Patient Billing System",
    category: "บริการสุขภาพและการแพทย์ (Healthcare)",
    businessContext: "คลินิกเอกชนต้องการระบบจัดการประวัติคนไข้ การนัดหมายแพทย์เฉพาะทาง และการออกใบเสร็จค่ายาและค่าตรวจรักษาพยาบาล",
    coreRequirements: [
      "บันทึกประวัติคนไข้และอาการแพ้ยา",
      "ระบบนัดหมายแพทย์ตามวันเวลา โดยไม่ให้นัดซ้อนในห้องตรวจเดียวกัน",
      "คำนวณค่ารักษาพยาบาล ค่ายา ค่าธรรมเนียมแพทย์ และหักลดสิทธิประกัน",
      "ออกใบรับรองแพทย์จำลองและใบเสร็จรับเงิน"
    ],
    oopApplication: {
      encapsulation: "ซ่อนข้อมูลประวัติการรักษาและเลขบัตรประชาชน (Data Privacy & Ethics)",
      inheritance: "คลาสแม่ `Appointment` มีคลาสลูก `GeneralConsultation` และ `SpecialistProcedure`",
      polymorphism: "เมธอด `calculateBill(insuranceCoverage)` คำนวณยอดเงินหลังหักสิทธิประกันสุขภาพ",
      interfaces: "กำหนดสัญญา `IBillable` สำหรับทุกรายการที่มีค่าใช้จ่าย",
      genericsAndExceptions: "สร้าง `DoctorUnavailableError`, `ScheduleConflictError`"
    },
    sampleClasses: ["Patient", "Doctor", "Appointment", "Consultation", "Procedure", "Prescription", "BillingService"],
    suggestedTests: ["ป้องกันการนัดซ้อนในเวลาเดียวกัน", "หักลดค่ารักษาจากสิทธิประกันสุขภาพถูกต้อง", "โยน DoctorUnavailableError ถ้าแพทย์ติดภารกิจ"]
  },
  {
    id: "topic-6",
    titleTh: "ระบบฟิตเนสคลับและสมาชิกรายเดือน (Fitness Club & Member Subscription)",
    titleEn: "Fitness Club & Member Subscription System",
    category: "กีฬาและสุขภาพ (Health & Fitness)",
    businessContext: "ฟิตเนสคลับต้องการระบบจัดการแพ็กเกจสมาชิก (รายเดือน, รายปี, VIP) การจองคลาสออกกำลังกาย (โยคะ, ปั่นจักรยาน) และการจองเทรนเนอร์ส่วนบุคคล",
    coreRequirements: [
      "ระบบสมัครและต่ออายุสมาชิกพร้อมคิดส่วนลดแพ็กเกจ",
      "ระบบจองคลาสออกกำลังกายที่มีการจำกัดจำนวนผู้เข้าร่วมต่อรอบ",
      "ระบบคิดค่าบริการเทรนเนอร์ส่วนตัว",
      "แจ้งเตือนเมื่อสมาชิกหมดอายุและระงับสิทธิ์เข้าใช้งาน"
    ],
    oopApplication: {
      encapsulation: "ซ่อนวันหมดอายุสมาชิก (`private expiryDate`) ตรวจสอบสถานะผ่าน getter",
      inheritance: "คลาสแม่ `Member` มีคลาสลูก `RegularMember`, `VipMember` (เข้าคลาสฟรีได้ทุกคลาส)",
      polymorphism: "เมธอด `canAccessClass(className)` ตรวจสอบสิทธิ์ตามระดับสมาชิก",
      interfaces: "กำหนดสัญญา `ISubscription` สำหรับต่ออายุและตัดรอบบิล",
      genericsAndExceptions: "สร้าง `ClassFullError`, `MembershipExpiredError`"
    },
    sampleClasses: ["Member", "RegularMember", "VipMember", "FitnessClass", "Trainer", "SubscriptionService"],
    suggestedTests: ["สมาชิก VIP เข้าคลาสโยคะได้ฟรี", "จองคลาสเกินจำนวนที่รับไม่ได้ (โยน ClassFullError)", "สมาชิกหมดอายุไม่สามารถเข้าใช้งานได้"]
  }
];

export const REFERENCE_PROTOTYPE_PROJECT: ReferenceProject = {
  titleTh: "โครงการต้นแบบอ้างอิง: ระบบร้านกาแฟอัจฉริยะ (Smart Cafe System)",
  titleEn: "Reference Prototype: Smart Cafe & Membership System",
  domain: "Point of Sale (POS) & Customer Loyalty System",
  overview: "โปรเจกต์ต้นแบบตัวอย่างฉบับสมบูรณ์ที่บูรณาการ 4 เสาหลักของ OOP, TypeScript Interface, Generics, Custom Exceptions, Layered Service Architecture และ Vitest Automated Testing ครบถ้วน เพื่อให้นักศึกษาใช้เป็นพิมพ์เขียวในการสร้างมินิโปรเจกต์ของตนเอง",
  mermaidDiagram: `classDiagram
    class MenuItem {
      +string id
      +string name
      +number basePrice
      +calculatePrice()* number
    }
    class Beverage {
      +string size
      +number sweetnessLevel
      +calculatePrice() number
    }
    class Bakery {
      +boolean warmUp
      +calculatePrice() number
    }
    class Customer {
      +string id
      +string name
      +getDiscountRate()* number
    }
    class MemberCustomer {
      +string tier
      +getDiscountRate() number
    }
    class IPaymentGateway {
      <<interface>>
      +pay(amount: number) boolean
      +getReceipt() string
    }
    class PromptPayPayment {
      +pay(amount: number) boolean
      +getReceipt() string
    }
    class CashPayment {
      +pay(amount: number) boolean
      +getReceipt() string
    }
    class CafeOrderService {
      +createOrder()
      +addItem()
      +checkout()
    }
    MenuItem <|-- Beverage
    MenuItem <|-- Bakery
    Customer <|-- MemberCustomer
    IPaymentGateway <|.. PromptPayPayment
    IPaymentGateway <|.. CashPayment
    CafeOrderService --> MenuItem
    CafeOrderService --> IPaymentGateway`,
  modules: [
    {
      fileName: "src/models/MenuItem.ts",
      role: "Domain Models (Abstraction, Inheritance & Polymorphism)",
      explanation: "คลาสแม่ MenuItem เป็น Abstract Class และมีคลาสลูก Beverage กับ Bakery ที่ override การคำนวณราคาตามขนาดแก้วและบริการเสริม",
      jsCode: `// === Modern JavaScript ===
class MenuItem {
  constructor(id, name, basePrice) {
    if (new.target === MenuItem) throw new Error("MenuItem เป็น Abstract Class");
    this.id = id;
    this.name = name;
    this.basePrice = basePrice;
  }
  calculatePrice() {
    throw new Error("ต้อง override calculatePrice()");
  }
}

class Beverage extends MenuItem {
  constructor(id, name, basePrice, size = "M") {
    super(id, name, basePrice);
    this.size = size; // S, M, L
  }
  calculatePrice() {
    const multiplier = this.size === "L" ? 1.4 : (this.size === "M" ? 1.2 : 1.0);
    return Math.round(this.basePrice * multiplier);
  }
}

class Bakery extends MenuItem {
  constructor(id, name, basePrice, warmUp = false) {
    super(id, name, basePrice);
    this.warmUp = warmUp;
  }
  calculatePrice() {
    return this.warmUp ? this.basePrice + 10 : this.basePrice;
  }
}`,
      tsCode: `// === TypeScript (Strict OOP) ===
export type CupSize = "S" | "M" | "L";

export abstract class MenuItem {
  constructor(
    public readonly id: string,
    public readonly name: string,
    protected basePrice: number
  ) {
    if (basePrice <= 0) throw new Error("ราคาพื้นฐานต้องมากกว่า 0 บาท");
  }

  // Abstract Method: บังคับคลาสลูกต้องคำนวณราคาตามรูปแบบของตนเอง
  abstract calculatePrice(): number;
}

export class Beverage extends MenuItem {
  constructor(
    id: string,
    name: string,
    basePrice: number,
    public size: CupSize = "M",
    public sweetnessLevel: number = 100
  ) {
    super(id, name, basePrice);
  }

  public override calculatePrice(): number {
    const multiplier: number = this.size === "L" ? 1.4 : (this.size === "M" ? 1.2 : 1.0);
    return Math.round(this.basePrice * multiplier);
  }
}

export class Bakery extends MenuItem {
  constructor(
    id: string,
    name: string,
    basePrice: number,
    public warmUp: boolean = false
  ) {
    super(id, name, basePrice);
  }

  public override calculatePrice(): number {
    return this.warmUp ? this.basePrice + 10 : this.basePrice;
  }
}`
    },
    {
      fileName: "src/contracts/IPaymentGateway.ts",
      role: "Interfaces & Decoupling (Loose Coupling)",
      explanation: "กำหนด Interface สัญญากลางสำหรับการชำระเงิน ทำให้ Service Layer สามารถสลับช่องทางชำระเงินระหว่าง PromptPay และเงินสดได้โดยไม่ต้องแก้โค้ด",
      jsCode: `// JavaScript (Duck Typing)
class PromptPayPayment {
  constructor(phone) { this.phone = phone; }
  pay(amount) {
    return amount > 0;
  }
  getReceipt() { return "สลิป PromptPay โอนสำเร็จ"; }
}`,
      tsCode: `// TypeScript Interface
export interface IPaymentGateway {
  pay(amount: number): boolean;
  getReceipt(): string;
}

export class PromptPayPayment implements IPaymentGateway {
  constructor(public readonly phoneNumber: string) {}

  public pay(amount: number): boolean {
    if (amount <= 0) return false;
    return true;
  }

  public getReceipt(): string {
    return \`สลิป PromptPay เบอร์: \${this.phoneNumber} โอนเงินสำเร็จ\`;
  }
}

export class CashPayment implements IPaymentGateway {
  constructor(private cashReceived: number) {}

  public pay(amount: number): boolean {
    return this.cashReceived >= amount;
  }

  public getReceipt(): string {
    return \`ใบเสร็จเงินสด รับเงินมา \${this.cashReceived} บาท\`;
  }
}`
    },
    {
      fileName: "src/services/CafeOrderService.ts",
      role: "Service Layer & Business Orchestration",
      explanation: "คลาสบริการที่รวมตรรกะการคิดเงิน การคำนวณส่วนลดสมาชิก และการเรียกชำระเงินตามหลัก Separation of Concerns",
      jsCode: `// JavaScript Service
class CafeOrderService {
  constructor() {
    this.items = [];
  }
  addItem(menuItem, qty = 1) {
    this.items.push({ item: menuItem, qty });
  }
  calculateTotal() {
    return this.items.reduce((sum, line) => sum + (line.item.calculatePrice() * line.qty), 0);
  }
}`,
      tsCode: `// TypeScript Service Layer
import { MenuItem } from "../models/MenuItem";
import { IPaymentGateway } from "../contracts/IPaymentGateway";

export interface OrderLine {
  item: MenuItem;
  quantity: number;
}

export interface CheckoutSummary {
  orderId: string;
  subtotal: number;
  discount: number;
  vat: number;
  grandTotal: number;
  receiptMessage: string;
}

export class CafeOrderService {
  private cart: OrderLine[] = [];

  constructor(public readonly orderId: string) {}

  public addItem(item: MenuItem, quantity: number = 1): void {
    if (quantity <= 0) throw new Error("จำนวนสั่งซื้อต้องอย่างน้อย 1 ชิ้น");
    this.cart.push({ item, quantity });
  }

  public calculateSubtotal(): number {
    return this.cart.reduce((sum, line) => sum + (line.item.calculatePrice() * line.quantity), 0);
  }

  public checkout(gateway: IPaymentGateway, discountPercent: number = 0): CheckoutSummary {
    if (this.cart.length === 0) {
      throw new Error("ไม่มีสินค้าในตะกร้า ไม่สามารถชำระเงินได้");
    }

    const subtotal: number = this.calculateSubtotal();
    const discount: number = Math.round(subtotal * (discountPercent / 100));
    const taxableAmount: number = subtotal - discount;
    const vat: number = Number((taxableAmount * 0.07).toFixed(2));
    const grandTotal: number = Number((taxableAmount + vat).toFixed(2));

    const isSuccess: boolean = gateway.pay(grandTotal);
    if (!isSuccess) {
      throw new Error("การชำระเงินไม่สำเร็จ กรุณาตรวจสอบยอดเงิน");
    }

    return {
      orderId: this.orderId,
      subtotal,
      discount,
      vat,
      grandTotal,
      receiptMessage: gateway.getReceipt()
    };
  }
}`
    }
  ],
  vitestCode: `// tests/cafeOrder.test.ts
import { describe, it, expect, beforeEach } from "vitest";
import { Beverage, Bakery } from "../src/models/MenuItem";
import { PromptPayPayment, CashPayment } from "../src/contracts/IPaymentGateway";
import { CafeOrderService } from "../src/services/CafeOrderService";

describe("Reference Project: Smart Cafe System Tests", () => {
  let orderService: CafeOrderService;

  beforeEach(() => {
    orderService = new CafeOrderService("ORD-2026-001");
  });

  it("ควรคำนวณราคาเครื่องดื่มตามขนาดแก้ว (ชาเขียว L = 60 * 1.4 = 84 บาท)", () => {
    const greenTeaL = new Beverage("B01", "ชาเขียวนมสด", 60, "L");
    expect(greenTeaL.calculatePrice()).toBe(84);
  });

  it("ควรคิดราคาเบเกอรี่บวกค่าอุ่นร้อน 10 บาท (ครัวซองต์ 50 + 10 = 60 บาท)", () => {
    const croissant = new Bakery("BK01", "ครัวซองต์เนยสด", 50, true);
    expect(croissant.calculatePrice()).toBe(60);
  });

  it("ควรคิดเงินรวมพร้อมภาษี 7% และส่วนลด 10% ได้ถูกต้องผ่าน PromptPay", () => {
    orderService.addItem(new Beverage("B01", "ลาเต้", 50, "M"), 2); // 50 * 1.2 * 2 = 120 บาท
    const gateway = new PromptPayPayment("081-897-2515");
    
    // Subtotal = 120, Discount 10% = 12, Taxable = 108, VAT 7% = 7.56, Total = 115.56
    const summary = orderService.checkout(gateway, 10);
    expect(summary.subtotal).toBe(120);
    expect(summary.discount).toBe(12);
    expect(summary.grandTotal).toBe(115.56);
    expect(summary.receiptMessage).toContain("081-897-2515");
  });

  it("ควรโยน Error เมื่อพยายามคิดเงินตะกร้าว่าง", () => {
    const gateway = new CashPayment(500);
    expect(() => orderService.checkout(gateway)).toThrowError("ไม่มีสินค้าในตะกร้า");
  });
});`,
  sampleAiLog: `| ว/ด/ป | เครื่องมือ AI | Prompt ที่ป้อนให้ AI | โค้ดหรือคำแนะนำที่ AI เสนอ | การตรวจสอบและแก้ไขด้วยตนเอง (Human Verification) |
| :---: | :--- | :--- | :--- | :--- |
| 10/02/69 | Google Gemini | "ขอไอเดียออกแบบ Class Diagram ร้านกาแฟที่มีเครื่องดื่ม ขนม และระบบชำระเงิน" | เสนอโครงสร้างคลาส MenuItem, Beverage, Bakery และ Gateway | ตรวจสอบพบว่าลืมใส่ VAT 7% และการคำนวณส่วนลด จึงนำมาปรับเพิ่มใน Service และเขียน Unit Test ดักจับ |
| 18/02/69 | Claude | "ช่วยแนะนำ Edge Cases สำหรับทดสอบคลาส CafeOrderService" | เสนอกรณีตะกร้าว่าง, สั่งจำนวนติดลบ, และเงินสดไม่พอจ่าย | นำเคสทั้งหมดมาสร้างเป็น Unit Test 4 ข้อใน cafeOrder.test.ts รันผ่าน 100% |`
};
