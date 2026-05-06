"use client";

export default function Navbar() {
  return (
    <>
      <style>{`
        .navbar {
          width: 100%;
          padding: 1.2rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #e8f0e8;
          background: #fff;
        }
        .nav-logo {
          font-size: 1.2rem;
          font-weight: 700;
          color: #2a6e3f;
          font-family: Georgia, serif;
          text-decoration: none;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0; padding: 0;
        }
        .nav-links a {
          text-decoration: none;
          color: #555;
          font-size: 0.9rem;
          font-family: sans-serif;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: #2a6e3f; }
        .nav-cta {
          background: #2a6e3f;
          color: #fff;
          border: none;
          padding: 0.5rem 1.2rem;
          border-radius: 6px;
          font-size: 0.88rem;
          cursor: pointer;
          font-family: sans-serif;
          transition: background 0.2s;
        }
        .nav-cta:hover { background: #1f5430; }
        @media (max-width: 600px) {
          .nav-links { display: none; }
        }
      `}</style>
      <nav className="navbar">
        <a className="nav-logo" href="#">
          🌿 TerraNova
        </a>
        <ul className="nav-links">
          <li>
            <a href="#layanan">Layanan</a>
          </li>
          <li>
            <a href="#tentang">Tentang</a>
          </li>
          <li>
            <a href="#tim">Tim</a>
          </li>
          <li>
            <a href="#kontak">Kontak</a>
          </li>
        </ul>
        <button className="nav-cta">Hubungi Kami</button>
      </nav>
    </>
  );
}
