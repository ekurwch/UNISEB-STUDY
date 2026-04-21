"use client";

import React from 'react';

// --- MAIN PAGE COMPONENT ---
export default function NewsPage() {
  return (
    <div style={{ 
      backgroundColor: "#050b16", // Тансаг хар хөх өнгө
      minHeight: "100vh", 
      fontFamily: "'Playfair Display', serif", // Академик фонт
      color: "#ffffff" 
    }}>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <BreakingNews />
      <Footer />
    </div>
  );
}

// --- NAVBAR ---
const Navbar = () => (
  <nav style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '20px 80px', 
    borderBottom: '1px solid rgba(255,255,255,0.1)' 
  }}>
    <div style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px' }}>
      ELYSIAN <span style={{ color: '#d4af37' }}>ACADEMY</span>
    </div>
    <div style={{ display: 'flex', gap: '30px', fontSize: '13px', letterSpacing: '1px' }}>
      <span>HOME</span>
      <span>ABOUT</span>
      <span>CLUBS</span>
      <span style={{ color: '#d4af37', borderBottom: '1px solid #d4af37' }}>NEWS</span>
    </div>
  </nav>
);

// --- HERO SECTION ---
const HeroSection = () => (
  <section style={{ textAlign: 'center', padding: '100px 20px', background: 'radial-gradient(circle, #0a162d 0%, #050b16 100%)' }}>
    <p style={{ color: '#d4af37', fontSize: '12px', letterSpacing: '4px', marginBottom: '20px' }}>
      • ELYSIAN ACADEMY RESEARCH •
    </p>
    <h1 style={{ fontSize: '65px', marginBottom: '20px', fontWeight: '300' }}>
      Scientific <span style={{ color: '#d4af37', fontStyle: 'italic' }}>Discoveries</span> & <br/> Innovations
    </h1>
    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '16px', opacity: 0.6, lineHeight: '1.8' }}>
      Latest breakthroughs shaping the future of humanity — curated by our faculty and student research teams.
    </p>
  </section>
);

// --- STATS SECTION ---
const StatsSection = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    gap: '100px', 
    padding: '40px 0', 
    borderTop: '1px solid rgba(255,255,255,0.1)',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    margin: '0 80px'
  }}>
    <div style={{ textAlign: 'center' }}>
      <h3 style={{ fontSize: '30px', color: '#d4af37' }}>140</h3>
      <p style={{ fontSize: '10px', opacity: 0.5, letterSpacing: '2px' }}>PUBLICATIONS</p>
    </div>
    <div style={{ textAlign: 'center' }}>
      <h3 style={{ fontSize: '30px', color: '#d4af37' }}>23</h3>
      <p style={{ fontSize: '10px', opacity: 0.5, letterSpacing: '2px' }}>RESEARCH LABS</p>
    </div>
    <div style={{ textAlign: 'center' }}>
      <h3 style={{ fontSize: '30px', color: '#d4af37' }}>2026</h3>
      <p style={{ fontSize: '10px', opacity: 0.5, letterSpacing: '2px' }}>CURRENT YEAR</p>
    </div>
  </div>
);

// --- BREAKING NEWS SECTION ---
const BreakingNews = () => {
  const news = [
    { num: "01", tag: "ARTIFICIAL INTELLIGENCE", title: "AI is Driving Real Scientific Discovery", desc: "AlphaFold and big data models are unlocking protein structures with unprecedented speed." },
    { num: "02", tag: "GENOMICS & MEDICINE", title: "Gene Editing Enters Real Medical Treatment", desc: "CRISPR gene editing is now treating sickle cell diseases with real clinical success." },
    { num: "03", tag: "SPACE EXPLORATION", title: "Exoplanet Exploration is Accelerating", desc: "James Webb Space Telescope detects water vapor and methane in distant atmospheres." },
    { num: "04", tag: "CLEAN ENERGY", title: "Clean Energy Technology is Rapidly Expanding", desc: "Next-gen solar panels and battery storage systems are breaking efficiency records." },
    { num: "05", tag: "NEUROSCIENCE", title: "New Discoveries in Understanding the Human Brain", desc: "Neuralink and brain-computer interfaces are helping paralyzed patients regain control." }
  ];

  return (
    <section style={{ padding: '80px 80px' }}>
      <h4 style={{ color: '#d4af37', fontSize: '12px', letterSpacing: '3px', marginBottom: '10px' }}>RESEARCH & UPDATES — 2026</h4>
      <h2 style={{ fontSize: '36px', marginBottom: '50px' }}>Latest <span style={{ fontStyle: 'italic' }}>Breakthroughs</span></h2>
      
      {news.map((item, idx) => (
        <div key={idx} style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '40px 0', 
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          cursor: 'pointer'
        }}>
          <div style={{ maxWidth: '70%' }}>
            <p style={{ color: '#d4af37', fontSize: '10px', letterSpacing: '2px', marginBottom: '10px' }}>{item.tag}</p>
            <h3 style={{ fontSize: '24px', marginBottom: '10px', fontWeight: '400' }}>{item.title}</h3>
            <p style={{ fontSize: '14px', opacity: 0.5 }}>{item.desc}</p>
            <p style={{ marginTop: '20px', fontSize: '12px', letterSpacing: '2px', color: '#d4af37' }}>READ MORE —</p>
          </div>
          <div style={{ fontSize: '60px', opacity: 0.1, fontWeight: 'bold' }}>{item.num}</div>
        </div>
      ))}
    </section>
  );
};

// --- FOOTER ---
const Footer = () => (
  <footer style={{ padding: '60px 80px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', fontSize: '12px', opacity: 0.5 }}>
    <p>"For Aspire to Achieve." — Elysian Academy</p>
    <p>&copy; 2026 Elysian Academy. All rights reserved.</p>
  </footer>
);