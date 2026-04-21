"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function SurveyPage() {
  const [submitted, setSubmitted] = useState(false);

  const surveys = [
    {
      id: 1,
      title: "Сэтгэл зүйн судалгаа",
      desc: "Оюутнуудын хичээлийн ачаалал болон сэтгэл зүйн байдлыг тодорхойлох.",
      questions: ["Та өдөрт хэдэн цаг амардаг вэ?", "Хичээлийн ачаалал их байна уу?"]
    },
    {
      id: 2,
      title: "Клубт элсэх судалгаа",
      desc: "Та ямар төрлийн клубт элсэх сонирхолтой байгаагаа бидэнд мэдэгдээрэй.",
      questions: ["Таны сонирхдог чиглэл?", "Долоо хоногт хэдэн цаг зарцуулах боломжтой вэ?"]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="container" style={{ paddingTop: '50px', paddingBottom: '100px' }}>
      <nav style={{ marginBottom: '30px' }}>
        <Link href="/" style={{ color: '#002147', fontWeight: 'bold', textDecoration: 'none' }}>
          ← Буцах
        </Link>
      </nav>

      <h2 style={{ color: '#002147', borderBottom: '3px solid #c99700', display: 'inline-block', marginBottom: '30px' }}>
        Нээлттэй судалгаанууд
      </h2>

      {submitted && (
        <div style={{ background: '#d4edda', color: '#155724', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
          Судалгааг амжилттай хүлээн авлаа. Баярлалаа!
        </div>
      )}

      <div className="news-grid">
        {surveys.map((survey) => (
          <div key={survey.id} className="news-card" style={{ padding: '25px', background: 'white' }}>
            <h3 style={{ color: '#002147', marginBottom: '10px' }}>{survey.title}</h3>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>{survey.desc}</p>
            
            <form onSubmit={handleSubmit}>
              {survey.questions.map((q, index) => (
                <div key={index} style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', fontWeight: 'bold' }}>{q}</label>
                  <input 
                    type="text" 
                    required
                    style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                </div>
              ))}
              <button type="submit" className="btn" style={{ width: '100%', marginTop: '10px' }}>
                Илгээх
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}