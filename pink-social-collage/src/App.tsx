import { type ReactNode, useState } from "react";
import heroPhoto from "facepic.PNG";
import logoImage from "@assets/logo_1790110829183.jpg";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUpRight,
  Bookmark,
  Check,
  Heart,
  Menu,
  MoreHorizontal,
  Plus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Route, Switch, useLocation, Router as WouterRouter } from "wouter";

const queryClient = new QueryClient();

type CatArtProps = {
  light?: boolean;
};

function CatArt({ light = false }: CatArtProps) {
  const fur = light ? "#7e2043" : "#f9d8e2";
  const inner = light ? "#df789b" : "#b84b70";
  const ink = light ? "#fffaf9" : "#641a37";
  return (
    <svg
      className="cat-drawing"
      viewBox="0 0 220 250"
      role="img"
      aria-label="words"
    >
      <path
        d="M47 83 39 24l52 34c13-6 28-6 41 0l50-34-7 61c9 14 14 31 14 49 0 51-35 88-91 88s-91-37-91-88c0-18 5-35 14-51Z"
        fill={fur}
      />
      <path d="m50 47 4 20 23-13ZM170 47l-4 20-23-13Z" fill={inner} />
      <ellipse cx="83" cy="116" rx="10" ry="15" fill={ink} />
      <ellipse cx="137" cy="116" rx="10" ry="15" fill={ink} />
      <circle cx="86" cy="111" r="3" fill={light ? "#f9d8e2" : "#fffaf9"} />
      <circle cx="140" cy="111" r="3" fill={light ? "#f9d8e2" : "#fffaf9"} />
      <path d="M103 137q7-7 14 0l-7 7Z" fill={inner} />
      <path
        d="M110 144c-3 15-18 17-27 8m27-8c3 15 18 17 27 8M61 139 24 132m38 18-38 4m132-15 37-7m-38 25 38 4"
        fill="none"
        stroke={ink}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M79 190q31 24 62 0"
        fill="none"
        stroke={inner}
        strokeLinecap="round"
        strokeWidth="7"
      />
    </svg>
  );
}

function CatTile({ tone = "light" }: { tone?: "light" | "berry" | "rose" }) {
  return (
    <div className={`cat-tile ${tone}`} aria-label="">
      <CatArt light={tone !== "berry"} />
    </div>
  );
}

function Toast({ children }: { children: ReactNode }) {
  return (
    <div className="toast" role="status">
      <Check size={14} />
      {children}
    </div>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [following, setFollowing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [liked, setLiked] = useState(false);
  const [toast, setToast] = useState("");

  const notify = (message = "words") => {
    setToast(message);
    window.setTimeout(() => setToast(""), 1900);
  };

  return (
    <main className="collage-app">
      <div className="site-shell">
        <header className="topbar" aria-label="words">
          <a href="#top" className="wordmark">
            Aya in Electrical
          </a>
          <nav
            className={`topnav ${menuOpen ? "is-open" : ""}`}
            aria-label="Site navigation"
          >
            <a href="#top" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>
              Newsletter
            </a>
            <a href="#pins" onClick={() => setMenuOpen(false)}>
              Notes
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>
          <div className="top-actions">
            <button
              className="menu-action"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </header>
      </div>
      {menuOpen && (
        <div className="mobile-menu" aria-label="Site navigation">
          <a href="#top" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>
            Newsletter
          </a>
          <a href="#pins" onClick={() => setMenuOpen(false)}>
            Notes
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
      )}
      <section className="hero site-shell" id="top">
        <div className="reveal">
          <div className="eyebrow">
            <Sparkles size={13} /> SCIENCE &amp; ENGINEERING
          </div>
          <h1>
            Making the unseen
            <br />
            <em>intuitive.</em>
          </h1>
          <p className="hero-copy">
            A digital notebook exploring wave propagation, circuit behavior, and
            how things actually work.
          </p>
          <div className="hero-cta-row">
            <a className="button-main" href="#profile">
              Start reading <ArrowDown size={15} />
            </a>
          </div>
        </div>
        <div className="hero-art reveal reveal-1" aria-label="words">
          <div className="hero-sticker">
            Notes
            <br />
            &amp;
            <br />
            Posts
          </div>
          <div className="floating-note">
            Current focus:
            <br />
            <br />
            When will I graduate?
          </div>
          <div className="hero-cat-card">
            <div className="cat-frame">
              {<img className="hero-photo" src="facepic.PNG" alt="Portrait" />}
            </div>
          </div>
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>SCIENTIA</span>
          <span>✦</span>
          <span>CURIOSITAS</span>
          <span>✦</span>
          <span>COGNITIO</span>
          <span>✦</span>
          <span>DISCERE</span>
          <span>✦</span>
          <span>QUAERERE</span>
          <span>✦</span>
          <span>LUMEN</span>
          <span>SCIENTIA</span>
          <span>✦</span>
          <span>CURIOSITAS</span>
          <span>✦</span>
          <span>COGNITIO</span>
          <span>✦</span>
          <span>DISCERE</span>
          <span>✦</span>
          <span>QUAERERE</span>
          <span>✦</span>
          <span>LUMEN</span>
        </div>
      </div>
      <section className="section site-shell" id="profile">
        <div className="section-intro reveal">
          <div>
            <div className="section-kicker">INDEX / ARCHIVE</div>
            <h2 className="section-title">
              The Reading
              <br />
              <em>Room.</em>
            </h2>
          </div>
          <a className="section-note section-note-link" href="#gallery">
            select a concept,
            <br />
            follow the current,
            <br />
            and make it click
          </a>
        </div>
        <div className="profile-layout">
          <article className="profile-card reveal reveal-1">
            <div className="profile-avatar">
              <img src={logoImage} alt="Pink hard hat logo" />
            </div>
            <h3>
              On my
              <br />
              Shelf
            </h3>
            <p>Latest books I read</p>
            <div className="profile-meta">
              <div className="meta-item">
                <strong>Twelve Angry Men</strong>
                <span>Reginald Rose</span>
              </div>
              <div className="meta-item">
                <strong>Sense and Sensibility</strong>
                <span>Jane Austin</span>
              </div>
              <div className="meta-item">
                <strong>The Alchemist</strong>
                <span>Paulo Coelho</span>
              </div>
            </div>
          </article>
          <article className="social-card reveal reveal-2">
            <div className="social-head">
              <div className="social-handle">
                <span className="status-dot" /> The Shelf
              </div>
              <div className="social-tools"></div>
            </div>
            <div className="post-grid">
              <div className="post-tall">
                <div className="cat-tile berry">
                  <div
                    className="cat-drawing"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/book1.jpg"
                      alt="Twelve Angry Men"
                      style={{
                        width: "160px",
                        height: "220px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        boxShadow: "0 16px 32px rgba(0,0,0,0.32)",
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="post-stack">
                <div className="cat-tile rose">
                  <div
                    className="cat-drawing"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/book2.jpg"
                      alt="Sense and Sensibility"
                      style={{
                        width: "110px",
                        height: "145px",
                        objectFit: "cover",
                        borderRadius: "10px",
                        boxShadow: "0 12px 24px rgba(0,0,0,0.22)",
                      }}
                    />
                  </div>
                </div>
                <div className="cat-tile light">
                  <div
                    className="cat-drawing"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src="/book3.jpg"
                      alt="The Alchemist"
                      style={{
                        width: "110px",
                        height: "145px",
                        objectFit: "cover",
                        borderRadius: "10px",
                        boxShadow: "0 12px 24px rgba(0,0,0,0.22)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="community-row">
              <div className="tiny-avatars">
                <span>📖</span>
                <span>💡</span>
                <span>⚡</span>
                <span>🌸</span>
              </div>
              <span>A room without books is like a body without a soul</span>
              <span>Cicero</span>
            </div>
          </article>
        </div>
      </section>
      <section className="section gallery-section" id="gallery">
        <div className="site-shell">
          <div className="section-intro reveal">
            <div>
              <div className="section-kicker">Newsletter</div>
              <h2 className="section-title">
                Curious
                <br />
                <em>Finds</em>
              </h2>
            </div>
            <p className="section-note">
              recent discoveries, papers,
              <br />
              and industry breakthroughs
            </p>
          </div>
          <div className="gallery-grid">
            {/* Card 1: Tall Card on the Left */}
            <a
              href="https://spectrum.ieee.org"
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item reveal"
              style={{ textDecoration: "none", display: "block" }}
            >
              <img
                src="/news1.png"
                alt="Breakthrough article"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "16px",
                  display: "block",
                }}
              />
            </a>

            {/* Card 2: Top Middle */}
            <a
              href="https://news.mit.edu"
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item reveal reveal-1"
              style={{ textDecoration: "none", display: "block" }}
            >
              <img
                src="/news2.png"
                alt="MIT research"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "16px",
                  display: "block",
                }}
              />
            </a>

            {/* Card 3: Top Right */}
            <a
              href="https://phys.org"
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item reveal reveal-2"
              style={{ textDecoration: "none", display: "block" }}
            >
              <img
                src="/news3.png"
                alt="Physics discovery"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "16px",
                  display: "block",
                }}
              />
            </a>

            {/* Card 4: Wide Bottom Card */}
            <a
              href="https://www.nature.com/natelectron/"
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item reveal reveal-3"
              style={{ textDecoration: "none", display: "block" }}
            >
              <img
                src="/news4.png"
                alt="Nature journal paper"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "16px",
                  display: "block",
                }}
              />
            </a>
          </div>
        </div>
      </section>
      <section className="section site-shell" id="pins">
        <div className="pins-layout">
          <div className="pin-board reveal">
            <article className="pin-card">
              <div className="cat-tile light">
                <img
                  src="/pic1.jpg"
                  alt="Note 1"
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    transform: "rotate(6deg)",
                    border: "3px solid var(--paper)",
                    boxShadow: "0 6px 12px rgba(100,26,55,0.15)",
                  }}
                />
              </div>
            </article>

            <article className="pin-card">
              <div className="cat-tile rose">
                <img
                  src="/pic2.jpg"
                  alt="Note 2"
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    transform: "rotate(6deg)",
                    border: "3px solid var(--paper)",
                    boxShadow: "0 6px 12px rgba(100,26,55,0.15)",
                  }}
                />
              </div>
            </article>

            <article className="pin-card">
              <div className="cat-tile berry">
                <img
                  src="/pic3.jpg"
                  alt="Note 3"
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    transform: "rotate(6deg)",
                    border: "3px solid var(--paper)",
                    boxShadow: "0 6px 12px rgba(100,26,55,0.15)",
                  }}
                />
              </div>
            </article>

            <article className="pin-card">
              <div className="cat-tile light">
                <img
                  src="/pic4.jpg"
                  alt="Note 4"
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    transform: "rotate(6deg)",
                    border: "3px solid var(--paper)",
                    boxShadow: "0 6px 12px rgba(100,26,55,0.15)",
                  }}
                />
              </div>
            </article>
          </div>
          <article className="manifesto-card reveal reveal-2">
            <div className="section-kicker">THE STUDY DESK</div>
            <h2>
              Curated <em>Notes</em>
              <br />
              from uni and beyond
            </h2>
            <div className="manifesto-foot">
              <span>course notes and side studies arrive soon</span>
            </div>
          </article>
        </div>
      </section>
      <section
        className="section story-section site-shell"
        id="contact"
        aria-label="Contact"
      >
        <div className="section-intro reveal">
          <div>
            <div className="section-kicker">CONTACT &amp; CONNECT</div>
            <h2 className="section-title">
              Let’s start a<br />
              <em>conversation.</em>
            </h2>
          </div>
          <p className="section-note">
            open for academic questions,
            <br />
            collaborations, or just a chat.
          </p>
        </div>

        <div className="story-grid">
          {/* Card 1: Instagram */}
          <a
            href="https://www.instagram.com/ayainelectrical/"
            target="_blank"
            rel="noopener noreferrer"
            className="story-card reveal"
            style={{
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <div>
              <div className="story-number">01</div>
              <h3>Instagram</h3>
              <p>Follow along for updates, projects, &amp; study notes.</p>
            </div>
            <span
              style={{
                font: "600 .75rem var(--app-font-mono)",
                color: "var(--berry)",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              @ayainelectrical ↗
            </span>
          </a>

          {/* Card 2: LinkedIn (Dark Middle Card) */}
          <a
            href="https://www.linkedin.com/in/aya-ilayyan-6175252a0/"
            target="_blank"
            rel="noopener noreferrer"
            className="story-card reveal reveal-1"
            style={{
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <div>
              <div
                className="story-number"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                02
              </div>
              <h3>LinkedIn</h3>
              <p style={{ color: "#f7cedc" }}>
                Experience, student chapters, &amp; academic roadmap.
              </p>
            </div>
            <span
              style={{
                font: "600 .75rem var(--app-font-mono)",
                color: "#fcecef",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              Connect on LinkedIn ↗
            </span>
          </a>

          {/* Card 3: Email */}
          <a
            href="mailto:ayailayyann@gmail.com"
            className="story-card reveal reveal-2"
            style={{
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <div>
              <div className="story-number">03</div>
              <h3>Email</h3>
              <p>For inquiries, academic collaboration, or quick questions.</p>
            </div>
            <span
              style={{
                font: "600 .75rem var(--app-font-mono)",
                color: "var(--berry)",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              Send an email ↗
            </span>
          </a>
        </div>
      </section>
      <div className="site-shell">
        <footer className="footer">
          <span className="wordmark">Aya Ilayyan</span>
          <span>portfolio & study archive · 2026</span>
          <span
            style={{
              fontFamily: "var(--app-font-mono)",
              fontSize: "0.78rem",
              color: "#f7cedc",
              letterSpacing: "0.02em",
            }}
          >
            seeking resonance
          </span>
        </footer>
      </div>
      {toast && <Toast>{toast}</Toast>}
    </main>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
