"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { supabase } from '../../lib/supabase';

export default function ClubsPage() {
  const [selectedClub, setSelectedClub] = useState<any>(null);
  const [viewMembers, setViewMembers] = useState<any>(null); // Гишүүд харах төлөв
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', age: '', skills: '', reason: ''
  });

  const myClubs = [
    { 
      id: 1, name: "Охидын клуб", image: "/girls.jpg",
      members: ["Hermione Granger", "Ginny Weasley", "Luna Lovegood", "Cho Chang", "Lavender Brown", "Pansy Parkinson"]
    },
    { 
      id: 2, name: "Хөвгүүдийн клуб", image: "/boys.jpg",
      members: ["Harry Potter", "Ron Weasley", "Neville Longbottom", "Draco Malfoy", "Cedric Diggory", "Seamus Finnigan"]
    },
    { 
      id: 3, name: "Улаан загалмай", image: "/redcross.jpg",
      members: ["Madam Pomfrey", "Arthur Weasley", "Molly Weasley", "Remus Lupin", "Nymphadora Tonks"]
    },
    { 
      id: 4, name: "Найрал дууны клуб", image: "/choir.jpg",
      members: ["Filius Flitwick", "Albus Dumbledore", "Minerva McGonagall", "Severus Snape", "Rubeus Hagrid"]
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('applications').insert([{
      club_name: selectedClub.name,
      first_name: formData.firstName,
      last_name: formData.lastName,
      age: parseInt(formData.age),
      skills: formData.skills,
      reason: formData.reason
    }]);
    if (error) alert("Алдаа: " + error.message);
    else {
      alert("Амжилттай илгээгдлээ!");
      setSelectedClub(null);
      setFormData({ firstName: '', lastName: '', age: '', skills: '', reason: '' });
    }
    setLoading(false);
  };

  return (
    <div style={{ backgroundColor: "#050b16", minHeight: "100vh", color: "white", fontFamily: "serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '25px 80px', borderBottom: '1px solid rgba(212, 175, 55, 0.2)' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>UNISEB <span style={{ color: '#d4af37' }}>STUDY HUB</span></div>
        <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>HOME</Link>
      </nav>

      <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#d4af37', fontSize: '3rem', fontWeight: '300', marginBottom: '50px' }}>SCHOOL CLUBS</h1>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
          {myClubs.map(club => (
            <div key={club.id} style={{ border: "1px solid #d4af37", background: "rgba(212,175,55,0.03)" }}>
              <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
                <img src={club.image} alt={club.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ padding: '20px' }}>
                <h2 style={{ color: "#d4af37", marginBottom: '15px' }}>{club.name}</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => setSelectedClub(club)} 
                    style={{ flex: 1, backgroundColor: "#d4af37", color: '#050b16', padding: "12px", border: "none", cursor: "pointer", fontWeight: "bold" }}
                  >
                    БҮРТГҮҮЛЭХ
                  </button>
                  <button 
                    onClick={() => setViewMembers(club)} 
                    style={{ flex: 1, backgroundColor: "transparent", color: '#d4af37', padding: "12px", border: "1px solid #d4af37", cursor: "pointer", fontWeight: "bold" }}
                  >
                    ГИШҮҮД
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- ГИШҮҮД ХАРАХ MODAL --- */}
      {viewMembers && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <h2 style={{ color: '#d4af37', textAlign: 'center', marginBottom: '20px' }}>{viewMembers.name} - Гишүүд</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {viewMembers.members.map((m: string, i: number) => (
                <li key={i} style={{ padding: '10px', borderBottom: '1px solid rgba(212,175,55,0.2)', textAlign: 'center' }}>{m}</li>
              ))}
            </ul>
            <button onClick={() => setViewMembers(null)} style={closeButtonStyle}>ХААХ</button>
          </div>
        </div>
      )}

      {/* --- БҮРТГҮҮЛЭХ MODAL --- */}
      {selectedClub && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <h2 style={{ color: '#d4af37', textAlign: 'center', marginBottom: '20px' }}>{selectedClub.name} - Бүртгэл</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input type="text" placeholder="Овог" required style={inputStyle} value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
              <input type="text" placeholder="Нэр" required style={inputStyle} value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
              <input type="number" placeholder="Нас" required style={inputStyle} value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
              <textarea placeholder="Таны хийж чаддаг зүйлс" required style={{...inputStyle, height: '60px'}} value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} />
              <textarea placeholder="Орох болсон шалтгаан" required style={{...inputStyle, height: '60px'}} value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" disabled={loading} style={submitButtonStyle}>
                  {loading ? "ИЛГЭЭЖ БАЙНА..." : "ИЛГЭЭХ"}
                </button>
                <button type="button" onClick={() => setSelectedClub(null)} style={cancelButtonStyle}>ХААХ</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Styles
const modalOverlayStyle: React.CSSProperties = { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 };
const modalContentStyle: React.CSSProperties = { backgroundColor: '#0a1b3d', padding: '40px', border: '1px solid #d4af37', width: '90%', maxWidth: '400px' };
const inputStyle = { backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.3)', padding: '12px', color: 'white', outline: 'none' };
const submitButtonStyle = { flex: 1, backgroundColor: '#d4af37', color: '#050b16', padding: '12px', border: 'none', fontWeight: 'bold' as const, cursor: 'pointer' };
const cancelButtonStyle = { flex: 1, backgroundColor: 'transparent', color: 'white', border: '1px solid white', cursor: 'pointer' };
const closeButtonStyle = { width: '100%', marginTop: '20px', backgroundColor: '#d4af37', color: '#050b16', padding: '10px', border: 'none', fontWeight: 'bold' as const, cursor: 'pointer' };