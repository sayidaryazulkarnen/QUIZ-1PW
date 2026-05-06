"use client";

export default function HeroSection() {
  return (
    <>
      <style>{`
        .hero {
          background: #f4faf5;
          padding: 5rem 2rem;
          text-align: center;
          border-bottom: 1px solid #e8f0e8;
        }
        .hero-tag {
          display: inline-block;
          background: #e0f2e6;
          color: #2a6e3f;
          font-size: 0.8rem;
          font-family: sans-serif;
          padding: 0.3rem 0.9rem;
          border-radius: 50px;
          margin-bottom: 1.5rem;
        }
        .hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(2rem, 5vw, 3.2rem);
          color: #1a2e1f;
          margin: 0 0 1rem;
          line-height: 1.2;
        }
        .hero h1 span { color: #2a6e3f; }
        .hero p {
          font-family: sans-serif;
          font-size: 1rem;
          color: #666;
          max-width: 500px;
          margin: 0 auto 2rem;
          line-height: 1.7;
        }
        .hero-btns {
          display: flex;
          gap: 0.8rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .btn-green {
          background: #2a6e3f;
          color: #fff;
          border: none;
          padding: 0.7rem 1.8rem;
          border-radius: 6px;
          font-family: sans-serif;
          font-size: 0.95rem;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-green:hover { background: #1f5430; }
        .btn-outline {
          background: transparent;
          color: #2a6e3f;
          border: 1.5px solid #2a6e3f;
          padding: 0.7rem 1.8rem;
          border-radius: 6px;
          font-family: sans-serif;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-outline:hover { background: #f0faf2; }
        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 3rem;
          margin-top: 3.5rem;
          flex-wrap: wrap;
          border-top: 1px solid #ddeee0;
          padding-top: 2.5rem;
        }
        .stat { text-align: center; }
        .stat strong {
          display: block;
          font-family: Georgia, serif;
          font-size: 1.8rem;
          color: #2a6e3f;
        }
        .stat span {
          font-family: sans-serif;
          font-size: 0.8rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
      `}</style>
      <section className="hero">
        <div className="hero-tag">🌱 Energi Terbarukan Indonesia</div>
        <h1>
          Energi Bersih untuk <span>Masa Depan</span> yang Lebih Baik
        </h1>
        <p>
          TerraNova menyediakan solusi energi hijau yang terjangkau dan
          berkelanjutan untuk rumah, bisnis, dan komunitas di seluruh Indonesia.
        </p>
        <div className="hero-btns">
          <button className="btn-green">Mulai Sekarang</button>
          <button className="btn-outline">Pelajari Lebih Lanjut</button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>500+</strong>
            <span>Proyek Selesai</span>
          </div>
          <div className="stat">
            <strong>2.4 GW</strong>
            <span>Energi Dihasilkan</span>
          </div>
          <div className="stat">
            <strong>80K Ton</strong>
            <span>CO₂ Dihemat</span>
          </div>
          <div className="stat">
            <strong>30+ Kota</strong>
            <span>Terjangkau</span>
          </div>
        </div>
      </section>
    </>
  );
}
