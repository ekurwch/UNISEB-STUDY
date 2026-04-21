"use client";
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* globals.css дээрх .top-bar класс */}
      <div className="top-bar">
        <div className="container">
          <p>Манай сургуульд тавтай морилно уу</p>
        </div>
      </div>

      {/* Навигацийн хэсэг */}
      <nav className="container">
        <div className="logo">
          <h1>UNISEB<span>STUDYHUB</span></h1>
        </div>
        <ul className="nav-links">
          <li><Link href="/clubs">КЛУБУУД</Link></li>
          <li><Link href="/attendance">ИРЦ БҮРТГЭЛ</Link></li>
          <li><Link href="/survey">СУДАЛГАА</Link></li>
          <li><Link href="/news">МЭДЭЭ МЭДЭЭЛЭЛ</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Мэдлэг бол хүч</h2>
          <p>Дэлхийн түвшний боловсролыг Монголдоо эзэмшицгээе.</p>
          <Link href="/news" className="btn">Дэлгэрэнгүй үзэх</Link>
        </div>
      </section>

      {/* Сүүлийн үеийн мэдээлэл хэсэг */}
      <section className="container news-section">
        <h3>Сүүлийн үеийн мэдээлэл</h3>
        <div className="news-grid">
          
          {/* Мэдээ 1: Эрдэм шинжилгээний хурал */}
          <div className="news-card">
            <div 
              className="news-img" 
              style={{
                backgroundImage: 'url("/image_1.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: 'transparent',
                height: '200px' // Өндрийг нь тохируулж өгөх шаардлагатай
              }}
            ></div>
            <h4>Бие даасан судалгаа</h4>
            <p>Оюутнуудын дунд бие даан судалгаа хийх идэвхийг нэмэгдүүлэх зорилготой шинэ хөтөлбөр хэрэгжиж байна.</p>
            <Link href="/news" style={{color: '#c99700', fontWeight: 'bold'}}>Унших</Link>
          </div>

          {/* Мэдээ 2: Жишээ нэмэлт мэдээ (шаардлагатай бол) */}
          <div className="news-card">
            <div 
              className="news-img" 
              style={{
                backgroundImage: 'url("/image_2.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: 'transparent',
                height: '200px'
              }}
            ></div>
            <h4>Сургуулийн үйл ажиллагаа</h4>
            <p>Шинэ хичээлийн жилийн нээлт болон бусад арга хэмжээний тов гарлаа.</p>
            <Link href="/news" style={{color: '#c99700', fontWeight: 'bold'}}>Унших</Link>
          </div>

        </div>
      </section>

      <footer>
        <p>&copy; 2026 UNISEB STUDYHUB. Бүх эрх хуулиар хамгаалагдсан.</p>
      </footer>
    </>
  );
}