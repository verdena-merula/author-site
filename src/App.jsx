import { useState, useEffect, useRef } from "react";

const SECTIONS = ["home", "about", "books", "eltharia", "contact"];

function Star({ style }) {
  return (
    <div
      style={{
        position: "absolute",
        width: style.size || 3,
        height: style.size || 3,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,215,140,0.9), rgba(255,215,140,0))",
        boxShadow: `0 0 ${(style.size || 3) * 2}px rgba(255,215,140,0.4)`,
        animation: `twinkle ${style.duration || 3}s ease-in-out infinite`,
        animationDelay: style.delay || "0s",
        ...style,
      }}
    />
  );
}

function Firefly({ delay, startX, startY }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${startX}%`,
        top: `${startY}%`,
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,223,130,0.95), rgba(255,200,80,0.3), transparent)",
        boxShadow: "0 0 12px 4px rgba(255,210,100,0.35)",
        animation: `fireflyFloat ${8 + Math.random() * 6}s ease-in-out infinite, twinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
        animationDelay: `${delay}s, ${delay * 0.7}s`,
        zIndex: 2,
      }}
    />
  );
}

function NavBar({ active, onNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const labels = { home: "Home", about: "About", books: "Books", eltharia: "Eltharia", contact: "Contact" };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? "12px 32px" : "20px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: scrolled ? "rgba(15,18,32,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(196,166,107,0.15)" : "none",
        transition: "all 0.4s ease",
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 600,
          color: "#e8d5a3",
          letterSpacing: 2,
          cursor: "pointer",
          fontStyle: "italic",
        }}
        onClick={() => onNav("home")}
      >
        Aimee
      </div>

      {/* Desktop nav */}
      <div style={{ display: "flex", gap: 32 }} className="desktop-nav">
        {SECTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onNav(s)}
            style={{
              background: "none",
              border: "none",
              color: active === s ? "#e8d5a3" : "rgba(220,210,190,0.6)",
              fontSize: 15,
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              letterSpacing: 2,
              textTransform: "uppercase",
              cursor: "pointer",
              padding: "4px 0",
              borderBottom: active === s ? "1px solid rgba(232,213,163,0.5)" : "1px solid transparent",
              transition: "all 0.3s ease",
            }}
          >
            {labels[s]}
          </button>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          color: "#e8d5a3",
          fontSize: 26,
          cursor: "pointer",
          padding: 4,
        }}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(15,18,32,0.97)",
            backdropFilter: "blur(16px)",
            padding: "16px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            borderBottom: "1px solid rgba(196,166,107,0.15)",
          }}
        >
          {SECTIONS.map((s) => (
            <button
              key={s}
              onClick={() => { onNav(s); setMenuOpen(false); }}
              style={{
                background: "none",
                border: "none",
                color: active === s ? "#e8d5a3" : "rgba(220,210,190,0.6)",
                fontSize: 16,
                fontFamily: "'Cormorant Garamond', serif",
                letterSpacing: 2,
                textTransform: "uppercase",
                cursor: "pointer",
                textAlign: "left",
                padding: "8px 0",
              }}
            >
              {labels[s]}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  const stars = Array.from({ length: 40 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 1.5 + Math.random() * 3,
    duration: 2 + Math.random() * 4,
    delay: `${Math.random() * 5}s`,
    opacity: 0.3 + Math.random() * 0.7,
  }));

  const fireflies = Array.from({ length: 8 }, (_, i) => ({
    delay: i * 1.2,
    startX: 10 + Math.random() * 80,
    startY: 30 + Math.random() * 60,
  }));

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        overflow: "hidden",
        background: "linear-gradient(175deg, #0a0d1a 0%, #121a2e 30%, #1a2440 55%, #162230 75%, #0e1520 100%)",
        padding: "0 24px",
      }}
    >
      {/* Treeline silhouette at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 220,
          background: `
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 200'%3E%3Cpath d='M0,200 L0,140 Q30,100 50,130 Q70,80 90,120 Q110,60 130,110 Q150,70 170,120 Q190,50 210,100 Q230,40 250,90 Q260,60 280,100 Q300,45 320,95 Q340,55 360,100 Q380,35 400,85 Q420,55 440,100 Q460,40 480,90 Q500,50 520,95 Q540,30 560,80 Q580,50 600,100 Q620,40 640,85 Q660,55 680,95 Q700,35 720,80 Q740,50 760,100 Q780,30 800,75 Q820,50 840,95 Q860,40 880,85 Q900,55 920,100 Q940,35 960,80 Q980,55 1000,95 Q1020,40 1040,85 Q1060,50 1080,100 Q1100,30 1120,80 Q1140,55 1160,95 Q1180,45 1200,90 L1200,200 Z' fill='%230a0e18'/%3E%3C/svg%3E") no-repeat bottom center`,
          backgroundSize: "cover",
          zIndex: 3,
        }}
      />

      {/* Moon */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          right: "18%",
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #fffde8, #f0e6b8, #c9b87a)",
          boxShadow: "0 0 60px 20px rgba(255,240,180,0.15), 0 0 120px 60px rgba(255,230,150,0.06)",
          zIndex: 1,
        }}
      />

      {stars.map((s, i) => (
        <Star key={i} style={s} />
      ))}
      {fireflies.map((f, i) => (
        <Firefly key={i} {...f} />
      ))}

      <div
        style={{
          position: "relative",
          zIndex: 5,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 1.2s cubic-bezier(0.23,1,0.32,1)",
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 14,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "rgba(232,213,163,0.6)",
            marginBottom: 24,
          }}
        >
          A Novel by Aimee
        </p>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(40px, 7vw, 82px)",
            fontWeight: 400,
            color: "#f0e6cc",
            lineHeight: 1.1,
            marginBottom: 20,
            textShadow: "0 2px 40px rgba(200,180,120,0.15)",
          }}
        >
          A Life<br />
          <span style={{ fontStyle: "italic", color: "#e8d5a3" }}>Well Raised</span>
        </h1>

        <div
          style={{
            width: 60,
            height: 1,
            background: "linear-gradient(90deg, transparent, #c4a66b, transparent)",
            margin: "28px auto",
          }}
        />

        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(16px, 2.2vw, 22px)",
            color: "rgba(220,210,190,0.65)",
            maxWidth: 520,
            lineHeight: 1.7,
            fontStyle: "italic",
          }}
        >
          An accidental necromancer. A practical heart.<br />
          A story that begins on a farm and ends in legend.
        </p>

        <button
          onClick={() => document.getElementById("books")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            marginTop: 40,
            padding: "14px 40px",
            background: "transparent",
            border: "1px solid rgba(232,213,163,0.35)",
            color: "#e8d5a3",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 15,
            letterSpacing: 3,
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.4s ease",
            borderRadius: 1,
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(232,213,163,0.08)";
            e.target.style.borderColor = "rgba(232,213,163,0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.borderColor = "rgba(232,213,163,0.35)";
          }}
        >
          Discover the Story
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 5,
          animation: "gentleBounce 2.5s ease-in-out infinite",
        }}
      >
        <div
          style={{
            width: 20,
            height: 32,
            border: "1.5px solid rgba(232,213,163,0.3)",
            borderRadius: 10,
            display: "flex",
            justifyContent: "center",
            paddingTop: 6,
          }}
        >
          <div
            style={{
              width: 2,
              height: 8,
              background: "rgba(232,213,163,0.5)",
              borderRadius: 2,
              animation: "scrollDot 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      style={{
        position: "relative",
        padding: "120px 24px",
        background: "linear-gradient(180deg, #0e1520 0%, #111827 50%, #0f1524 100%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(196,166,107,0.2), transparent)",
        }}
      />

      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 13,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "rgba(196,166,107,0.5)",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          The Author
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 400,
            color: "#f0e6cc",
            textAlign: "center",
            marginBottom: 48,
          }}
        >
          About <span style={{ fontStyle: "italic", color: "#e8d5a3" }}>Aimee</span>
        </h2>

        <div
          style={{
            display: "flex",
            gap: 48,
            alignItems: "start",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {/* Decorative book illustration */}
          <div
            style={{
              width: 200,
              height: 260,
              flexShrink: 0,
              background: "linear-gradient(135deg, #1a2340, #243050)",
              border: "1px solid rgba(196,166,107,0.2)",
              borderRadius: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              boxShadow: "8px 8px 30px rgba(0,0,0,0.4), inset 0 0 40px rgba(196,166,107,0.03)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 8,
                top: 16,
                bottom: 16,
                width: 1,
                background: "rgba(196,166,107,0.15)",
              }}
            />
            <span style={{ fontSize: 48, marginBottom: 12, opacity: 0.7 }}>📖</span>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 13,
                color: "rgba(232,213,163,0.5)",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Storyteller
            </p>
          </div>

          <div style={{ flex: 1, minWidth: 280 }}>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 19,
                color: "rgba(220,210,190,0.8)",
                lineHeight: 1.9,
                marginBottom: 20,
              }}
            >
              Aimee is a fantasy writer and world-builder who crafts stories where the extraordinary grows from the ordinary. Her debut novel, <em style={{ color: "#e8d5a3" }}>A Life Well Raised</em>, follows Livia — an accidental necromancer whose powers come not from dark ambition, but from the practical wisdom of a farm upbringing.
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 19,
                color: "rgba(220,210,190,0.8)",
                lineHeight: 1.9,
                marginBottom: 20,
              }}
            >
              When she's not writing, Aimee can be found deep in her Obsidian vaults building the lore of Eltharia — a world rich with gods, gnome scholars, unlikely heroes, and the kind of magic that starts in the soil.
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 17,
                color: "rgba(196,166,107,0.6)",
                fontStyle: "italic",
                lineHeight: 1.8,
              }}
            >
              "Every good story starts with dirt under your fingernails."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BooksSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="books"
      style={{
        position: "relative",
        padding: "120px 24px",
        background: "linear-gradient(180deg, #0f1524 0%, #0e1420 40%, #121c30 100%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(196,166,107,0.15), transparent)",
        }}
      />

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 13,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "rgba(196,166,107,0.5)",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Works in Progress
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 400,
            color: "#f0e6cc",
            textAlign: "center",
            marginBottom: 60,
          }}
        >
          The <span style={{ fontStyle: "italic", color: "#e8d5a3" }}>Books</span>
        </h2>

        {/* Featured Book Card */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            display: "flex",
            gap: 48,
            alignItems: "center",
            flexWrap: "wrap",
            justifyContent: "center",
            background: "linear-gradient(135deg, rgba(26,35,64,0.6), rgba(18,28,48,0.8))",
            border: `1px solid ${hovered ? "rgba(196,166,107,0.3)" : "rgba(196,166,107,0.1)"}`,
            borderRadius: 6,
            padding: "48px 40px",
            transition: "all 0.5s ease",
            boxShadow: hovered
              ? "0 20px 60px rgba(0,0,0,0.3), inset 0 0 60px rgba(196,166,107,0.02)"
              : "0 8px 30px rgba(0,0,0,0.2)",
          }}
        >
          {/* Book cover mock */}
          <div
            style={{
              width: 200,
              height: 300,
              flexShrink: 0,
              background: "linear-gradient(160deg, #1e2d4a 0%, #162038 40%, #1a2a48 100%)",
              border: "1px solid rgba(196,166,107,0.25)",
              borderRadius: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
              position: "relative",
              boxShadow: "6px 6px 20px rgba(0,0,0,0.5), -2px 0 8px rgba(0,0,0,0.2)",
              transform: hovered ? "rotate(-2deg) scale(1.02)" : "rotate(0)",
              transition: "transform 0.5s ease",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 10,
                border: "1px solid rgba(196,166,107,0.12)",
                borderRadius: 2,
              }}
            />
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 20,
                color: "#e8d5a3",
                textAlign: "center",
                lineHeight: 1.3,
                fontWeight: 400,
              }}
            >
              A Life
              <br />
              <em>Well Raised</em>
            </p>
            <div
              style={{
                width: 30,
                height: 1,
                background: "rgba(196,166,107,0.3)",
                margin: "16px 0",
              }}
            />
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 12,
                color: "rgba(196,166,107,0.5)",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Aimee
            </p>
          </div>

          <div style={{ flex: 1, minWidth: 280 }}>
            <div
              style={{
                display: "inline-block",
                padding: "4px 14px",
                background: "rgba(196,166,107,0.1)",
                border: "1px solid rgba(196,166,107,0.2)",
                borderRadius: 2,
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 12,
                  color: "#c4a66b",
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                In Progress
              </span>
            </div>

            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 30,
                fontWeight: 400,
                color: "#f0e6cc",
                marginBottom: 16,
              }}
            >
              A Life Well Raised
            </h3>

            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18,
                color: "rgba(220,210,190,0.75)",
                lineHeight: 1.8,
                marginBottom: 16,
              }}
            >
              Livia never asked for the power over death — she just wanted to keep things growing. But when your hands can raise the dead as easily as they raise crops, the world doesn't let you stay quiet for long.
            </p>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18,
                color: "rgba(220,210,190,0.75)",
                lineHeight: 1.8,
                marginBottom: 24,
              }}
            >
              Framed as Livia's own retelling to a band of heroes, this story weaves humor, heart, and the kind of magic that smells like fresh earth after rain.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["Fantasy", "Humor", "Found Power", "Necromancy"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 13,
                    color: "rgba(196,166,107,0.5)",
                    letterSpacing: 1,
                    padding: "4px 12px",
                    border: "1px solid rgba(196,166,107,0.1)",
                    borderRadius: 2,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ElthariaSection() {
  const loreItems = [
    {
      icon: "⚔️",
      title: "Gods & Champions",
      desc: "Deities like Valda and Ramses shape the fates of mortals, while their chosen champions walk the world bearing divine burdens.",
    },
    {
      icon: "🌿",
      title: "The Wild Magic",
      desc: "Magic in Eltharia is rooted in the land itself — growing from soil, stone, and the bones of things long buried.",
    },
    {
      icon: "📜",
      title: "Scholars & Secrets",
      desc: "From gnome scholars like Albazehar to the mysteries of the Dwementarium, knowledge is both weapon and refuge.",
    },
    {
      icon: "🏔️",
      title: "Lands Unknown",
      desc: "From quiet farmsteads to ancient ruins, Eltharia is a world waiting to be mapped — and its stories are far from finished.",
    },
  ];

  return (
    <section
      id="eltharia"
      style={{
        position: "relative",
        padding: "120px 24px",
        background: "linear-gradient(180deg, #121c30 0%, #141e32 50%, #101828 100%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(196,166,107,0.15), transparent)",
        }}
      />

      {/* Subtle bg rune pattern */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: "1px solid rgba(196,166,107,0.04)",
          boxShadow: "0 0 120px 60px rgba(196,166,107,0.015)",
        }}
      />

      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 13,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "rgba(196,166,107,0.5)",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          The World
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 400,
            color: "#f0e6cc",
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          Welcome to{" "}
          <span style={{ fontStyle: "italic", color: "#e8d5a3" }}>Eltharia</span>
        </h2>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 19,
            color: "rgba(220,210,190,0.55)",
            textAlign: "center",
            maxWidth: 560,
            margin: "0 auto 60px",
            lineHeight: 1.7,
            fontStyle: "italic",
          }}
        >
          A world where gods walk through their champions, magic rises from the earth, and even a farm girl can change everything.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
          }}
        >
          {loreItems.map((item) => (
            <div
              key={item.title}
              style={{
                background: "rgba(20,30,50,0.5)",
                border: "1px solid rgba(196,166,107,0.08)",
                borderRadius: 4,
                padding: "32px 28px",
                transition: "all 0.4s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(196,166,107,0.25)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(196,166,107,0.08)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span style={{ fontSize: 28, display: "block", marginBottom: 16 }}>
                {item.icon}
              </span>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 20,
                  fontWeight: 400,
                  color: "#e8d5a3",
                  marginBottom: 12,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 16,
                  color: "rgba(220,210,190,0.6)",
                  lineHeight: 1.7,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "120px 24px 80px",
        background: "linear-gradient(180deg, #101828 0%, #0c1220 60%, #080c18 100%)",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(196,166,107,0.15), transparent)",
        }}
      />

      <div style={{ maxWidth: 540, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 13,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "rgba(196,166,107,0.5)",
            marginBottom: 16,
          }}
        >
          Stay Connected
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 400,
            color: "#f0e6cc",
            marginBottom: 20,
          }}
        >
          Join the{" "}
          <span style={{ fontStyle: "italic", color: "#e8d5a3" }}>Journey</span>
        </h2>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 18,
            color: "rgba(220,210,190,0.6)",
            lineHeight: 1.7,
            marginBottom: 40,
          }}
        >
          Get updates on the novel, peeks behind the world-building curtain, and the occasional story that didn't make it into the book.
        </p>

        {submitted ? (
          <div
            style={{
              padding: "20px 32px",
              background: "rgba(196,166,107,0.08)",
              border: "1px solid rgba(196,166,107,0.2)",
              borderRadius: 4,
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18,
                color: "#e8d5a3",
              }}
            >
              ✨ Welcome to the story. You'll hear from Aimee soon.
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              style={{
                padding: "14px 20px",
                background: "rgba(20,28,48,0.6)",
                border: "1px solid rgba(196,166,107,0.15)",
                borderRadius: 3,
                color: "#dcd2be",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 16,
                width: 280,
                outline: "none",
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(196,166,107,0.4)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(196,166,107,0.15)")}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <button
              onClick={handleSubmit}
              style={{
                padding: "14px 32px",
                background: "rgba(196,166,107,0.12)",
                border: "1px solid rgba(196,166,107,0.3)",
                color: "#e8d5a3",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 15,
                letterSpacing: 2,
                textTransform: "uppercase",
                cursor: "pointer",
                borderRadius: 3,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(196,166,107,0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(196,166,107,0.12)";
              }}
            >
              Subscribe
            </button>
          </div>
        )}

        {/* Footer */}
        <div style={{ marginTop: 80, paddingTop: 32, borderTop: "1px solid rgba(196,166,107,0.08)" }}>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 14,
              color: "rgba(196,166,107,0.3)",
              letterSpacing: 1,
            }}
          >
            © 2026 Aimee · Crafted with ink and imagination
          </p>
        </div>
      </div>
    </section>
  );
}

export default function AuthorWebsite() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (section) => {
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "#0a0d1a", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }

        ::selection {
          background: rgba(196,166,107,0.3);
          color: #f0e6cc;
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @keyframes fireflyFloat {
          0% { transform: translate(0, 0); }
          25% { transform: translate(30px, -40px); }
          50% { transform: translate(-20px, -60px); }
          75% { transform: translate(40px, -20px); }
          100% { transform: translate(0, 0); }
        }

        @keyframes gentleBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }

        @keyframes scrollDot {
          0%, 100% { opacity: 0; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(6px); }
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }

        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }

        input::placeholder {
          color: rgba(196,166,107,0.3);
        }
      `}</style>

      <NavBar active={activeSection} onNav={handleNav} />
      <HeroSection />
      <AboutSection />
      <BooksSection />
      <ElthariaSection />
      <ContactSection />
    </div>
  );
}
