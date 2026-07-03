import React from 'react';
import { ActiveTab } from '../types';
import { Calendar, Bell, Menu, Plus } from 'lucide-react';

interface TopHeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAddModal: () => void;
  unspecifiedCount: number;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAddModal,
  unspecifiedCount
}) => {
  const [showMobileMenu, setShowMobileMenu] = React.useState(false);

  const getTitleInfo = () => {
    switch (activeTab) {
      case 'dashboard':
        return {
          title: 'Production Line Monitor',
          subtitle: 'รายงานสรุปภาพรวมกำลังพล (Manpower Summary View)'
        };
      case 'attendance':
        return {
          title: 'การลงเวลา (Attendance Marking)',
          subtitle: 'ประจำวันที่ 24 ตุลาคม 2566 | กะเช้า (08:00 - 17:00)'
        };
      case 'shifts':
        return {
          title: 'การจัดกะงานและสายการผลิต (Shift & Line Assignment)',
          subtitle: 'บริหารจัดการและจัดสรรกำลังพลประจำวัน'
        };
      case 'reports':
        return {
          title: 'รายงานสรุปการเข้าปฏิบัติงาน (Manpower Analytics)',
          subtitle: 'สรุปสถิติเวลาเข้า-ออก และอัตราการมาทำงานของพนักงาน'
        };
      case 'settings':
        return {
          title: 'ตั้งค่าระบบ (System Settings)',
          subtitle: 'กำหนดเวลาเข้างาน เกณฑ์การแจ้งเตือน และเชื่อมต่อเครื่องสแกน'
        };
    }
  };

  const { title, subtitle } = getTitleInfo();

  return (
    <>
      {/* Mobile TopNav */}
      <div className="md:hidden sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm w-full">
        <div className="flex justify-between items-center w-full px-4 h-16">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="p-2 text-[#6366F1] hover:bg-[#F8FAFF] rounded-2xl transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-bold text-base text-[#6366F1] truncate max-w-[180px]">
              {title}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenAddModal}
              className="bg-[#4ECDC4] text-white p-2 rounded-2xl shadow-lg shadow-teal-100 active:scale-95 transition-all"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </button>
            <div className="w-9 h-9 rounded-2xl bg-[#F8FAFF] overflow-hidden border border-indigo-100 shadow-sm">
              <img
                alt="ผู้ใช้งาน"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
              />
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {showMobileMenu && (
          <div className="bg-white border-b border-gray-100 p-4 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
            {[
              { id: 'dashboard', label: 'แผงควบคุม (Dashboard)' },
              { id: 'attendance', label: `การลงเวลา (${unspecifiedCount} ยังไม่ระบุ)` },
              { id: 'shifts', label: 'การจัดกะงาน' },
              { id: 'reports', label: 'รายงานสรุป' },
              { id: 'settings', label: 'ตั้งค่า' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as ActiveTab);
                  setShowMobileMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? 'bg-[#6366F1] text-white font-bold shadow-md shadow-indigo-100'
                    : 'text-gray-500 hover:bg-[#F8FAFF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Header */}
      <header className="hidden md:flex justify-between items-center w-full mb-8 border-b border-gray-100 pb-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">{title}</h2>
          <p className="text-sm text-gray-400 font-medium mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center gap-3.5">
          <button 
            title="เปลี่ยนวันที่ปฏิบัติงาน"
            onClick={() => alert('วันที่ปัจจุบัน: 24 ตุลาคม 2566\nกะเช้า 08:00 - 17:00')}
            className="text-gray-500 hover:bg-[#F8FAFF] hover:text-[#6366F1] p-2.5 rounded-2xl transition-all duration-200 flex items-center gap-2 px-3.5 border border-gray-100 hover:border-indigo-100 shadow-2xs"
          >
            <Calendar className="w-4 h-4 text-[#6366F1]" />
            <span className="text-xs font-mono-data font-semibold text-gray-700">24 ต.ค. 2566</span>
          </button>
          
          <button 
            title="แจ้งเตือนระบบ"
            onClick={() => alert('การแจ้งเตือนวิกฤต:\n1. สายการผลิต B ขาดพนักงาน 3 อัตรา\n2. แผนกซ่อมบำรุง ช่างอาวุโสลากิจ 2 คน')}
            className="text-gray-500 hover:bg-[#F8FAFF] hover:text-[#FF6B6B] p-2.5 rounded-2xl transition-all duration-200 border border-gray-100 hover:border-red-100 shadow-2xs relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF6B6B] rounded-full ring-2 ring-white"></span>
          </button>

          <div className="flex items-center gap-3 border-l border-gray-100 pl-4 ml-1">
            <div className="text-right">
              <div className="text-sm font-bold text-[#6366F1] leading-snug">ผู้ใช้งาน</div>
              <div className="text-xs text-gray-400 font-medium">หัวหน้ากะ</div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[#F8FAFF] overflow-hidden border border-indigo-100 shadow-sm">
              <img
                alt="รูปโปรไฟล์ผู้ใช้"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
