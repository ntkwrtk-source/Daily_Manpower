export type AttendanceStatus = 
  | 'unspecified'
  | 'present'
  | 'absent'
  | 'sick_leave'
  | 'personal_leave'
  | 'annual_leave'
  | 'late';

export type ProductionLine = 
  | 'Line A (Assembly)'
  | 'Line B (Packaging)'
  | 'Line C (Quality Control)'
  | 'Warehouse (Logistics)'
  | 'แผนกซ่อมบำรุง (Maintenance)';

export type ShiftTime = 
  | 'กะเช้า (08:00 - 17:00)'
  | 'กะบ่าย (16:00 - 01:00)'
  | 'กะดึก (00:00 - 09:00)';

export interface Employee {
  id: string;
  name: string;
  avatar: string;
  line: ProductionLine;
  shift: ShiftTime;
  position: string;
  status: AttendanceStatus;
  markedAt?: string;
  note?: string;
  isSupervisor?: boolean;
}

export interface LineTarget {
  id: string;
  name: ProductionLine;
  shortName: string;
  target: number;
  actual: number;
  minPercent: number;
  criticalAlert?: string;
}

export type ActiveTab = 'dashboard' | 'shifts' | 'attendance' | 'reports' | 'settings';
