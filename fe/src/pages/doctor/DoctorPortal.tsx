import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Doctor } from '../../types';
import DoctorLogin from './DoctorLogin';
import DoctorLayout from './DoctorLayout';
import DoctorAppointments from './DoctorAppointments';

export default function DoctorPortal() {
  const [doctor, setDoctor] = useState<Doctor | null>(() => {
    // Lưu phiên đăng nhập lâu dài (localStorage) — vẫn đọc sessionStorage cũ để tương thích
    const saved = localStorage.getItem('doctorSession') || sessionStorage.getItem('doctorSession');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (d: Doctor) => {
    localStorage.setItem('doctorSession', JSON.stringify(d));
    setDoctor(d);
  };

  const handleLogout = () => {
    localStorage.removeItem('doctorSession');
    sessionStorage.removeItem('doctorSession');
    setDoctor(null);
    // Về thẳng trang chủ sau khi đăng xuất
    window.location.href = '/';
  };


  if (!doctor) {
    return <DoctorLogin onLogin={handleLogin} />;
  }

  return (
    <DoctorLayout doctorName={doctor.name} onLogout={handleLogout}>
      <Routes>
        <Route path="appointments" element={<DoctorAppointments doctor={doctor} />} />
        <Route path="*" element={<Navigate to="appointments" replace />} />
      </Routes>
    </DoctorLayout>
  );
}
