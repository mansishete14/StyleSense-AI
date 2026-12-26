
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Heart,
  Trash2,
  Shirt,
  Sparkles,
  LoaderCircle,
  History,
  CalendarDays,
} from "lucide-react";

import {
  getSavedOutfits,
  toggleOutfitFavorite,
  deleteSavedOutfit,
} from "../services/api";

import "./Wardrobe.css";

function Wardrobe({ onBack }) {
  const [outfits, setOutfits] = useState([]);
  const [historyItems, setHistoryItems] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("stylesense_user") || "null"
  );

  useEffect(() => {
    const loadWardrobe = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getSavedOutfits();
        setOutfits(data);

        const history = JSON.parse(
          localStorage.getItem("stylesense_history") || "[]"
        );

        setHistoryItems(
          Array.isArray(history) ? history : []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Could not load your wardrobe. Please login again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadWardrobe();
  }, []);

  const handleFavorite = async (id) => {
    try {
      const result = await toggleOutfitFavorite(id);

      setOutfits((previous) =>
        previous.map((item) =>
          item._id === id ? result.outfit : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not update favourite."
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this outfit?"
    );

    if (!confirmed) return;

    try {
      await deleteSavedOutfit(id);

      setOutfits((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not delete outfit."
      );
    }
  };

  const handleDeleteHistory = (id) => {
    const updatedHistory = historyItems.filter(
      (item) => item.id !== id
    );

    setHistoryItems(updatedHistory);

    localStorage.setItem(
      "stylesense_history",
      JSON.stringify(updatedHistory)
    );
  };

  const visibleOutfits =
    activeTab === "favorites"
      ? outfits.filter((item) => item.favorite)
      : outfits;

  const isHistory = activeTab === "history";

  const empty = isHistory
    ? historyItems.length === 0
    : visibleOutfits.length === 0;

  return (
    <main className="wardrobe-page">
      <nav className="wardrobe-nav">
        <button className="wardrobe-back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to Home
        </button>

        <div className="wardrobe-logo">
          STYLE<span>SENSE.</span>
        </div>

        <span className="wardrobe-user">
          {user?.name || "My Wardrobe"}
        </span>
      </nav>

      <section className="wardrobe-content">
        <p className="wardrobe-eyebrow">
          <Sparkles size={14} /> YOUR PERSONAL COLLECTION
        </p>

        <h1>My Wardrobe<span>.</span></h1>

        <p className="wardrobe-subtitle">
          Every look tells a story. Keep your favourite styles together.
        </p>

        <div className="wardrobe-toolbar">
          <div>
            <strong>
              {isHistory
                ? historyItems.length
                : visibleOutfits.length}
            </strong>{" "}
            {isHistory ? "Analysed Outfits" : "Saved Outfits"}
          </div>

          <div className="wardrobe-filters">
            <button
              className={activeTab === "all" ? "active" : ""}
              onClick={() => setActiveTab("all")}
            >
              <Shirt size={14} /> All Outfits
            </button>

            <button
              className={activeTab === "favorites" ? "active" : ""}
              onClick={() => setActiveTab("favorites")}
            >
              <Heart size={14} /> Favourites
            </button>

            <button
              className={activeTab === "history" ? "active" : ""}
              onClick={() => setActiveTab("history")}
            >
              <History size={14} /> History
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" style={{ color: "#b33a45", marginTop: 20 }}>
            {error}
          </p>
        )}

        {loading ? (
          <div className="wardrobe-empty">
            <LoaderCircle size={35} />
            <p>Loading your wardrobe...</p>
          </div>
        ) : empty ? (
          <div className="wardrobe-empty">
            {isHistory ? (
              <History size={45} strokeWidth={1} />
            ) : (
              <Shirt size={45} strokeWidth={1} />
            )}

            <h2>
              {isHistory
                ? "No analysis history yet."
                : activeTab === "favorites"
                ? "No favourites yet."
                : "Your wardrobe is waiting."}
            </h2>

            <p>
              {isHistory
                ? "Your analysed outfits will appear here."
                : activeTab === "favorites"
                ? "Save your favourite outfits using the heart icon."
                : "Analyse an outfit with your AI Stylist and save it here."}
            </p>

            <button onClick={onBack}>
              Explore AI Stylist
            </button>
          </div>
        ) : isHistory ? (
          <div className="wardrobe-grid">
            {historyItems.map((item) => (
              <article className="wardrobe-card" key={item.id}>
                <div className="wardrobe-image">
                  <img
                    src={item.image}
                    alt={item.title || "Analysed outfit"}
                  />
                </div>

                <div className="wardrobe-card-info">
                  <div>
                    <h3>{item.title || "Outfit Analysis"}</h3>

                    <p>{item.occasion || "Personal Style"}</p>

                    <p style={{ marginTop: 7 }}>
                      <CalendarDays
                        size={13}
                        style={{
                          display: "inline",
                          verticalAlign: "middle",
                          marginRight: 5,
                        }}
                      />
                      {item.analyzedAt
                        ? new Date(item.analyzedAt).toLocaleDateString()
                        : "Recently analysed"}
                    </p>

                    {item.compatibility_score != null && (
                      <p style={{ marginTop: 7 }}>
                        <Sparkles
                          size={13}
                          style={{
                            display: "inline",
                            verticalAlign: "middle",
                            marginRight: 5,
                          }}
                        />
                        Compatibility: {item.compatibility_score}/100
                      </p>
                    )}
                  </div>

                  <button
                    className="wardrobe-delete"
                    onClick={() => handleDeleteHistory(item.id)}
                    aria-label="Delete history item"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="wardrobe-grid">
            {visibleOutfits.map((item) => (
              <article className="wardrobe-card" key={item._id}>
                <div className="wardrobe-image">
                  <img
                    src={item.image}
                    alt={item.title || "Saved outfit"}
                  />

                  <button
                    className="wardrobe-heart"
                    onClick={() => handleFavorite(item._id)}
                    aria-label="Toggle favourite"
                  >
                    <Heart
                      size={19}
                      fill={item.favorite ? "#c75b67" : "none"}
                      color={item.favorite ? "#c75b67" : "currentColor"}
                    />
                  </button>
                </div>

                <div className="wardrobe-card-info">
                  <div>
                    <h3>{item.title || "My Outfit"}</h3>
                    <p>{item.occasion || "Personal Style"}</p>
                  </div>

                  <button
                    className="wardrobe-delete"
                    onClick={() => handleDelete(item._id)}
                    aria-label="Delete outfit"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Wardrobe;
