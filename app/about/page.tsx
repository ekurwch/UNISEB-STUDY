"use client";
import React from 'react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "#050b16", minHeight: "100vh", color: "#ffffff", fontFamily: 'serif' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '25px 80px', borderBottom: '1px solid rgba(212, 175, 55, 0.15)' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px' }}>
          UNISEB <span style={{ color: '#d4af37' }}>STUDY HUB</span>
        </div>
        <div style={{ display: 'flex', gap: '30px', fontSize: '13px' }}>
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>HOME</Link>
          <Link href="/about" style={{ color: '#d4af37', textDecoration: 'none', borderBottom: '1px solid #d4af37' }}>ABOUT</Link>
          <Link href="/clubs" style={{ color: 'white', textDecoration: 'none' }}>CLUBS</Link>
        </div>
      </nav>

      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 20px' }}>
        <section style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h4 style={{ color: '#d4af37', letterSpacing: '4px', fontSize: '12px', marginBottom: '20px' }}>БИДНИЙ ТУХАЙ</h4>
          <h1 style={{ fontSize: '55px', fontWeight: '300', marginBottom: '30px' }}>Мэдлэгийн <span style={{ fontStyle: 'italic', color: '#d4af37' }}>Төв</span></h1>
          <p style={{ fontSize: '18px', opacity: 0.7, lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            "UNISEB Study Hub нь Оксфорд болон MIT-ийн сургалтын стандартыг Монголын ирээдүйн манлайлагчдад зориулан нэгтгэсэн оюуны төв юм."
          </p>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          {/* Зургийн хэсэг */}
          <div style={{ 
            height: '500px', 
            border: '1px solid #d4af37', 
            backgroundColor: 'rgba(212, 175, 55, 0.05)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <img 
              src="/about-image.jpg" 
              alt="Study Hub Students" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', // Зургийг хүрээнд нь тааруулж дүүргэнэ
                display: 'block'
              }} 
            />
          </div>

          {/* Текстэн хэсэг */}
          <div>
            <h2 style={{ fontSize: '40px', marginBottom: '25px', fontWeight: '300', color: '#d4af37' }}>Бидний Алсын Хараа</h2>
            <p style={{ fontSize: '18px', opacity: 0.8, lineHeight: '1.8', marginBottom: '20px' }}>
              Сурагч бүрт дэлхийн түвшний боловсрол эзэмших тэгш боломжийг олгож, шүүмжлэлт сэтгэлгээг практик судалгаатай хослуулдаг.
            </p>
            <p style={{ fontSize: '16px', opacity: 0.6, lineHeight: '1.6' }}>
              Манай төв нь зөвхөн хичээл заахаас гадна сурагчдын хувь хүний хөгжил, манлайлах чадвар болон багаар ажиллах чадамжийг орчин үеийн арга барилаар дэмждэг.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}