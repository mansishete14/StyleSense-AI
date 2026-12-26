
import { useState } from "react";
import Stylist from "./pages/Stylist";
import Auth from "./pages/Auth";
import Wardrobe from "./pages/Wardrobe";

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  Sparkles,
  X,
  LogOut,
  User
} from "lucide-react";

import { motion } from "framer-motion";
import "./App.css";

const collections = [
  {
    number: "01",
    name: "The Everyday Edit",
    type: "EFFORTLESS ESSENTIALS",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
  },
  {
    number: "02",
    name: "After Hours",
    type: "EVENING STATEMENTS",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900",
  },
  {
    number: "03",
    name: "Soft Expressions",
    type: "MODERN FEMININITY",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900",
  },
];

function App() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [showStylist, setShowStylist] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showWardrobe, setShowWardrobe] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stylesense_user")) || null;
    } catch {
      return null;
    }
  });

  const openStylist = () => {
    setShowStylist(true);
    setShowAuth(false);
    setShowWardrobe(false);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openAuth = () => {
    setShowAuth(true);
    setShowStylist(false);
    setShowWardrobe(false);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openWardrobe = () => {
    if (!user) {
      openAuth();
      return;
    }

    setShowWardrobe(true);
    setShowStylist(false);
    setShowAuth(false);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    localStorage.removeItem("stylesense_token");
    localStorage.removeItem("stylesense_user");
    setUser(null);
    setShowStylist(false);
    setShowAuth(false);
    setShowWardrobe(false);
    setMenuOpen(false);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  if (showStylist) {
    return <Stylist onBack={() => setShowStylist(false)} />;
  }

  if (showAuth) {
    return (
      <Auth
        onBack={() => setShowAuth(false)}
        onAuthSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          setShowAuth(false);
        }}
      />
    );
  }

  if (showWardrobe) {
    return <Wardrobe onBack={() => setShowWardrobe(false)} />;
  }

  return (
    <main className={dark ? "app dark" : "app"}>
      <header className="navbar">
        <a
          className="logo"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("top");
          }}
        >
          STYLE<span>SENSE.</span>
          <small>THE ART OF PERSONAL STYLE</small>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <button onClick={() => scrollTo("collections")}>
            Discover
          </button>

          <button onClick={openStylist}>
            AI Stylist
          </button>

          <button onClick={openWardrobe}>
            My Wardrobe
          </button>

          <button onClick={() => scrollTo("about")}>
            Our Philosophy
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {user ? (
            <>
              <span className="user-greeting">
                <User size={16} /> {user.name}
              </span>

              <button className="nav-cta" onClick={handleLogout}>
                Logout <LogOut size={16} />
              </button>
            </>
          ) : (
            <button className="nav-cta" onClick={openAuth}>
              Login / Sign Up <ArrowUpRight size={16} />
            </button>
          )}

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={14} /> A NEW PERSPECTIVE ON PERSONAL STYLE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Dress like
            <br />
            <span>you mean it.</span>
          </motion.h1>

          <p className="hero-description">
            Your wardrobe, reimagined. Discover a style that feels like you,
            with a little help from artificial intelligence.
          </p>

          <div className="hero-buttons">
            <button className="primary-button" onClick={openStylist}>
              Discover your style <ArrowRight size={17} />
            </button>

            <button
              className="text-button"
              onClick={() => scrollTo("collections")}
            >
              Explore collections
            </button>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            <p>LESS GUESSWORK. MORE PERSONALITY.</p>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200"
            alt="Fashion editorial portrait"
          />

          <div className="image-label">
            <span>THE STYLE EDIT</span>
            <strong>01 / 2027</strong>
          </div>

          <div className="floating-note">
            <Sparkles size={17} />
            <div>
              <strong>Your style, decoded.</strong>
              <small>Intelligence meets individuality.</small>
            </div>
          </div>
        </motion.div>

        <div className="hero-index">EST. IN STYLE — 2026</div>
      </section>

      <section className="manifesto" id="about">
        <p className="eyebrow">A LITTLE ABOUT US</p>

        <h2>
          Fashion is personal.
          <br />
          <em>Your style should be too.</em>
        </h2>

        <p>
          We believe great style isn't about following every trend. It's about
          finding what makes you feel most like yourself.
        </p>
      </section>

      <section className="collections section-padding" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOUR EXPRESSION</p>
            <h2>
              The style journal<span>.</span>
            </h2>
          </div>

          <span className="section-count">01 — 03</span>
        </div>

        <div className="collection-grid">
          {collections.map((item) => (
            <motion.article
              className="collection-card"
              key={item.number}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="collection-image-wrap">
                <img src={item.image} alt={item.name} />

                <span className="collection-number">
                  {item.number}
                </span>

                <button
                  className="collection-arrow"
                  onClick={openStylist}
                  aria-label={`Explore ${item.name}`}
                >
                  <ArrowUpRight />
                </button>
              </div>

              <p className="eyebrow">{item.type}</p>
              <h3>{item.name}</h3>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="stylist section-padding" id="stylist">
        <div className="stylist-copy">
          <p className="eyebrow">MEET YOUR PERSONAL STYLIST</p>

          <h2>
            Your next
            <br />
            favourite outfit
            <br />
            <em>starts here.</em>
          </h2>

          <p>
            Upload your look, explore combinations and discover new ways to
            wear what you already own.
          </p>

          <button className="primary-button" onClick={openStylist}>
            Meet your AI stylist <ArrowRight size={17} />
          </button>
        </div>

        <div className="stylist-visual">
          <img
            src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=1000"
            alt="Curated fashion wardrobe"
          />

          <div className="stylist-stamp">
            <Sparkles size={24} />
            <span>
              STYLE
              <br />
              INTELLIGENCE
            </span>
          </div>
        </div>
      </section>

      <section className="newsletter section-padding">
        <p className="eyebrow">A NOTE FROM STYLE SENSE</p>

        <h2>A little more style in your inbox.</h2>

        <p>Get inspired. Stay individual. Never dress by the rules.</p>

        {subscribed ? (
          <p className="success-message">
            You're on the list. Welcome! ♡
          </p>
        ) : (
          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubscribed(true);
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              Subscribe <ArrowRight size={16} />
            </button>
          </form>
        )}
      </section>

      <footer className="footer">
        <a
          href="#"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("top");
          }}
        >
          STYLE<span>SENSE.</span>
          <small>THE ART OF PERSONAL STYLE</small>
        </a>

        <p>Made for your individuality. © 2026 StyleSense AI.</p>

        <button onClick={() => scrollTo("top")}>
          Back to top ↑
        </button>
      </footer>
    </main>
  );
}

export default App;
