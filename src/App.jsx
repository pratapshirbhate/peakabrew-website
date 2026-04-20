import { useState, useEffect } from "react";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&family=JetBrains+Mono:wght@400;600&display=swap";
document.head.appendChild(fontLink);

function useIsMobile() {
  const [mobile, setMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const h = () => setMobile(window.innerWidth < 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return mobile;
}

const PRODUCTS = [
  { id: 1, name: "Instant Coffee Powder", sub: "200g · 500g · 1kg", hs: "21011110", moq: "500 units", price: "USD 5.50 / unit", origin: "Coorg, Karnataka", cert: ["FSSAI", "ISO 22000", "Halal"], desc: "Single-origin Arabica from India's finest coffee belt. Freeze-dried to lock peak aroma. Zero additives.", img: "☕", tag: "BESTSELLER", tagColor: "#D4A853" },
  { id: 2, name: "Coffee Premix 3-in-1", sub: "14g sachets · Box of 50", hs: "21011120", moq: "1,000 sachets", price: "USD 0.28 / sachet", origin: "Chikmagalur, Karnataka", cert: ["FSSAI", "Halal", "APEDA"], desc: "Coffee, creamer and sugar in perfect ratio. Vending-machine ready. OEM packaging available.", img: "🫙", tag: "EXPORT READY", tagColor: "#3B82F6" },
  { id: 3, name: "Canned Cold Coffee", sub: "250ml aluminium can", hs: "22029900", moq: "2,000 cans", price: "USD 1.05 / can", origin: "Mysore, Karnataka", cert: ["FSSAI", "BIS", "ISO 22000"], desc: "Ready-to-drink cold coffee. Nitrogen-flushed for freshness. Shelf life 18 months.", img: "🥤", tag: "NEW", tagColor: "#10B981" },
  { id: 4, name: "Premium Arabica Blend", sub: "100g · 250g tins", hs: "21011190", moq: "200 units", price: "USD 8.20 / unit", origin: "Baba Budan Giri, India", cert: ["FSSAI", "Rainforest Alliance", "Fair Trade"], desc: "Estate-grade single-origin Arabica. High-altitude grown at 1,400m. SCA score 84+.", img: "✨", tag: "PREMIUM", tagColor: "#8B5CF6" },
];

const STATS = [
  { value: "14+", label: "Countries" },
  { value: "2.4M", label: "Units Exported" },
  { value: "ISO", label: "22000 Certified" },
  { value: "24h", label: "Quote Time" },
];

const MARKETS = [
  { flag: "🇦🇪", country: "UAE", city: "Dubai" },
  { flag: "🇺🇸", country: "USA", city: "New York" },
  { flag: "🇬🇧", country: "UK", city: "London" },
  { flag: "🇸🇬", country: "Singapore", city: "Singapore" },
  { flag: "🇶🇦", country: "Qatar", city: "Doha" },
  { flag: "🇦🇺", country: "Australia", city: "Sydney" },
  { flag: "🇩🇪", country: "Germany", city: "Frankfurt" },
  { flag: "🇯🇵", country: "Japan", city: "Tokyo" },
];

const PROCESS = [
  { n: "01", title: "Inquiry", desc: "Send requirements via WhatsApp or form. Quote in 24 hours." },
  { n: "02", title: "Sample", desc: "Free product samples shipped to your address." },
  { n: "03", title: "Contract", desc: "Finalise pricing, packaging, MOQ. We handle all export docs." },
  { n: "04", title: "Delivery", desc: "CIF/FOB shipping with Certificate of Origin and customs docs." },
];

// ── NavBar ────────────────────────────────────────────────────
function NavBar({ activePage, setPage }) {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = (p) => { setPage(p); setMenuOpen(false); };

  return (
    <>
      <nav style={{
        position: "sticky", top: 0, zIndex: 300,
        background: scrolled || menuOpen ? "rgba(8,7,4,0.97)" : "rgba(8,7,4,0.65)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: isMobile ? "13px 20px" : "14px 32px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        transition: "background 0.3s",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => go("home")}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? 21 : 26, color: "#D4A853", letterSpacing: 2, lineHeight: 1 }}>PEAKABREW</div>
          <div style={{ fontSize: 7, color: "#555", letterSpacing: 1.5, lineHeight: 1.4 }}>COFFEE<br/>EXPORTS</div>
        </div>

        {!isMobile && (
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            {["home","products","about","contact"].map(p => (
              <span key={p} onClick={() => go(p)} style={{ fontSize: 10, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", color: activePage === p ? "#D4A853" : "#666", cursor: "pointer", textTransform: "uppercase" }}>{p}</span>
            ))}
            <button onClick={() => go("contact")} style={{ background: "#D4A853", border: "none", color: "#080704", padding: "8px 18px", fontSize: 9, fontWeight: 700, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", textTransform: "uppercase" }}>Get Quote</button>
          </div>
        )}

        {isMobile && (
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "flex", flexDirection: "column", gap: 5 }}>
            <div style={{ width: 22, height: 1.5, background: "#D4A853", transition: "all 0.25s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <div style={{ width: 22, height: 1.5, background: "#D4A853", transition: "all 0.25s", opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: 22, height: 1.5, background: "#D4A853", transition: "all 0.25s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        )}
      </nav>

      {isMobile && menuOpen && (
        <div style={{ position: "fixed", top: 52, left: 0, right: 0, zIndex: 299, background: "rgba(8,7,4,0.98)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(212,168,83,0.12)", padding: "16px 24px 28px" }}>
          {["home","products","about","contact"].map((p, i) => (
            <div key={p} onClick={() => go(p)} style={{ padding: "15px 0", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, color: activePage === p ? "#D4A853" : "#444", cursor: "pointer", letterSpacing: 2 }}>{p}</div>
          ))}
          <button onClick={() => go("contact")} style={{ marginTop: 20, width: "100%", background: "#D4A853", border: "none", color: "#080704", padding: "14px", fontSize: 11, fontWeight: 700, letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", textTransform: "uppercase" }}>GET A QUOTE →</button>
        </div>
      )}
    </>
  );
}

// ── Hero ──────────────────────────────────────────────────────
function Hero({ setPage }) {
  const isMobile = useIsMobile();
  const [count, setCount] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCount(c => c < 14 ? c + 1 : 14), 120);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ minHeight: isMobile ? "100svh" : "92vh", background: "#080704", position: "relative", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Glow */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse 80% 50% at 30% 70%, rgba(212,168,83,0.055) 0%, transparent 70%)" }} />

      {/* Watermark — kept but clipped properly */}
      <div style={{ position: "absolute", bottom: 0, left: -4, fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "clamp(56px,20vw,80px)" : "clamp(80px,18vw,220px)", color: "rgba(212,168,83,0.035)", letterSpacing: 3, lineHeight: 1, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap", overflow: "hidden" }}>PEAKABREW</div>

      {/* Vertical accent — desktop only */}
      {!isMobile && <div style={{ position: "absolute", top: 0, right: "28%", width: 1, height: "100%", background: "linear-gradient(to bottom, transparent, rgba(212,168,83,0.1) 30%, rgba(212,168,83,0.04) 70%, transparent)" }} />}

      {/* Main content */}
      <div style={{
        flex: 1, position: "relative", zIndex: 2,
        maxWidth: 1100, margin: "0 auto", width: "100%",
        padding: isMobile ? "44px 20px 24px" : "60px 32px 40px",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: isMobile ? "flex-start" : "center",
        gap: isMobile ? 32 : 60,
        boxSizing: "border-box",
      }}>
        {/* Copy */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(212,168,83,0.08)", border: "1px solid rgba(212,168,83,0.18)", borderRadius: 2, padding: "5px 12px", marginBottom: isMobile ? 20 : 26 }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#D4A853", flexShrink: 0 }} />
            <span style={{ fontSize: isMobile ? 7 : 9, letterSpacing: isMobile ? 1 : 2.5, color: "#D4A853", fontFamily: "'JetBrains Mono', monospace" }}>INDIA'S PREMIUM COFFEE EXPORTER</span>
          </div>

          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "clamp(60px,17vw,86px)" : "clamp(52px,9vw,108px)", color: "#F5F0E8", lineHeight: 0.88, margin: "0 0 18px", letterSpacing: 2 }}>
            FROM<br />
            <span style={{ color: "#D4A853" }}>INDIA'S</span><br />
            HILLS TO<br />
            YOUR SHELF
          </h1>

          <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: isMobile ? 15 : 19, color: "#7A6E5F", lineHeight: 1.65, maxWidth: isMobile ? "100%" : 400, margin: "0 0 26px", fontStyle: "italic" }}>
            Premium Arabica &amp; Robusta for importers, distributors, and private labels worldwide.
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button onClick={() => setPage("products")} style={{ background: "#D4A853", border: "none", color: "#080704", padding: isMobile ? "12px 22px" : "13px 30px", fontSize: isMobile ? 10 : 11, fontWeight: 700, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", textTransform: "uppercase" }}>View Products →</button>
            <button onClick={() => window.open("https://wa.me/919876543210?text=Hi, I am interested in PeakABrew coffee exports", "_blank")} style={{ background: "transparent", border: "1px solid rgba(212,168,83,0.35)", color: "#D4A853", padding: isMobile ? "12px 22px" : "13px 30px", fontSize: isMobile ? 10 : 11, fontWeight: 700, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", textTransform: "uppercase" }}>💬 WhatsApp</button>
          </div>

          <div style={{ marginTop: 24, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["FSSAI", "ISO 22000", "APEDA", "Halal"].map(c => (
              <div key={c} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 2, padding: "4px 9px", fontSize: 7, color: "#555", letterSpacing: 1.5, fontFamily: "'JetBrains Mono', monospace" }}>{c}</div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex",
          flexDirection: isMobile ? "row" : "column",
          flexWrap: isMobile ? "wrap" : "nowrap",
          gap: isMobile ? 0 : 22,
          flexShrink: 0,
          width: isMobile ? "100%" : "auto",
          borderTop: isMobile ? "1px solid rgba(212,168,83,0.12)" : "none",
          paddingTop: isMobile ? 24 : 0,
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              textAlign: isMobile ? "center" : "right",
              borderRight: isMobile ? "none" : "2px solid rgba(212,168,83,0.22)",
              paddingRight: isMobile ? 0 : 20,
              flex: isMobile ? "1 1 50%" : "none",
              paddingBottom: isMobile ? 16 : 0,
              borderBottom: isMobile && i < 2 ? "1px solid rgba(255,255,255,0.04)" : "none",
              paddingTop: isMobile && i >= 2 ? 16 : 0,
            }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? 34 : 42, color: "#D4A853", lineHeight: 1, letterSpacing: 1 }}>{i === 0 ? count : s.value}</div>
              <div style={{ fontSize: 7, color: "#555", letterSpacing: 1.5, marginTop: 3, fontFamily: "'JetBrains Mono', monospace" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", paddingBottom: 16, position: "relative", zIndex: 10 }}>
        <div style={{ fontSize: 7, color: "#3A3020", letterSpacing: 3, fontFamily: "'JetBrains Mono', monospace" }}>SCROLL ↓</div>
      </div>
    </div>
  );
}

// ── Products ──────────────────────────────────────────────────
function Products({ setPage }) {
  const isMobile = useIsMobile();
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ background: "#0C0A07", padding: isMobile ? "52px 20px" : "80px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: isMobile ? 28 : 44 }}>
          <div style={{ fontSize: 8, color: "#D4A853", letterSpacing: 4, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>— PRODUCT CATALOG</div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "clamp(42px,13vw,58px)" : "clamp(40px,6vw,72px)", color: "#F5F0E8", margin: "0 0 10px", letterSpacing: 2, lineHeight: 0.9 }}>EXPORT<br />RANGE</h2>
          <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: isMobile ? 14 : 16, color: "#5A5040", maxWidth: 360, lineHeight: 1.65, fontStyle: "italic", margin: 0 }}>All products export-ready with complete documentation and flexible MOQ.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(250px, 1fr))", gap: isMobile ? 10 : 2 }}>
          {PRODUCTS.map(p => (
            <div key={p.id} onClick={() => setSelected(selected?.id === p.id ? null : p)} style={{ background: selected?.id === p.id ? "#1A150D" : "#0E0C09", border: `1px solid ${selected?.id === p.id ? "rgba(212,168,83,0.35)" : "rgba(255,255,255,0.05)"}`, padding: isMobile ? "20px 16px" : "28px 24px", cursor: "pointer", transition: "all 0.2s", position: "relative", borderRadius: isMobile ? 6 : 0 }}>
              <div style={{ position: "absolute", top: 14, right: 14, background: p.tagColor + "22", border: `1px solid ${p.tagColor}44`, color: p.tagColor, fontSize: 7, letterSpacing: 1.5, fontFamily: "'JetBrains Mono', monospace", padding: "3px 7px", borderRadius: 2 }}>{p.tag}</div>
              <div style={{ fontSize: 30, marginBottom: 12 }}>{p.img}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: "#F5F0E8", letterSpacing: 1, lineHeight: 1 }}>{p.name}</div>
              <div style={{ fontSize: 9, color: "#D4A853", fontFamily: "'JetBrains Mono', monospace", marginTop: 3, letterSpacing: 1 }}>{p.sub}</div>
              <div style={{ margin: "12px 0", height: 1, background: "rgba(255,255,255,0.05)" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {[["HS Code", p.hs], ["MOQ", p.moq], ["Price", p.price], ["Origin", p.origin]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <span style={{ fontSize: 8, color: "#504030", letterSpacing: 1, fontFamily: "'JetBrains Mono', monospace" }}>{k}</span>
                    <span style={{ fontSize: 9, color: "#998060", fontFamily: "'JetBrains Mono', monospace", textAlign: "right" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 5, flexWrap: "wrap" }}>
                {p.cert.map(c => <span key={c} style={{ fontSize: 7, color: "#555", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 2, padding: "2px 6px", letterSpacing: 1, fontFamily: "'JetBrains Mono', monospace" }}>{c}</span>)}
              </div>
              {selected?.id === p.id && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(212,168,83,0.15)" }}>
                  <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: 14, color: "#7A6858", lineHeight: 1.7, margin: "0 0 12px", fontStyle: "italic" }}>{p.desc}</p>
                  <button onClick={e => { e.stopPropagation(); setPage("contact"); }} style={{ width: "100%", background: "#D4A853", border: "none", color: "#080704", padding: "11px", fontSize: 10, fontWeight: 700, letterSpacing: 2, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase" }}>Request Quote →</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Markets ───────────────────────────────────────────────────
function Markets() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: "#080704", padding: isMobile ? "52px 20px" : "80px 32px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ fontSize: 8, color: "#D4A853", letterSpacing: 4, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>— GLOBAL REACH</div>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "clamp(36px,12vw,52px)" : "clamp(36px,5vw,64px)", color: "#F5F0E8", margin: "0 0 28px", letterSpacing: 2 }}>14 COUNTRIES &amp; GROWING</h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fill, minmax(158px, 1fr))", gap: isMobile ? 8 : 10 }}>
          {MARKETS.map((m, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: isMobile ? 6 : 2, padding: isMobile ? "12px 13px" : "13px 17px", display: "flex", alignItems: "center", gap: 9 }}>
              <span style={{ fontSize: isMobile ? 18 : 20 }}>{m.flag}</span>
              <div>
                <div style={{ fontSize: isMobile ? 11 : 12, color: "#C8B89A", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{m.country}</div>
                <div style={{ fontSize: 8, color: "#444", letterSpacing: 1, marginTop: 2 }}>{m.city}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Process ───────────────────────────────────────────────────
function Process() {
  const isMobile = useIsMobile();
  return (
    <div style={{ background: "#0E0B08", padding: isMobile ? "52px 20px" : "80px 32px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ fontSize: 8, color: "#D4A853", letterSpacing: 4, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>— HOW IT WORKS</div>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "clamp(36px,12vw,52px)" : "clamp(36px,5vw,64px)", color: "#F5F0E8", margin: "0 0 32px", letterSpacing: 2 }}>FROM INQUIRY<br />TO DELIVERY</h2>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(auto-fill, minmax(220px, 1fr))", gap: isMobile ? 10 : 1 }}>
          {PROCESS.map((p, i) => (
            <div key={i} style={{ background: "#0C0A07", border: "1px solid rgba(255,255,255,0.04)", padding: isMobile ? "18px 15px" : "28px 24px", borderRadius: isMobile ? 6 : 0 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "#D4A853", letterSpacing: 2, marginBottom: 8 }}>{p.n}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? 21 : 26, color: "#F5F0E8", letterSpacing: 1, marginBottom: 8 }}>{p.title}</div>
              <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: isMobile ? 13 : 15, color: "#5A5040", lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Contact ───────────────────────────────────────────────────
function Contact() {
  const isMobile = useIsMobile();
  const [form, setForm] = useState({ name: "", company: "", country: "", product: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)", borderRadius: 2,
    padding: "11px 13px", color: "#C8B89A",
    fontSize: isMobile ? 16 : 13,
    fontFamily: "'Crimson Pro', serif",
    outline: "none", boxSizing: "border-box",
  };

  return (
    <div style={{ background: "#080704", padding: isMobile ? "52px 20px" : "80px 32px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 32 : 60 }}>
          <div>
            <div style={{ fontSize: 8, color: "#D4A853", letterSpacing: 4, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>— GET IN TOUCH</div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isMobile ? "clamp(42px,13vw,58px)" : "clamp(40px,5vw,68px)", color: "#F5F0E8", margin: "0 0 14px", letterSpacing: 2, lineHeight: 0.9 }}>REQUEST<br />A QUOTE</h2>
            <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: isMobile ? 15 : 17, color: "#5A5040", lineHeight: 1.65, fontStyle: "italic", marginBottom: 24 }}>We respond within 24 hours. Free samples for qualified buyers.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[{ icon: "💬", label: "WhatsApp", val: "+91 98765 43210" }, { icon: "✉️", label: "Email", val: "exports@peakabrew.com" }, { icon: "📍", label: "Location", val: "Nagpur, Maharashtra, India" }].map(c => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 34, height: 34, background: "rgba(212,168,83,0.07)", border: "1px solid rgba(212,168,83,0.14)", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 8, color: "#444", letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace" }}>{c.label}</div>
                    <div style={{ fontSize: 13, color: "#C8B89A", marginTop: 2 }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            {sent ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 44, marginBottom: 14 }}>✅</div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, color: "#D4A853", letterSpacing: 2, marginBottom: 8 }}>ENQUIRY SENT</div>
                <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: 15, color: "#5A5040", fontStyle: "italic" }}>We'll respond within 24 hours.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {[{ k: "name", l: "Your Name *" }, { k: "company", l: "Company / Business *" }, { k: "country", l: "Country" }, { k: "product", l: "Product Interest" }].map(f => (
                  <div key={f.k}>
                    <div style={{ fontSize: 8, color: "#444", letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", marginBottom: 5 }}>{f.l}</div>
                    <input type="text" value={form[f.k]} onChange={e => setForm({ ...form, [f.k]: e.target.value })} style={inputStyle}
                      onFocus={e => e.target.style.borderColor = "rgba(212,168,83,0.4)"}
                      onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
                  </div>
                ))}
                <div>
                  <div style={{ fontSize: 8, color: "#444", letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", marginBottom: 5 }}>MESSAGE</div>
                  <textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="MOQ, packaging, destination port..." style={{ ...inputStyle, resize: "none" }}
                    onFocus={e => e.target.style.borderColor = "rgba(212,168,83,0.4)"}
                    onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
                </div>
                <button onClick={() => { if (form.name && form.company) setSent(true); }} style={{ background: "#D4A853", border: "none", color: "#080704", padding: "14px", fontSize: 11, fontWeight: 700, letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", textTransform: "uppercase" }}>Send Enquiry →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────────
function Footer({ setPage }) {
  const isMobile = useIsMobile();
  return (
    <footer style={{ background: "#050402", borderTop: "1px solid rgba(255,255,255,0.04)", padding: isMobile ? "24px 20px" : "34px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", gap: 14 }}>
        <div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: "#D4A853", letterSpacing: 2 }}>PEAKABREW</div>
          <div style={{ fontSize: 7, color: "#2E2820", marginTop: 3, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1.5 }}>VALIANT GLOBAL EXIM · NAGPUR, INDIA</div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {["products","contact"].map(p => <span key={p} onClick={() => setPage(p)} style={{ fontSize: 8, color: "#3A3020", letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", cursor: "pointer", textTransform: "uppercase" }}>{p}</span>)}
        </div>
        <div style={{ fontSize: 7, color: "#2A2010", letterSpacing: 0.5, fontFamily: "'JetBrains Mono', monospace" }}>IEC: AABCV1234A · FSSAI: 11224999000135</div>
      </div>
    </footer>
  );
}

// ── WA Float ─────────────────────────────────────────────────
function WAButton() {
  return (
    <div onClick={() => window.open("https://wa.me/919876543210?text=Hi, I need a PeakABrew quote", "_blank")} style={{ position: "fixed", bottom: 20, right: 20, zIndex: 500, width: 50, height: 50, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, cursor: "pointer", boxShadow: "0 4px 18px rgba(37,211,102,0.4)", animation: "waPulse 2.4s infinite" }}>💬</div>
  );
}

// ── Main App ──────────────────────────────────────────────────
export default function PeakABrewWebsite() {
  const [page, setPage] = useState("home");
  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  return (
    <div style={{ background: "#080704", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { -webkit-text-size-adjust: 100%; overflow-x: hidden; }
        @keyframes waPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #080704; }
        ::-webkit-scrollbar-thumb { background: #2A2010; }
        input, textarea { -webkit-appearance: none; appearance: none; }
        input::placeholder, textarea::placeholder { color: #332C20; }
        button { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
        a { -webkit-tap-highlight-color: transparent; }
      `}</style>

      <NavBar activePage={page} setPage={setPage} />

      {page === "home" && <><Hero setPage={setPage} /><Products setPage={setPage} /><Markets /><Process /><Contact /></>}
      {page === "products" && (
        <>
          <div style={{ background: "#080704", padding: "40px 20px 0" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div style={{ fontSize: 8, color: "#D4A853", letterSpacing: 4, fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>— CATALOG</div>
              <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px,13vw,80px)", color: "#F5F0E8", letterSpacing: 2, margin: 0 }}>ALL PRODUCTS</h1>
            </div>
          </div>
          <Products setPage={setPage} />
        </>
      )}
      {page === "contact" && (
        <>
          <div style={{ background: "#080704", padding: "40px 20px 0" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div style={{ fontSize: 8, color: "#D4A853", letterSpacing: 4, fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>— CONTACT US</div>
              <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px,13vw,80px)", color: "#F5F0E8", letterSpacing: 2, margin: 0 }}>GET A QUOTE</h1>
            </div>
          </div>
          <Contact />
        </>
      )}
      {page === "about" && (
        <div style={{ padding: "56px 20px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontSize: 8, color: "#D4A853", letterSpacing: 4, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>— OUR STORY</div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px,13vw,80px)", color: "#F5F0E8", margin: "0 0 18px", letterSpacing: 2 }}>VALIANT GLOBAL EXIM</h1>
          <p style={{ fontFamily: "'Crimson Pro', serif", fontSize: 17, color: "#7A6E5F", lineHeight: 1.8, maxWidth: 640, fontStyle: "italic" }}>Based in Nagpur, Maharashtra, Valiant Global Exim connects India's finest coffee growers with global importers, distributors, and private label brands. Our PeakABrew range brings authentic Indian Arabica and Robusta to 14+ countries.</p>
          <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px,1fr))", gap: 8 }}>
            {[{ n: "2019", l: "Founded" }, { n: "14+", l: "Export Markets" }, { n: "2.4M", l: "Units Exported" }, { n: "100%", l: "Arabica" }].map((s, i) => (
              <div key={i} style={{ background: "#0C0A07", border: "1px solid rgba(255,255,255,0.04)", padding: "20px 18px", borderRadius: 4 }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 38, color: "#D4A853", letterSpacing: 1 }}>{s.n}</div>
                <div style={{ fontSize: 7, color: "#444", letterSpacing: 2, fontFamily: "'JetBrains Mono', monospace", marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Footer setPage={setPage} />
      <WAButton />
    </div>
  );
}