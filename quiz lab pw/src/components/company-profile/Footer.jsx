"use client";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background: #1a2e1f;
          padding: 3rem 2rem;
          color: rgba(255,255,255,0.6);
        }
        .footer-inner {
          max-width: 960px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 2.5rem;
          margin-bottom: 2.5rem;
        }
        @media (max-width: 600px) {
          .footer-inner { grid-template-columns: 1fr; }
        }
        .footer-brand .logo {
          font-family: Georgia, serif;
          font-size: 1.2rem;
          color: #fff;
          margin-bottom: 0.8rem;
        }
        .footer-brand p {
          font-family: sans-serif;
          font-size: 0.88rem;
          line-height: 1.65;
          max-width: 240px;
        }
        .footer-col h4 {
          font-family: sans-serif;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.4);
          margin: 0 0 1rem;
        }
        .footer-col ul {
          list-style: none;
          padding: 0; margin: 0;
          display: flex; flex-direction: column; gap: 0.6rem;
        }
        .footer-col ul li a {
          font-family: sans-serif;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-col ul li a:hover { color: #7ecf93; }
        .footer-bottom {
          max-width: 960px;
          margin: 0 auto;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255,255,255,0.08);
          font-family: sans-serif;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.3);
        }
        .footer-bottom span { color: #7ecf93; }
      `}</style>
      <footer className="footer" id="kontak">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="logo">🌿 TerraNova</div>
            <p>
              Energi bersih dan terbarukan untuk Indonesia yang lebih hijau dan
              berkelanjutan.
            </p>
          </div>
          <div className="footer-col">
            <h4>Perusahaan</h4>
            <ul>
              {["Tentang Kami", "Tim", "Karir", "Blog"].map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Kontak</h4>
            <ul>
              <li>
                <a href="#">hello@terranova.id</a>
              </li>
              <li>
                <a href="#">+62 21 1234 5678</a>
              </li>
              <li>
                <a href="#">Bandung, Indonesia</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 <span>TerraNova</span>. All rights reserved.
        </div>
      </footer>
    </>
  );
}
