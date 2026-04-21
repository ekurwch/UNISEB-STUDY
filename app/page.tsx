"use client";
import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{ backgroundColor: "#050b16", minHeight: "100vh" }}>
      {/* Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '25px 80px', borderBottom: '1px solid rgba(212, 175, 55, 0.15)' }}>
        <div style={{ fontSize: '22px', fontWeight: 'bold', letterSpacing: '2px' }}>
          UNISEB <span style={{ color: '#d4af37' }}>STUDY HUB</span>
        </div>
        <div style={{ display: 'flex', gap: '35px', fontSize: '13px', letterSpacing: '1px' }}>
          <Link href="/" style={{ color: '#d4af37', textDecoration: 'none', borderBottom: '1px solid #d4af37' }}>HOME</Link>
          <Link href="/about" style={{ color: 'white', textDecoration: 'none' }}>ABOUT</Link>
          <Link href="/clubs" style={{ color: 'white', textDecoration: 'none' }}>CLUBS</Link>
          <Link href="/attendance" style={{ color: 'white', textDecoration: 'none' }}>ADMISSIONS</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ height: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', background: 'radial-gradient(circle at center, #0a1b3d 0%, #050b16 100%)' }}>
        <p style={{ color: '#d4af37', fontSize: '14px', letterSpacing: '5px', marginBottom: '25px' }}>ESTABLISHED 2026</p>
        <h1 style={{ fontSize: '75px', fontWeight: '300', marginBottom: '25px', lineHeight: '1.1' }}>
          Empowering <span style={{ color: '#d4af37', fontStyle: 'italic' }}>Global</span> <br/> Leaders
        </h1>
        <p style={{ maxWidth: '650px', fontSize: '18px', opacity: 0.7, lineHeight: '1.8', marginBottom: '45px' }}>
          Welcome to UNISEB Study Hub. We are a premier academic center dedicated to 
          excellence in research, technology, and international education standards.
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/attendance">
            <button style={{ backgroundColor: '#d4af37', color: '#050b16', padding: '18px 45px', border: 'none', fontWeight: 'bold', letterSpacing: '2px', cursor: 'pointer' }}>
              APPLY NOW
            </button>
          </Link>
          <Link href="/about">
            <button style={{ backgroundColor: 'transparent', color: 'white', padding: '18px 45px', border: '1px solid rgba(212,175,55,0.4)', fontWeight: 'bold', letterSpacing: '2px', cursor: 'pointer' }}>
              LEARN MORE
            </button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ display: 'flex', justifyContent: 'space-around', padding: '70px 100px', borderTop: '1px solid rgba(212, 175, 55, 0.15)', backgroundColor: 'rgba(212, 175, 55, 0.02)' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '40px', color: '#d4af37', marginBottom: '10px' }}>#12</h2>
          <p style={{ fontSize: '11px', letterSpacing: '2px', opacity: 0.5 }}>ACADEMIC RANKING</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '40px', color: '#d4af37', marginBottom: '10px' }}>23</h2>
          <p style={{ fontSize: '11px', letterSpacing: '2px', opacity: 0.5 }}>PARTNER LABS</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '40px', color: '#d4af37', marginBottom: '10px' }}>140+</h2>
          <p style={{ fontSize: '11px', letterSpacing: '2px', opacity: 0.5 }}>RECOGNIZED PROJECTS</p>
        </div>
      </section>

      <footer style={{ padding: '50px 80px', borderTop: '1px solid rgba(212, 175, 55, 0.15)', textAlign: 'center', fontSize: '13px', opacity: 0.5 }}>
        &copy; 2026 UNISEB STUDY HUB. EXCELLENCE IN EDUCATION.
      </footer>
    </div>
  );
}