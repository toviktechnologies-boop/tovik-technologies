
import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Code2, Palette,
  ShoppingBag, ShieldCheck, Zap, CheckCircle2, Send,
  LayoutDashboard, LogOut, Mail, MapPin, Sparkles,
  Monitor, Smartphone, Gift, CreditCard, Camera,
  Building2, Utensils, MessageCircle, Bot, Layers3,
  Globe2, MousePointer2, MoveUpRight, Play
} from "lucide-react";

const API =
  import.meta.env.VITE_API_URL ||
  "https://tovik-technologies-server.vercel.app/api";

const services = [
  {
    number: "01", icon: Monitor,
    title: "Web Design & Development",
    desc: "Distinctive digital experiences designed to make your business impossible to overlook.",
    tags: ["Business websites", "3D experiences", "Landing pages"]
  },
  {
    number: "02", icon: Code2,
    title: "Web Applications",
    desc: "Powerful custom platforms, dashboards and digital tools built around your ambitions.",
    tags: ["Web apps", "Dashboards", "Custom systems"]
  },
  {
    number: "03", icon: Palette,
    title: "UI/UX & Creative Design",
    desc: "Thoughtful interfaces and memorable visual identities that make every interaction count.",
    tags: ["UI/UX", "Brand identity", "Graphic design"]
  },
  {
    number: "04", icon: ShoppingBag,
    title: "E-Commerce Solutions",
    desc: "Beautiful online stores that bring your products to life and make shopping feel effortless.",
    tags: ["Online stores", "Product pages", "Shopping experiences"]
  },
  {
    number: "05", icon: Gift,
    title: "Digital Invitations",
    desc: "Personalised digital invitations and event experiences made for unforgettable moments.",
    tags: ["Wedding websites", "Event pages", "Invitations"]
  },
  {
    number: "06", icon: Smartphone,
    title: "Landing Pages",
    desc: "Focused, high-impact pages that introduce your business and turn attention into action.",
    tags: ["Campaign pages", "Lead generation", "Promotions"]
  },
  {
    number: "07", icon: CreditCard,
    title: "Print & Brand Design",
    desc: "Professional business cards, brochures and creative materials that leave a lasting impression.",
    tags: ["Visiting cards", "Brochures", "Brand materials"]
  }
];

const projects = [
  {
    no: "01", type: "PHOTOGRAPHY", title: "Next Generation Studio",
    desc: "A visual world built around powerful imagery, refined galleries and unforgettable moments.",
    link: "/photography/index.html",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1400&q=90",
    icon: Camera, theme: "project-photo"
  },
  {
    no: "02", type: "E-COMMERCE", title: "Commerce Experience",
    desc: "A contemporary online store concept with product discovery and a considered shopping journey.",
    link: "/ecommerce/index.html",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=90",
    icon: ShoppingBag, theme: "project-shop"
  },
  {
    no: "03", type: "CORPORATE", title: "Business Website",
    desc: "A confident digital presence for a modern and ambitious business.",
    link: "/corporate/index.html",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&q=90",
    icon: Building2, theme: "project-office"
  },
  {
    no: "04", type: "RESTAURANT", title: "The Royal Table",
    desc: "An elegant dining experience presented through beautiful food imagery and refined details.",
    link: "/restaurant/index.html",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=90",
    icon: Utensils, theme: "project-food"
  },
  {
    no: "05", type: "REAL ESTATE", title: "Haven Estates",
    desc: "An architectural property showcase designed to make every space feel desirable.",
    link: "/real-estate/index.html",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=90",
    icon: Building2, theme: "project-home"
  },
  {
    no: "06", type: "WEB APPLICATION", title: "Nexora Dashboard",
    desc: "A modern digital product concept with a clean, structured application experience.",
    link: "/web-application/index.html",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=90",
    icon: Monitor, theme: "project-app"
  },
  {
    no: "07", type: "UI/UX DESIGN", title: "Pixora Studio",
    desc: "A creative design showcase exploring visual systems and user-centred experiences.",
    link: "/ui-ux-design/index.html",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400&q=90",
    icon: Palette, theme: "project-design"
  },
  {
    no: "08", type: "DIGITAL INVITATION", title: "Elové Invitations",
    desc: "A romantic digital invitation concept for meaningful celebrations and special days.",
    link: "/digital-invitation/index.html",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=90",
    icon: Gift, theme: "project-event"
  },
  {
    no: "09", type: "3D WEBSITE", title: "Aurix Experience",
    desc: "A futuristic product presentation with expressive visuals and immersive styling.",
    link: "/3d-website/index.html",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1400&q=90",
    icon: Sparkles, theme: "project-3d"
  },
  {
    no: "10", type: "GRAPHIC DESIGN", title: "Forme Studio",
    desc: "A visual identity collection featuring business cards, brochures and brand materials.",
    link: "/graphic-design/index.html",
    image: "https://images.unsplash.com/photo-1634942536790-253f4f6b2b4a?w=1400&q=90",
    icon: Layers3, theme: "project-graphic"
  }
];

const cards = [
  { name: "Royal Blue", type: "CORPORATE", style: "card-blue", initials: "TV", person: "YOUR BUSINESS", role: "Creative Solutions" },
  { name: "Minimal White", type: "MINIMAL", style: "card-white", initials: "A", person: "YOUR BRAND", role: "Business Professional" },
  { name: "Luxury Black", type: "LUXURY", style: "card-black", initials: "LX", person: "YOUR COMPANY", role: "Premium Services" }
];

function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? "brand-footer" : ""}`} href="#home" aria-label="TOVIK Technologies">
      <img src="/tovik-logo.jpeg" alt="TOVIK Technologies" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Expertise", "#services"],
    ["Selected work", "#work"],
    ["Brand design", "#cards"],
    ["About", "#about"]
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className={open ? "main-nav nav-visible" : "main-nav"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
            Let's talk <ArrowUpRight size={16} />
          </a>
        </nav>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Eyebrow({ children }) {
  return <div className="eyebrow"><span className="eyebrow-dot" />{children}</div>;
}

function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <div className={`section-title ${center ? "section-title-center" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "", email: "",
    service: "Website Design & Development",
    message: ""
  });
  const [status, setStatus] = useState({ busy: false, text: "", error: false });

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setStatus({ busy: true, text: "", error: false });

    try {
      const response = await fetch(`${API}/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Could not send your enquiry.");

      setStatus({ busy: false, text: "Thank you! Your enquiry has been received.", error: false });
      setForm({ name: "", email: "", service: "Website Design & Development", message: "" });
    } catch (err) {
      setStatus({ busy: false, text: `${err.message} Please try again later.`, error: true });
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-two">
        <label>Your name
          <input name="name" value={form.name} onChange={update} placeholder="Your full name" required minLength="2" />
        </label>
        <label>Email address
          <input name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com" required />
        </label>
      </div>
      <label>What are you looking for?
        <select name="service" value={form.service} onChange={update}>
          {services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
        </select>
      </label>
      <label>Tell us about your project
        <textarea name="message" value={form.message} onChange={update} placeholder="Share your idea, goals or requirements..." rows="5" required minLength="10" />
      </label>
      <button className="submit-button" disabled={status.busy}>
        {status.busy ? "Sending..." : "Send your enquiry"} <ArrowUpRight size={18} />
      </button>
      {status.text && <p className={status.error ? "form-status error" : "form-status"}>{status.text}</p>}
      <small className="privacy-note"><ShieldCheck size={14} />Your details are used only to respond to your enquiry.</small>
    </form>
  );
}

function AdminPanel({ onClose }) {
  const [token, setToken] = useState(localStorage.getItem("tovik_admin_token") || "");
  const [email, setEmail] = useState("admin@tovik.in");
  const [password, setPassword] = useState("");
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadLeads(authToken) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/admin/enquiries`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to load enquiries.");
      setLeads(data.enquiries || []);
    } catch (e) {
      setError(e.message);
      setToken("");
      localStorage.removeItem("tovik_admin_token");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) loadLeads(token);
  }, []);

  async function login(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed.");
      localStorage.setItem("tovik_admin_token", data.token);
      setToken(data.token);
      await loadLeads(data.token);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("tovik_admin_token");
    setToken("");
    setLeads([]);
  }

  return (
    <div className="admin-overlay" role="dialog" aria-modal="true">
      <div className="admin-panel">
        <div className="admin-heading">
          <div><Eyebrow>PRIVATE AREA</Eyebrow><h2>Admin dashboard</h2></div>
          <button className="admin-close" onClick={onClose} aria-label="Close"><X /></button>
        </div>
        {!token ? (
          <form className="admin-login" onSubmit={login}>
            <p>Sign in to view website enquiries.</p>
            <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
            <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
            <button className="submit-button" disabled={loading}>{loading ? "Signing in..." : "Sign in"} <ArrowRight size={16} /></button>
            {error && <p className="form-status error">{error}</p>}
          </form>
        ) : (
          <div className="leads-area">
            <div className="leads-toolbar"><p>{leads.length} enquiries</p><button onClick={logout}><LogOut size={15} /> Sign out</button></div>
            {loading ? <p>Loading enquiries...</p> : leads.length ? leads.map(lead => (
              <article className="lead-card" key={lead.id}>
                <div className="lead-card-top"><strong>{lead.name}</strong><span>{new Date(lead.createdAt).toLocaleString()}</span></div>
                <a href={`mailto:${lead.email}`}>{lead.email}</a>
                <p><b>{lead.service}</b></p><p>{lead.message}</p>
              </article>
            )) : <div className="empty-state"><Mail size={28} /><h3>No enquiries yet</h3><p>New submissions will appear here.</p></div>}
            {error && <p className="form-status error">{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function HelpAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function send(e) {
    e.preventDefault();
    if (!message.trim()) return;
    const url = `https://wa.me/?text=${encodeURIComponent("Hello TOVIK Technologies, I need help with: " + message.trim())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setMessage("");
  }

  return (
    <div className="help-widget">
      {open && (
        <div className="help-window">
          <div className="help-top">
            <span><Bot size={20} /></span>
            <div><b>TOVIK Help Desk</b><small>How can we help you?</small></div>
            <button onClick={() => setOpen(false)} aria-label="Close help"><X size={18} /></button>
          </div>
          <p className="help-welcome">Hello! Tell us what you need help with. We'll help you get in touch with our team.</p>
          <form onSubmit={send}>
            <input value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your question..." aria-label="Your question" />
            <button aria-label="Send message"><Send size={17} /></button>
          </form>
          <small className="help-caption">Your message opens in WhatsApp. This is not an AI chat connection yet.</small>
        </div>
      )}
      <button className="help-button" onClick={() => setOpen(!open)} aria-label="Open help">
        {open ? <X /> : <MessageCircle />}<span>{open ? "Close" : "Need help?"}</span>
      </button>
    </div>
  );
}

function App() {
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <>
      <Header />
      <main>
        <section className="intro-hero" id="home">
          <div className="hero-grid-pattern" />
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="container hero-layout">
            <div className="hero-content">
              <Eyebrow>INDEPENDENT DIGITAL CREATIVE STUDIO</Eyebrow>
              <h1>We make<br />digital feel <span>different.</span></h1>
              <p className="hero-description">
                Strategy, design and technology come together to create digital experiences that move ambitious businesses forward.
              </p>
              <div className="hero-buttons">
                <a className="primary-button" href="#contact">Start a conversation <ArrowUpRight size={18} /></a>
                <a className="secondary-button" href="#work">Discover our work <ArrowRight size={17} /></a>
              </div>
              <div className="hero-note"><span className="note-check"><CheckCircle2 size={16} /></span> Thoughtful design. Purposeful technology. Real possibilities.</div>
            </div>

            <div className="hero-composition">
              <div className="composition-backdrop" />
              <div className="composition-image">
                <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1100&q=90" alt="Modern creative workspace" />
              </div>
              <div className="composition-blue-shape" />
              <div className="composition-floating floating-top"><span className="floating-symbol"><Sparkles size={18} /></span><div><b>Ideas to impact</b><small>Designed with purpose</small></div></div>
              <div className="composition-floating floating-bottom"><Globe2 size={19} /><span>CREATIVE DIGITAL EXPERIENCES</span></div>
              <div className="composition-index">T<span>.</span>01</div>
            </div>
          </div>
          <div className="container hero-foot">
            <span>SCROLL TO EXPLORE</span><div /><span>01 — 04</span>
          </div>
        </section>

        <section className="ticker-section">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, i) => (
              <div className="ticker-group" key={i}>
                <span>WEB EXPERIENCES</span><i>✳</i><span>CREATIVE TECHNOLOGY</span><i>✳</i><span>BRAND DESIGN</span><i>✳</i><span>DIGITAL PRODUCTS</span><i>✳</i>
              </div>
            ))}
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container">
            <div className="services-intro">
              <SectionTitle
                eyebrow="WHAT WE DO"
                title={<>Ideas are unique.<br /><span>Our solutions should be too.</span></>}
                text="We bring design thinking and modern development together to create digital work that feels considered, useful and unmistakably yours."
              />
              <div className="section-side-note"><span>01 / 04</span><p>Our creative capabilities</p></div>
            </div>
            <div className="services-list">
              {services.map((s) => (
                <article className="service-row" key={s.number}>
                  <span className="service-number">{s.number}</span>
                  <div className="service-row-icon"><s.icon size={23} /></div>
                  <div className="service-row-copy"><h3>{s.title}</h3><p>{s.desc}</p><div className="service-tags">{s.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                  <a href="#contact" aria-label={`Enquire about ${s.title}`}><ArrowUpRight /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section section-pad" id="work">
          <div className="container">
            <div className="portfolio-heading">
              <SectionTitle
                eyebrow="SELECTED CONCEPTS"
                title={<>A glimpse of what<br /><span>we can make possible.</span></>}
                text="Explore our demonstration projects. Each concept is a window into a different kind of digital experience."
              />
              <div className="portfolio-side"><span>10 CONCEPTS</span><a href="#contact">Have a project in mind? <ArrowUpRight size={16} /></a></div>
            </div>
            <div className="portfolio-grid">
              {projects.map((p, i) => (
                <article className={`portfolio-card ${i % 3 === 0 ? "portfolio-card-large" : ""}`} key={p.no}>
                  <a href={p.link} target="_blank" rel="noreferrer" className={`portfolio-image ${p.theme}`}>
                    <img src={p.image} alt={`${p.type} concept preview`} loading="lazy" />
                    <div className="portfolio-image-overlay" />
                    <span className="portfolio-number">{p.no} / 10</span>
                    <span className="portfolio-type"><p.icon size={14} />{p.type}</span>
                    <span className="portfolio-open"><ArrowUpRight size={22} /></span>
                    <span className="portfolio-image-title">{p.title}</span>
                  </a>
                  <div className="portfolio-card-info">
                    <div><span>{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p></div>
                    <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}><MoveUpRight size={19} /></a>
                  </div>
                </article>
              ))}
            </div>
            <div className="portfolio-disclaimer"><span>NOTE</span> These are demonstration concepts created to showcase our design capabilities. Some features and forms are illustrative.</div>
          </div>
        </section>

        <section className="brand-section section-pad" id="cards">
          <div className="container">
            <div className="brand-heading">
              <SectionTitle
                eyebrow="BEYOND THE SCREEN"
                title={<>A brand is remembered<br /><span>in the details.</span></>}
                text="From a first introduction to a lasting impression, we create print designs that carry your identity with confidence."
              />
              <div className="brand-heading-mark"><CreditCard size={35} /><span>BRAND<br />MATERIALS</span></div>
            </div>
            <div className="business-card-grid">
              {cards.map((card, i) => (
                <article className="business-card-item" key={card.name}>
                  <div className={`business-card-art ${card.style}`}>
                    <div className="bc-art-orbit" />
                    <div className="bc-art-logo">{card.initials}</div>
                    <div className="bc-art-info"><b>{card.person}</b><span>{card.role}</span><small>+91 98765 43210</small><small>hello@yourbrand.com</small></div>
                    <span className="bc-art-index">0{i + 1}</span>
                  </div>
                  <div className="business-card-caption"><div><span>{card.type} DESIGN</span><h3>{card.name}</h3></div><a href="#contact" aria-label={`Enquire about ${card.name}`}><ArrowUpRight /></a></div>
                </article>
              ))}
            </div>
            <div className="brand-bottom"><p>Make every introduction count.</p><a className="primary-button" href="#contact">Create your brand materials <ArrowUpRight size={17} /></a></div>
          </div>
        </section>

        <section className="manifesto-section section-pad" id="about">
          <div className="container manifesto-grid">
            <div className="manifesto-left">
              <Eyebrow>THE TOVIK APPROACH</Eyebrow>
              <h2>Good design<br />gets attention.<br /><span>Great design</span><br />creates meaning.</h2>
              <div className="manifesto-stamp"><Zap size={23} /><span>IDEAS INTO<br />EXPERIENCE</span></div>
            </div>
            <div className="manifesto-right">
              <p className="manifesto-lead">We believe the digital world should be more than functional. It should be thoughtful, expressive and built around the people who use it.</p>
              <p>At TOVIK Technologies, we bring creativity and technology together to help businesses build a stronger presence, communicate with clarity and move forward with confidence.</p>
              <div className="manifesto-values">
                <div><span>01</span><b>Curiosity</b><small>Explore possibilities.</small></div>
                <div><span>02</span><b>Creativity</b><small>Make ideas matter.</small></div>
                <div><span>03</span><b>Craft</b><small>Build with intention.</small></div>
              </div>
              <a href="#contact" className="text-link">Let's create something meaningful <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="process-section section-pad">
          <div className="container">
            <SectionTitle eyebrow="THE PROCESS" title={<>A clear path from idea<br /><span>to experience.</span></>} text="A collaborative approach that turns your goals into thoughtful digital work." />
            <div className="process-steps">
              {[
                ["01", "Discover", "We listen, understand your business and define what success looks like."],
                ["02", "Shape", "We map the experience and establish a strong creative direction."],
                ["03", "Create", "We design, develop and refine every important detail."],
                ["04", "Launch", "We test the result and prepare your project for the world."]
              ].map(([n, title, desc]) => (
                <article className="process-item" key={n}><span>{n}</span><div className="process-line" /><h3>{title}</h3><p>{desc}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-layout">
            <div className="contact-left">
              <Eyebrow>HAVE SOMETHING IN MIND?</Eyebrow>
              <h2>Let's make<br />something <span>matter.</span></h2>
              <p>Tell us about your idea, your business or the challenge you're trying to solve. Let's start with a conversation.</p>
              <div className="contact-detail"><span><Mail size={18} /></span><div><small>WRITE TO US</small><b>toviktechnogies@gmail.com</b></div></div>
              <div className="contact-detail"><span><MapPin size={18} /></span><div><small>WORKING WITH</small><b>Businesses & creative ideas</b></div></div>
            </div>
            <div className="contact-form-wrap">
              <div className="contact-form-heading"><span>YOUR PROJECT STARTS HERE</span><h3>Tell us a little about it.</h3></div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand-area"><Brand footer /><p>Digital experiences<br />made with intention.</p></div>
            <div className="footer-column"><span>EXPLORE</span><a href="#services">Expertise</a><a href="#work">Selected work</a><a href="#cards">Brand design</a><a href="#about">Our approach</a><a href="#contact">Contact</a></div>
            <div className="footer-column"><span>CAPABILITIES</span>{services.map(s => <a href="#services" key={s.number}>{s.title}</a>)}</div>
            <div className="footer-callout"><span>READY WHEN YOU ARE</span><a href="#contact">Start a project <ArrowUpRight size={19} /></a></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} TOVIK Technologies. All rights reserved.</span><button onClick={() => setAdminOpen(true)}><LayoutDashboard size={14} /> Admin</button><a href="#home">Back to top ↑</a></div>
        </div>
      </footer>

      <HelpAssistant />
      {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}
    </>
  );
}

export default App;
