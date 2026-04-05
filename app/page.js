"use client";
import { useState } from "react";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #f5f0e8;
    --dark: #0f0e0c;
    --accent: #c8a84b;
    --gray: #6b6860;
    --light-gray: #e8e4dc;
  }

  body { background: var(--cream); }
  .page { min-height: 100vh; background: var(--cream); font-family: 'Outfit', sans-serif; color: var(--dark); overflow-x: hidden; }

  /* NAV */
  .nav { display: flex; align-items: center; justify-content: space-between; padding: 20px 40px; border-bottom: 1px solid rgba(0,0,0,0.08); position: sticky; top: 0; background: rgba(245,240,232,0.95); backdrop-filter: blur(10px); z-index: 100; }
  .logo { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 900; letter-spacing: -0.02em; }
  .logo span { color: var(--accent); }
  .nav-right { display: flex; align-items: center; gap: 16px; }
  .nav-phone { font-size: 14px; font-weight: 500; color: var(--dark); text-decoration: none; display: flex; align-items: center; gap: 6px; }
  .nav-phone:hover { color: var(--accent); }
  .nav-cta { background: var(--dark); color: var(--cream); border: none; border-radius: 100px; padding: 10px 24px; font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; }
  .nav-cta:hover { background: var(--accent); color: var(--dark); }

  /* HERO */
  .hero { padding: 90px 40px 70px; max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  .hero-tag { display: inline-flex; align-items: center; gap: 8px; background: var(--dark); color: var(--accent); border-radius: 100px; padding: 6px 16px; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 28px; }
  .hero-tag-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: blink 1.5s ease-in-out infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
  h1 { font-family: 'Playfair Display', serif; font-size: clamp(36px, 4vw, 54px); font-weight: 900; line-height: 1.08; letter-spacing: -0.03em; margin-bottom: 24px; }
  h1 em { color: var(--accent); font-style: italic; }
  .hero-desc { font-size: 17px; line-height: 1.7; color: var(--gray); margin-bottom: 20px; font-weight: 300; }
  .guarantee-badge { display: inline-flex; align-items: center; gap: 10px; background: #fff; border: 1.5px solid var(--accent); border-radius: 12px; padding: 12px 18px; margin-bottom: 28px; }
  .guarantee-icon { font-size: 20px; }
  .guarantee-text strong { display: block; font-size: 14px; color: var(--dark); }
  .guarantee-text span { color: var(--gray); font-size: 13px; font-weight: 300; }
  .btn-primary { background: var(--dark); color: var(--cream); border: none; border-radius: 100px; padding: 16px 32px; font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.25s; }
  .btn-primary:hover { background: var(--accent); color: var(--dark); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.15); }

  /* HERO VISUAL */
  .hero-visual { background: var(--dark); border-radius: 24px; padding: 28px; position: relative; overflow: hidden; }
  .hero-visual::before { content: ''; position: absolute; top: -60px; right: -60px; width: 200px; height: 200px; background: radial-gradient(circle, rgba(200,168,75,0.25) 0%, transparent 70%); }
  .card-header { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
  .card-dot { width: 10px; height: 10px; border-radius: 50%; }
  .preview-label { background: rgba(200,168,75,0.15); border: 1px solid rgba(200,168,75,0.3); border-radius: 8px; padding: 10px 14px; display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
  .preview-label-text { font-size: 12px; color: var(--accent); font-weight: 500; }
  .mock-browser { background: #1a1916; border-radius: 12px; overflow: hidden; margin-bottom: 16px; }
  .mock-bar { background: #252320; padding: 10px 16px; display: flex; align-items: center; gap: 8px; }
  .mock-dot { width: 8px; height: 8px; border-radius: 50%; }
  .mock-url { background: #1a1916; border-radius: 4px; padding: 4px 12px; flex: 1; font-size: 11px; color: #888; font-family: monospace; }
  .mock-content { padding: 18px; }
  .mock-hero-bar { height: 12px; background: var(--accent); border-radius: 4px; width: 60%; margin-bottom: 8px; opacity: 0.8; }
  .mock-sub-bar { height: 7px; background: #333; border-radius: 4px; width: 80%; margin-bottom: 5px; }
  .mock-sub-bar2 { height: 7px; background: #333; border-radius: 4px; width: 55%; margin-bottom: 16px; }
  .mock-btn-bar { height: 26px; background: var(--accent); border-radius: 6px; width: 35%; opacity: 0.9; }
  .flow-steps { display: flex; flex-direction: column; gap: 8px; }
  .flow-step { display: flex; align-items: center; gap: 10px; font-size: 12px; color: #666; }
  .flow-step-num { width: 20px; height: 20px; border-radius: 50%; background: rgba(200,168,75,0.2); color: var(--accent); font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .flow-step-active { color: #ccc; }

  /* HOW IT WORKS */
  .section { padding: 80px 40px; max-width: 1100px; margin: 0 auto; }
  .section-tag { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); margin-bottom: 16px; }
  h2 { font-family: 'Playfair Display', serif; font-size: clamp(26px, 3vw, 40px); font-weight: 900; line-height: 1.15; letter-spacing: -0.02em; margin-bottom: 48px; }
  .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .step { background: white; border-radius: 20px; padding: 28px 24px; border: 1px solid var(--light-gray); transition: all 0.2s; }
  .step:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.08); }
  .step-num { font-family: 'Playfair Display', serif; font-size: 40px; font-weight: 900; color: var(--light-gray); line-height: 1; margin-bottom: 14px; }
  .step h3 { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
  .step p { font-size: 13px; color: var(--gray); line-height: 1.6; font-weight: 300; }
  .step-highlight { border-color: var(--accent); background: #fffdf5; }
  .step-tag { display: inline-block; background: var(--accent); color: var(--dark); font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 100px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.06em; }

  /* TESTIMONIALE */
  .testimonials-section { background: white; padding: 80px 40px; }
  .testimonials-inner { max-width: 1100px; margin: 0 auto; }
  .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .testimonial-card { background: var(--cream); border-radius: 20px; padding: 28px; border: 1px solid var(--light-gray); position: relative; }
  .stars { color: var(--accent); font-size: 16px; margin-bottom: 14px; letter-spacing: 2px; }
  .testimonial-text { font-size: 14px; line-height: 1.7; color: var(--dark); font-weight: 300; margin-bottom: 20px; font-style: italic; }
  .testimonial-author { display: flex; align-items: center; gap: 12px; }
  .author-avatar { width: 40px; height: 40px; border-radius: 50%; background: var(--accent); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 16px; color: var(--dark); flex-shrink: 0; }
  .author-name { font-size: 14px; font-weight: 600; color: var(--dark); }
  .author-biz { font-size: 12px; color: var(--gray); font-weight: 300; }
  .quote-mark { position: absolute; top: 20px; right: 24px; font-size: 48px; color: var(--light-gray); font-family: 'Playfair Display', serif; line-height: 1; }

  /* PRICING + FORM */
  .pricing-wrap { background: var(--dark); border-radius: 32px; padding: 60px 40px; margin: 0 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
  .pricing-left h2 { color: var(--cream); margin-bottom: 16px; }
  .pricing-left p { color: #888; font-size: 16px; line-height: 1.7; font-weight: 300; }
  .price-tag { display: flex; align-items: baseline; gap: 8px; margin: 28px 0 20px; }
  .price-amount { font-family: 'Playfair Display', serif; font-size: 68px; font-weight: 900; color: var(--accent); line-height: 1; }
  .price-detail { color: #888; font-size: 14px; }
  .price-includes { list-style: none; margin-bottom: 28px; }
  .price-includes li { display: flex; align-items: center; gap: 10px; color: #aaa; font-size: 14px; font-weight: 300; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
  .price-includes li:last-child { border-bottom: none; }
  .check { color: var(--accent); }
  .guarantee-box { background: rgba(200,168,75,0.1); border: 1px solid rgba(200,168,75,0.25); border-radius: 14px; padding: 18px; }
  .guarantee-box-title { color: var(--accent); font-size: 13px; font-weight: 600; margin-bottom: 6px; }
  .guarantee-box-text { color: #888; font-size: 13px; font-weight: 300; line-height: 1.6; }

  /* FORM */
  .form-card { background: var(--cream); border-radius: 24px; padding: 36px; }
  .form-title { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 900; color: var(--dark); margin-bottom: 6px; }
  .form-sub { font-size: 13px; color: var(--gray); margin-bottom: 24px; font-weight: 300; }
  .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
  .form-group label { font-size: 11px; font-weight: 600; color: var(--dark); letter-spacing: 0.04em; text-transform: uppercase; }
  .form-group input, .form-group select, .form-group textarea { background: white; border: 1.5px solid var(--light-gray); border-radius: 10px; padding: 11px 14px; font-family: 'Outfit', sans-serif; font-size: 14px; color: var(--dark); outline: none; transition: all 0.2s; width: 100%; }
  .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(200,168,75,0.12); }
  .form-group textarea { resize: none; min-height: 72px; line-height: 1.5; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .submit-btn { width: 100%; padding: 15px; background: var(--dark); color: var(--cream); border: none; border-radius: 12px; font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.25s; margin-top: 6px; }
  .submit-btn:hover { background: var(--accent); color: var(--dark); }
  .form-note { font-size: 12px; color: var(--gray); text-align: center; margin-top: 10px; font-weight: 300; line-height: 1.5; }

  /* SUCCESS */
  .success { text-align: center; padding: 32px 16px; }
  .success-icon { font-size: 44px; margin-bottom: 14px; }
  .success h3 { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 900; margin-bottom: 10px; }
  .success p { color: var(--gray); font-size: 14px; font-weight: 300; line-height: 1.7; }
  .success-steps { background: rgba(200,168,75,0.1); border-radius: 12px; padding: 16px; margin-top: 20px; text-align: left; }
  .success-step { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--dark); padding: 6px 0; }

  /* FAQ */
  .faq-section { padding: 80px 40px; max-width: 800px; margin: 0 auto; }
  .faq-item { border-bottom: 1px solid var(--light-gray); }
  .faq-question { width: 100%; background: none; border: none; text-align: left; padding: 22px 0; font-family: 'Outfit', sans-serif; font-size: 16px; font-weight: 600; color: var(--dark); cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .faq-question:hover { color: var(--accent); }
  .faq-icon { font-size: 20px; color: var(--accent); flex-shrink: 0; transition: transform 0.2s; }
  .faq-icon.open { transform: rotate(45deg); }
  .faq-answer { font-size: 14px; color: var(--gray); line-height: 1.75; font-weight: 300; padding-bottom: 22px; }

  /* WHATSAPP */
  .whatsapp-btn { position: fixed; bottom: 28px; right: 28px; width: 58px; height: 58px; background: #25D366; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(37,211,102,0.4); cursor: pointer; z-index: 999; text-decoration: none; transition: all 0.2s; }
  .whatsapp-btn:hover { transform: scale(1.1); box-shadow: 0 6px 28px rgba(37,211,102,0.5); }
  .whatsapp-tooltip { position: absolute; right: 68px; background: var(--dark); color: white; font-size: 13px; font-family: 'Outfit', sans-serif; font-weight: 500; padding: 8px 14px; border-radius: 8px; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity 0.2s; }
  .whatsapp-btn:hover .whatsapp-tooltip { opacity: 1; }

  .footer { text-align: center; padding: 48px 40px; border-top: 1px solid var(--light-gray); color: var(--gray); font-size: 13px; font-weight: 300; margin-top: 40px; }
  .footer strong { color: var(--dark); font-weight: 600; }

  @media (max-width: 768px) {
    .nav { padding: 16px 20px; }
    .nav-phone { display: none; }
    .hero { grid-template-columns: 1fr; padding: 50px 20px 40px; gap: 32px; }
    .hero-visual { display: none; }
    .section { padding: 50px 20px; }
    .steps { grid-template-columns: 1fr 1fr; }
    .testimonials-section { padding: 60px 20px; }
    .testimonials-grid { grid-template-columns: 1fr; }
    .pricing-wrap { grid-template-columns: 1fr; margin: 0 20px; padding: 36px 24px; gap: 32px; }
    .form-row { grid-template-columns: 1fr; }
    .faq-section { padding: 60px 20px; }
    .whatsapp-btn { bottom: 20px; right: 20px; }
  }

  @media (max-width: 480px) {
    .steps { grid-template-columns: 1fr; }
  }
`;

const scrollToForm = () => document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" });

const testimonials = [
  { name: "Maria C.", biz: "Cofetăria Dulce Vis, Cluj", avatar: "M", stars: 5, text: "Sincer nu credeam că o să fie serios. Am completat formularul seara, a doua zi dimineața aveam link-ul. Site-ul arăta mai bine decât mă așteptam. Am plătit imediat." },
  { name: "Gheorghe T.", biz: "Instalații GT, București", avatar: "G", stars: 5, text: "Am tot amânat un site ani de zile pentru că mi se părea complicat și scump. Acești băieți mi-au rezolvat problema în 24 de ore. Recomand cu mare drag." },
  { name: "Andreea M.", biz: "Salon Bella, Timișoara", avatar: "A", stars: 5, text: "Ce mi-a plăcut cel mai mult e că am văzut demo-ul înainte să dau vreun ban. Nu am simțit niciun risc. Clienții mei deja mă găsesc pe Google după o săptămână." },
];

const faqs = [
  { q: "Chiar nu plătesc nimic dacă nu îmi place?", a: "Exact. Îți construim site-ul complet și îți trimitem un link de previzualizare live. Dacă nu ești mulțumit din orice motiv, nu plătești nimic. Fără întrebări, fără complicații." },
  { q: "Cât durează exact?", a: "Maximum 24 de ore de la momentul în care primim formularul tău completat. De obicei livrăm în 12-16 ore. Dacă ai urgență, scrie-ne pe WhatsApp și vedem ce putem face." },
  { q: "Pot să schimb textele și pozele după?", a: "Da. Îți dăm acces la un panou simplu de administrare unde poți schimba texte și imagini fără cunoștințe tehnice. Alternativ, ne trimiți un mesaj pe WhatsApp și facem noi modificările gratuit în primele 7 zile." },
  { q: "Ce se întâmplă după primul an de hosting gratuit?", a: "Hosting-ul costă 50€/an începând cu anul 2. Poți reînnoi sau muta site-ul oriunde dorești — codul îți aparține complet." },
  { q: "Cum arată site-ul pe telefon?", a: "Toate site-urile noastre sunt optimizate complet pentru mobil. Peste 70% din clienții tăi vor accesa site-ul de pe telefon, așa că asta e o prioritate pentru noi." },
  { q: "Am nevoie de domeniu propriu?", a: "Domeniul .ro este inclus în pachet. Dacă ai deja un domeniu, îl putem folosi pe acela fără costuri suplimentare." },
];

export default function App() {
  const [form, setForm] = useState({ name: "", business: "", type: "", description: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
const submit = async () => {
  if (!form.name || !form.business || !form.email) return;
  await fetch("https://formspree.io/f/xpqooeyd", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  setSubmitted(true);
};
```

Salvează cu **Cmd+S** apoi în Terminal:
```
git add .
git commit -m "adaug formspree"
git push
  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  return (
    <>
      <style>{S}</style>
      <div className="page">

        {/* NAV */}
        <nav className="nav">
          <div className="logo">site<span>rapid</span>.ro</div>
          <div className="nav-right">
            <a href="tel:+40734099555" className="nav-phone">📞 0734 099 555</a>
            <button className="nav-cta" onClick={scrollToForm}>Vreau site-ul meu →</button>
          </div>
        </nav>

        {/* HERO */}
        <div className="hero">
          <div>
            <div className="hero-tag"><div className="hero-tag-dot" />Livrat în 24 de ore</div>
            <h1>Vezi site-ul tău <em>înainte</em> să plătești un leu.</h1>
            <p className="hero-desc">Completezi un formular, noi construim site-ul și îți trimitem un link de previzualizare. Plătești doar dacă ești mulțumit.</p>
            <div className="guarantee-badge">
              <div className="guarantee-icon">🛡️</div>
              <div className="guarantee-text">
                <strong>Garanție 100% — Zero risc</strong>
                <span>Vezi demo-ul live. Plătești doar dacă îți place.</span>
              </div>
            </div>
            <button className="btn-primary" onClick={scrollToForm}>Începe gratuit →</button>
          </div>

          <div className="hero-visual">
            <div className="card-header">
              <div className="card-dot" style={{ background: "#ff5f57" }} />
              <div className="card-dot" style={{ background: "#febc2e" }} />
              <div className="card-dot" style={{ background: "#28c840" }} />
            </div>
            <div className="preview-label">
              <span>👁️</span>
              <span className="preview-label-text">preview-restaurantlaion.siteRapid.ro</span>
            </div>
            <div className="mock-browser">
              <div className="mock-bar">
                <div className="mock-dot" style={{ background: "#ff5f57" }} />
                <div className="mock-dot" style={{ background: "#febc2e" }} />
                <div className="mock-dot" style={{ background: "#28c840" }} />
                <div className="mock-url">preview-restaurantlaion.siteRapid.ro</div>
              </div>
              <div className="mock-content">
                <div className="mock-hero-bar" />
                <div className="mock-sub-bar" />
                <div className="mock-sub-bar2" />
                <div className="mock-btn-bar" />
              </div>
            </div>
            <div className="flow-steps">
              <div className="flow-step flow-step-active"><div className="flow-step-num">1</div><span>Completezi formularul — 3 minute</span></div>
              <div className="flow-step flow-step-active"><div className="flow-step-num">2</div><span>Primești link de previzualizare în 24h</span></div>
              <div className="flow-step"><div className="flow-step-num">3</div><span>Ești mulțumit → plătești 99€</span></div>
              <div className="flow-step"><div className="flow-step-num">4</div><span>Mutăm pe domeniul tău definitiv</span></div>
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="section">
          <div className="section-tag">Cum funcționează</div>
          <h2>Simplu, transparent, fără riscuri.</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Completezi formularul</h3>
              <p>Ne spui câteva detalii despre afacerea ta. Durează 3 minute, fără cunoștințe tehnice.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>Construim site-ul</h3>
              <p>Echipa noastră construiește site-ul tău profesional în maximum 24 de ore.</p>
            </div>
            <div className="step step-highlight">
              <div className="step-tag">Fără risc</div>
              <div className="step-num">03</div>
              <h3>Vezi demo-ul live</h3>
              <p>Accesezi link-ul și vezi site-ul real, funcțional, pe telefon și laptop.</p>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <h3>Plătești și publici</h3>
              <p>Doar după ce aprobi site-ul plătești 99€. Mutăm totul pe domeniul tău în aceeași zi.</p>
            </div>
          </div>
        </div>

        {/* TESTIMONIALE */}
        <div className="testimonials-section">
          <div className="testimonials-inner">
            <div className="section-tag">Ce spun clienții</div>
            <h2>Peste 50 de firme și-au lansat site-ul cu noi.</h2>
            <div className="testimonials-grid">
              {testimonials.map((t, i) => (
                <div className="testimonial-card" key={i}>
                  <div className="quote-mark">"</div>
                  <div className="stars">{"★".repeat(t.stars)}</div>
                  <div className="testimonial-text">"{t.text}"</div>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.avatar}</div>
                    <div>
                      <div className="author-name">{t.name}</div>
                      <div className="author-biz">{t.biz}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PRICING + FORM */}
        <div style={{ padding: "80px 0" }} id="order-form">
          <div className="pricing-wrap">
            <div className="pricing-left">
              <div className="section-tag" style={{ color: "var(--accent)" }}>Prețuri clare</div>
              <h2>Un preț fix. Plătești doar dacă ești mulțumit.</h2>
              <p>Nicio surpriză, niciun cost ascuns. Dacă nu îți place site-ul, nu plătești nimic.</p>
              <div className="price-tag">
                <div className="price-amount">99€</div>
                <div className="price-detail">plată unică<br />după aprobare</div>
              </div>
              <ul className="price-includes">
                <li><span className="check">✦</span> Site complet cu până la 5 pagini</li>
                <li><span className="check">✦</span> Design mobil optimizat</li>
                <li><span className="check">✦</span> Hosting gratuit 1 an</li>
                <li><span className="check">✦</span> Domeniu .ro inclus</li>
                <li><span className="check">✦</span> 7 zile modificări gratuite</li>
                <li><span className="check">✦</span> Link de previzualizare înainte de plată</li>
              </ul>
              <div className="guarantee-box">
                <div className="guarantee-box-title">🛡️ Garanția noastră</div>
                <div className="guarantee-box-text">Îți trimitem un link cu site-ul complet funcțional. Plătești doar după ce îl vezi și ești mulțumit. Dacă nu îți place — nu plătești nimic, fără întrebări.</div>
              </div>
            </div>

            <div className="form-card">
              {submitted ? (
                <div className="success">
                  <div className="success-icon">🎉</div>
                  <h3>Cerere primită!</h3>
                  <p>Am primit cererea ta. Îți construim site-ul și îți trimitem link-ul de previzualizare în maximum 24 de ore.</p>
                  <div className="success-steps">
                    <div className="success-step"><span>📧</span> Verifică emailul — confirmare din partea noastră</div>
                    <div className="success-step"><span>🔨</span> Construim site-ul în 24h</div>
                    <div className="success-step"><span>👁️</span> Primești link de previzualizare live</div>
                    <div className="success-step"><span>✅</span> Plătești doar dacă ești mulțumit</div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="form-title">Cerere site gratuit</div>
                  <div className="form-sub">Completează mai jos — te contactăm în 2 ore și începem imediat.</div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Numele tău *</label>
                      <input placeholder="Ion Popescu" value={form.name} onChange={update("name")} />
                    </div>
                    <div className="form-group">
                      <label>Numele firmei *</label>
                      <input placeholder="Restaurant La Ion" value={form.business} onChange={update("business")} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Tip afacere</label>
                    <select value={form.type} onChange={update("type")}>
                      <option value="">Selectează...</option>
                      <option>Restaurant / Cafenea / Cofetărie</option>
                      <option>Salon / Spa / Frizerie</option>
                      <option>Cabinet medical / stomatologic</option>
                      <option>Construcții / Renovări</option>
                      <option>Magazin / Retail</option>
                      <option>Servicii profesionale</option>
                      <option>Altele</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Ce vrei pe site?</label>
                    <textarea placeholder="ex: prezentare firmă, galerie foto, meniu, program, contact, rezervări..." value={form.description} onChange={update("description")} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Email *</label>
                      <input type="email" placeholder="ion@gmail.com" value={form.email} onChange={update("email")} />
                    </div>
                    <div className="form-group">
                      <label>Telefon</label>
                      <input placeholder="07xx xxx xxx" value={form.phone} onChange={update("phone")} />
                    </div>
                  </div>
                  <button className="submit-btn" onClick={submit}>Vreau site-ul meu gratuit →</button>
                  <p className="form-note">🛡️ Zero risc — vezi demo-ul live înainte să plătești orice.<br />Nu îți place? Nu plătești nimic.</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <div className="section-tag">Întrebări frecvente</div>
          <h2>Răspunsuri la cele mai comune întrebări.</h2>
          {faqs.map((f, i) => (
            <div className="faq-item" key={i}>
              <button className="faq-question" onClick={() => toggleFaq(i)}>
                {f.q}
                <span className={`faq-icon ${openFaq === i ? "open" : ""}`}>+</span>
              </button>
              {openFaq === i && <div className="faq-answer">{f.a}</div>}
            </div>
          ))}
        </div>

        <div className="footer">
          <strong>siteRapid.ro</strong> · Site-uri pentru firme mici în 24 de ore · © 2026
        </div>

        {/* WHATSAPP */}
        <a href="https://wa.me/40734099555?text=Bună!%20Vreau%20un%20site%20pentru%20firma%20mea." className="whatsapp-btn" target="_blank" rel="noreferrer">
          <div className="whatsapp-tooltip">Întreabă pe WhatsApp</div>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>

      </div>
    </>
  );
}
