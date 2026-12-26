
import { useState } from "react";
import {
  ArrowLeft,
  Upload,
  X,
  Sparkles,
  ImagePlus,
  LoaderCircle,
  CheckCircle2,
  ShoppingBag,
  Footprints,
  Gem,
  Lightbulb,
  Palette,
  Shirt,
  Info,
  Bookmark,
} from "lucide-react";

import { analyzeOutfit, saveOutfit } from "../services/api";
import "./Stylist.css";

function Stylist({ onBack }) {
  const [image, setImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [occasion, setOccasion] = useState("Casual");
  const [style, setStyle] = useState("Minimal");
  const [season, setSeason] = useState("All season");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [result, setResult] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be under 5 MB.");
      return;
    }

    if (image) URL.revokeObjectURL(image);

    setImage(URL.createObjectURL(file));
    setImageFile(file);
    setResult(null);
    setSaved(false);
    setSaveMessage("");
    setError("");

    event.target.value = "";
  };

  const removeImage = () => {
    if (image) URL.revokeObjectURL(image);

    setImage(null);
    setImageFile(null);
    setResult(null);
    setSaved(false);
    setSaveMessage("");
    setError("");
  };

  const convertImageToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = () =>
        reject(new Error("Unable to read the uploaded image."));

      reader.readAsDataURL(file);
    });
  };

  // Analyze outfit and automatically save it to history
  const handleAnalyze = async () => {
    if (!imageFile) {
      setError("Please upload an outfit image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setSaved(false);
    setSaveMessage("");

    try {
      const data = await analyzeOutfit(
        imageFile,
        occasion,
        style,
        season
      );

      setResult(data);

      try {
        const imageData = await convertImageToBase64(imageFile);

        const historyItem = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          title: `${occasion} Outfit`,
          occasion,
          style,
          season,
          image: imageData,
          compatibility_score:
            data.recommendations?.compatibility_score?.total ?? null,
          analyzedAt: new Date().toISOString(),
        };

        const previousHistory = JSON.parse(
          localStorage.getItem("stylesense_history") || "[]"
        );

        const updatedHistory = [
          historyItem,
          ...(Array.isArray(previousHistory) ? previousHistory : []),
        ].slice(0, 30);

        localStorage.setItem(
          "stylesense_history",
          JSON.stringify(updatedHistory)
        );
      } catch (historyError) {
        console.error("Could not save analysis history:", historyError);
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to analyze your outfit. Please check that the ML server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Save outfit to MongoDB wardrobe
  const handleSaveOutfit = async () => {
    if (!imageFile || !result) {
      setSaveMessage("Please analyze your outfit first.");
      return;
    }

    const token = localStorage.getItem("stylesense_token");

    if (!token) {
      setSaveMessage("Please login first to save your outfit.");
      return;
    }

    setSaving(true);
    setSaveMessage("");
    setError("");

    try {
      const imageData = await convertImageToBase64(imageFile);

      await saveOutfit({
        title: `${occasion} Outfit`,
        occasion,
        image: imageData,
      });

      setSaved(true);
      setSaveMessage("Your outfit has been saved to My Wardrobe!");
    } catch (err) {
      setSaveMessage(
        err.response?.data?.message ||
        "Unable to save outfit. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const recommendations = result?.recommendations || {};
  const colourAnalysis = recommendations.colour_analysis || {};

  const compatibility =
    recommendations.compatibility_score || null;

  const matchingColours =
    colourAnalysis.matching_colours ||
    colourAnalysis.matching_colors ||
    colourAnalysis.suggested_colours ||
    colourAnalysis.suggested_colors ||
    [];

  const colourTip =
    colourAnalysis.colour_tip ||
    colourAnalysis.color_tip ||
    colourAnalysis.tip ||
    "";

  const getColourDetails = (item) => {
    if (typeof item === "string") {
      return { name: item, hex: item };
    }

    return {
      name:
        item?.name ||
        item?.colour ||
        item?.color ||
        item?.label ||
        "Suggested colour",
      hex:
        item?.hex ||
        item?.colour_hex ||
        item?.color_hex ||
        item?.value ||
        (Array.isArray(item?.rgb)
          ? `rgb(${item.rgb.join(",")})`
          : "#d8c2ad"),
    };
  };

  const renderRecommendationList = (title, items, Icon) => {
    if (!Array.isArray(items) || items.length === 0) return null;

    return (
      <div className="result-card">
        <h3>
          <Icon size={19} /> {title}
        </h3>

        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    );
  };

  const compatibilityLabels = {
    colour_coordination: "Colour coordination",
    occasion_suitability: "Occasion suitability",
    style_consistency: "Style consistency",
    seasonal_suitability: "Seasonal suitability",
  };

  return (
    <div className="stylist-page">
      <nav className="stylist-nav">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to home
        </button>

        <div className="stylist-brand">
          STYLE<span>SENSE</span>
        </div>

        <div className="nav-label">
          <Sparkles size={15} />
          AI STYLIST
        </div>
      </nav>

      <main className="stylist-container">
        <div className="stylist-heading">
          <p className="eyebrow">YOUR PERSONAL STYLE ASSISTANT</p>

          <h1>
            Let's find your <i>look.</i>
          </h1>

          <p>
            Upload an outfit, tell us your preferences, and get ready
            to discover your personal style.
          </p>
        </div>

        <div className="stylist-grid">
          <section className="upload-section">
            <div className="section-heading">
              <span>01 / YOUR OUTFIT</span>
              <h2>Upload your look</h2>
            </div>

            <div className="upload-box">
              {image ? (
                <div className="image-preview">
                  <img src={image} alt="Uploaded outfit preview" />

                  <button
                    className="remove-image"
                    onClick={removeImage}
                    aria-label="Remove image"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <label className="upload-content">
                  <div className="upload-icon">
                    <ImagePlus size={28} />
                  </div>

                  <h3>Drop your outfit here</h3>
                  <p>or browse images from your device</p>

                  <span className="upload-cta">
                    <Upload size={15} />
                    Choose image
                  </span>

                  <small>JPG, PNG or WEBP · Max 5 MB</small>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    hidden
                  />
                </label>
              )}
            </div>
          </section>

          <section className="preferences-section">
            <div className="section-heading">
              <span>02 / YOUR PREFERENCES</span>
              <h2>Set your vibe</h2>
            </div>

            <div className="preference-group">
              <label htmlFor="occasion">What's the occasion?</label>

              <select
                id="occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
              >
                <option>Casual</option>
                <option>College</option>
                <option>Office</option>
                <option>Date Night</option>
                <option>Party</option>
                <option>Wedding</option>
                <option>Vacation</option>
              </select>
            </div>

            <div className="preference-group">
              <label htmlFor="style">Choose your style</label>

              <select
                id="style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              >
                <option>Minimal</option>
                <option>Streetwear</option>
                <option>Old Money</option>
                <option>Bohemian</option>
                <option>Elegant</option>
                <option>Vintage</option>
                <option>Indo-Western</option>
              </select>
            </div>

            <div className="preference-group">
              <label htmlFor="season">Select a season</label>

              <select
                id="season"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
              >
                <option>All season</option>
                <option>Summer</option>
                <option>Winter</option>
                <option>Monsoon</option>
              </select>
            </div>

            <button
              className="analyse-button"
              disabled={!imageFile || loading}
              onClick={handleAnalyze}
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="spin-icon" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Analyse my outfit
                  <span>→</span>
                </>
              )}
            </button>

            <p className="privacy-note">
              Your image is processed by the StyleSense AI service.
            </p>
          </section>
        </div>

        {error && (
          <div className="analysis-error">
            {error}
          </div>
        )}

        {result && (
          <section className="analysis-results">
            <div className="section-heading">
              <span>03 / AI ANALYSIS</span>
              <h2>Your outfit insights</h2>
            </div>

            <div className="result-success">
              <CheckCircle2 size={20} />
              Image processed successfully!
            </div>

            {compatibility && (
              <div className="compatibility-card">
                <div className="compatibility-header">
                  <div>
                    <span className="compatibility-eyebrow">
                      STYLE INTELLIGENCE
                    </span>

                    <h2>Outfit Compatibility</h2>
                    <p>{compatibility.message}</p>
                  </div>

                  <div className="compatibility-score">
                    <strong>{compatibility.total}</strong>
                    <span>/100</span>
                  </div>
                </div>

                <div className="compatibility-track">
                  <div
                    className="compatibility-progress"
                    style={{
                      width: `${compatibility.total}%`,
                    }}
                  />
                </div>

                <div className="compatibility-grade">
                  {compatibility.grade} Combination
                </div>

                <div className="compatibility-breakdown">
                  {Object.entries(compatibility.breakdown || {}).map(
                    ([key, value]) => (
                      <div
                        className="compatibility-item"
                        key={key}
                      >
                        <div className="compatibility-item-heading">
                          <span>
                            {compatibilityLabels[key] || key}
                          </span>

                          <strong>
                            {value.score}/{value.maximum}
                          </strong>
                        </div>

                        <div className="compatibility-track small">
                          <div
                            className="compatibility-progress"
                            style={{
                              width: `${
                                (value.score / value.maximum) * 100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>

                <p className="compatibility-disclaimer">
                  This is a rule-based styling score, not an ML prediction.
                </p>
              </div>
            )}

            <div className="result-card">
              <h3>
                <ImagePlus size={19} />
                Image details
              </h3>

              <p>Format: {result.image_details?.format}</p>

              <p>
                Dimensions: {result.image_details?.width} ×{" "}
                {result.image_details?.height}
              </p>

              <p>
                Size: {result.size ? (result.size / 1024).toFixed(1) : "—"} KB
              </p>
            </div>

            <div className="result-card">
              <h3>
                <Palette size={19} />
                Detected dominant colours
              </h3>

              <div className="color-results">
                {result.dominant_colors?.map((color, index) => (
                  <div className="color-item" key={index}>
                    <span
                      className="color-swatch"
                      style={{
                        backgroundColor: `rgb(${color.rgb.join(",")})`,
                      }}
                    />

                    <span>{color.name}</span>
                    <small>{color.percentage}%</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="result-card">
              <h3>
                <Sparkles size={19} />
                Your preferences
              </h3>

              <p>Occasion: {result.user_preferences?.occasion}</p>
              <p>Style: {result.user_preferences?.style}</p>
              <p>Season: {result.user_preferences?.season}</p>
            </div>

            {matchingColours.length > 0 && (
              <div className="result-card matching-colours-card">
                <h3>
                  <Palette size={19} />
                  Colours that match your look
                </h3>

                <p>
                  A complementary palette selected by your StyleSense
                  recommendation engine.
                </p>

                <div className="matching-colour-grid">
                  {matchingColours.map((item, index) => {
                    const colour = getColourDetails(item);

                    return (
                      <div
                        className="matching-colour-item"
                        key={index}
                      >
                        <div
                          className="matching-colour-swatch"
                          style={{
                            backgroundColor: colour.hex,
                          }}
                        />

                        <span>{colour.name}</span>
                      </div>
                    );
                  })}
                </div>

                {colourTip && (
                  <div className="colour-tip">
                    <Lightbulb size={18} />
                    <span>{colourTip}</span>
                  </div>
                )}
              </div>
            )}

            <div className="section-heading">
              <span>04 / PERSONALIZED SUGGESTIONS</span>
              <h2>Complete your look.</h2>
              <p>Styling ideas selected for your preferences.</p>
            </div>

            {renderRecommendationList(
              "Footwear",
              recommendations.shoes,
              Footprints
            )}

            {renderRecommendationList(
              "Bags",
              recommendations.bags,
              ShoppingBag
            )}

            {renderRecommendationList(
              "Accessories",
              recommendations.accessories,
              Gem
            )}

            {renderRecommendationList(
              "Styling tips",
              recommendations.styling_tips,
              Lightbulb
            )}

            {recommendations.detected_colours?.length > 0 && (
              <div className="result-card">
                <h3>
                  <Shirt size={19} />
                  Colour analysis
                </h3>

                {recommendations.detected_colours.map(
                  (colour, index) => (
                    <p key={index}>{colour}</p>
                  )
                )}
              </div>
            )}

            <div
              className="result-card"
              style={{
                marginTop: "28px",
                textAlign: "center",
                padding: "28px",
              }}
            >
              <h3 style={{ justifyContent: "center" }}>
                <Bookmark size={19} />
                Keep this look
              </h3>

              <p>
                Save this outfit to your personal digital wardrobe
                and revisit it whenever you want.
              </p>

              <button
                onClick={handleSaveOutfit}
                disabled={saving || saved}
                style={{
                  marginTop: "15px",
                  padding: "14px 26px",
                  border: "none",
                  borderRadius: "6px",
                  background: saved ? "#54745b" : "#292820",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: "600",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  cursor: saving || saved ? "not-allowed" : "pointer",
                  opacity: saving ? 0.7 : 1,
                }}
              >
                {saving ? (
                  <>
                    <LoaderCircle size={17} className="spin-icon" />
                    Saving...
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle2 size={17} />
                    Saved to My Wardrobe
                  </>
                ) : (
                  <>
                    <Bookmark size={17} />
                    Save to My Wardrobe
                  </>
                )}
              </button>

              {saveMessage && (
                <p
                  style={{
                    marginTop: "14px",
                    color: saved ? "#54745b" : "#b45d4e",
                    fontWeight: "600",
                  }}
                >
                  {saveMessage}
                </p>
              )}
            </div>

            <div className="fashion-status-note">
              <Info size={17} />
              <span>
                Colour detection and styling suggestions are active.
                FashionCLIP recognition is currently experimental and
                has not yet been integrated into this local API.
              </span>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Stylist;
