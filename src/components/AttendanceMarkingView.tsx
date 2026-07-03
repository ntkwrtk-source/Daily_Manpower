import React, { useState } from 'react';
import { Employee, AttendanceStatus, ProductionLine } from '../types';
import { 
  Search, 
  ScanLine, 
  CheckCircle2, 
  XCircle, 
  Pencil, 
  Clock, 
  FileText, 
  Filter, 
  Sparkles, 
  CheckSquare 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AttendanceMarkingViewProps {
  employees: Employee[];
  onMarkAttendance: (empId: string, status: AttendanceStatus, note?: string) => void;
  onOpenBarcodeModal: () => void;
}

export const AttendanceMarkingView: React.FC<AttendanceMarkingViewProps> = ({
  employees,
  onMarkAttendance,
  onOpenBarcodeModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'unspecified' | 'present' | 'absent_leave'>('all');
  const [selectedLine, setSelectedLine] = useState<string>('all');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Counters
  const counts = {
    all: employees.length,
    unspecified: employees.filter(e => e.status === 'unspecified').length,
    present: employees.filter(e => e.status === 'present').length,
    absent_leave: employees.filter(e => ['absent', 'sick_leave', 'personal_leave', 'annual_leave', 'late'].includes(e.status)).length
  };

  // Filtered employees
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLine = selectedLine === 'all' || emp.line === selectedLine;

    if (!matchesSearch || !matchesLine) return false;

    if (activeFilter === 'unspecified') return emp.status === 'unspecified';
    if (activeFilter === 'present') return emp.status === 'present';
    if (activeFilter === 'absent_leave') return ['absent', 'sick_leave', 'personal_leave', 'annual_leave', 'late'].includes(emp.status);
    return true;
  });

  const handleQuickMarkPresent = (empId: string) => {
    onMarkAttendance(empId, 'present');
    setEditingId(null);
  };

  const handleMarkStatus = (empId: string, status: AttendanceStatus) => {
    onMarkAttendance(empId, status);
    setEditingId(null);
  };

  const handleMarkAllRemaining = () => {
    const unspecified = employees.filter(e => e.status === 'unspecified');
    if (unspecified.length === 0) return;
    unspecified.forEach(e => onMarkAttendance(e.id, 'present'));
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // ignore if canvas blocked
    }
  };

  const getStatusBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'present':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e8f5e9] text-[#1b5e20] text-xs font-bold border border-[#a5d6a7]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2e7d32] fill-[#2e7d32] text-white" />
            <span>มาแล้ว</span>
          </span>
        );
      case 'absent':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffdad6] text-[#ba1a1a] text-xs font-bold border border-[#ffb4ab]">
            <XCircle className="w-3.5 h-3.5 text-[#ba1a1a]" />
            <span>ขาดงาน</span>
          </span>
        );
      case 'sick_leave':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e0e7ff] text-[#3730a3] text-xs font-bold border border-[#c7d2fe]">
            <FileText className="w-3.5 h-3.5" />
            <span>ลาป่วย</span>
          </span>
        );
      case 'personal_leave':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fef3c7] text-[#92400e] text-xs font-bold border border-[#fde68a]">
            <FileText className="w-3.5 h-3.5" />
            <span>ลากิจ</span>
          </span>
        );
      case 'annual_leave':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f3e8ff] text-[#6b21a8] text-xs font-bold border border-[#d8b4fe]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ลาพักร้อน</span>
          </span>
        );
      case 'late':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffedd5] text-[#9a3412] text-xs font-bold border border-[#fed7aa]">
            <Clock className="w-3.5 h-3.5" />
            <span>เข้าสาย</span>
          </span>
        );
      default:
        return null;
    }
  };

  const lines: ProductionLine[] = [
    'Line A (Assembly)',
    'Line B (Packaging)',
    'Line C (Quality Control)',
    'Warehouse (Logistics)',
    'แผนกซ่อมบำรุง (Maintenance)'
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Controls Bar */}
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-xl shadow-indigo-50/40 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between gap-4">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="ค้นหาชื่อ หรือ รหัสพนักงาน..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#F8FAFF] border border-gray-100 rounded-2xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:bg-white transition-all"
          />
        </div>

        {/* Scan Barcode & Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onOpenBarcodeModal}
            className="bg-[#6366F1] hover:bg-[#4f46e5] active:scale-95 text-white px-5 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 transition-all duration-200"
          >
            <ScanLine className="w-4 h-4 stroke-[2.5]" />
            <span>สแกนบาร์โค้ด</span>
          </button>

          <div className="h-6 w-px bg-gray-200 hidden sm:block mx-1"></div>

          {/* Filter Pills */}
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeFilter === 'all'
                ? 'bg-[#6366F1] text-white shadow-md shadow-indigo-100'
                : 'bg-[#F8FAFF] text-gray-500 hover:bg-indigo-50/60'
            }`}
          >
            ทั้งหมด
          </button>

          <button
            onClick={() => setActiveFilter('unspecified')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeFilter === 'unspecified'
                ? 'bg-[#6366F1] text-white shadow-md shadow-indigo-100'
                : 'bg-[#F8FAFF] text-gray-500 hover:bg-indigo-50/60'
            }`}
          >
            <span>ยังไม่ระบุ</span>
            <span className={`px-2 py-0.5 rounded-full font-mono-data text-[11px] ${
              activeFilter === 'unspecified' ? 'bg-white text-[#6366F1]' : 'bg-white text-gray-700 shadow-2xs'
            }`}>
              {counts.unspecified}
            </span>
          </button>

          <button
            onClick={() => setActiveFilter('present')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeFilter === 'present'
                ? 'bg-[#6366F1] text-white shadow-md shadow-indigo-100'
                : 'bg-[#F8FAFF] text-gray-500 hover:bg-indigo-50/60'
            }`}
          >
            <span>มา</span>
            <span className={`px-2 py-0.5 rounded-full font-mono-data text-[11px] ${
              activeFilter === 'present' ? 'bg-white text-[#6366F1]' : 'bg-[#4ECDC4]/20 text-[#0D9488]'
            }`}>
              {counts.present}
            </span>
          </button>

          <button
            onClick={() => setActiveFilter('absent_leave')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeFilter === 'absent_leave'
                ? 'bg-[#6366F1] text-white shadow-md shadow-indigo-100'
                : 'bg-[#F8FAFF] text-gray-500 hover:bg-indigo-50/60'
            }`}
          >
            <span>ขาด/ลา</span>
            <span className={`px-2 py-0.5 rounded-full font-mono-data text-[11px] ${
              activeFilter === 'absent_leave' ? 'bg-white text-[#6366F1]' : 'bg-[#FF6B6B]/20 text-[#FF6B6B]'
            }`}>
              {counts.absent_leave}
            </span>
          </button>
        </div>
      </div>

      {/* Sub-bar for filtering by Line and Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          <span className="text-xs text-gray-400 font-medium flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>สายการผลิต:</span>
          </span>
          <button
            onClick={() => setSelectedLine('all')}
            className={`text-xs px-3 py-1.5 rounded-xl font-medium shrink-0 transition-all ${
              selectedLine === 'all' ? 'bg-[#6366F1]/15 text-[#6366F1] font-bold' : 'text-gray-500 hover:bg-white'
            }`}
          >
            ทุกสายการผลิต
          </button>
          {lines.map(line => (
            <button
              key={line}
              onClick={() => setSelectedLine(line)}
              className={`text-xs px-3 py-1.5 rounded-xl font-medium shrink-0 transition-all ${
                selectedLine === line ? 'bg-[#6366F1]/15 text-[#6366F1] font-bold' : 'text-gray-500 hover:bg-white'
              }`}
            >
              {line.split(' (')[0]}
            </button>
          ))}
        </div>

        {counts.unspecified > 0 && (
          <button
            onClick={handleMarkAllRemaining}
            className="text-xs bg-[#4ECDC4] text-white hover:bg-[#3bbdb4] px-4 py-2 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-teal-100 shrink-0"
          >
            <CheckSquare className="w-4 h-4" />
            <span>เช็คมาทั้งหมดที่เหลือ ({counts.unspecified} คน)</span>
          </button>
        )}
      </div>

      {/* Employee Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredEmployees.map((emp) => {
          const isMarked = emp.status !== 'unspecified' && editingId !== emp.id;
          
          // Determine card style based on status
          let cardBorderClass = 'border-gray-100 shadow-md shadow-indigo-50/30';
          let cardBgClass = 'bg-white';
          if (isMarked) {
            if (emp.status === 'present') {
              cardBorderClass = 'border-[#4ECDC4] border-2 shadow-md shadow-teal-50';
              cardBgClass = 'bg-white';
            } else if (emp.status === 'absent') {
              cardBorderClass = 'border-[#FF6B6B] border-2 shadow-md shadow-red-50';
              cardBgClass = 'bg-[#fff8f7]';
            } else if (emp.status === 'late') {
              cardBorderClass = 'border-amber-400 border-2 shadow-md shadow-amber-50';
              cardBgClass = 'bg-[#fffaf5]';
            } else {
              // leaves
              cardBorderClass = 'border-[#6366F1] border-2 shadow-md shadow-indigo-50';
              cardBgClass = 'bg-[#fdfafb]';
            }
          }

          return (
            <div
              key={emp.id}
              className={`rounded-[28px] p-6 transition-all duration-200 flex flex-col justify-between ${cardBgClass} ${cardBorderClass}`}
            >
              {/* Employee Info Header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-13 h-13 rounded-2xl overflow-hidden shrink-0 border border-indigo-100 bg-[#F8FAFF] shadow-sm">
                    <img
                      src={emp.avatar}
                      alt={emp.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-gray-800 leading-snug flex items-center gap-1.5">
                      <span>{emp.name}</span>
                      {emp.isSupervisor && (
                        <span className="text-[10px] bg-[#6366F1] text-white px-2 py-0.5 rounded-full font-bold shadow-2xs">หัวหน้า</span>
                      )}
                    </h4>
                    <p className="font-mono-data text-xs text-gray-500 font-semibold tracking-wide">
                      ID: {emp.id}
                    </p>
                    <p className="text-xs text-[#6366F1] font-medium truncate max-w-[180px]">
                      {emp.line.split(' (')[0]}
                    </p>
                  </div>
                </div>

                {/* Status indicator on top right */}
                <div className="shrink-0 flex flex-col items-end gap-1">
                  {isMarked ? (
                    getStatusBadge(emp.status)
                  ) : (
                    <span className="w-3.5 h-3.5 rounded-full bg-gray-200 inline-block" title="ยังไม่ระบุสถานะ"></span>
                  )}
                  {emp.markedAt && isMarked && (
                    <span className="text-[11px] font-mono-data text-gray-400">
                      เวลา {emp.markedAt} น.
                    </span>
                  )}
                </div>
              </div>

              {emp.note && isMarked && (
                <div className="mb-4 px-3.5 py-2 bg-[#F8FAFF] rounded-xl border border-gray-100 text-xs text-gray-600 italic">
                  หมายเหตุ: {emp.note}
                </div>
              )}

              {/* Action Buttons area */}
              {!isMarked ? (
                <div className="space-y-2.5 mt-auto pt-3 border-t border-gray-100">
                  {/* Top Row: มา / ขาด */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => handleQuickMarkPresent(emp.id)}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl border border-[#4ECDC4]/50 bg-[#4ECDC4]/10 hover:bg-[#4ECDC4] hover:text-white text-[#0D9488] font-bold text-sm active:scale-95 transition-all shadow-2xs"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>มา</span>
                    </button>
                    <button
                      onClick={() => handleMarkStatus(emp.id, 'absent')}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl border border-[#FF6B6B]/50 bg-[#FF6B6B]/10 hover:bg-[#FF6B6B] hover:text-white text-[#FF6B6B] font-bold text-sm active:scale-95 transition-all shadow-2xs"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>ขาด</span>
                    </button>
                  </div>

                  {/* Middle Row: ลาป่วย / ลากิจ / ลาพักร้อน */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handleMarkStatus(emp.id, 'sick_leave')}
                      className="py-2 px-2 rounded-xl border border-gray-100 bg-[#F8FAFF] hover:bg-[#6366F1]/15 hover:border-[#6366F1]/40 text-[#6366F1] text-xs font-bold active:scale-95 transition-all text-center"
                    >
                      ลาป่วย
                    </button>
                    <button
                      onClick={() => handleMarkStatus(emp.id, 'personal_leave')}
                      className="py-2 px-2 rounded-xl border border-gray-100 bg-[#F8FAFF] hover:bg-[#FFE66D]/40 hover:border-amber-400 text-amber-700 text-xs font-bold active:scale-95 transition-all text-center"
                    >
                      ลากิจ
                    </button>
                    <button
                      onClick={() => handleMarkStatus(emp.id, 'annual_leave')}
                      className="py-2 px-2 rounded-xl border border-gray-100 bg-[#F8FAFF] hover:bg-purple-100 hover:border-purple-300 text-purple-700 text-xs font-bold active:scale-95 transition-all text-center"
                    >
                      ลาพักร้อน
                    </button>
                  </div>

                  {/* Bottom Row: สาย */}
                  <div>
                    <button
                      onClick={() => handleMarkStatus(emp.id, 'late')}
                      className="w-full py-2 px-3 rounded-xl border border-gray-100 bg-[#F8FAFF] hover:bg-orange-100 hover:border-orange-300 text-orange-700 text-xs font-bold active:scale-95 transition-all text-center"
                    >
                      สาย
                    </button>
                  </div>
                </div>
              ) : (
                /* Marked Card Edit button */
                <div className="mt-auto pt-3 flex justify-end items-center border-t border-gray-100">
                  <button
                    onClick={() => setEditingId(emp.id)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs text-gray-400 hover:text-[#6366F1] hover:bg-[#F8FAFF] font-bold transition-colors border border-transparent hover:border-indigo-100"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>แก้ไข</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="bg-white rounded-[32px] p-12 text-center border border-gray-100 shadow-xl shadow-indigo-50/40">
          <div className="w-16 h-16 bg-[#6366F1]/10 text-[#6366F1] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8" />
          </div>
          <h4 className="text-base font-bold text-gray-800">ไม่พบรายชื่อพนักงานตามเงื่อนไขค้นหา</h4>
          <p className="text-sm text-gray-400 mt-1">ลองเปลี่ยนคำค้นหา หรือเลือกตัวกรองสายการผลิตอื่น</p>
          <button
            onClick={() => { setSearchTerm(''); setActiveFilter('all'); setSelectedLine('all'); }}
            className="mt-5 px-5 py-2.5 bg-[#6366F1] text-white text-xs font-bold rounded-2xl hover:bg-[#4f46e5] shadow-lg shadow-indigo-100 transition-all"
          >
            ล้างการค้นหา
          </button>
        </div>
      )}

      {/* Load More Button */}
      {filteredEmployees.length > 0 && (
        <div className="flex justify-center pt-6">
          <button
            onClick={() => alert('แสดงรายชื่อพนักงานในกะเช้าครบถ้วนแล้ว (15 อัตรา)')}
            className="px-8 py-3 bg-white hover:bg-[#F8FAFF] text-[#6366F1] rounded-2xl font-bold text-sm transition-all border border-gray-100 shadow-lg shadow-indigo-50"
          >
            โหลดเพิ่มเติม
          </button>
        </div>
      )}
    </div>
  );
};
