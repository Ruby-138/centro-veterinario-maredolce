import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import {
  PhoneCall,
  MapPin,
  Star,
  MessageCircle,
  Stethoscope,
  Syringe,
  ShieldCheck,
  Activity,
  HeartPulse,
  PawPrint,
} from "lucide-react";
import logoImg from "@/assets/Logo_Vet_Maredolce.jpg";

const WHATSAPP_LINK = "https://wa.me/393342402212";
const PHONE_LINK = "tel:3342402212";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Via+Emiro+Giafar,+104/106,+Palermo&output=embed";
const MAPS_LINK = "https://maps.google.com/?q=Via+Emiro+Giafar+104+106+Palermo";

const services = [
  {
    title: "Medicina generale",
    description: "Visite, diagnosi, prevenzione e controlli periodici.",
    icon: Stethoscope,
  },
  {
    title: "Chirurgia",
    description: "Interventi programmati e d'urgenza eseguiti con rapidità e sicurezza.",
    icon: Syringe,
  },
  {
    title: "Diagnostica",
    description: "Esami e monitoraggi per garantire diagnosi precise.",
    icon: Activity,
  },
  {
    title: "Emergenze",
    description: "Intervento tempestivo nei casi urgenti.",
    icon: HeartPulse,
  },
  {
    title: "Prevenzione",
    description: "Vaccinazioni, controlli e consulenze personalizzate.",
    icon: ShieldCheck,
  },
];

const reviews = [
  {
    author: "Alessia Muratore",
    text: "Esperienza positivissima, per ben due volte la dottoressa è stata dolcissima con il mio Romeo 🐱 molto empatica. Il centro è nuovo, pulito e accogliente a due passi da casa. Tornerò sicuramente.",
  },
  {
    author: "Marika Parisi",
    text: "Hanno salvato la nostra cagnolina Shila dalla piometra, sono intervenuti subito senza farci preoccupare di niente… Professionali, gentilissimi e soprattutto che amano i nostri amici a 4 zampe. Grazie 🙏🏻❤️",
  },
  {
    author: "Valentina Giustino",
    text: "Esperienza positiva. La dottoressa di una dolcezza infinita, si vede che fa il suo lavoro con amore. Complimenti e grazie. Consiglio questo centro veterinario.",
  },
  {
    author: "Gabriele",
    text: "Gentili e molto preparati.",
  },
  {
    author: "Benedetto Badalamenti",
    text: "Sono estremamente soddisfatto della cura e dell'assistenza ricevuta. Il mio cane ha dovuto subire un cesareo e siamo stati accolti con professionalità e gentilezza. L'intervento è stato eseguito con successo e in soli 30 minuti.",
  },
];

const faqs = [
  {
    question: "Quando è aperto il centro?",
    answer: "Siamo aperti tutti i giorni dalle 09:30 alle 19:00.",
  },
  {
    question: "Effettuate interventi urgenti?",
    answer: "Sì, interveniamo rapidamente nei casi di emergenza.",
  },
  {
    question: "È possibile prenotare una visita?",
    answer: "Sì, puoi chiamarci o contattarci via WhatsApp.",
  },
  {
    question: "Trattate sia cani che gatti?",
    answer: "Sì, ci prendiamo cura di tutti gli animali domestici.",
  },
];

const navLinkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const Header = () => (
  <header className="nav-bar" data-testid="site-header">
    <div className="container nav-content">
      <NavLink to="/" className="logo" data-testid="logo-link">
        <img src={logoImg} alt="Centro Veterinario Maredolce" className="logo-img" />
      </NavLink>
      <nav className="nav-links" data-testid="nav-links">
        <NavLink to="/" className={navLinkClass} data-testid="nav-link-home">
          Home
        </NavLink>
        <NavLink to="/servizi" className={navLinkClass} data-testid="nav-link-servizi">
          Servizi
        </NavLink>
        <NavLink to="/centro" className={navLinkClass} data-testid="nav-link-centro">
          Il Centro
        </NavLink>
        <NavLink to="/recensioni" className={navLinkClass} data-testid="nav-link-recensioni">
          Recensioni
        </NavLink>
        <NavLink to="/contatti" className={navLinkClass} data-testid="nav-link-contatti">
          Contatti
        </NavLink>
      </nav>
      <div className="cta-group" data-testid="header-cta-group">
        <a className="button-outline" href={PHONE_LINK} data-testid="header-phone-link">
          <PhoneCall size={18} />
          334 240 2212
        </a>
        <a
          className="button-primary"
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          data-testid="header-whatsapp-cta"
        >
          Prenota visita
        </a>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="footer" data-testid="site-footer">
    <div className="container footer-grid">
      <div data-testid="footer-brand">
        <p className="footer-title" data-testid="footer-center-name">
          Centro Veterinario Maredolce
        </p>
        <p data-testid="footer-address">Via Emiro Giafar, 104/106 – Palermo</p>
        <p data-testid="footer-phone">Telefono: 334 240 2212</p>
      </div>
      <div data-testid="footer-social">
        <p className="footer-subtitle" data-testid="footer-social-title">Seguici sui social</p>
        <div className="footer-links">
          <a
            href="https://www.facebook.com/profile.php?id=61567363492248"
            target="_blank"
            rel="noreferrer"
            data-testid="footer-facebook-link"
          >
            Facebook
          </a>
          <a
            href="https://www.instagram.com/centroveterinariomaredolce/reels/"
            target="_blank"
            rel="noreferrer"
            data-testid="footer-instagram-link"
          >
            Instagram
          </a>
        </div>
      </div>
      <div data-testid="footer-legal">
        <p data-testid="footer-copyright">© 2026 Centro Veterinario Maredolce</p>
        <p data-testid="footer-privacy">Privacy Policy – Cookie Policy</p>
      </div>
    </div>
  </footer>
);

const HomePage = () => (
  <div className="page" data-testid="home-page">
    <section className="hero" data-testid="home-hero-section">
      <div className="container hero-grid">
        <div className="hero-content" data-testid="home-hero-content">
          <p className="eyebrow" data-testid="home-hero-eyebrow">
            Salute e benessere per i tuoi animali, a Palermo
          </p>
          <h1 className="hero-title" data-testid="home-hero-title">
            Cura, competenza e amore per i tuoi animali
          </h1>
          <p className="hero-subtitle" data-testid="home-hero-subtitle">
            Al fianco dei tuoi amici a 4 zampe con professionalità ed empatia, in un ambiente
            accogliente e attento a ogni dettaglio.
          </p>
          <div className="cta-row" data-testid="home-hero-cta-row">
            <a
              href={WHATSAPP_LINK}
              className="button-primary"
              target="_blank"
              rel="noreferrer"
              data-testid="home-hero-whatsapp-cta"
            >
              Prenota una visita
            </a>
            <a href={PHONE_LINK} className="button-outline" data-testid="home-hero-call-cta">
              Chiama ora
            </a>
          </div>
          <ul className="microcopy-list" data-testid="home-hero-microcopy">
            <li data-testid="home-hero-microcopy-rapid">Interventi rapidi</li>
            <li data-testid="home-hero-microcopy-welcoming">Ambiente accogliente</li>
            <li data-testid="home-hero-microcopy-empathy">Staff empatico</li>
          </ul>
        </div>
        <div className="hero-image" data-testid="home-hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1770836037949-c5e8db65aa86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwzfHx2ZXRlcmluYXJ5JTIwY2xpbmljJTIwZG9nfGVufDB8fHx8MTc3NjE4NjQ5OXww&ixlib=rb-4.1.0&q=85"
            alt="Veterinario mentre visita un cane"
            data-testid="home-hero-image"
          />
          <div className="hero-badge" data-testid="home-hero-badge">
            <PawPrint size={18} />
            <span data-testid="home-hero-badge-text">Empatia e fiducia prima di tutto</span>
          </div>
        </div>
      </div>
    </section>

    <section className="section" data-testid="home-services-preview">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow" data-testid="home-services-eyebrow">Servizi</p>
            <h2 className="section-title" data-testid="home-services-title">
              I nostri servizi
            </h2>
          </div>
          <NavLink to="/servizi" className="button-outline" data-testid="home-services-link">
            Scopri tutti i servizi
          </NavLink>
        </div>
        <div className="card-grid" data-testid="home-services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="info-card" key={service.title} data-testid={`home-service-card-${index}`}>
                <div className="icon-bubble" data-testid={`home-service-icon-${index}`}>
                  <Icon size={22} />
                </div>
                <h3 data-testid={`home-service-title-${index}`}>{service.title}</h3>
                <p data-testid={`home-service-description-${index}`}>{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <section className="section section-soft" data-testid="home-why-us">
      <div className="container">
        <p className="eyebrow" data-testid="home-why-us-eyebrow">Perché sceglierci</p>
        <h2 className="section-title" data-testid="home-why-us-title">
          Perché scegliere il Centro Maredolce
        </h2>
        <div className="feature-grid" data-testid="home-why-us-grid">
          {[
            "Empatia e attenzione verso ogni animale",
            "Professionalità e competenza medica",
            "Centro moderno, pulito e accogliente",
            "Interventi rapidi ed efficaci",
          ].map((feature, index) => (
            <div className="feature-item" key={feature} data-testid={`home-why-us-item-${index}`}>
              <div className="icon-bubble" data-testid={`home-why-us-icon-${index}`}>
                <PawPrint size={18} />
              </div>
              <p data-testid={`home-why-us-text-${index}`}>{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" data-testid="home-reviews-preview">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow" data-testid="home-reviews-eyebrow">Recensioni</p>
            <h2 className="section-title" data-testid="home-reviews-title">
              Cosa dicono di noi
            </h2>
          </div>
          <NavLink to="/recensioni" className="button-outline" data-testid="home-reviews-link">
            Leggi tutte le recensioni
          </NavLink>
        </div>
        <div className="card-grid" data-testid="home-reviews-grid">
          {reviews.slice(0, 3).map((review, index) => (
            <article className="review-card" key={review.author} data-testid={`home-review-${index}`}>
              <div className="review-stars" data-testid={`home-review-stars-${index}`}>
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={16} />
                ))}
              </div>
              <p className="review-author"><strong>{review.author}</strong></p>
              <p data-testid={`home-review-text-${index}`}>{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section section-soft" data-testid="home-quick-contacts">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow" data-testid="home-contacts-eyebrow">Contatti rapidi</p>
            <h2 className="section-title" data-testid="home-contacts-title">
              Sempre vicini a te e ai tuoi animali
            </h2>
          </div>
          <a
            href={MAPS_LINK}
            className="button-primary"
            target="_blank"
            rel="noreferrer"
            data-testid="home-contacts-directions"
          >
            Ottieni indicazioni
          </a>
        </div>
        <div className="contact-grid" data-testid="home-contacts-grid">
          <div className="contact-card" data-testid="home-contact-address">
            <MapPin size={20} />
            <p data-testid="home-contact-address-text">
              Via Emiro Giafar, 104/106, 90124 Palermo
            </p>
          </div>
          <div className="contact-card" data-testid="home-contact-hours">
            <Activity size={20} />
            <p data-testid="home-contact-hours-text">Aperto 09:30 – 19:00</p>
          </div>
          <div className="contact-card" data-testid="home-contact-phone">
            <PhoneCall size={20} />
            <p data-testid="home-contact-phone-text">334 240 2212</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section" data-testid="home-faq">
      <div className="container">
        <p className="eyebrow" data-testid="home-faq-eyebrow">FAQ</p>
        <h2 className="section-title" data-testid="home-faq-title">
          Domande frequenti
        </h2>
        <div className="faq-grid" data-testid="home-faq-grid">
          {faqs.map((faq, index) => (
            <div className="faq-card" key={faq.question} data-testid={`home-faq-${index}`}>
              <h3 data-testid={`home-faq-question-${index}`}>{faq.question}</h3>
              <p data-testid={`home-faq-answer-${index}`}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const ServicesPage = () => (
  <div className="page" data-testid="services-page">
    <section className="section" data-testid="services-hero">
      <div className="container">
        <p className="eyebrow" data-testid="services-eyebrow">Servizi</p>
        <h1 className="section-title" data-testid="services-title">
          I nostri servizi veterinari
        </h1>
        <p className="section-lead" data-testid="services-subtitle">
          Un supporto completo per cani, gatti e altri animali domestici, con cure personalizzate
          e tempi di intervento rapidi.
        </p>
        <div className="card-grid" data-testid="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="info-card" key={service.title} data-testid={`services-card-${index}`}>
                <div className="icon-bubble" data-testid={`services-icon-${index}`}>
                  <Icon size={22} />
                </div>
                <h3 data-testid={`services-card-title-${index}`}>{service.title}</h3>
                <p data-testid={`services-card-description-${index}`}>{service.description}</p>
              </article>
            );
          })}
        </div>
        <a
          href={WHATSAPP_LINK}
          className="button-primary"
          target="_blank"
          rel="noreferrer"
          data-testid="services-whatsapp-cta"
        >
          Prenota ora
        </a>
      </div>
    </section>
  </div>
);

const CenterPage = () => (
  <div className="page" data-testid="center-page">
    <section className="section" data-testid="center-hero">
      <div className="container center-grid">
        <div data-testid="center-text">
          <p className="eyebrow" data-testid="center-eyebrow">Il Centro</p>
          <h1 className="section-title" data-testid="center-title">
            Un punto di riferimento per la salute dei tuoi animali
          </h1>
          <p className="section-lead" data-testid="center-description">
            Il Centro Veterinario Maredolce nasce con l'obiettivo di offrire cure di alta qualità in
            un ambiente accogliente e moderno. Ogni animale viene seguito con attenzione, empatia e
            competenza, perché crediamo che il benessere passi anche dalla fiducia.
          </p>
          <div className="feature-grid" data-testid="center-features">
            {[
              "Struttura nuova e pulita",
              "Ambiente accogliente",
              "Approccio umano e professionale",
            ].map((feature, index) => (
              <div className="feature-item" key={feature} data-testid={`center-feature-${index}`}>
                <div className="icon-bubble" data-testid={`center-feature-icon-${index}`}>
                  <PawPrint size={18} />
                </div>
                <p data-testid={`center-feature-text-${index}`}>{feature}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="image-stack" data-testid="center-images">
          <img
            src="https://images.unsplash.com/photo-1770836037275-38b44e4b101f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHx2ZXRlcmluYXJ5JTIwY2xpbmljJTIwZG9nfGVufDB8fHx8MTc3NjE4NjQ5OXww&ixlib=rb-4.1.0&q=85"
            alt="Veterinario che cura un cane"
            data-testid="center-image-primary"
          />
          <img
            src="https://images.unsplash.com/photo-1621371236495-1520d8dc72a5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJ5JTIwY2xpbmljJTIwZG9nfGVufDB8fHx8MTc3NjE4NjQ5OXww&ixlib=rb-4.1.0&q=85"
            alt="Cane felice all'esterno"
            data-testid="center-image-secondary"
          />
        </div>
      </div>
    </section>
  </div>
);

const ReviewsPage = () => (
  <div className="page" data-testid="reviews-page">
    <section className="section" data-testid="reviews-section">
      <div className="container">
        <p className="eyebrow" data-testid="reviews-eyebrow">Recensioni</p>
        <h1 className="section-title" data-testid="reviews-title">
          Le esperienze dei nostri clienti
        </h1>
        <div className="card-grid" data-testid="reviews-grid">
          {reviews.map((review, index) => (
            <article className="review-card" key={review.author} data-testid={`reviews-card-${index}`}>
              <div className="review-stars" data-testid={`reviews-stars-${index}`}>
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={16} />
                ))}
              </div>
              <p className="review-author"><strong>{review.author}</strong></p>
              <p data-testid={`reviews-text-${index}`}>{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const ContactPage = () => (
  <div className="page" data-testid="contact-page">
    <section className="section" data-testid="contact-section">
      <div className="container contact-page-grid">
        <div data-testid="contact-details">
          <p className="eyebrow" data-testid="contact-eyebrow">Contatti</p>
          <h1 className="section-title" data-testid="contact-title">
            Ti aspettiamo al Centro Maredolce
          </h1>
          <p className="section-lead" data-testid="contact-subtitle">
            Chiamaci o scrivici su WhatsApp per prenotare una visita o chiedere informazioni.
          </p>
          <div className="contact-card" data-testid="contact-phone">
            <PhoneCall size={20} />
            <p data-testid="contact-phone-text">334 240 2212</p>
          </div>
          <div className="contact-card" data-testid="contact-address">
            <MapPin size={20} />
            <p data-testid="contact-address-text">Via Emiro Giafar, 104/106 – Palermo</p>
          </div>
          <div className="contact-card" data-testid="contact-hours">
            <Activity size={20} />
            <p data-testid="contact-hours-text">Orari: 09:30 – 19:00</p>
          </div>
          <div className="cta-row" data-testid="contact-cta-row">
            <a href={PHONE_LINK} className="button-outline" data-testid="contact-call-cta">
              Chiama ora
            </a>
            <a
              href={WHATSAPP_LINK}
              className="button-primary"
              target="_blank"
              rel="noreferrer"
              data-testid="contact-whatsapp-cta"
            >
              Prenota visita
            </a>
          </div>
          <a
            href={MAPS_LINK}
            className="button-outline"
            target="_blank"
            rel="noreferrer"
            data-testid="contact-directions-link"
          >
            Ottieni indicazioni
          </a>
        </div>
        <div className="map-wrapper" data-testid="contact-map-wrapper">
          <iframe
            title="Mappa Centro Veterinario Maredolce"
            src={MAPS_EMBED}
            loading="lazy"
            data-testid="contact-map-embed"
          />
        </div>
      </div>
    </section>
  </div>
);

const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP_LINK}
    className="floating-whatsapp"
    target="_blank"
    rel="noreferrer"
    data-testid="floating-whatsapp-button"
  >
    <MessageCircle size={20} />
    WhatsApp
  </a>
);

function App() {
  return (
    <BrowserRouter basename="/centro-veterinario-maredolce">
      <ScrollToTop />
      <div className="app-shell" data-testid="app-shell">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servizi" element={<ServicesPage />} />
          <Route path="/centro" element={<CenterPage />} />
          <Route path="/recensioni" element={<ReviewsPage />} />
          <Route path="/contatti" element={<ContactPage />} />
        </Routes>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}

export default App;
