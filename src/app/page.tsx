
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  Monitor,
  Smartphone,
  Tv,
  ShieldCheck,
  Zap,
  Headphones,
  CheckCircle2,
  MessageCircle,
  Globe,
} from "lucide-react";

const translations = {
  en: {
    features: "Features",
    devices: "Devices",
    how: "How it works",
    faq: "FAQ",
    login: "Login",
    signup: "Sign up",
    welcome: "WELCOME TO FRESH TV",
    hero1: "Your entertainment.",
    hero2: "A whole new",
    hero3: "experience.",
    heroText: "Discover a modern and simple way to manage your television services. FRESH TV – everything in one place.",
    start: "Get started",
    discover: "Discover FRESH TV",
    modern: "Modern platform",
    simple: "Easy management",
    freshPlace: "Everything in one place",
    secure: "Secure management",
    organized: "Organized access",
    onePlatform: "One platform",
    online: "Online access",
    easy: "Easy management",
    modernExp: "Modern experience",
    why: "WHY FRESH TV?",
    everything: "Everything you need,",
    one: "in one platform.",
    organizedText: "An organized experience with modern tools and simple navigation.",
    simpleTitle: "Easy to use",
    simpleText: "A clear and organized interface to help you easily find what you need.",
    devicesTitle: "Access from different devices",
    devicesText: "Access the platform through your browser on a computer, tablet or phone.",
    management: "Organized management",
    managementText: "Manage your account and services through one dedicated space.",
    support: "Support",
    supportText: "Contact us for questions and assistance with FRESH TV services.",
    everywhere: "FRESH TV EVERYWHERE",
    yourDevices: "One platform.",
    devicesHeading: "Your devices.",
    devicesParagraph: "Visit FRESH TV from the device you use every day. Our management platform is designed for different screen sizes.",
    phone: "Phone",
    computer: "Computer",
    easyStart: "GETTING STARTED IS EASY",
    ready: "Ready to get started?",
    threeSteps: "Just three steps to access the FRESH TV platform.",
    create: "Create your account",
    createText: "Register on the FRESH TV platform.",
    enter: "Log in to the platform",
    enterText: "Use your account details to sign in.",
    manage: "Manage your services",
    manageText: "Use your dedicated account space.",
    questions: "Frequently asked questions",
    q1: "How can I register with FRESH TV?",
    a1: "Open the registration page, enter your details and create your account.",
    q2: "How can I access my account?",
    a2: "Click the Login button and use your email and password.",
    q3: "Can I use the platform on my phone?",
    a3: "Yes. The management website is adapted for mobile screens too.",
    q4: "How can I contact FRESH TV?",
    a4: "You can contact us through WhatsApp for questions and assistance.",
    newExperience: "Ready for a new",
    experience: "experience?",
    createAccount: "Create your account and discover the FRESH TV platform.",
    registerNow: "Register now",
    rights: "All rights reserved.",
    contact: "Contact us",
    whatsapp: "Chat with us on WhatsApp",
    live: "LIVE EXPERIENCE",
    premium: "PREMIUM ENTERTAINMENT",
    yourWorld: "YOUR WORLD.",
    yourEntertainment: "YOUR ENTERTAINMENT.",
    screenWelcome: "Welcome to FRESH TV",
    screenExperience: "FRESH TV EXPERIENCE",
  },
  sq: {
    features: "Veçoritë",
    devices: "Pajisjet",
    how: "Si funksionon",
    faq: "FAQ",
    login: "Hyr",
    signup: "Regjistrohu",
    welcome: "MIRË SE VINI NË FRESH TV",
    hero1: "Argëtimi yt.",
    hero2: "Një përvojë",
    hero3: "krejt tjetër.",
    heroText: "Zbulo një mënyrë moderne dhe të thjeshtë për të menaxhuar shërbimet e tua televizive. FRESH TV – gjithçka në një vend.",
    start: "Fillo tani",
    discover: "Zbulo FRESH TV",
    modern: "Platformë moderne",
    simple: "Menaxhim i thjeshtë",
    freshPlace: "Një vend për gjithçka",
    secure: "Menaxhim i sigurt",
    organized: "Qasje e organizuar",
    onePlatform: "Një platformë",
    online: "Qasje online",
    easy: "Menaxhim i lehtë",
    modernExp: "Përvojë moderne",
    why: "PSE FRESH TV?",
    everything: "Gjithçka që të duhet,",
    one: "në një platformë.",
    organizedText: "Një përvojë e organizuar, me mjete moderne dhe përdorim të thjeshtë.",
    simpleTitle: "Thjeshtësi në përdorim",
    simpleText: "Një ndërfaqe e qartë dhe e organizuar për të gjetur lehtë atë që kërkon.",
    devicesTitle: "Qasje nga pajisje të ndryshme",
    devicesText: "Hape platformën përmes shfletuesit në kompjuter, tablet apo telefon.",
    management: "Menaxhim i organizuar",
    managementText: "Menaxho llogarinë dhe shërbimet përmes një hapësire të dedikuar.",
    support: "Mbështetje",
    supportText: "Na kontakto për pyetje dhe ndihmë rreth shërbimeve FRESH TV.",
    everywhere: "FRESH TV KUDO",
    yourDevices: "Një platformë.",
    devicesHeading: "Pajisjet e tua.",
    devicesParagraph: "Vizito FRESH TV nga pajisja që përdor çdo ditë. Platforma e menaxhimit është e përshtatur për ekrane të ndryshme.",
    phone: "Telefon",
    computer: "Kompjuter",
    easyStart: "FILLIMI ËSHTË I LEHTË",
    ready: "Gati për të filluar?",
    threeSteps: "Vetëm tre hapa për të hyrë në platformën FRESH TV.",
    create: "Krijo llogarinë",
    createText: "Regjistrohu në platformën FRESH TV.",
    enter: "Hyr në platformë",
    enterText: "Përdor të dhënat e llogarisë për t'u kyçur.",
    manage: "Menaxho shërbimet",
    manageText: "Përdor hapësirën tënde të dedikuar.",
    questions: "Pyetje të shpeshta",
    q1: "Si mund të regjistrohem në FRESH TV?",
    a1: "Hap faqen e regjistrimit, plotëso të dhënat dhe krijo llogarinë.",
    q2: "Si mund të hyj në llogarinë time?",
    a2: "Prek butonin Hyr dhe përdor emailin dhe fjalëkalimin tënd.",
    q3: "A mund ta përdor platformën nga telefoni?",
    a3: "Po. Faqja e menaxhimit përshtatet edhe për ekranet e telefonave.",
    q4: "Si mund të kontaktoj FRESH TV?",
    a4: "Mund të na kontaktosh përmes WhatsApp-it për pyetje dhe ndihmë.",
    newExperience: "Gati për një përvojë",
    experience: "të re?",
    createAccount: "Krijo llogarinë tënde dhe zbulo platformën FRESH TV.",
    registerNow: "Regjistrohu tani",
    rights: "Të gjitha të drejtat e rezervuara.",
    contact: "Na kontakto",
    whatsapp: "Bisedo me ne në WhatsApp",
    live: "PËRVOJË LIVE",
    premium: "ARGËTIM PREMIUM",
    yourWorld: "BOTA JOTE.",
    yourEntertainment: "ARGËTIMI YT.",
    screenWelcome: "Mirë se vini në FRESH TV",
    screenExperience: "PËRVOJA FRESH TV",
  },
};

export default function Home() {
  const [lang, setLang] = useState<"en" | "sq">("en");
  const t = translations[lang];
  const whatsappUrl = "https://wa.me/38344610895";

  return (
    <main className="landing">
      <header className="navbar">
        <Link href="/" className="logo">
          FRESH<span>TV</span><i>.</i>
        </Link>

        <nav className="navlinks">
          <a href="#features">{t.features}</a>
          <a href="#devices">{t.devices}</a>
          <a href="#how">{t.how}</a>
          <a href="#faq">{t.faq}</a>
        </nav>

        <div className="nav-actions">
          <button className="language-button" onClick={() => setLang(lang === "en" ? "sq" : "en")}>
            <Globe size={15} /> {lang === "en" ? "EN" : "SQ"}
          </button>
          <Link href="/login" className="login-link">{t.login}</Link>
          <Link href="/signup" className="nav-button">
            {t.signup} <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" /> {t.welcome}
          </div>

          <h1>
            {t.hero1}
            <br />
            <span>{t.hero2}</span>
            <br />
            {t.hero3}
          </h1>

          <p>{t.heroText}</p>

          <div className="hero-buttons">
            <Link href="/signup" className="primary-button">
              {t.start} <ArrowRight size={18} />
            </Link>
            <a href="#features" className="outline-button">
              <Play size={17} /> {t.discover}
            </a>
          </div>

          <div className="hero-points">
            <span><CheckCircle2 size={16} /> {t.modern}</span>
            <span><CheckCircle2 size={16} /> {t.simple}</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow" />
          <div className="tv-frame">
            <div className="tv-screen">
              <div className="screen-top">
                <span className="screen-logo">FRESH<span>TV</span></span>
                <span className="screen-live">{t.live}</span>
              </div>
              <div className="screen-main">
                <div className="screen-label">{t.premium}</div>
                <h2>{t.yourWorld}<br /><span>{t.yourEntertainment}</span></h2>
                <p>{t.screenWelcome}</p>
                <div className="screen-play">
                  <Play size={20} fill="currentColor" />
                </div>
              </div>
              <div className="screen-bottom">
                <span>{t.screenExperience}</span>
                <span>01 / 04</span>
              </div>
            </div>
          </div>

          <div className="floating-card card-one">
            <Tv size={20} />
            <div>
              <b>FRESH TV</b>
              <small>{t.freshPlace}</small>
            </div>
          </div>

          <div className="floating-card card-two">
            <ShieldCheck size={21} />
            <div>
              <b>{t.secure}</b>
              <small>{t.organized}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div><b>01</b><span>{t.onePlatform}</span></div>
        <div><b>24/7</b><span>{t.online}</span></div>
        <div><b>100%</b><span>{t.easy}</span></div>
        <div><b>FRESH</b><span>{t.modernExp}</span></div>
      </section>

      <section className="section" id="features">
        <div className="section-heading">
          <span className="eyebrow">{t.why}</span>
          <h2>{t.everything}<br /><span>{t.one}</span></h2>
          <p>{t.organizedText}</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon"><Zap /></div>
            <h3>{t.simpleTitle}</h3>
            <p>{t.simpleText}</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon"><Monitor /></div>
            <h3>{t.devicesTitle}</h3>
            <p>{t.devicesText}</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon"><ShieldCheck /></div>
            <h3>{t.management}</h3>
            <p>{t.managementText}</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon"><Headphones /></div>
            <h3>{t.support}</h3>
            <p>{t.supportText}</p>
          </article>
        </div>
      </section>

      <section className="devices" id="devices">
        <div className="devices-text">
          <span className="eyebrow">{t.everywhere}</span>
          <h2>{t.yourDevices}<br /><span>{t.devicesHeading}</span></h2>
          <p>{t.devicesParagraph}</p>

          <div className="device-list">
            <span><Tv /> Smart TV</span>
            <span><Smartphone /> {t.phone}</span>
            <span><Monitor /> {t.computer}</span>
          </div>
        </div>

        <div className="device-art">
          <div className="device-tv"><div>FRESH<span>TV</span></div></div>
          <div className="device-phone"><div>FRESH<span>TV</span></div></div>
          <div className="device-tablet"><div>FRESH<span>TV</span></div></div>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="section-heading">
          <span className="eyebrow">{t.easyStart}</span>
          <h2>{t.ready}</h2>
          <p>{t.threeSteps}</p>
        </div>

        <div className="steps">
          <article>
            <span>01</span>
            <h3>{t.create}</h3>
            <p>{t.createText}</p>
          </article>
          <article>
            <span>02</span>
            <h3>{t.enter}</h3>
            <p>{t.enterText}</p>
          </article>
          <article>
            <span>03</span>
            <h3>{t.manage}</h3>
            <p>{t.manageText}</p>
          </article>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <span className="eyebrow">FAQ</span>
        <h2>{t.questions}</h2>

        <details>
          <summary>{t.q1}</summary>
          <p>{t.a1}</p>
        </details>

        <details>
          <summary>{t.q2}</summary>
          <p>{t.a2}</p>
        </details>

        <details>
          <summary>{t.q3}</summary>
          <p>{t.a3}</p>
        </details>

        <details>
          <summary>{t.q4}</summary>
          <p>{t.a4}</p>
        </details>
      </section>

      <section className="final-cta">
        <span className="eyebrow">FRESH TV</span>
        <h2>{t.newExperience}<br /><span>{t.experience}</span></h2>
        <p>{t.createAccount}</p>
        <Link href="/signup" className="primary-button">
          {t.registerNow} <ArrowRight size={18} />
        </Link>
        <div className="whatsapp-cta">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> {t.whatsapp}
          </a>
        </div>
      </section>

      <footer className="footer">
        <Link href="/" className="logo">FRESH<span>TV</span><i>.</i></Link>
        <p>© {new Date().getFullYear()} FRESH TV. {t.rights}</p>
        <div>
          <Link href="/login">{t.login}</Link>
          <Link href="/signup">{t.signup}</Link>
          <a href="#faq">FAQ</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.contact}</a>
        </div>
      </footer>

      <style jsx global>{`
        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{margin:0;background:#fff;color:#17191d;font-family:Arial,Helvetica,sans-serif}
        .landing{overflow:hidden;background:#fff}
        .navbar{height:84px;max-width:1240px;margin:auto;padding:0 30px;display:flex;align-items:center;justify-content:space-between}
        .logo{font-size:27px;font-weight:900;letter-spacing:-1.5px;color:#17191d}
        .logo span,.screen-logo span,.device-art span{color:#d5a74c}
        .logo i{color:#d5a74c;font-style:normal}
        .navlinks{display:flex;gap:34px;font-size:14px;color:#5e626a}
        .navlinks a:hover,.login-link:hover{color:#bd8c32}
        .nav-actions{display:flex;align-items:center;gap:18px;font-size:14px;font-weight:700}
        .language-button{display:flex;align-items:center;gap:6px;background:#fff;border:1px solid #e5e5e5;border-radius:7px;padding:9px 11px;font-weight:800;cursor:pointer;color:#17191d}
        .language-button:hover{border-color:#d5a74c}
        .nav-button,.primary-button{display:inline-flex;align-items:center;gap:10px;background:#d5a74c;color:#17191d;padding:14px 21px;border-radius:7px;font-weight:800;transition:.2s}
        .nav-button:hover,.primary-button:hover{background:#e6bd6b;transform:translateY(-2px)}
        .hero{max-width:1240px;margin:auto;padding:82px 30px 90px;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:50px;min-height:570px}
        .eyebrow{font-size:11px;letter-spacing:2px;font-weight:800;color:#b18434}
        .live-dot{display:inline-block;width:8px;height:8px;background:#d5a74c;border-radius:50%;margin-right:8px;box-shadow:0 0 12px #d5a74c}
        .hero h1{font-size:clamp(48px,6vw,76px);line-height:1.02;letter-spacing:-3px;margin:24px 0;font-weight:900}
        .hero h1 span,.section-heading h2 span,.devices h2 span,.final-cta h2 span{color:#c99a42}
        .hero-content>p,.devices-text>p{font-size:17px;line-height:1.8;color:#747982;max-width:510px}
        .hero-buttons{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}
        .outline-button{display:inline-flex;align-items:center;gap:9px;padding:13px 19px;border:1px solid #dedfe2;border-radius:7px;font-weight:700}
        .outline-button:hover{border-color:#d5a74c}
        .hero-points{display:flex;gap:24px;flex-wrap:wrap;margin-top:28px;color:#777d85;font-size:12px}
        .hero-points span{display:flex;align-items:center;gap:7px}
        .hero-points svg{color:#bd913d}
        .hero-visual{position:relative;min-height:410px;display:grid;place-items:center}
        .glow{position:absolute;width:360px;height:360px;background:#e5c98e;filter:blur(100px);opacity:.28;border-radius:50%}
        .tv-frame{position:relative;width:100%;max-width:520px;padding:12px;border-radius:16px;background:linear-gradient(135deg,#555,#111 45%,#333);box-shadow:0 35px 70px #0003;transform:perspective(1000px) rotateY(-5deg)}
        .tv-screen{aspect-ratio:1.55;background:radial-gradient(ellipse at 75% 70%,#51401f,#17191e 55%,#0d0f13);border-radius:8px;padding:22px;color:white;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;position:relative}
        .tv-screen:after{content:"";position:absolute;width:220px;height:220px;border:1px solid #d5a74c33;border-radius:50%;right:-40px;top:70px;box-shadow:0 0 0 30px #d5a74c0a,0 0 0 60px #d5a74c08}
        .screen-top,.screen-bottom{display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1}
        .screen-logo{font-size:18px;font-weight:900}
        .screen-live,.screen-bottom{font-size:9px;letter-spacing:2px;color:#c4b38f}
        .screen-main{position:relative;z-index:1}
        .screen-label{font-size:9px;letter-spacing:3px;color:#d5a74c}
        .screen-main h2{font-size:clamp(23px,3vw,38px);line-height:1.12;letter-spacing:-1px;margin:13px 0}
        .screen-main h2 span{color:#d5a74c}
        .screen-main p{font-size:12px;color:#c3c4c7}
        .screen-play{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#d5a74c;color:#17191d;margin-top:17px}
        .floating-card{position:absolute;background:white;border:1px solid #eee;border-radius:10px;padding:13px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 12px 35px #0001}
        .floating-card svg{color:#bb8b35}
        .floating-card b,.floating-card small{display:block}
        .floating-card b{font-size:12px}
        .floating-card small{font-size:10px;color:#858990;margin-top:4px}
        .card-one{top:40px;right:-5px}
        .card-two{bottom:35px;left:-10px}
        .stats{background:#17191d;color:white;display:flex;justify-content:center;gap:clamp(30px,8vw,110px);padding:30px 20px}
        .stats div{display:grid;gap:6px}
        .stats b{font-size:23px;color:#d5a74c}
        .stats span{font-size:11px;color:#b7b9bd}
        .section{max-width:1160px;margin:auto;padding:105px 30px}
        .section-heading{text-align:center;margin-bottom:50px}
        .section-heading h2,.devices h2,.faq-section h2,.final-cta h2{font-size:clamp(35px,4vw,49px);line-height:1.12;letter-spacing:-1.5px;margin:16px 0}
        .section-heading p{color:#777d85;font-size:15px}
        .feature-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
        .feature-card{padding:27px 23px;border:1px solid #ececef;border-radius:12px;transition:.25s}
        .feature-card:hover{transform:translateY(-6px);box-shadow:0 15px 35px #0000000c;border-color:#e4c98e}
        .feature-icon{width:48px;height:48px;border-radius:10px;background:#fbf5e9;color:#b18434;display:grid;place-items:center}
        .feature-card h3{font-size:16px;margin:23px 0 10px}
        .feature-card p{font-size:13px;line-height:1.7;color:#7b8087}
        .devices{background:#f8f8f7;padding:90px max(30px,calc((100% - 1160px)/2));display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:50px}
        .devices h2{margin:18px 0}
        .devices-text>p{font-size:15px}
        .device-list{display:flex;flex-wrap:wrap;gap:12px;margin-top:25px}
        .device-list span{display:flex;align-items:center;gap:8px;background:white;border:1px solid #e9e9e7;border-radius:7px;padding:11px 13px;font-size:12px;font-weight:700}
        .device-list svg{width:17px;color:#b18434}
        .device-art{height:300px;position:relative;display:flex;align-items:center;justify-content:center}
        .device-tv,.device-tablet,.device-phone{background:#191b20;border:5px solid #383a40;border-radius:12px;box-shadow:0 20px 40px #0002;display:grid;place-items:center;color:white;font-weight:900}
        .device-tv{width:280px;height:180px;font-size:28px}
        .device-tablet{position:absolute;width:125px;height:170px;right:0;bottom:0;font-size:14px}
        .device-phone{position:absolute;width:75px;height:140px;left:10px;bottom:0;font-size:10px;border-radius:14px}
        .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
        .steps article{border-top:2px solid #e5c98e;padding:25px;background:#faf9f6;border-radius:0 0 10px 10px}
        .steps article>span{font-size:30px;font-weight:900;color:#d0a44f}
        .steps h3{font-size:17px}
        .steps p{font-size:13px;color:#777d85;line-height:1.7}
        .faq-section{max-width:850px;margin:auto;padding:90px 30px}
        .faq-section h2{margin-bottom:30px}
        .faq-section details{border-bottom:1px solid #e9e9e9;padding:20px 0}
        .faq-section summary{font-size:15px;font-weight:700;cursor:pointer}
        .faq-section details p{font-size:13px;color:#777d85;line-height:1.7}
        .final-cta{background:#17191d;color:white;text-align:center;padding:85px 20px}
        .final-cta h2{font-size:50px}
        .final-cta p{color:#b7b9bd;margin-bottom:28px}
        .whatsapp-cta{margin-top:22px}
        .whatsapp-cta a{display:inline-flex;align-items:center;gap:9px;color:#fff;border:1px solid #555;padding:12px 18px;border-radius:7px;font-size:13px;font-weight:700;transition:.2s}
        .whatsapp-cta a:hover{background:#252a26;border-color:#d5a74c}
        .footer{max-width:1240px;margin:auto;padding:27px 30px;display:flex;justify-content:space-between;align-items:center;gap:20px}
        .footer p,.footer div{font-size:11px;color:#858990}
        .footer div{display:flex;gap:20px;flex-wrap:wrap}
        @media(max-width:900px){
          .navlinks{gap:15px}
          .hero{gap:20px}
          .feature-grid{grid-template-columns:repeat(2,1fr)}
          .devices{padding:75px 30px}
        }
        @media(max-width:650px){
          .navbar{height:70px;padding:0 18px}
          .navlinks{display:none}
          .nav-actions{gap:10px}
          .nav-button{padding:11px 13px;font-size:12px}
          .login-link{font-size:12px}
          .language-button{padding:8px}
          .hero{padding:55px 22px 65px;grid-template-columns:1fr}
          .hero h1{font-size:53px}
          .hero-visual{min-height:300px}
          .tv-frame{max-width:430px}
          .card-one{right:0;top:5px}
          .card-two{left:0;bottom:0}
          .stats{display:grid;grid-template-columns:1fr 1fr;gap:25px;padding:28px}
          .section{padding:75px 22px}
          .feature-grid{grid-template-columns:1fr}
          .devices{grid-template-columns:1fr;padding:70px 22px}
          .device-art{height:260px}
          .steps{grid-template-columns:1fr}
          .faq-section{padding:70px 22px}
          .final-cta h2{font-size:40px}
          .footer{flex-direction:column;text-align:center}
          .footer div{justify-content:center}
        }
      `}</style>
    </main>
  );
}
