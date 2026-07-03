import { Employee, LineTarget } from '../types';

export const INITIAL_EMPLOYEES: Employee[] = [
  // Exact names from Screenshot 1
  {
    id: 'EMP-001',
    name: 'นายสมชาย ใจดี',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    line: 'Line A (Assembly)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'ช่างเทคนิคไลน์ประกอบ',
    status: 'unspecified'
  },
  {
    id: 'EMP-002',
    name: 'นางสาววิไลลักษณ์ รุ่งเรือง',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    line: 'Line A (Assembly)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'ผู้ควบคุมคุณภาพการผลิต',
    status: 'present',
    markedAt: '07:48'
  },
  {
    id: 'EMP-003',
    name: 'นายพงศกร มั่นคง',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    line: 'Line B (Packaging)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานบรรจุหีบห่อ',
    status: 'absent',
    markedAt: '08:15',
    note: 'ขาดติดต่อกัน 1 วัน'
  },
  {
    id: 'EMP-004',
    name: 'นางอารยา แสงทอง',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    line: 'Line B (Packaging)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานตรวจสอบการบรรจุ',
    status: 'unspecified'
  },
  // Additional rich employees across lines
  {
    id: 'EMP-005',
    name: 'นายกิตติศักดิ์ ชัยพัฒนา',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    line: 'Line B (Packaging)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานบรรจุหีบห่อ',
    status: 'sick_leave',
    markedAt: '06:30',
    note: 'ใบรับรองแพทย์ 2 วัน'
  },
  {
    id: 'EMP-006',
    name: 'นายณัฐวุฒิ สุขสำราญ',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    line: 'Line B (Packaging)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานบรรจุหีบห่อ',
    status: 'personal_leave',
    markedAt: '07:00',
    note: 'ลากิจฉุกเฉิน'
  },
  {
    id: 'EMP-007',
    name: 'นายชัยวัฒน์ เกียรติเกรียง',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    line: 'แผนกซ่อมบำรุง (Maintenance)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'ช่างเทคนิคอาวุโส',
    status: 'personal_leave',
    markedAt: '07:20',
    note: 'ช่างเทคนิคอาวุโสลากิจ'
  },
  {
    id: 'EMP-008',
    name: 'นายประเวศ ทิพย์โอสถ',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    line: 'แผนกซ่อมบำรุง (Maintenance)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'ช่างเทคนิคอาวุโส',
    status: 'personal_leave',
    markedAt: '07:25',
    note: 'ช่างเทคนิคอาวุโสลากิจ'
  },
  {
    id: 'EMP-009',
    name: 'นางสาวรัตนาภรณ์ ดีงาม',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    line: 'Line A (Assembly)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานประกอบชิ้นส่วน IC',
    status: 'present',
    markedAt: '07:55'
  },
  {
    id: 'EMP-010',
    name: 'นายเกียรติศักดิ์ บุญช่วย',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    line: 'Warehouse (Logistics)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานขับรถยกโฟล์คลิฟท์',
    status: 'present',
    markedAt: '07:42'
  },
  {
    id: 'EMP-011',
    name: 'นางสาวดวงพร สว่างจิต',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80',
    line: 'Line C (Quality Control)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'ผู้ตรวจสอบคุณภาพชิ้นงานขั้นสุดท้าย',
    status: 'present',
    markedAt: '07:50'
  },
  {
    id: 'EMP-012',
    name: 'นายธนดล เจริญทรัพย์',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    line: 'Warehouse (Logistics)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานตรวจรับสินค้าวัตถุดิบ',
    status: 'late',
    markedAt: '08:12',
    note: 'รถติดชั่วโมงเร่งด่วน'
  },
  {
    id: 'EMP-013',
    name: 'นางสาวปิยมาศ วงศ์ตระกูล',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    line: 'Line C (Quality Control)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานสอบเทียบเครื่องมือวัด',
    status: 'unspecified'
  },
  {
    id: 'EMP-014',
    name: 'นายศุภโชค สุภาพบุรุษ',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    line: 'Line A (Assembly)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'หัวหน้าไลน์ประกอบ',
    status: 'unspecified',
    isSupervisor: true
  },
  {
    id: 'EMP-015',
    name: 'นางกนกวรรณ ศรีประเสริฐ',
    avatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=150&auto=format&fit=crop&q=80',
    line: 'Line B (Packaging)',
    shift: 'กะเช้า (08:00 - 17:00)',
    position: 'พนักงานคัดแยกบรรจุภัณฑ์',
    status: 'unspecified'
  }
];

export const INITIAL_LINE_TARGETS: LineTarget[] = [
  {
    id: 'line-a',
    name: 'Line A (Assembly)',
    shortName: 'Assembly',
    target: 50,
    actual: 48,
    minPercent: 90
  },
  {
    id: 'line-b',
    name: 'Line B (Packaging)',
    shortName: 'Packaging',
    target: 40,
    actual: 32,
    minPercent: 85,
    criticalAlert: 'พนักงานบรรจุหีบห่อขาด 3 อัตรา (ต่ำกว่าเกณฑ์ขั้นต่ำ 85%)'
  },
  {
    id: 'line-c',
    name: 'Line C (Quality Control)',
    shortName: 'Quality Control',
    target: 15,
    actual: 15,
    minPercent: 90
  },
  {
    id: 'warehouse',
    name: 'Warehouse (Logistics)',
    shortName: 'Logistics',
    target: 30,
    actual: 28,
    minPercent: 85
  }
];
