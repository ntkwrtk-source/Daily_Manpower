import React from 'react';
import { ActiveTab } from '../types';
import { 
  Factory, 
  Plus, 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  FileSpreadsheet, 
  Settings, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAddModal: () => void;
  unspecifiedCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAddModal,
  unspecifiedCount
}) => {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col p-6 z-40 bg-white border-r border-gray-100 shadow-xl shadow-indigo-50/50 select-none">
      {/* Brand Header */}
      <div className="flex items-center gap-3.5 mb-8 px-2">
        <div className="w-12 h-12 rounded-2xl bg-[#FF6B6B] flex items-center justify-center text-white shadow-lg shadow-red-200 shrink-0">
          <Factory className="w-6 h-6 stroke-[2.5]" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-[#6366F1] tracking-tight leading-tight">ฝ่ายผลิต</h1>
          <p className="text-xs text-gray-400 font-medium mt-0.5">การจัดการกำลังพล</p>
        </div>
      </div>

      {/* Primary Add Button */}
      <button 
        onClick={onOpenAddModal}
        className="mb-8 w-full bg-[#4ECDC4] hover:bg-[#3bbdb4] hover:scale-105 active:scale-95 text-white py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg shadow-teal-100 font-bold text-sm"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
        <span>เพิ่มข้อมูลใหม่</span>
      </button>

      {/* Navigation Links */}
      <ul className="flex flex-col gap-2 flex-grow">
        <li>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium transition-all duration-200 text-left ${
              activeTab === 'dashboard'
                ? 'bg-[#6366F1] text-white font-bold shadow-lg shadow-indigo-100 scale-[1.02]'
                : 'text-gray-400 hover:text-[#6366F1] hover:bg-[#F8FAFF]'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-sm">แผงควบคุม</span>
          </button>
        </li>

        <li>
          <button
            onClick={() => setActiveTab('shifts')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium transition-all duration-200 text-left ${
              activeTab === 'shifts'
                ? 'bg-[#6366F1] text-white font-bold shadow-lg shadow-indigo-100 scale-[1.02]'
                : 'text-gray-400 hover:text-[#6366F1] hover:bg-[#F8FAFF]'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-sm">การจัดกะงาน</span>
          </button>
        </li>

        <li>
          <button
            onClick={() => setActiveTab('attendance')}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl font-medium transition-all duration-200 text-left ${
              activeTab === 'attendance'
                ? 'bg-[#6366F1] text-white font-bold shadow-lg shadow-indigo-100 scale-[1.02]'
                : 'text-gray-400 hover:text-[#6366F1] hover:bg-[#F8FAFF]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <UserCheck className="w-5 h-5" />
              <span className="text-sm">การลงเวลา</span>
            </div>
            {unspecifiedCount > 0 && (
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono-data font-bold shadow-2xs ${
                activeTab === 'attendance'
                  ? 'bg-white text-[#6366F1]'
                  : 'bg-[#FF6B6B] text-white shadow-red-200'
              }`}>
                {unspecifiedCount}
              </span>
            )}
          </button>
        </li>

        <li>
          <button
            onClick={() => setActiveTab('reports')}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-medium transition-all duration-200 text-left ${
              activeTab === 'reports'
                ? 'bg-[#6366F1] text-white font-bold shadow-lg shadow-indigo-100 scale-[1.02]'
                : 'text-gray-400 hover:text-[#6366F1] hover:bg-[#F8FAFF]'
            }`}
          >
            <FileSpreadsheet className="w-5 h-5" />
            <span className="text-sm">รายงานสรุป</span>
          </button>
        </li>
      </ul>

      {/* Bottom Actions */}
      <div className="mt-auto border-t border-gray-100 pt-5">
        <ul className="flex flex-col gap-1.5">
          <li>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 text-left ${
                activeTab === 'settings'
                  ? 'bg-[#F8FAFF] text-[#6366F1] font-bold border border-indigo-100 shadow-2xs'
                  : 'text-gray-400 hover:text-[#6366F1] hover:bg-[#F8FAFF]'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>ตั้งค่า</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                if (confirm('คุณต้องการออกจากระบบหรือไม่?')) {
                  alert('จำลองการออกจากระบบเรียบร้อย');
                }
              }}
              className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm text-gray-400 hover:text-[#FF6B6B] hover:bg-rose-50 transition-all duration-200 text-left"
            >
              <LogOut className="w-5 h-5" />
              <span>ออกจากระบบ</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};
