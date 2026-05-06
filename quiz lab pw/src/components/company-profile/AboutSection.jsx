"use client";

const team = [
  { emoji: "👨‍💼", name: "Sayid Arya", role: "CEO & Co-Founder" },
  { emoji: "👨‍💻", name: "Sayid Arby", role: "CTO & Co-Founder" },
  { emoji: "🌍", name: "Akmal Putera", role: "Head of Sustainability" },
  { emoji: "⚙️", name: "Ruben Al Fasya", role: "Lead Engineer" },
];

export default function AboutSection() {
  return (
    <>
      <style>{`
        .about {
          padding: 5rem 2rem;
          background: #f4faf5;
          border-bottom: 1px solid #e8f0e8;
        }
        .about-inner {
          max-width: 960px;
          margin: 0 auto;
        }
        .about h2 {
          font-family: Georgia, serif;
          font-size: 2rem;
          color: #1a2e1f;
          margin: 0 0 0.8rem;
          text-align: center;
        }
        .about > .about-inner > p {
          font-family: sans-serif;
          font-size: 0.95rem;
          color: #666;
          text-align: center;
          max-width: 520px;
          margin: 0 auto 3rem;
          line-height: 1.7;
        }
        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }
        .team-card {
          background: #fff;
          border: 1px solid #e8f0e8;
          border-radius: 10px;
          padding: 1.5rem;
          text-align: center;
          transition: box-shadow 0.2s;
        }
        .team-card:hover { box-shadow: 0 4px 16px rgba(42,110,63,0.08); }
        .team-emoji { font-size: 2.2rem; margin-bottom: 0.8rem; }
        .team-card h3 {
          font-family: Georgia, serif;
          font-size: 1rem;
          color: #1a2e1f;
          margin: 0 0 0.3rem;
        }
        .team-card span {
          font-family: sans-serif;
          font-size: 0.82rem;
          color: #2a6e3f;
        }
      `}</style>
      <section className="about" id="tim">
        <div className="about-inner">
          <h2>Tim Kami</h2>
          <p>
            Dipimpin oleh para ahli yang berdedikasi penuh pada energi bersih
            dan keberlanjutan lingkungan.
          </p>
          <div className="team-grid">
            {team.map((m) => (
              <div key={m.name} className="team-card">
                <div className="team-emoji">{m.emoji}</div>
                <h3>{m.name}</h3>
                <span>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
