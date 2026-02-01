import { useState, useEffect, useRef } from "react";

/* ─── DATA ─── */
const SPORTS_INDOOR = [
  { name: "Football", icon: "⚽" },
  { name: "Box Cricket", icon: "🏏" },
  { name: "Kickboxing", icon: "🥊" },
  { name: "Mini Gym", icon: "💪" },
  { name: "Table Tennis", icon: "🏓" },
  { name: "Fencing", icon: "⚔️" },
];
const SPORTS_OUTDOOR = [
  { name: "Tennis Cricket", icon: "🏏" },
  { name: "Silambam", icon: "🥍" },
  { name: "Archery", icon: "🎯" },
  { name: "Volleyball", icon: "🏐" },
  { name: "Kabaddi", icon: "🤼" },
  { name: "Karate", icon: "🥋" },
];
const PARTNERS = [
  "FC TAMILIONS",
  "HAMMERPRO KICKBOXING",
  "MAK TABLE TENNIS",
  "KING STAR CRICKET",
  "ROYAL KINGS ARCHERY",
  "SILAMBAM",
];
const FEATURES = [
  { title: "Sports Infrastructure", desc: "World-class indoor & outdoor facilities built to international standards for training and play." },
  { title: "Coaching & Training", desc: "Qualified, experienced coaches across every sport — skill development for all ages and levels." },
  { title: "Guest Play & Memberships", desc: "Walk-in friendly or commit to a membership. Play your way, any day." },
  { title: "Corporate Events", desc: "Host team-building events, inter-company tournaments, and branded sporting occasions." },
  { title: "Refreshments & Nutrition", desc: "On-site wellness refreshments to fuel your game before, during and after." },
  { title: "Sports Goods Store", desc: "Premium gear and equipment available for purchase right at the facility." },
];
const TIMELINE = [
  { year: "2018", label: "Journey Begins", desc: "Stepped into the sports industry with passion and purpose." },
  { year: "2021", label: "5Rings Launched", desc: "Inaugurated as a Multi Sports Facility with the mantra 'Everyone is our customer'." },
  { year: "2024", label: "Sports Tech", desc: "Expanded into sports technology — slot booking, coaching modules & more." },
  { year: "2025", label: "Food Tech", desc: "Ventured into food tech, powering wellness and nutrition for athletes." },
  { year: "2026", label: "New Arena", desc: "Opened a brand-new facility in Ayanambakkam, Chennai." },
];
const TECH_STAGES = [
  { stage: "01", title: "Slot Booking", desc: "Book sports venues instantly — block time slots for guest play, events, and tournaments." },
  { stage: "02", title: "Coaching Module", desc: "Academies monitor students, attendance, fees, compliance, and performance in one place." },
  { stage: "03", title: "Connection Hub", desc: "Sportsmen host, organize fixtures and split payments for public team matches." },
  { stage: "04", title: "Listing Platform", desc: "Coaches list themselves online. Students find, evaluate and connect with the best." },
];

/* ─── HOOKS ─── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ─── STYLES ─── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Barlow:ital,wght@0,300;0,400;0,500;1,300&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg:#0a0a0a;
    --surface:#111111;
    --surface2:#161616;
    --text:#f0f0f0;
    --dim:#5c5c5c;
    --accent:#c8ff00;
    --accent2:#ff5a00;
    --orange:#ff5a00;
  }
  html{scroll-behavior:smooth}
  body{
    font-family:'Barlow',sans-serif;
    background:var(--bg);color:var(--text);
    overflow-x:hidden;-webkit-font-smoothing:antialiased;
  }

  /* ── NAV ── */
  .nav{
    position:fixed;top:0;left:0;right:0;z-index:100;
    padding:20px 48px;display:flex;justify-content:space-between;align-items:center;
    transition:background .4s,padding .4s,backdrop-filter .4s;
  }
  .nav.scrolled{background:rgba(10,10,10,.88);backdrop-filter:blur(14px);padding:14px 48px;border-bottom:1px solid rgba(200,255,0,.08)}
  .nav-brand{display:flex;align-items:center;gap:10px}
  .nav-logo-icon{
    width:32px;height:32px;position:relative;
  }
  .nav-logo-icon .ring{
    position:absolute;border-radius:50%;border:2.5px solid var(--accent);
  }
  .nav-logo-icon .r1{width:32px;height:32px;top:0;left:0}
  .nav-logo-icon .r2{width:22px;height:22px;top:5px;left:5px;border-color:var(--orange)}
  .nav-logo-icon .r3{width:12px;height:12px;top:10px;left:10px;border-color:var(--accent)}
  .nav-brand-text{font-family:'Oswald',sans-serif;font-size:1.35rem;font-weight:600;letter-spacing:3px;color:var(--text)}
  .nav-links{display:flex;gap:32px}
  .nav-links a{
    color:var(--dim);text-decoration:none;font-size:.75rem;
    letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
    transition:color .3s;position:relative;
  }
  .nav-links a::after{content:'';position:absolute;bottom:-5px;left:0;width:0;height:2px;background:var(--accent);transition:width .3s}
  .nav-links a:hover{color:var(--accent)}
  .nav-links a:hover::after{width:100%}
  .nav-cta{
    padding:9px 22px;border-radius:4px;background:var(--accent);color:#0a0a0a;
    font-family:'Oswald',sans-serif;font-size:.75rem;font-weight:600;letter-spacing:2px;
    text-transform:uppercase;text-decoration:none;transition:box-shadow .3s,transform .2s;
  }
  .nav-cta:hover{box-shadow:0 0 24px rgba(200,255,0,.3);transform:translateY(-1px)}

  /* ── HERO ── */
  .hero{
    min-height:100vh;position:relative;overflow:hidden;
    display:flex;flex-direction:column;justify-content:flex-end;
    padding:0 48px 100px;
  }
  .hero-bg-lines{
    position:absolute;inset:0;
    background:repeating-linear-gradient(
      105deg,transparent 0px,transparent 58px,rgba(200,255,0,.03) 58px,rgba(200,255,0,.03) 60px
    );
    pointer-events:none;
  }
  .hero-glow1{
    position:absolute;top:-10%;right:-5%;width:800px;height:800px;
    background:radial-gradient(circle,rgba(200,255,0,.09) 0%,transparent 65%);
    pointer-events:none;filter:blur(60px);
  }
  .hero-glow2{
    position:absolute;bottom:-15%;left:-8%;width:600px;height:600px;
    background:radial-gradient(circle,rgba(255,90,0,.06) 0%,transparent 65%);
    pointer-events:none;filter:blur(80px);
  }
  .hero-diagonal{
    position:absolute;bottom:0;left:0;right:0;height:200px;
    background:var(--bg);clip-path:polygon(0 60%,100% 0,100% 100%,0 100%);
    z-index:2;pointer-events:none;
  }
  .hero-eyebrow{
    font-size:.72rem;letter-spacing:5px;text-transform:uppercase;
    color:var(--accent);margin-bottom:20px;z-index:2;
    opacity:0;animation:slideUp .7s .2s forwards;
  }
  .hero-title{
    font-family:'Oswald',sans-serif;font-weight:700;
    font-size:clamp(4.5rem,11vw,10rem);
    line-height:.92;text-transform:uppercase;color:var(--text);z-index:2;
    opacity:0;animation:slideUp .9s .4s forwards;
  }
  .hero-title .outline{
    -webkit-text-stroke:2px var(--accent);color:transparent;
  }
  .hero-title .orange{color:var(--orange)}
  .hero-bottom{
    display:flex;justify-content:space-between;align-items:flex-end;
    margin-top:52px;z-index:2;
    opacity:0;animation:slideUp .7s .8s forwards;
  }
  .hero-desc{color:var(--dim);font-size:.95rem;line-height:1.8;max-width:400px;font-weight:300}
  .hero-stats{display:flex;gap:48px}
  .hero-stat-val{font-family:'Oswald',sans-serif;font-size:2rem;font-weight:600;color:var(--accent)}
  .hero-stat-label{font-size:.68rem;letter-spacing:2px;text-transform:uppercase;color:var(--dim);margin-top:2px}

  @keyframes slideUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}

  /* ── SECTION COMMONS ── */
  .section{padding:130px 48px}
  .section-tag{
    display:inline-flex;align-items:center;gap:10px;
    font-size:.68rem;letter-spacing:4px;text-transform:uppercase;color:var(--accent);margin-bottom:14px;
  }
  .section-tag::before{content:'';width:20px;height:2px;background:var(--accent)}
  .section-title{
    font-family:'Oswald',sans-serif;font-weight:700;
    font-size:clamp(2.4rem,4.5vw,3.6rem);text-transform:uppercase;
    line-height:1.05;color:var(--text);
  }
  .section-title .accent{color:var(--accent)}
  .section-title .orange{color:var(--orange)}

  /* ── MARQUEE ── */
  .marquee-wrap{overflow:hidden;padding:28px 0;background:var(--surface);border-top:1px solid rgba(200,255,0,.08);border-bottom:1px solid rgba(200,255,0,.08)}
  .marquee-track{display:flex;animation:marquee 22s linear infinite;white-space:nowrap}
  .marquee-item{
    font-family:'Oswald',sans-serif;font-size:1.05rem;font-weight:500;
    letter-spacing:3px;text-transform:uppercase;color:var(--dim);
    padding:0 48px;display:flex;align-items:center;gap:16px;flex-shrink:0;
  }
  .marquee-dot{width:6px;height:6px;border-radius:50%;background:var(--accent);flex-shrink:0}
  @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}

  /* ── SPORTS GRID ── */
  .sports-header{max-width:1100px;margin:0 auto 70px}
  .sports-tabs{display:flex;gap:8px;margin-top:32px}
  .sports-tab{
    padding:8px 20px;border-radius:24px;border:1px solid rgba(255,255,255,.08);
    background:transparent;color:var(--dim);font-family:'Barlow',sans-serif;font-size:.78rem;
    letter-spacing:2px;text-transform:uppercase;cursor:pointer;transition:all .3s;
  }
  .sports-tab.active{background:var(--accent);color:#0a0a0a;border-color:var(--accent);font-weight:600}
  .sports-tab:hover:not(.active){border-color:var(--accent);color:var(--accent)}
  .sports-grid{
    max-width:1100px;margin:0 auto;
    display:grid;grid-template-columns:repeat(3,1fr);gap:16px;
  }
  .sport-card{
    background:var(--surface);border:1px solid rgba(255,255,255,.05);border-radius:16px;
    padding:36px 28px;display:flex;align-items:center;gap:22px;
    transition:transform .3s,border-color .3s,background .3s;cursor:default;
    opacity:0;transform:translateY(20px);transition:opacity .5s,transform .5s,border-color .3s,background .3s;
  }
  .sport-card.visible{opacity:1;transform:translateY(0)}
  .sport-card:hover{border-color:rgba(200,255,0,.25);background:#181818;transform:translateY(-3px)}
  .sport-card-icon{font-size:2rem;line-height:1}
  .sport-card-name{font-family:'Oswald',sans-serif;font-size:1.05rem;font-weight:500;letter-spacing:2px;text-transform:uppercase;color:var(--text)}

  /* ── TIMELINE ── */
  .timeline-wrap{max-width:900px;margin:0 auto;position:relative;padding-top:40px}
  .timeline-line{
    position:absolute;left:50%;top:0;bottom:0;width:2px;
    background:linear-gradient(180deg,var(--accent),var(--orange),transparent);
    transform:translateX(-50%);
  }
  .timeline-item{
    display:grid;grid-template-columns:1fr 60px 1fr;align-items:start;gap:0;
    margin-bottom:48px;
  }
  .timeline-item:nth-child(odd) .tl-content{grid-column:1;text-align:right;padding-right:40px}
  .timeline-item:nth-child(odd) .tl-dot{grid-column:2}
  .timeline-item:nth-child(even) .tl-content{grid-column:3;text-align:left;padding-left:40px}
  .timeline-item:nth-child(even) .tl-dot{grid-column:2;grid-row:1}
  .tl-dot{
    width:14px;height:14px;border-radius:50%;background:var(--accent);
    border:3px solid var(--bg);justify-self:center;margin-top:6px;
    box-shadow:0 0 12px rgba(200,255,0,.4);
  }
  .tl-year{font-family:'Oswald',sans-serif;font-size:1.8rem;font-weight:700;color:var(--accent);margin-bottom:4px}
  .tl-label{font-family:'Oswald',sans-serif;font-size:.95rem;font-weight:500;letter-spacing:2px;text-transform:uppercase;color:var(--text);margin-bottom:6px}
  .tl-desc{font-size:.82rem;color:var(--dim);line-height:1.6;font-weight:300}
  .timeline-item{opacity:0;transform:translateY(16px);transition:opacity .6s,transform .6s}
  .timeline-item.visible{opacity:1;transform:translateY(0)}

  /* ── FEATURES ── */
  .features-grid{
    max-width:1100px;margin:0 auto;
    display:grid;grid-template-columns:repeat(3,1fr);gap:20px;
  }
  .feature-card{
    background:var(--surface);border:1px solid rgba(255,255,255,.05);border-radius:18px;
    padding:36px 28px;position:relative;overflow:hidden;
    opacity:0;transform:translateY(22px);transition:opacity .6s,transform .6s,border-color .3s;
  }
  .feature-card.visible{opacity:1;transform:translateY(0)}
  .feature-card:hover{border-color:rgba(200,255,0,.2)}
  .feature-card::before{
    content:'';position:absolute;top:0;left:0;right:0;height:2px;
    background:linear-gradient(90deg,var(--accent),var(--orange));opacity:0;transition:opacity .3s;
  }
  .feature-card:hover::before{opacity:1}
  .feature-num{font-family:'Oswald',sans-serif;font-size:2.8rem;font-weight:700;color:rgba(200,255,0,.08);margin-bottom:16px}
  .feature-title{font-family:'Oswald',sans-serif;font-size:1rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--text);margin-bottom:10px}
  .feature-desc{font-size:.8rem;color:var(--dim);line-height:1.7;font-weight:300}

  /* ── TECH ── */
  .tech-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .tech-card{
    background:var(--surface);border:1px solid rgba(255,255,255,.05);border-radius:18px;
    padding:40px 32px;position:relative;overflow:hidden;
    opacity:0;transform:translateX(-24px);transition:opacity .6s,transform .6s,border-color .3s;
  }
  .tech-card.visible{opacity:1;transform:translateX(0)}
  .tech-card:hover{border-color:rgba(255,90,0,.25)}
  .tech-stage{
    font-family:'Oswald',sans-serif;font-size:.75rem;font-weight:600;letter-spacing:3px;
    color:var(--orange);margin-bottom:14px;display:flex;align-items:center;gap:10px;
  }
  .tech-stage::after{content:'';flex:1;height:1px;background:rgba(255,90,0,.2)}
  .tech-title{font-family:'Oswald',sans-serif;font-size:1.2rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--text);margin-bottom:10px}
  .tech-desc{font-size:.8rem;color:var(--dim);line-height:1.7;font-weight:300}

  /* ── CONTACT ── */
  .contact-wrap{
    max-width:1100px;margin:0 auto;
    display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;
  }
  .contact-left .section-title{margin-bottom:20px}
  .contact-left .contact-sub{color:var(--dim);font-size:.9rem;line-height:1.8;font-weight:300;margin-bottom:32px}
  .contact-info-row{display:flex;align-items:center;gap:14px;margin-bottom:18px}
  .contact-info-icon{width:38px;height:38px;border-radius:10px;background:rgba(200,255,0,.08);display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0}
  .contact-info-label{font-size:.68rem;letter-spacing:2px;text-transform:uppercase;color:var(--dim);margin-bottom:2px}
  .contact-info-val{font-size:.85rem;color:var(--text);font-weight:500}
  .contact-right{
    background:var(--surface);border:1px solid rgba(255,255,255,.06);border-radius:24px;
    padding:44px;
  }
  .contact-right-title{font-family:'Oswald',sans-serif;font-size:1.1rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--text);margin-bottom:24px}
  .contact-input{
    width:100%;padding:13px 18px;border-radius:10px;
    border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);
    color:var(--text);font-family:'Barlow',sans-serif;font-size:.85rem;
    margin-bottom:12px;outline:none;transition:border-color .3s;
  }
  .contact-input::placeholder{color:var(--dim)}
  .contact-input:focus{border-color:rgba(200,255,0,.35)}
  .contact-input-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  textarea.contact-input{resize:none;height:100px}
  .contact-btn{
    width:100%;padding:13px;border:none;border-radius:10px;
    background:var(--accent);color:#0a0a0a;font-family:'Oswald',sans-serif;
    font-size:.8rem;font-weight:600;letter-spacing:3px;text-transform:uppercase;
    cursor:pointer;transition:box-shadow .3s,transform .2s;margin-top:4px;
  }
  .contact-btn:hover{box-shadow:0 0 28px rgba(200,255,0,.3);transform:translateY(-1px)}

  /* ── FOOTER ── */
  .footer{
    padding:36px 48px;border-top:1px solid rgba(255,255,255,.05);
    display:flex;justify-content:space-between;align-items:center;
  }
  .footer-left{display:flex;align-items:center;gap:12px}
  .footer-brand{font-family:'Oswald',sans-serif;font-size:1rem;font-weight:600;letter-spacing:3px;color:var(--text)}
  .footer-copy{font-size:.72rem;color:var(--dim);letter-spacing:1px}
  .footer-links{display:flex;gap:24px}
  .footer-links a{color:var(--dim);font-size:.72rem;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none;transition:color .3s}
  .footer-links a:hover{color:var(--accent)}

  /* ── REVEAL UTIL ── */
  .reveal{opacity:0;transform:translateY(20px);transition:opacity .7s,transform .7s}
  .reveal.visible{opacity:1;transform:translateY(0)}
`;

/* ─── COMPONENTS ─── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-brand">
        <div className="nav-logo-icon">
          <div className="ring r1" /><div className="ring r2" /><div className="ring r3" />
        </div>
        <span className="nav-brand-text">5RINGS</span>
      </div>
      <div className="nav-links">
        <a href="#sports">Sports</a>
        <a href="#story">Story</a>
        <a href="#features">Facilities</a>
        <a href="#tech">Tech</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="#contact" className="nav-cta">Book Now</a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-lines" />
      <div className="hero-glow1" /><div className="hero-glow2" />
      <div className="hero-diagonal" />
      <div className="hero-eyebrow">Multi Sports Facility · Chennai</div>
      <h1 className="hero-title">
        Play<br /><span className="outline">Every</span><br /><span className="orange">Sport.</span>
      </h1>
      <div className="hero-bottom">
        <p className="hero-desc">
          India's one-stop multi-sport destination — where families, clubs, and champions unite under one roof. Train. Compete. Thrive.
        </p>
        <div className="hero-stats">
          <div><div className="hero-stat-val">10+</div><div className="hero-stat-label">Sports</div></div>
          <div><div className="hero-stat-val">6+</div><div className="hero-stat-label">Club Partners</div></div>
          <div><div className="hero-stat-val">Since<br/>2021</div><div className="hero-stat-label">Est.</div></div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...PARTNERS, ...PARTNERS];
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {items.map((p, i) => (
          <div className="marquee-item" key={i}>
            <div className="marquee-dot" />{p}
          </div>
        ))}
      </div>
    </div>
  );
}

function Sports() {
  const [tab, setTab] = useState("indoor");
  const list = tab === "indoor" ? SPORTS_INDOOR : SPORTS_OUTDOOR;
  const cardRefs = useRef([]);
  const [visible, setVisible] = useState({});
  const [headerRef, headerVis] = useInView();

  useEffect(() => {
    setVisible({});
    const timers = list.map((_, i) =>
      setTimeout(() => setVisible(v => ({ ...v, [i]: true })), 100 + i * 90)
    );
    return () => timers.forEach(clearTimeout);
  }, [tab]);

  useEffect(() => {
    const obs = list.map((_, i) => {
      const el = cardRefs.current[i];
      if (!el) return null;
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(v => ({ ...v, [i]: true })); }, { threshold: 0.15 });
      o.observe(el);
      return o;
    });
    return () => obs.forEach(o => o?.disconnect());
  }, [tab]);

  return (
    <section className="section" id="sports">
      <div className="sports-header" ref={headerRef} style={{ opacity: headerVis ? 1 : 0, transform: headerVis ? "none" : "translateY(20px)", transition: "all .7s" }}>
        <div className="section-tag">What We Offer</div>
        <h2 className="section-title">Play the <span className="accent">sport</span><br />you love</h2>
        <div className="sports-tabs">
          <button className={`sports-tab ${tab === "indoor" ? "active" : ""}`} onClick={() => setTab("indoor")}>Indoor</button>
          <button className={`sports-tab ${tab === "outdoor" ? "active" : ""}`} onClick={() => setTab("outdoor")}>Outdoor</button>
        </div>
      </div>
      <div className="sports-grid">
        {list.map((s, i) => (
          <div key={s.name} ref={el => cardRefs.current[i] = el} className={`sport-card ${visible[i] ? "visible" : ""}`} style={{ transitionDelay: `${i * 0.06}s` }}>
            <div className="sport-card-icon">{s.icon}</div>
            <div className="sport-card-name">{s.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  const [headerRef, headerVis] = useInView();
  const itemRefs = useRef([]);
  const [visible, setVisible] = useState({});
  useEffect(() => {
    const obs = TIMELINE.map((_, i) => {
      const el = itemRefs.current[i];
      if (!el) return null;
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(v => ({ ...v, [i]: true })); }, { threshold: 0.2 });
      o.observe(el);
      return o;
    });
    return () => obs.forEach(o => o?.disconnect());
  }, []);
  return (
    <section className="section" id="story" style={{ background: "linear-gradient(180deg, var(--bg) 0%, #0d0d0d 50%, var(--bg) 100%)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto 60px", textAlign: "center" }} ref={headerRef}>
        <div className="section-tag" style={{ justifyContent: "center", opacity: headerVis ? 1 : 0, transition: "opacity .6s" }}>Our Story</div>
        <h2 className="section-title" style={{ opacity: headerVis ? 1 : 0, transform: headerVis ? "none" : "translateY(18px)", transition: "all .7s .1s" }}>The journey that<br /><span className="orange">built</span> <span className="accent">5Rings</span></h2>
      </div>
      <div className="timeline-wrap">
        <div className="timeline-line" />
        {TIMELINE.map((t, i) => (
          <div key={t.year} ref={el => itemRefs.current[i] = el} className={`timeline-item ${visible[i] ? "visible" : ""}`} style={{ transitionDelay: `${i * 0.12}s` }}>
            <div className="tl-content" style={i % 2 === 0 ? { gridColumn: 1, textAlign: "right", paddingRight: 40 } : { gridColumn: 3, textAlign: "left", paddingLeft: 40 }}>
              <div className="tl-year">{t.year}</div>
              <div className="tl-label">{t.label}</div>
              <div className="tl-desc">{t.desc}</div>
            </div>
            <div className="tl-dot" style={i % 2 === 0 ? { gridColumn: 2 } : { gridColumn: 2, gridRow: 1 }} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const [headerRef, headerVis] = useInView();
  const cardRefs = useRef([]);
  const [visible, setVisible] = useState({});
  useEffect(() => {
    const obs = FEATURES.map((_, i) => {
      const el = cardRefs.current[i];
      if (!el) return null;
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(v => ({ ...v, [i]: true })); }, { threshold: 0.15 });
      o.observe(el);
      return o;
    });
    return () => obs.forEach(o => o?.disconnect());
  }, []);
  return (
    <section className="section" id="features">
      <div style={{ maxWidth: 1100, margin: "0 auto 64px" }} ref={headerRef}>
        <div className="section-tag" style={{ opacity: headerVis ? 1 : 0, transition: "opacity .6s" }}>Facilities</div>
        <h2 className="section-title" style={{ opacity: headerVis ? 1 : 0, transform: headerVis ? "none" : "translateY(18px)", transition: "all .7s .1s" }}>Everything you need<br /><span className="accent">under one roof</span></h2>
      </div>
      <div className="features-grid">
        {FEATURES.map((f, i) => (
          <div key={f.title} ref={el => cardRefs.current[i] = el} className={`feature-card ${visible[i] ? "visible" : ""}`} style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
            <div className="feature-num">{String(i + 1).padStart(2, "0")}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Tech() {
  const [headerRef, headerVis] = useInView();
  const cardRefs = useRef([]);
  const [visible, setVisible] = useState({});
  useEffect(() => {
    const obs = TECH_STAGES.map((_, i) => {
      const el = cardRefs.current[i];
      if (!el) return null;
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(v => ({ ...v, [i]: true })); }, { threshold: 0.15 });
      o.observe(el);
      return o;
    });
    return () => obs.forEach(o => o?.disconnect());
  }, []);
  return (
    <section className="section" id="tech" style={{ background: "linear-gradient(180deg, var(--bg) 0%, #0d0d0d 50%, var(--bg) 100%)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto 64px" }} ref={headerRef}>
        <div className="section-tag" style={{ opacity: headerVis ? 1 : 0, transition: "opacity .6s" }}>Sports Tech</div>
        <h2 className="section-title" style={{ opacity: headerVis ? 1 : 0, transform: headerVis ? "none" : "translateY(18px)", transition: "all .7s .1s" }}>The future of<br /><span className="orange">sports</span> is <span className="accent">digital</span></h2>
      </div>
      <div className="tech-grid">
        {TECH_STAGES.map((t, i) => (
          <div key={t.stage} ref={el => cardRefs.current[i] = el} className={`tech-card ${visible[i] ? "visible" : ""}`} style={{ transitionDelay: `${(i % 2) * 0.15}s` }}>
            <div className="tech-stage">STAGE {t.stage}</div>
            <div className="tech-title">{t.title}</div>
            <div className="tech-desc">{t.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [headerRef, headerVis] = useInView();
  const [form, setForm] = useState({ name: "", email: "", sport: "", msg: "" });
  const [sent, setSent] = useState(false);
  const change = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = () => { setSent(true); setForm({ name: "", email: "", sport: "", msg: "" }); setTimeout(() => setSent(false), 3000); };
  return (
    <section className="section" id="contact">
      <div className="contact-wrap">
        <div className="contact-left" ref={headerRef} style={{ opacity: headerVis ? 1 : 0, transform: headerVis ? "none" : "translateY(20px)", transition: "all .7s" }}>
          <div className="section-tag">Get In Touch</div>
          <h2 className="section-title">Ready to<br /><span className="accent">play?</span></h2>
          <p className="contact-sub">Book a slot, join a membership, or simply drop by. We welcome everyone — that's our promise.</p>
          <div className="contact-info-row">
            <div className="contact-info-icon">📍</div>
            <div><div className="contact-info-label">Facility</div><div className="contact-info-val">#90, 1st Main Rd, Ambattur Industrial Estate, Chennai 600058</div></div>
          </div>
          <div className="contact-info-row">
            <div className="contact-info-icon">📞</div>
            <div><div className="contact-info-label">Phone</div><div className="contact-info-val">+91 9150277760</div></div>
          </div>
          <div className="contact-info-row">
            <div className="contact-info-icon">✉️</div>
            <div><div className="contact-info-label">Email</div><div className="contact-info-val">info@5rings.in</div></div>
          </div>
          <div className="contact-info-row">
            <div className="contact-info-icon">🌐</div>
            <div><div className="contact-info-label">Website</div><div className="contact-info-val">www.5rings.in</div></div>
          </div>
        </div>
        <div className="contact-right">
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>✅</div>
              <div style={{ fontFamily: "'Oswald',sans-serif", fontSize: "1rem", letterSpacing: 2, textTransform: "uppercase", color: "var(--accent)", marginBottom: 6 }}>Message Sent!</div>
              <div style={{ color: "var(--dim)", fontSize: ".82rem" }}>We'll get back to you shortly.</div>
            </div>
          ) : (
            <>
              <div className="contact-right-title">Send Us a Message</div>
              <div className="contact-input-row">
                <input className="contact-input" placeholder="Your Name" value={form.name} onChange={change("name")} />
                <input className="contact-input" placeholder="Email" value={form.email} onChange={change("email")} />
              </div>
              <input className="contact-input" placeholder="Sport of Interest" value={form.sport} onChange={change("sport")} />
              <textarea className="contact-input" placeholder="Your message..." value={form.msg} onChange={change("msg")} />
              <button className="contact-btn" onClick={submit}>Send Message</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <span className="footer-brand">5RINGS</span>
        <span style={{ color: "var(--dim)", fontSize: ".65rem" }}>·</span>
        <span className="footer-copy">© 2026 FiveRings Sports Pvt Ltd</span>
      </div>
      <div className="footer-links">
        <a href="#">Instagram</a>
        <a href="#">Facebook</a>
        <a href="#">WhatsApp</a>
      </div>
    </footer>
  );
}

/* ─── APP ─── */
export default function App() {
  return (
    <>
      <style>{CSS}</style>
      <Nav />
      <Hero />
      <Marquee />
      <Sports />
      <Timeline />
      <Features />
      <Tech />
      <Contact />
      <Footer />
    </>
  );
}
