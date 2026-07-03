import React from 'react';
import { Employee, LineTarget, ActiveTab } from '../types';
import { 
  CheckCircle, 
  Users, 
  UserCheck, 
  UserX, 
  Palmtree, 
  AlertTriangle, 
  BarChart3, 
  AlertCircle, 
  ArrowRight, 
  Shuffle 
} from 'lucide-react';

interface DashboardViewProps {
  employees: Employee[];
  targets: LineTarget[];
  setActiveTab: (tab: ActiveTab) => void;
  onReallocateManpower: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  employees,
  targets,
  setActiveTab,
  onReallocateManpower
}) => {
  // Calculate stats dynamically or show screenshot benchmark values (we combine both for high scale realism)
  const presentCount = employees.filter(e => e.status === 'present').length;
  const absentCount = employees.filter(e => e.status === 'absent').length;
  const leaveCount = employees.filter(e => ['sick_leave', 'personal_leave', 'annual_leave'].includes(e.status)).length;
  
  // Scale factor to simulate factory shift benchmark (total 385 people as shown in user screenshot)
  const totalPresent = 345 + (presentCount > 0 ? presentCount - 5 : 0);
  const totalAbsent = 12 + absentCount;
  const totalLeave = 28 + leaveCount;
  const totalPeople = totalPresent + totalAbsent + totalLeave;

  // Calculate readiness score
  const readinessScore = Math.round((totalPresent / totalPeople) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Readiness Banner - Vibrant Palette aesthetic */}
      <div className="bg-[#4ECDC4]/15 border border-[#4ECDC4]/40 rounded-[32px] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg shadow-teal-50/50 relative overflow-hidden">
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-[#4ECDC4] flex items-center justify-center text-white shadow-lg shadow-teal-200 shrink-0">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 leading-snug">
              พร้อมเดินสายการผลิต (Ready for Production)
            </h3>
            <p className="text-sm text-gray-600 mt-0.5">
              กำลังพลภาพรวมอยู่ในเกณฑ์ที่กำหนด สามารถเริ่มกระบวนการผลิตได้ตามแผน
            </p>
          </div>
        </div>
        <div className="sm:text-right w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-[#4ECDC4]/30 relative z-10">
          <div className="text-3xl sm:text-4xl font-bold text-[#0D9488] leading-none font-mono-data">
            {readinessScore}%
          </div>
          <div className="text-[11px] font-bold text-[#0D9488] uppercase tracking-wider mt-1">
            Readiness Score
          </div>
        </div>
      </div>

      {/* Bento Grid Layout - 12 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (4 col): Shift Stats & Critical Alerts */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Shift Statistics Box */}
          <div className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-xl shadow-indigo-50/40">
            <h3 className="text-base font-bold text-gray-800 mb-5 flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1]">
                <Users className="w-5 h-5" />
              </div>
              <span>สถิติการเข้างานวันนี้ (Shift Stats)</span>
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-gray-100 pb-3.5">
                <div>
                  <span className="text-xs text-gray-400 block font-medium">มาปฏิบัติงาน (Present)</span>
                  <span className="text-2xl font-bold text-[#6366F1] font-mono-data">
                    {totalPresent} <span className="text-xs font-normal font-sans text-gray-400">คน</span>
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1]">
                  <UserCheck className="w-5 h-5" />
                </div>
              </div>

              <div className="flex justify-between items-end border-b border-gray-100 pb-3.5">
                <div>
                  <span className="text-xs text-gray-400 block font-medium">ขาดงาน (Absent)</span>
                  <span className="text-2xl font-bold text-[#FF6B6B] font-mono-data">
                    {totalAbsent} <span className="text-xs font-normal font-sans text-gray-400">คน</span>
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-[#FF6B6B]/10 flex items-center justify-center text-[#FF6B6B]">
                  <UserX className="w-5 h-5" />
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <span className="text-xs text-gray-400 block font-medium">ลางาน (On Leave)</span>
                  <span className="text-2xl font-bold text-amber-500 font-mono-data">
                    {totalLeave} <span className="text-xs font-normal font-sans text-gray-400">คน</span>
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-[#FFE66D]/30 flex items-center justify-center text-amber-600">
                  <Palmtree className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Critical Alerts Box */}
          <div className="bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 rounded-[32px] p-6 shadow-lg shadow-red-50/50">
            <h3 className="text-base font-bold text-[#FF6B6B] mb-4 flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#FF6B6B] text-white shadow-md shadow-red-200">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <span>การแจ้งเตือนกำลังพลวิกฤต (Critical Alerts)</span>
            </h3>

            <ul className="space-y-3 mb-5">
              <li className="bg-white rounded-2xl p-4 border-l-4 border-[#FF6B6B] shadow-sm text-sm">
                <span className="font-bold text-gray-800 block mb-1">สายการผลิต B (Line B)</span>
                <span className="text-xs text-gray-500 block leading-relaxed">
                  พนักงานบรรจุหีบห่อขาด 3 อัตรา (ต่ำกว่าเกณฑ์ขั้นต่ำ 85%)
                </span>
              </li>
              <li className="bg-white rounded-2xl p-4 border-l-4 border-amber-400 shadow-sm text-sm">
                <span className="font-bold text-gray-800 block mb-1">แผนกซ่อมบำรุง (Maintenance)</span>
                <span className="text-xs text-gray-500 block leading-relaxed">
                  ช่างเทคนิคอาวุโสลากิจ 2 คน (เฝ้าระวังความเสี่ยงเครื่องจักร)
                </span>
              </li>
            </ul>

            <button
              onClick={onReallocateManpower}
              className="w-full bg-[#FF6B6B] hover:bg-[#ff5252] hover:scale-105 active:scale-95 text-white py-3 px-4 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-red-200"
            >
              <Shuffle className="w-4 h-4" />
              <span>จัดสรรกำลังพลทดแทนด่วน (Reallocate)</span>
            </button>
          </div>
        </div>

        {/* Right Column (8 col): Target vs Actual Bar Charts */}
        <div className="lg:col-span-8 bg-white border border-gray-100 rounded-[32px] p-6 sm:p-8 shadow-xl shadow-indigo-50/40 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1]">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span>เป้าหมาย vs ปฏิบัติงานจริง (Target vs Actual)</span>
              </h3>

              <div className="flex gap-4 text-xs font-medium text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-indigo-100 rounded-md inline-block"></span>
                  <span>เป้าหมาย (Target)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#6366F1] rounded-md inline-block"></span>
                  <span>ปฏิบัติงานจริง (Actual)</span>
                </span>
              </div>
            </div>

            {/* CSS Bar Charts - Exact replica from Screenshot 2 HTML structure */}
            <div className="space-y-6 pt-2">
              {targets.map((item) => {
                const percentage = Math.round((item.actual / item.target) * 100);
                const isWarning = percentage < item.minPercent;

                return (
                  <div key={item.id} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span className="font-bold text-gray-800 flex items-center gap-2">
                        <span>{item.name}</span>
                        {isWarning && (
                          <span title="ต่ำกว่าเกณฑ์ขั้นต่ำ" className="text-[#FF6B6B] inline-flex items-center">
                            <AlertCircle className="w-4 h-4" />
                          </span>
                        )}
                      </span>
                      <span className="font-mono-data text-sm font-bold text-gray-600">
                        {item.actual} / {item.target} ({percentage}%)
                      </span>
                    </div>

                    {/* Progress track */}
                    <div className="relative h-6 bg-[#F8FAFF] rounded-2xl overflow-hidden shadow-inner border border-gray-100">
                      {/* Target bar background */}
                      <div className="absolute top-0 left-0 h-full bg-indigo-100/70 w-full rounded-2xl"></div>
                      {/* Actual foreground bar */}
                      <div
                        className={`absolute top-0 left-0 h-full rounded-2xl transition-all duration-500 flex items-center justify-end pr-3 shadow-sm ${
                          isWarning ? 'bg-[#FF6B6B]' : 'bg-[#6366F1]'
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      >
                        <span className="text-[10px] font-mono-data text-white font-bold tracking-wider">
                          {percentage}%
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-xs text-gray-400 font-medium">
              อัปเดตข้อมูลล่าสุดเมื่อ: วันที่ 24 ตุลาคม 2566 เวลา 08:30 น.
            </span>
            <button
              onClick={() => setActiveTab('reports')}
              className="text-[#6366F1] font-bold text-sm hover:underline hover:text-[#4f46e5] transition-colors flex items-center gap-1.5 group"
            >
              <span>ดูรายละเอียดแบบเต็ม (View Full Report)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
