
import { useState } from "react";
import axios from "axios";
import { Sparkles, Mail, Lock, User, ArrowRight } from "lucide-react";
import "./Auth.css";

export default function Auth({ onAuthSuccess, onBack }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "login" : "register";

      const response = await axios.post(
        `http://localhost:5000/api/auth/${endpoint}`,
        form
      );

      localStorage.setItem("stylesense_token", response.data.token);
      localStorage.setItem(
        "stylesense_user",
        JSON.stringify(response.data.user)
      );

      setSuccess(response.data.message);

      if (onAuthSuccess) {
        onAuthSuccess(response.data.user);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <button className="auth-back" onClick={onBack}>← Back</button>

      <div className="auth-card">
        <div className="auth-logo">
          <Sparkles size={24} />
          <span>STYLESENSE AI</span>
        </div>

        <h1>{isLogin ? "Welcome Back." : "Create Your Account."}</h1>
        <p className="auth-subtitle">
          {isLogin
            ? "Your personal style journey continues here."
            : "Discover your style. Build your wardrobe."}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="auth-input">
              <User size={18} />
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="auth-input">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-input">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}
          {success && <p className="auth-success">{success}</p>}

          <button className="auth-submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin ? "Sign In" : "Create Account"}
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? "New to StyleSense?" : "Already have an account?"}
          <button onClick={() => {
            setIsLogin(!isLogin);
            setError("");
            setSuccess("");
          }}>
            {isLogin ? "Create Account" : "Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
