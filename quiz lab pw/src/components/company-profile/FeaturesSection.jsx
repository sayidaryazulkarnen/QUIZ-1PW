"use client";

const features = [
  {
    icon: "☀️",
    title: "Energi Surya",
    desc: "Panel surya untuk rumah dan industri dengan efisiensi tinggi dan pemasangan mudah.",
  },
  {
    icon: "💨",
    title: "Turbin Angin",
    desc: "Turbin angin kecil yang cocok untuk daerah dengan potensi angin tinggi.",
  },
  {
    icon: "⚡",
    title: "Penyimpanan Energi",
    desc: "Sistem baterai untuk menyimpan energi berlebih dan digunakan saat malam hari.",
  },
  {
    icon: "🏙️",
    title: "Smart Grid",
    desc: "Manajemen distribusi listrik cerdas berbasis teknologi terkini.",
  },
  {
    icon: "🌊",
    title: "Hidro Mikro",
    desc: "Pembangkit dari aliran sungai kecil tanpa merusak ekosistem sekitar.",
  },
  {
    icon: "🌿",
    title: "Konsultasi Hijau",
    desc: "Tim ahli kami siap membantu Anda memilih solusi energi yang tepat.",
  },
];

export default function FeaturesSection() {
  return (
    <>
      <style>{`
        .features {
          padding: 5rem 2rem;
          background: #fff;
          border-bottom: 1px solid #e8f0e8;
        }
        .features-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .features-header h2 {
          font-family: Georgia, serif;
          font-size: 2rem;
          color: #1a2e1f;
          margin: 0 0 0.5rem;
        }
        .features-header p {
          font-family: sans-serif;
          font-size: 0.95rem;
          color: #777;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.2rem;
          max-width: 960px;
          margin: 0 auto;
        }
        .feature-card {
          border: 1px solid #e8f0e8;
          border-radius: 10px;
          padding: 1.5rem;
          transition: box-shadow 0.2s, border-color 0.2s;
        }
        .feature-card:hover {
          box-shadow: 0 4px 16px rgba(42,110,63,0.08);
          border-color: #b8d8c0;
        }
        .feature-icon { font-size: 1.8rem; margin-bottom: 0.8rem; }
        .feature-card h3 {
          font-family: Georgia, serif;
          font-size: 1.05rem;
          color: #1a2e1f;
          margin: 0 0 0.5rem;
        }
        .feature-card p {
          font-family: sans-serif;
          font-size: 0.88rem;
          color: #777;
          line-height: 1.65;
          margin: 0;
        }
      `}</style>
      <section className="features" id="layanan">
        <div className="features-header">
          <h2>Layanan Kami</h2>
          <p>Solusi energi terbarukan lengkap untuk berbagai kebutuhan.</p>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
