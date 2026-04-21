"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase'; // Замаа зөв эсэхийг шалгаарай

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);

  // Хуудас ачаалагдах үед Supabase-ээс өгөгдөл татах
  useEffect(() => {
    async function fetchMembers() {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setMembers(data);
      if (error) console.error("Алдаа:", error.message);
    }
    fetchMembers();
  }, []);

  return (
    <div style={{ backgroundColor: "#050b16", minHeight: "100vh", color: "white", padding: '40px', fontFamily: 'serif' }}>
      {/* Буцах товч */}
      <Link href="/" style={{ color: '#d4af37', textDecoration: 'none', border: '1px solid #d4af37', padding: '8px 20px' }}>
        ← БУЦАХ
      </Link>

      <h1 style={{ textAlign: 'center', color: '#d4af37', fontSize: '3rem', margin: '40px 0' }}>
        CLUB MEMBERS
      </h1>

      {/* Гишүүдийн жагсаалт - Grid хэлбэрээр */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '20px', 
        maxWidth: '1100px', 
        margin: '0 auto' 
      }}>
        {members.map((member) => (
          <div key={member.id} style={{ 
            border: '1px solid rgba(212, 175, 55, 0.4)', 
            padding: '20px', 
            background: 'rgba(212, 175, 55, 0.05)',
            borderRadius: '4px'
          }}>
            <div style={{ color: '#d4af37', fontSize: '12px', fontWeight: 'bold', marginBottom: '10px', textTransform: 'uppercase' }}>
              {member.club_name}
            </div>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '20px' }}>
              {member.first_name} {member.last_name}
            </h2>
            <p style={{ fontSize: '14px', opacity: 0.8, margin: '5px 0' }}>
              <strong>Чадвар:</strong> {member.skills}
            </p>
            <p style={{ fontSize: '13px', opacity: 0.6 }}>
              {member.reason}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}