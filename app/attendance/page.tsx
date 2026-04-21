"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function AttendancePage() {
  const [studentName, setStudentName] = useState('');
  const [attendanceList, setAttendanceList] = useState<any[]>([]);

  // Ирцийн жагсаалтыг харуулах
  useEffect(() => {
    fetchAttendance();
  }, []);

  async function fetchAttendance() {
    const { data } = await supabase.from('attendance').select('*').order('created_at', { ascending: false });
    if (data) setAttendanceList(data);
  }

  const handleAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('attendance').insert([{ student_name: studentName }]);
    if (error) alert("Алдаа гарлаа!");
    else {
      alert("Ирц амжилттай бүртгэгдлээ!");
      setStudentName('');
      fetchAttendance();
    }
  };

  return (
    <div style={{ backgroundColor: "#050b16", minHeight: "100vh", color: "white", padding: '40px' }}>
      <Link href="/" style={{ color: '#d4af37', textDecoration: 'none' }}>← БУЦАХ</Link>
      
      <div style={{ maxWidth: '600px', margin: '40px auto', border: '1px solid #d4af37', padding: '40px', background: 'rgba(212,175,55,0.02)' }}>
        <h1 style={{ color: '#d4af37', textAlign: 'center', marginBottom: '30px' }}>ADMISSIONS & ATTENDANCE</h1>
        
        <form onSubmit={handleAttendance} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <label style={{ fontSize: '14px', letterSpacing: '1px' }}>СУРАГЧИЙН НЭР:</label>
          <input 
            type="text" 
            required 
            value={studentName} 
            onChange={(e) => setStudentName(e.target.value)}
            style={{ padding: '15px', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid #d4af37', color: 'white', outline: 'none' }}
          />
          <button type="submit" style={{ backgroundColor: '#d4af37', color: '#050b16', padding: '15px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
            ИРЦ БҮРТГҮҮЛЭХ
          </button>
        </form>

        <div style={{ marginTop: '50px' }}>
          <h3 style={{ borderBottom: '1px solid #d4af37', paddingBottom: '10px' }}>СҮҮЛИЙН БҮРТГЭЛҮҮД:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {attendanceList.map((item) => (
              <li key={item.id} style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
                <span>{item.student_name}</span>
                <span style={{ opacity: 0.5, fontSize: '12px' }}>{new Date(item.created_at).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}