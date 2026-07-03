import React, { useState } from 'react';
import { Employee, LineTarget, ProductionLine } from '../types';
import { Users, Shuffle, CheckCircle, AlertCircle, ArrowRightLeft, ShieldAlert } from 'lucide-react';

interface ShiftManagementViewProps {
  employees: Employee[];
  targets: LineTarget[];
  onReassignLine: (empId: string, newLine: ProductionLine) => void;
}

export const ShiftManagementView: React.FC<ShiftManagementViewProps> = ({
  employees,
  targets,
  onReassignLine
}) => {
  const [selectedShift, setSelectedShift] = useState<string>('กะเช้า (08:00 - 17:00)');
  const [draggedEmpId, setDraggedEmpId] = useState<string | null>(null);
  const [reassignModalEmp, setReassignModalEmp] = useState<Employee | null>(null);
  const [targetLineSelected, setTargetLineSelected] = useState<ProductionLine>('Line B (Packaging)');

  const lines: ProductionLine[] = [
    'Line A (Assembly)',
    'Line B (Packaging)',
    'Line C (Quality Control)',
    'Warehouse (Logistics)',
    'แผนกซ่อมบำรุง (Maintenance)'
  ];

  const handleDragStart = (id: string) => {
    setDraggedEmpId(id);
  };

  const handleDrop = (line: ProductionLine) => {
    if (!draggedEmpId) return;
    onReassignLine(draggedEmpId, line);
    setDraggedEmpId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner explaining drag-and-drop or quick assignment */}
      <div className="bg-[#4ECDC4]/15 border border-[#4ECDC4]/40 rounded-[32px] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-teal-50/50">
        <div>
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#4ECDC4] text-white shadow-md shadow-teal-200">
              <Shuffle className="w-5 h-5" />
            </div>
            <span>การจัดกะงานและจัดสรรกำลังพลระหว่างสายการผลิต (Manpower Balancing)</span>
          </h3>
          <p className="text-xs text-gray-600 mt-1.5">
            คุณสามารถคลิกปุ่ม &quot;ย้ายสายงาน&quot; หรือลากการ์ดพนักงานไปยังไลน์ผลิตอื่นเพื่อทดแทนอัตรากำลังพลที่ขาดหาย
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['กะเช้า (08:00 - 17:00)', 'กะบ่าย (16:00 - 01:00)', 'กะดึก (00:00 - 09:00)'].map(shift => (
            <button
              key={shift}
              onClick={() => setSelectedShift(shift)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                selectedShift === shift
                  ? 'bg-[#6366F1] text-white shadow-md shadow-indigo-100'
                  : 'bg-white text-gray-500 border border-gray-100 hover:bg-[#F8FAFF]'
              }`}
            >
              {shift.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Critical Shortage Alert Banner */}
      <div className="bg-[#FF6B6B]/15 border border-[#FF6B6B]/40 rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-[#FF6B6B] shrink-0" />
          <span className="text-sm font-bold text-gray-800">
            คำแนะนำระบบ: Line B (Packaging) ขาดพนักงานบรรจุหีบห่อ 3 อัตรา แนะนำโอนย้ายพนักงานลอยตัวจาก Warehouse หรือ Line A ทดแทน
          </span>
        </div>
      </div>

      {/* Grid of Production Lines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {lines.map(line => {
          const lineEmployees = employees.filter(e => e.line === line);
          const targetObj = targets.find(t => t.name === line);
          const currentCount = lineEmployees.length;
          const targetCount = targetObj ? targetObj.target : 10;
          const isDeficit = currentCount < (targetObj ? Math.round(targetObj.target * 0.85) : 5);

          return (
            <div
              key={line}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(line)}
              className={`bg-white rounded-[32px] border-2 p-6 transition-all shadow-xl shadow-indigo-50/40 flex flex-col justify-between ${
                isDeficit ? 'border-[#FF6B6B] bg-[#fff8f7]/30' : 'border-gray-100'
              }`}
            >
              <div>
                <div className="flex justify-between items-start border-b border-gray-100 pb-4 mb-4">
                  <div>
                    <h4 className="font-bold text-base text-gray-800 flex items-center gap-2">
                      <span>{line}</span>
                      {isDeficit && (
                        <span className="bg-[#FF6B6B] text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-2xs">
                          ขาดกำลังพล
                        </span>
                      )}
                    </h4>
                    <span className="text-xs text-gray-400 font-medium">เป้าหมายความพร้อม: {targetCount} อัตรา</span>
                  </div>

                  <div className="text-right">
                    <span className={`text-2xl font-bold font-mono-data ${isDeficit ? 'text-[#FF6B6B]' : 'text-[#6366F1]'}`}>
                      {currentCount} <span className="text-xs font-sans text-gray-400">คน</span>
                    </span>
                  </div>
                </div>

                {/* Employee Cards inside this Line */}
                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {lineEmployees.map(emp => (
                    <div
                      key={emp.id}
                      draggable
                      onDragStart={() => handleDragStart(emp.id)}
                      className="bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3.5 flex items-center justify-between hover:border-[#6366F1] hover:shadow-md transition-all group cursor-move"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-10 h-10 rounded-xl object-cover border border-indigo-100 shadow-2xs"
                        />
                        <div>
                          <div className="font-bold text-xs text-gray-800">{emp.name}</div>
                          <div className="text-[11px] text-gray-400 font-mono-data">{emp.id} | {emp.position}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className={`w-3 h-3 rounded-full ${
                          emp.status === 'present' ? 'bg-[#4ECDC4]' : emp.status === 'absent' ? 'bg-[#FF6B6B]' : 'bg-gray-300'
                        }`} title={`สถานะ: ${emp.status}`}></span>

                        <button
                          onClick={() => {
                            setReassignModalEmp(emp);
                            setTargetLineSelected(line === 'Line B (Packaging)' ? 'Line A (Assembly)' : 'Line B (Packaging)');
                          }}
                          className="text-xs px-3 py-1.5 bg-white border border-gray-100 hover:bg-[#6366F1] hover:text-white rounded-xl text-[#6366F1] font-bold transition-all flex items-center gap-1 shadow-2xs"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          <span>ย้ายสาย</span>
                        </button>
                      </div>
                    </div>
                  ))}

                  {lineEmployees.length === 0 && (
                    <div className="py-10 text-center text-xs text-gray-400 italic border border-dashed border-gray-200 rounded-2xl">
                      ยังไม่มีพนักงานในสายนี้ ลากพนักงานมาวางที่นี่
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Reassigning Employee Line */}
      {reassignModalEmp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-[32px] shadow-2xl border border-gray-100 max-w-md w-full p-6 space-y-5">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1]">
                <ArrowRightLeft className="w-5 h-5" />
              </div>
              <span>โอนย้ายสายการผลิตปฏิบัติงาน</span>
            </h3>

            <div className="bg-[#F8FAFF] p-4 rounded-2xl border border-gray-100">
              <div className="font-bold text-sm text-gray-800">{reassignModalEmp.name}</div>
              <div className="text-xs text-gray-400 font-mono-data mt-0.5">ID: {reassignModalEmp.id}</div>
              <div className="text-xs text-gray-500 mt-2">สายงานปัจจุบัน: <span className="font-bold text-[#6366F1]">{reassignModalEmp.line}</span></div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">เลือกสายการผลิตเป้าหมาย:</label>
              <select
                value={targetLineSelected}
                onChange={(e) => setTargetLineSelected(e.target.value as ProductionLine)}
                className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm text-gray-800 font-medium focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
              >
                {lines.map(line => (
                  <option key={line} value={line}>{line}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={() => setReassignModalEmp(null)}
                className="px-5 py-2.5 text-xs font-bold text-gray-500 bg-[#F8FAFF] hover:bg-gray-200 rounded-2xl transition-all"
              >
                ยกเลิก
              </button>
              <button
                onClick={() => {
                  onReassignLine(reassignModalEmp.id, targetLineSelected);
                  setReassignModalEmp(null);
                }}
                className="px-5 py-2.5 text-xs font-bold text-white bg-[#6366F1] hover:bg-[#4f46e5] rounded-2xl shadow-lg shadow-indigo-100 transition-all"
              >
                ยืนยันการย้ายสาย
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
