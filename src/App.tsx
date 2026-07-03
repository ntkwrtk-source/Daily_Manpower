/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ActiveTab, AttendanceStatus, Employee, ProductionLine } from './types';
import { INITIAL_EMPLOYEES, INITIAL_LINE_TARGETS } from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { AttendanceMarkingView } from './components/AttendanceMarkingView';
import { DashboardView } from './components/DashboardView';
import { ShiftManagementView } from './components/ShiftManagementView';
import { SummaryReportView } from './components/SummaryReportView';
import { SettingsView } from './components/SettingsView';
import { AddEmployeeModal, BarcodeScannerModal } from './components/Modals';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('attendance');
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [targets] = useState(INITIAL_LINE_TARGETS);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBarcodeModalOpen, setIsBarcodeModalOpen] = useState(false);

  // Unspecified attendance count
  const unspecifiedCount = employees.filter(e => e.status === 'unspecified').length;

  const handleMarkAttendance = (empId: string, status: AttendanceStatus, note?: string) => {
    const nowTime = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        return {
          ...emp,
          status,
          markedAt: status !== 'unspecified' ? nowTime : undefined,
          note: note !== undefined ? note : emp.note
        };
      }
      return emp;
    }));
  };

  const handleReassignLine = (empId: string, newLine: ProductionLine) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        return { ...emp, line: newLine };
      }
      return emp;
    }));
  };

  const handleAddEmployee = (newEmp: Employee) => {
    setEmployees(prev => {
      let uniqueId = newEmp.id;
      let counter = 1;
      while (prev.some(emp => emp.id === uniqueId)) {
        const match = uniqueId.match(/^(EMP-)(\d+)$/);
        if (match) {
          const num = parseInt(match[2], 10) + counter;
          uniqueId = `${match[1]}${num.toString().padStart(3, '0')}`;
        } else {
          uniqueId = `${newEmp.id}-${counter}`;
        }
        counter++;
      }
      return [{ ...newEmp, id: uniqueId }, ...prev];
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF] text-gray-800 flex flex-col md:flex-row font-sans selection:bg-[#6366F1] selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        unspecifiedCount={unspecifiedCount}
      />

      {/* Main Content Area */}
      <main className="flex-grow md:ml-64 p-4 sm:p-6 max-w-[1440px] mx-auto w-full min-h-screen flex flex-col">
        <TopHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          unspecifiedCount={unspecifiedCount}
        />

        {/* Tab Switcher Content */}
        <div className="flex-grow">
          {activeTab === 'attendance' && (
            <AttendanceMarkingView
              employees={employees}
              onMarkAttendance={handleMarkAttendance}
              onOpenBarcodeModal={() => setIsBarcodeModalOpen(true)}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardView
              employees={employees}
              targets={targets}
              setActiveTab={setActiveTab}
              onReallocateManpower={() => setActiveTab('shifts')}
            />
          )}

          {activeTab === 'shifts' && (
            <ShiftManagementView
              employees={employees}
              targets={targets}
              onReassignLine={handleReassignLine}
            />
          )}

          {activeTab === 'reports' && (
            <SummaryReportView
              employees={employees}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView />
          )}
        </div>
      </main>

      {/* Interactive Modals */}
      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddEmployee={handleAddEmployee}
      />

      <BarcodeScannerModal
        isOpen={isBarcodeModalOpen}
        onClose={() => setIsBarcodeModalOpen(false)}
        employees={employees}
        onScanSuccess={(empId) => handleMarkAttendance(empId, 'present')}
      />
    </div>
  );
}
