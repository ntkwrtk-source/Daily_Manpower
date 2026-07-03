import React, { useState } from 'react';
import { Employee, ProductionLine, ShiftTime } from '../types';
import { X, UserPlus, ScanLine, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddEmployee: (employee: Employee) => void;
}

export const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({
  isOpen,
  onClose,
  onAddEmployee
}) => {
  const [name, setName] = useState('');
  const [id, setId] = useState(`EMP-${Math.floor(Math.random() * 884 + 16).toString().padStart(3, '0')}`);
  const [line, setLine] = useState<ProductionLine>('Line A (Assembly)');
  const [shift, setShift] = useState<ShiftTime>('กะเช้า (08:00 - 17:00)');
  const [position, setPosition] = useState('ช่างเทคนิคไลน์ประกอบ');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newEmp: Employee = {
      id: id || `EMP-${Math.floor(Math.random() * 884 + 16).toString().padStart(3, '0')}`,
      name,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 90000000000)}?w=150&auto=format&fit=crop&q=80`,
      line,
      shift,
      position,
      status: 'unspecified'
    };

    onAddEmployee(newEmp);
    setName('');
    setId(`EMP-${Math.floor(Math.random() * 884 + 16).toString().padStart(3, '0')}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-white rounded-[32px] shadow-2xl border border-gray-100 max-w-lg w-full p-6 space-y-5">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1]">
              <UserPlus className="w-5 h-5" />
            </div>
            <span>เพิ่มข้อมูลพนักงานใหม่ (Add Employee)</span>
          </h3>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-[#F8FAFF] rounded-xl transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">รหัสพนักงาน:</label>
              <input
                type="text"
                required
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="เช่น EMP-016"
                className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm font-mono-data focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">ชื่อ-นามสกุล:</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="เช่น นายมานะ รักงาน"
                className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">สายการผลิต:</label>
              <select
                value={line}
                onChange={(e) => setLine(e.target.value as ProductionLine)}
                className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
              >
                <option value="Line A (Assembly)">Line A (Assembly)</option>
                <option value="Line B (Packaging)">Line B (Packaging)</option>
                <option value="Line C (Quality Control)">Line C (Quality Control)</option>
                <option value="Warehouse (Logistics)">Warehouse (Logistics)</option>
                <option value="แผนกซ่อมบำรุง (Maintenance)">แผนกซ่อมบำรุง (Maintenance)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">กะงาน:</label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value as ShiftTime)}
                className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
              >
                <option value="กะเช้า (08:00 - 17:00)">กะเช้า (08:00 - 17:00)</option>
                <option value="กะบ่าย (16:00 - 01:00)">กะบ่าย (16:00 - 01:00)</option>
                <option value="กะดึก (00:00 - 09:00)">กะดึก (00:00 - 09:00)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">ตำแหน่งงาน:</label>
            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="เช่น ช่างเทคนิค, พนักงานคัดแยก"
              className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-gray-500 bg-[#F8FAFF] hover:bg-gray-200 rounded-2xl transition-all"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-xs font-bold text-white bg-[#6366F1] hover:bg-[#4f46e5] rounded-2xl shadow-lg shadow-indigo-100 transition-all"
            >
              เพิ่มพนักงาน
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface BarcodeScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: Employee[];
  onScanSuccess: (empId: string) => void;
}

export const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({
  isOpen,
  onClose,
  employees,
  onScanSuccess
}) => {
  const [inputCode, setInputCode] = useState('');
  const [lastScannedEmp, setLastScannedEmp] = useState<Employee | null>(null);

  if (!isOpen) return null;

  const handleScanSubmit = (codeToScan: string) => {
    const cleaned = codeToScan.trim().toUpperCase();
    const found = employees.find(e => e.id.toUpperCase() === cleaned);

    if (found) {
      setLastScannedEmp(found);
      onScanSuccess(found.id);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.5 }
        });
      } catch (err) {}
      setInputCode('');
    } else {
      alert(`ไม่พบพนักงานรหัส: ${cleaned}`);
    }
  };

  const unspecifiedEmps = employees.filter(e => e.status === 'unspecified').slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-white rounded-[32px] shadow-2xl border border-gray-100 max-w-md w-full p-6 space-y-5">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
          <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1]">
              <ScanLine className="w-5 h-5" />
            </div>
            <span>จำลองจุดสแกนบาร์โค้ดลงเวลา (Barcode Station)</span>
          </h3>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-[#F8FAFF] rounded-xl transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Laser scanner simulation box */}
        <div className="bg-gray-900 rounded-2xl p-6 text-center text-white relative overflow-hidden shadow-inner border-2 border-[#6366F1]">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#FF6B6B] shadow-[0_0_8px_#FF6B6B] animate-pulse"></div>
          <ScanLine className="w-12 h-12 text-[#6366F1] mx-auto mb-2 opacity-90" />
          <p className="text-sm font-bold text-gray-100">ยื่นบัตรพนักงานหรือบาร์โค้ดเข้าหน้าเลนส์</p>
          <p className="text-xs text-[#4ECDC4] font-mono-data mt-1">EMULATION STATION MODE: ACTIVE</p>
        </div>

        {/* Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (inputCode) handleScanSubmit(inputCode);
          }}
          className="flex gap-2.5"
        >
          <input
            type="text"
            autoFocus
            placeholder="กรอกรหัสพนักงาน (เช่น EMP-001)"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            className="flex-1 bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm font-mono-data font-bold text-gray-800 focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-[#6366F1] hover:bg-[#4f46e5] text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-100 transition-all"
          >
            จำลองสแกน
          </button>
        </form>

        {/* Last scanned toast inside modal */}
        {lastScannedEmp && (
          <div className="bg-[#4ECDC4]/15 border border-[#4ECDC4]/40 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom">
            <CheckCircle2 className="w-6 h-6 text-[#0D9488] shrink-0" />
            <div>
              <div className="font-bold text-xs text-[#0D9488]">บันทึกเวลาเข้างานเรียบร้อย (มาแล้ว)</div>
              <div className="text-xs text-teal-800 font-bold mt-0.5">{lastScannedEmp.name} ({lastScannedEmp.id})</div>
            </div>
          </div>
        )}

        {/* Quick simulator buttons */}
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#6366F1]" />
            <span>คลิกทดลองจำลองสแกนพนักงานที่ยังไม่ระบุ:</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {unspecifiedEmps.map(e => (
              <button
                key={e.id}
                onClick={() => handleScanSubmit(e.id)}
                className="text-xs px-3 py-1.5 bg-[#F8FAFF] hover:bg-[#6366F1]/15 hover:text-[#6366F1] border border-gray-100 rounded-xl font-mono-data font-bold text-gray-700 transition-all shadow-2xs"
              >
                {e.id}: {e.name.split(' ')[0]}
              </button>
            ))}
            {unspecifiedEmps.length === 0 && (
              <span className="text-xs text-[#0D9488] font-bold">พนักงานทุกคนลงเวลาเข้างานเรียบร้อยแล้ว</span>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#F8FAFF] hover:bg-gray-200 text-gray-700 rounded-2xl text-xs font-bold transition-all"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
