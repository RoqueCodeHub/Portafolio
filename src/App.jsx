import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Servicios", "Portfolio", "Blog", "Contacto"];

const SKILLS = [
  "Mikrotik", "CCTV", "Fibra Óptica", "Cableado Estructurado",
  "JavaScript", "HTML/CSS", "Redes LAN/WAN", "Help Desk",
  "Microsoft Office", "SIAF", "SIGA-MEF", "SEACE 3.0",
  "Soporte Técnico", "Drones / GIS", "Docencia TI", "Windows Server"
];

const SERVICES = [
  {
    icon: "🌐",
    title: "Desarrollo Web Fullstack",
    desc: "Creación de páginas web institucionales, landing pages y portales administrables con paneles de control personalizados. Frontend moderno con React, Next.js y Angular; backend robusto con Laravel y Spring Boot."
  },
  {
    icon: "⚙️",
    title: "Sistemas & Microservicios",
    desc: "Desarrollo de sistemas de inventario, facturación y gestión empresarial. Arquitectura de microservicios con Spring Boot + Angular, APIs REST escalables y base de datos MySQL / PostgreSQL."
  },
  {
    icon: "📡",
    title: "Redes & Telecomunicaciones",
    desc: "Diseño e instalación de infraestructura de Fibra Óptica, CCTV y cableado estructurado. Configuración avanzada de equipos Mikrotik para redes LAN/WAN corporativas."
  },
  {
    icon: "🖥️",
    title: "Soporte TI & Help Desk",
    desc: "Atención Help Desk nivel 1 y 2, mantenimiento preventivo y correctivo de equipos, soporte remoto y presencial. Administración de servidores Windows Server y gestión de usuarios."
  },
  {
    icon: "🎓",
    title: "Docencia Informática",
    desc: "Capacitación práctica en desarrollo web, ofimática avanzada, sistemas informáticos y nuevas tecnologías para institutos superiores, empresas y equipos de trabajo."
  }
];

const EXPERIENCE = [
  {
    role: "Soporte de Sistemas Informáticos – Analista de Sistemas",
    company: "Ministerio Público – Área OSIS",
    desc: "Soporte y mantenimiento de sistemas informáticos institucionales, gestión de incidencias TI y asistencia técnica en el Área de Organización de Sistemas Informáticos (OSIS)."
  },
  {
    role: "Docente & Encargado de Área Informática",
    company: "IESTP Iberia Tahuamanu",
    desc: "Gestión del laboratorio de cómputo, soporte técnico de red, desarrollo de herramientas digitales: intranet, bolsa laboral, biblioteca virtual y portal web."
  },
  {
    role: "Soporte Técnico",
    company: "Ministerio Público – Fiscalía de la Nación",
    desc: "Servicio de soporte técnico de equipos de cómputo para la Gerencia de Tecnologías de la Información."
  },
  {
    role: "Técnico de Telecomunicaciones",
    company: "ROSPLA E.I.R.L.",
    desc: "Monitoreo de equipos informáticos (Fibra Óptica y CCTV) en la cabecera de la empresa Fibramás."
  },
  {
    role: "Analista de Sistemas",
    company: "SOPTEC E.I.R.L.",
    desc: "Soporte Help Desk a usuarios e infraestructura TIC para Electro Sur Este S.A.A."
  },
  {
    role: "Analista",
    company: "Telecomunicaciones Madre Sur",
    desc: "Configuración y mantenimiento de computadoras y celulares."
  }
];

const CERTS = [
  { year: "2025", title: "Firebase con Angular", org: "Platzi", hours: "En curso" },
  { year: "2025", title: "Java Spring Boot", org: "Platzi – Alumno Activo", hours: "En curso" },
  { year: "2025", title: "Google Associate Cloud Engineer", org: "Google Cloud", hours: "Certificación" },
  { year: "2025", title: "Scrum Profesional", org: "Scrum.org", hours: "Certificación" },
  { year: "2024", title: "Mikrotik: De principiante a experto", org: "Udemy", hours: "22.5 h" },
  { year: "2024", title: "JavaScript Moderno – +20 Proyectos", org: "Udemy", hours: "50.5 h" },
  { year: "2024", title: "Drones e Interpretación de Imágenes Satelitales", org: "UNAMAD / CINCIA / Wake Forest", hours: "40 h" },
  { year: "2024", title: "Inteligencia Artificial en Educación Superior", org: "UNAMAD – Facultad Ingeniería", hours: "24 h" },
  { year: "2024", title: "Diploma SIAF-SP", org: "ESCADE Perú", hours: "180 h" },
  { year: "2024", title: "Diploma SIGA-MEF", org: "ESCADE Perú", hours: "180 h" },
  { year: "2024", title: "Diploma SEACE 3.0", org: "ESCADE Perú", hours: "180 h" },
  { year: "2024", title: "Soporte Técnico del SIAF", org: "ESCADE Perú", hours: "96 h" },
];

const BLOG_POSTS = [
  { date: "2025", title: "Cómo configurar Mikrotik para redes empresariales desde cero", tag: "Redes" },
  { date: "2024", title: "SIAF-SP: Guía práctica para soporte técnico en entidades públicas", tag: "Sistemas" },
  { date: "2024", title: "Uso de drones e imágenes satelitales en proyectos tecnológicos", tag: "GIS / Drones" }
];

function useTypewriter(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[idx % words.length];
    let timeout;
    if (!deleting && charIdx < word.length) timeout = setTimeout(() => setCharIdx(c => c + 1), speed);
    else if (!deleting && charIdx === word.length) timeout = setTimeout(() => setDeleting(true), pause);
    else if (deleting && charIdx > 0) timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
    else { setDeleting(false); setIdx(i => (i + 1) % words.length); }
    setDisplay(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx, words, speed, pause]);
  return display;
}

function Orb({ style }) {
  return <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none", ...style }} />;
}

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const typed = useTypewriter([
    "Desarrollador Fullstack",
    "Java Spring Boot · Laravel",
    "React · Next.js · Angular",
    "Redes & Telecomunicaciones",
    "Docente TI · Help Desk"
  ]);

  useEffect(() => {
    const fn = () => { setScrolled(window.scrollY > 40); setMenuOpen(false); };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060d05", color: "#e0ede0", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .lilita { font-family: 'Lilita One', cursive !important; }

        .nav-link { color:#8a9e7e; font-size:15px; font-weight:500; letter-spacing:.04em; padding:6px 0; border-bottom:1.5px solid transparent; transition:color .2s,border-color .2s; cursor:pointer; background:none; border-top:none; border-left:none; border-right:none; }
        .nav-link:hover,.nav-link.active { color:#94A885; border-bottom-color:#94A885; }

        /* Hamburguesa */
        .hamburger { display:none; flex-direction:column; justify-content:center; align-items:center; gap:5px; width:40px; height:40px; background:rgba(57,69,49,.15); border:1px solid rgba(57,69,49,.35); border-radius:10px; cursor:pointer; z-index:200; }
        .hamburger span { display:block; width:20px; height:2px; background:#94A885; border-radius:2px; transition:all .3s; }
        .hamburger.open span:nth-child(1) { transform:translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity:0; }
        .hamburger.open span:nth-child(3) { transform:translateY(-7px) rotate(-45deg); }

        /* Menú móvil dropdown */
        .mobile-menu { display:none; position:fixed; top:68px; left:0; right:0; z-index:99; background:rgba(6,13,5,.97); backdrop-filter:blur(20px); border-bottom:1px solid rgba(57,69,49,.2); padding:16px 24px 24px; flex-direction:column; gap:4px; }
        .mobile-menu.open { display:flex; }
        .mobile-nav-link { color:#8a9e7e; font-size:16px; font-weight:500; padding:12px 16px; border-radius:10px; background:none; border:none; cursor:pointer; text-align:left; transition:all .2s; width:100%; }
        .mobile-nav-link:hover,.mobile-nav-link.active { color:#94A885; background:rgba(57,69,49,.12); }
        .mobile-cta { margin-top:8px; width:100%; justify-content:center; }

        /* Desktop nav links — ocultar en móvil */
        .desktop-nav { display:flex; gap:32px; align-items:center; }
        .desktop-cta { display:flex; }

        @media (max-width: 768px) {
          .desktop-nav { display:none; }
          .desktop-cta { display:none; }
          .hamburger { display:flex; }
        }

        .skill-chip { display:inline-flex; align-items:center; padding:7px 16px; border-radius:100px; font-size:13px; font-weight:600; letter-spacing:.04em; background:rgba(57,69,49,.12); border:1px solid rgba(57,69,49,.3); color:#94A885; transition:all .2s; }
        .skill-chip:hover { background:rgba(57,69,49,.25); border-color:rgba(148,168,133,.5); }

        .service-card { background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.07); border-radius:20px; padding:34px; transition:all .3s; position:relative; overflow:hidden; }
        .service-card::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(57,69,49,.08),transparent); opacity:0; transition:opacity .3s; border-radius:20px; }
        .service-card:hover::before { opacity:1; }
        .service-card:hover { border-color:rgba(57,69,49,.4); transform:translateY(-4px); box-shadow:0 24px 60px rgba(57,69,49,.12); }

        .cert-card { background:rgba(255,255,255,.025); border:1px solid rgba(255,255,255,.07); border-radius:14px; padding:20px 24px; transition:all .25s; display:flex; gap:16px; align-items:flex-start; }
        .cert-card:hover { border-color:rgba(57,69,49,.4); transform:translateX(4px); }

        .blog-row { display:flex; align-items:center; gap:20px; padding:22px 0; border-bottom:1px solid rgba(255,255,255,.06); cursor:pointer; transition:all .2s; }
        .blog-row:hover { padding-left:8px; }
        .blog-row:hover .blog-title { color:#94A885; }
        .blog-title { font-size:17px; font-weight:500; color:#d0e6ce; transition:color .2s; }

        .cta-btn { display:inline-flex; align-items:center; gap:8px; padding:15px 34px; border-radius:100px; font-size:15px; font-weight:600; letter-spacing:.04em; cursor:pointer; transition:all .25s; border:none; font-family:'DM Sans',sans-serif; }
        .cta-primary { background:linear-gradient(135deg,#394531,#4a6a3f); color:white; box-shadow:0 8px 30px rgba(57,69,49,.4); }
        .cta-primary:hover { transform:translateY(-2px); box-shadow:0 12px 40px rgba(57,69,49,.55); }
        .cta-ghost { background:rgba(255,255,255,.05); color:#94A885; border:1px solid rgba(57,69,49,.35) !important; }
        .cta-ghost:hover { background:rgba(57,69,49,.12); transform:translateY(-2px); }

        .section-label { font-size:12px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:#4a6a3f; margin-bottom:12px; }
        .section-title { font-family:'Lilita One',cursive; font-size:clamp(32px,4.5vw,54px); line-height:1.15; color:#eef5ec; margin-bottom:18px; }
        .tag { font-size:11px; font-weight:700; letter-spacing:.15em; text-transform:uppercase; padding:4px 12px; border-radius:100px; background:rgba(57,69,49,.2); border:1px solid rgba(57,69,49,.4); color:#7d9a6d; white-space:nowrap; }
        .exp-dot { width:11px; height:11px; border-radius:50%; background:#394531; box-shadow:0 0 12px rgba(57,69,49,.7); flex-shrink:0; margin-top:6px; }

        /* Hero responsive */
        @media (max-width: 900px) {
          .hero-avatar {
            flex: 0 0 100% !important;
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            order: -1;
            margin-bottom: 8px;
          }
          .hero-avatar > div {
            width: 260px !important;
            height: 260px !important;
          }
          .hero-avatar .avatar-circle {
            width: 210px !important;
            height: 210px !important;
          }
        }

        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }

        .floating { animation:float 4s ease-in-out infinite; }
        .spin-slow { animation:spin-slow 20s linear infinite; }
        .fade-in-up { animation:fadeInUp .7s ease forwards; }

        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:#060d05; }
        ::-webkit-scrollbar-thumb { background:#394531; border-radius:2px; }
      `}</style>

      <Orb style={{ width: 600, height: 600, top: -200, right: -200, background: "radial-gradient(circle,rgba(57,69,49,.18) 0%,transparent 70%)" }} />
      <Orb style={{ width: 400, height: 400, top: "50%", left: -150, background: "radial-gradient(circle,rgba(45,57,38,.12) 0%,transparent 70%)" }} />
      <Orb style={{ width: 500, height: 500, bottom: "20%", right: -100, background: "radial-gradient(circle,rgba(38,48,32,.1) 0%,transparent 70%)" }} />

      {/* NAV */}
      <nav ref={menuRef} style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled || menuOpen ? "rgba(6,13,5,.97)" : "transparent", backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,.05)" : "none", transition: "all .3s" }}>
        <div style={{ padding: "0 max(20px,4vw)", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#394531,#94A885)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Lilita One',cursive", fontSize: 16, color: "white", letterSpacing: 1 }}>VR</div>
            <span style={{ fontFamily: "'Lilita One',cursive", fontSize: 20, color: "#eef5ec" }}>Vidal<span style={{ color: "#94A885" }}>.</span></span>
          </div>

          {/* Desktop nav */}
          <div className="desktop-nav">
            {NAV_LINKS.map(link => (
              <button key={link} className={`nav-link ${active === link ? "active" : ""}`} onClick={() => scrollTo(link)}>{link}</button>
            ))}
          </div>
          <div className="desktop-cta">
            <button className="cta-btn cta-primary" style={{ padding: "11px 24px", fontSize: 14 }} onClick={() => scrollTo("Contacto")}>Contrátame →</button>
          </div>

          {/* Hamburger */}
          <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menú">
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile dropdown */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map(link => (
            <button key={link} className={`mobile-nav-link ${active === link ? "active" : ""}`} onClick={() => scrollTo(link)}>{link}</button>
          ))}
          <button className="cta-btn cta-primary mobile-cta" style={{ marginTop: 12 }} onClick={() => scrollTo("Contacto")}>Contrátame →</button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "80px max(24px,7vw) 60px", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap", justifyContent: "center" }}>

          <div style={{ flex: "1 1 480px", zIndex: 2 }}>
            <div className="fade-in-up" style={{ animationDelay: "0s" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 16px", borderRadius: 100, background: "rgba(57,69,49,.15)", border: "1px solid rgba(57,69,49,.3)", fontSize: 13, color: "#7d9a6d", marginBottom: 24, fontWeight: 600 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block" }}></span>
                Disponible para nuevos proyectos
              </span>
            </div>

            <div className="fade-in-up" style={{ animationDelay: "0.1s" }}>
              <h1 className="lilita" style={{ fontSize: "clamp(40px,6.5vw,80px)", lineHeight: 1.05, color: "#eef5ec", marginBottom: 8 }}>
                Hola, soy<br />
                <span style={{ background: "linear-gradient(135deg,#94A885,#394531)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>A. Vidal</span><br />
                <span style={{ background: "linear-gradient(135deg,#94A885,#394531)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Roque Mamani</span>
              </h1>
            </div>

            <div className="fade-in-up" style={{ animationDelay: "0.2s", marginBottom: 24, height: 40, display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: "clamp(16px,2.5vw,23px)", color: "#7a9070", fontWeight: 300 }}>
                {typed}<span style={{ color: "#94A885" }}>|</span>
              </span>
            </div>

            <div className="fade-in-up" style={{ animationDelay: "0.3s" }}>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#7a8e6e", maxWidth: 500, marginBottom: 16 }}>
                Bachiller en Ingeniería de Sistemas — <strong style={{ color: "#94A885" }}>UNAMAD</strong>.
                Desarrollador <strong style={{ color: "#94A885" }}>Fullstack</strong> con backend en{" "}
                <strong style={{ color: "#94A885" }}>Java Spring Boot</strong> y <strong style={{ color: "#94A885" }}>Laravel</strong>,
                frontend con <strong style={{ color: "#94A885" }}>React · Next.js · Angular</strong>.
                Especialista en <strong style={{ color: "#94A885" }}>redes, telecomunicaciones</strong> y <strong style={{ color: "#94A885" }}>docencia TI</strong>.
              </p>
              <p style={{ fontSize: 15, color: "#596858", marginBottom: 36 }}>📍 Lima, Perú &nbsp;·&nbsp; 📞 915 107 935</p>
            </div>

            <div className="fade-in-up" style={{ animationDelay: "0.4s", display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="cta-btn cta-primary" onClick={() => scrollTo("Servicios")}>Ver Servicios ↗</button>
              <button className="cta-btn cta-ghost" onClick={() => scrollTo("Contacto")}>Contactar</button>
            </div>

            <div className="fade-in-up" style={{ animationDelay: "0.5s", display: "flex", gap: 44, marginTop: 52 }}>
              {[["5+", "Años exp."], ["8+", "Certificados"], ["3", "Diplomas ESCADE"]].map(([num, label]) => (
                <div key={label}>
                  <div className="lilita" style={{ fontSize: 34, color: "#eef5ec" }}>{num}</div>
                  <div style={{ fontSize: 13, color: "#596858", fontWeight: 500 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar — imagen 320px (era 300px, +20px) */}
          <div className="floating hero-avatar" style={{ flex: "0 0 420px", display: "flex", justifyContent: "center", position: "relative", zIndex: 2 }}>
            <div style={{ position: "relative", width: 400, height: 400 }}>
              {[1, 0.65, 0.4].map((scale, i) => (
                <div key={i} style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `1px solid rgba(57,69,49,${0.3 - i * 0.08})`, top: "50%", left: "50%", width: "100%", height: "100%", marginTop: "-50%", marginLeft: "-50%", transform: `scale(${scale})` }} />
              ))}
              <div className="avatar-circle" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 320, height: 320, borderRadius: "50%", background: "linear-gradient(135deg,rgba(57,69,49,.4),rgba(45,57,38,.6))", border: "3px solid rgba(148,168,133,.4)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 80px rgba(57,69,49,.35), inset 0 0 40px rgba(0,0,0,.4)", overflow: "hidden" }}>
                <img src="/perfil.png" alt="A. Vidal" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div className="spin-slow" style={{ position: "absolute", inset: -10 }}>
                <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#94A885", boxShadow: "0 0 16px #94A885", position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)" }} />
              </div>
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: .4 }}>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,transparent,#394531)" }} />
          <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#394531" }}>SCROLL</span>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" style={{ padding: "100px max(24px,7vw)", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 60, maxWidth: 560 }}>
            <p className="section-label">// Servicios</p>
            <h2 className="section-title">Lo que puedo<br /><span style={{ color: "#4a6a3f" }}>hacer por ti</span></h2>
            <p style={{ color: "#7a8e6e", fontSize: 16, lineHeight: 1.7 }}>Soluciones tecnológicas end-to-end: desarrollo web fullstack, sistemas empresariales, microservicios, infraestructura de redes y capacitación especializada.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 20 }}>
            {SERVICES.map((s, i) => (
              <div key={i} className="service-card">
                <div style={{ fontSize: 40, marginBottom: 20 }}>{s.icon}</div>
                <h3 className="lilita" style={{ fontSize: 22, color: "#eef5ec", marginBottom: 12 }}>{s.title}</h3>
                <p style={{ color: "#7a8e6e", fontSize: 15, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 60 }}>
            <p style={{ fontSize: 13, color: "#596858", letterSpacing: "0.15em", fontWeight: 600, marginBottom: 20 }}>TECNOLOGÍAS & HERRAMIENTAS</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {SKILLS.map(s => <span key={s} className="skill-chip">{s}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section style={{ padding: "0 max(24px,7vw) 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label">// Experiencia</p>
            <h2 className="section-title">Trayectoria<br /><span style={{ color: "#4a6a3f" }}>profesional</span></h2>
          </div>
          <div style={{ borderLeft: "1px solid rgba(57,69,49,.25)", paddingLeft: 32 }}>
            {EXPERIENCE.map((e, i) => (
              <div key={i} style={{ position: "relative", paddingBottom: 36 }}>
                <div className="exp-dot" style={{ position: "absolute", left: -37, top: 6 }} />
                <div className="lilita" style={{ fontSize: 19, color: "#eef5ec", marginBottom: 4 }}>
                  {e.role} <span style={{ color: "#596858", fontWeight: 400, fontSize: 15, fontFamily: "'DM Sans',sans-serif" }}>@ {e.company}</span>
                </div>
                <div style={{ color: "#7a8e6e", fontSize: 15 }}>{e.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" style={{ padding: "0 max(24px,7vw) 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label">// Portfolio</p>
            <h2 className="section-title">Certificados &<br /><span style={{ color: "#4a6a3f" }}>formación</span></h2>
            <p style={{ color: "#7a8e6e", fontSize: 16 }}>Más de 800 horas lectivas acumuladas en formación especializada.</p>
          </div>
          <div style={{ background: "rgba(57,69,49,.07)", border: "1px solid rgba(57,69,49,.2)", borderRadius: 20, padding: "30px 34px", marginBottom: 32, display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ fontSize: 52 }}>🎓</div>
            <div>
              <div className="lilita" style={{ fontSize: 22, color: "#eef5ec", marginBottom: 4 }}>Bachiller en Ingeniería de Sistemas e Informática</div>
              <div style={{ color: "#7d9a6d", fontSize: 15, marginBottom: 4 }}>Universidad Nacional Amazónica de Madre de Dios – UNAMAD</div>
              <div style={{ color: "#596858", fontSize: 14 }}>Titulado el 19 de julio de 2021 · Puerto Maldonado, Perú</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14 }}>
            {CERTS.map((c, i) => (
              <div key={i} className="cert-card">
                <div style={{ width: 44, height: 44, borderRadius: 10, flexShrink: 0, background: "rgba(57,69,49,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📜</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e0ede0", marginBottom: 4 }}>{c.title}</div>
                  <div style={{ fontSize: 13, color: "#4a6a3f", marginBottom: 2 }}>{c.org}</div>
                  <div style={{ fontSize: 12, color: "#596858" }}>{c.year} · {c.hours}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" style={{ padding: "0 max(24px,7vw) 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }}>
            <p className="section-label">// Blog</p>
            <h2 className="section-title">Artículos &<br /><span style={{ color: "#4a6a3f" }}>recursos</span></h2>
          </div>
          {BLOG_POSTS.map((post, i) => (
            <div key={i} className="blog-row">
              <span style={{ fontSize: 12, color: "#596858", fontWeight: 600, minWidth: 44 }}>{post.date}</span>
              <span className="tag">{post.tag}</span>
              <span className="blog-title">{post.title}</span>
              <span style={{ marginLeft: "auto", color: "#596858", fontSize: 20 }}>→</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO — solo datos, sin formulario */}
      <section id="contacto" style={{ padding: "0 max(24px,7vw) 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>

          {/* CTA Banner */}
          <div style={{ borderRadius: 28, padding: "64px 52px", background: "linear-gradient(135deg,rgba(57,69,49,.18),rgba(45,57,38,.08))", border: "1px solid rgba(57,69,49,.25)", marginBottom: 60, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 32 }}>
            <Orb style={{ width: 300, height: 300, top: -80, right: -60, background: "radial-gradient(circle,rgba(57,69,49,.2) 0%,transparent 70%)" }} />
            <div>
              <h2 className="lilita" style={{ fontSize: "clamp(24px,4vw,44px)", color: "#eef5ec", marginBottom: 14 }}>
                ¿Necesitas soporte TI<br />o un proyecto web?
              </h2>
              <p style={{ color: "#7a8e6e", fontSize: 16 }}>Estoy disponible. Conversemos.</p>
            </div>
            <button className="cta-btn cta-primary" style={{ fontSize: 16, padding: "18px 44px" }}>Hablemos →</button>
          </div>

          {/* Solo datos de contacto */}
          <div style={{ maxWidth: 520 }}>
            <p className="section-label">// Contacto</p>
            <h2 className="section-title" style={{ fontSize: "clamp(24px,3vw,40px)", marginBottom: 28 }}>
              Ponte en<br /><span style={{ color: "#4a6a3f" }}>contacto</span>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                ["📞", "915 107 935"],
                ["📧", "faro_vidal@hotmail.com"],
                ["📧", "roquemamanialfonsovidal@gmail.com"],
                ["📍", "Jr. Salaverry 109, Magdalena del Mar, Lima"],
                ["🎓", "UNAMAD – Ing. Sistemas e Informática"]
              ].map(([icon, val]) => (
                <div key={val} style={{ display: "flex", alignItems: "flex-start", gap: 14, fontSize: 16, color: "#7a8e6e" }}>
                  <span style={{ flexShrink: 0, fontSize: 18 }}>{icon}</span> {val}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,.05)", padding: "30px max(24px,7vw)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div className="lilita" style={{ fontSize: 20, color: "#eef5ec" }}>Vidal<span style={{ color: "#94A885" }}>.</span></div>
        <div style={{ fontSize: 13, color: "#3d4d36" }}>© 2025 A. Vidal Roque Mamani · Lima, Perú</div>
        <div style={{ display: "flex", gap: 24 }}>
          {["LinkedIn", "GitHub", "Correo"].map(s => (
            <span key={s} style={{ fontSize: 13, color: "#596858", cursor: "pointer", transition: "color .2s" }}
              onMouseEnter={e => e.target.style.color = "#94A885"}
              onMouseLeave={e => e.target.style.color = "#596858"}>{s}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}