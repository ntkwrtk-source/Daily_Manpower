import React, { useState } from 'react';
import { Employee } from '../types';
import { Download, Printer, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';

interface SummaryReportViewProps {
  employees: Employee[];
}

export const SummaryReportView: React.FC<SummaryReportViewProps> = ({ employees }) => {
  const [filterLine, setFilterLine] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filtered = employees.filter(emp => {
    if (filterLine !== 'all' && emp.line !== filterLine) return false;
    if (filterStatus !== 'all' && emp.status !== filterStatus) return false;
    return true;
  });

  const handleExportCSV = () => {
    const headers = "รหัสพนักงาน,ชื่อ-นามสกุล,สายการผลิต,กะงาน,ตำแหน่ง,สถานะการเข้างาน,เวลาลงบันทึก,หมายเหตุ\n";
    const rows = filtered.map(e => {
      const statusTh = e.status === 'present' ? 'มาปฏิบัติงาน' :
                       e.status === 'absent' ? 'ขาดงาน' :
                       e.status === 'late' ? 'เข้าสาย' :
                       e.status === 'sick_leave' ? 'ลาป่วย' :
                       e.status === 'personal_leave' ? 'ลากิจ' :
                       e.status === 'annual_leave' ? 'ลาพักร้อน' : 'ยังไม่ระบุ';
      return `"${e.id}","${e.name}","${e.line}","${e.shift}","${e.position}","${statusTh}","${e.markedAt || '-'}","${e.note || '-'}"`;
    }).join("\n");
    
    const blob = new Blob(["\uFEFF" + headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `รายงานลงเวลาปฏิบัติงาน_24-10-2566.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Controls Bar */}
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-xl shadow-indigo-50/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="font-bold text-base text-gray-800 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1]">
              <FileText className="w-5 h-5" />
            </div>
            <span>ตารางสรุปการเข้าปฏิบัติงานประจำวัน (Daily Manpower Log)</span>
          </h3>
          <p className="text-xs text-gray-400 mt-1">ประจำวันที่ 24 ตุลาคม 2566 | รวมทั้งหมด {employees.length} อัตรา</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F8FAFF] hover:bg-gray-100 text-gray-700 border border-gray-100 text-xs font-bold transition-all shadow-2xs"
          >
            <Printer className="w-4 h-4" />
            <span>พิมพ์รายงาน</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#6366F1] hover:bg-[#4f46e5] text-white text-xs font-bold transition-all shadow-lg shadow-indigo-100"
          >
            <Download className="w-4 h-4" />
            <span>ดาวน์โหลด CSV / Excel</span>
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="bg-white p-5 rounded-[28px] border border-gray-100 shadow-md shadow-indigo-50/20 flex flex-wrap gap-5 items-center">
        <div className="flex items-center gap-2.5">
          <label className="text-xs font-bold text-gray-700">สายการผลิต:</label>
          <select
            value={filterLine}
            onChange={(e) => setFilterLine(e.target.value)}
            className="bg-[#F8FAFF] border border-gray-100 rounded-xl text-xs p-2 font-bold text-gray-800 focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
          >
            <option value="all">ทั้งหมด</option>
            <option value="Line A (Assembly)">Line A (Assembly)</option>
            <option value="Line B (Packaging)">Line B (Packaging)</option>
            <option value="Line C (Quality Control)">Line C (Quality Control)</option>
            <option value="Warehouse (Logistics)">Warehouse (Logistics)</option>
            <option value="แผนกซ่อมบำรุง (Maintenance)">แผนกซ่อมบำรุง (Maintenance)</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <label className="text-xs font-bold text-gray-700">สถานะ:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[#F8FAFF] border border-gray-100 rounded-xl text-xs p-2 font-bold text-gray-800 focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
          >
            <option value="all">ทั้งหมด</option>
            <option value="present">มาปฏิบัติงาน</option>
            <option value="absent">ขาดงาน</option>
            <option value="late">เข้าสาย</option>
            <option value="sick_leave">ลาป่วย</option>
            <option value="personal_leave">ลากิจ</option>
            <option value="annual_leave">ลาพักร้อน</option>
            <option value="unspecified">ยังไม่ระบุ</option>
          </select>
        </div>
      </div>

      {/* Table view */}
      <div className="bg-white rounded-[32px] border border-gray-100 overflow-hidden shadow-xl shadow-indigo-50/40">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFF] border-b border-gray-100 text-xs font-bold text-gray-600">
                <th className="py-4 px-5">รหัสพนักงาน</th>
                <th className="py-4 px-5">ชื่อ-นามสกุล</th>
                <th className="py-4 px-5">ตำแหน่ง / สายการผลิต</th>
                <th className="py-4 px-5">กะงาน</th>
                <th className="py-4 px-5 text-center">สถานะ</th>
                <th className="py-4 px-5">เวลาบันทึก</th>
                <th className="py-4 px-5">หมายเหตุ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {filtered.map(emp => (
                <tr key={emp.id} className="hover:bg-[#F8FAFF]/60 transition-colors">
                  <td className="py-3.5 px-5 font-mono-data font-bold text-gray-800">{emp.id}</td>
                  <td className="py-3.5 px-5 font-bold text-gray-800 flex items-center gap-3">
                    <img src={emp.avatar} alt="" className="w-8 h-8 rounded-xl object-cover shadow-2xs" />
                    <span>{emp.name}</span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-[#6366F1]">{emp.line.split(' (')[0]}</div>
                    <div className="text-[11px] text-gray-400 font-medium">{emp.position}</div>
                  </td>
                  <td className="py-3.5 px-5 text-gray-600 font-medium">{emp.shift.split(' ')[0]}</td>
                  <td className="py-3.5 px-5 text-center">
                    {emp.status === 'present' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#4ECDC4]/15 text-[#0D9488] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> มาแล้ว
                      </span>
                    ) : emp.status === 'absent' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FF6B6B]/15 text-[#FF6B6B] font-bold">
                        <XCircle className="w-3.5 h-3.5" /> ขาดงาน
                      </span>
                    ) : emp.status === 'late' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold">
                        <Clock className="w-3.5 h-3.5" /> สาย
                      </span>
                    ) : emp.status !== 'unspecified' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-bold">
                        ลางาน
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-3.5 px-5 font-mono-data text-gray-600">{emp.markedAt ? `${emp.markedAt} น.` : '-'}</td>
                  <td className="py-3.5 px-5 text-gray-400 italic">{emp.note || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
