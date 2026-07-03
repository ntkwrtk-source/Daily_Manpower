import React, { useState } from 'react';
import { Settings, Clock, Bell, ShieldCheck, Save, CheckCircle2 } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [morningShift, setMorningShift] = useState('08:00 - 17:00');
  const [lateThresholdMinutes, setLateThresholdMinutes] = useState('15');
  const [autoAlertEnabled, setAutoAlertEnabled] = useState(true);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-200">
      <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-xl shadow-indigo-50/40 space-y-6">
        <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2.5 border-b border-gray-100 pb-5">
          <div className="p-2 rounded-xl bg-[#6366F1]/10 text-[#6366F1]">
            <Settings className="w-5 h-5" />
          </div>
          <span>ตั้งค่าระบบจัดการกำลังพล (System Configuration)</span>
        </h3>

        {/* Section 1: Shift timing */}
        <div className="space-y-4">
          <h4 className="font-bold text-sm text-[#6366F1] flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>กำหนดเวลาเข้า-ออกงานและเกณฑ์การมาสาย</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">เวลาเข้าปฏิบัติงานกะเช้า:</label>
              <input
                type="text"
                value={morningShift}
                onChange={(e) => setMorningShift(e.target.value)}
                className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm text-gray-800 font-mono-data focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">ระยะเวลาอนุโลมก่อนนับว่าสาย (นาที):</label>
              <input
                type="number"
                value={lateThresholdMinutes}
                onChange={(e) => setLateThresholdMinutes(e.target.value)}
                className="w-full bg-[#F8FAFF] border border-gray-100 rounded-2xl p-3 text-sm text-gray-800 font-mono-data focus:ring-2 focus:ring-[#6366F1] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Notifications */}
        <div className="space-y-4 pt-5 border-t border-gray-100">
          <h4 className="font-bold text-sm text-[#6366F1] flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span>การแจ้งเตือนและการเตือนภัยกำลังพลวิกฤต (Critical Alerts)</span>
          </h4>
          <div className="flex items-center justify-between bg-[#F8FAFF] p-4 rounded-2xl border border-gray-100">
            <div>
              <div className="font-bold text-sm text-gray-800">เปิดการแจ้งเตือนอัตโนมัติเมื่อสายการผลิตมีกำลังพลต่ำกว่าเกณฑ์ขั้นต่ำ (85%)</div>
              <div className="text-xs text-gray-400 mt-0.5">ระบบจะส่งการแจ้งเตือนทันทีเมื่อพนักงานขาดหรือลาเกินกำหนด</div>
            </div>
            <input
              type="checkbox"
              checked={autoAlertEnabled}
              onChange={(e) => setAutoAlertEnabled(e.target.checked)}
              className="w-5 h-5 accent-[#6366F1] rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Section 3: Hardware integration */}
        <div className="space-y-4 pt-5 border-t border-gray-100">
          <h4 className="font-bold text-sm text-[#6366F1] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>การเชื่อมต่ออุปกรณ์สแกนบาร์โค้ด / เครื่องอ่านบัตรพนักงาน RFID</span>
          </h4>
          <div className="p-4 bg-[#4ECDC4]/15 border border-[#4ECDC4]/40 rounded-2xl text-xs text-[#0D9488] font-bold flex items-center justify-between shadow-2xs">
            <span>สถานะการเชื่อมต่อเครื่องอ่านบาร์โค้ดหน้าจุดตรวจ: พร้อมทำงาน (Active USB Keyboard Emulation)</span>
            <span className="font-mono-data bg-white px-2.5 py-1 rounded-full shadow-2xs">PORT: COM3</span>
          </div>
        </div>

        <div className="pt-5 border-t border-gray-100 flex items-center justify-end gap-3">
          {saved && (
            <span className="text-xs text-[#0D9488] font-bold flex items-center gap-1.5 bg-[#4ECDC4]/15 px-3 py-1.5 rounded-full animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" /> บันทึกการตั้งค่าเรียบร้อย
            </span>
          )}
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-[#6366F1] hover:bg-[#4f46e5] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-indigo-100 transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>บันทึกการตั้งค่า</span>
          </button>
        </div>
      </div>
    </div>
  );
};
