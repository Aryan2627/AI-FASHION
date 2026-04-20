import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Upload valid image");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResults([]);
  };

  const handleUpload = async () => {
    if (!image) return alert("Upload first");

    const formData = new FormData();
    formData.append("file", image);

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/recommend",
        formData
      );
      setResults(res.data?.recommendations || []);
    } catch {
      alert("Backend not running ⚠️");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className={`navbar ${scrolled ? "navbar-scroll" : ""}`}>
        <div className="logo">Stitch<span>AI</span></div>

        <nav>
          <a href="#">Product</a>
          <a href="#">Solutions</a>
          <a href="#">Pricing</a>
        </nav>

        <div className="nav-actions">
          <button className="ghost-btn">Login</button>
          <button className="primary-btn">Start Free</button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            AI That Styles You <span>Better Than You</span>
          </h1>

          <p>
            Upload your outfit and get premium, AI-powered fashion
            recommendations instantly.
          </p>

          <div className="hero-actions">
            <button className="primary-btn">Try Now</button>
            <button className="ghost-btn">Watch Demo</button>
          </div>
        </motion.div>
      </section>

      {/* UPLOAD SECTION */}
      <section className="upload-section">
        <div className="upload-card glass">

          <h3>Upload Your Outfit</h3>

          <label className="upload-box">
            <input type="file" onChange={handleFileChange} hidden />
            <span>📸 Choose Image</span>
          </label>

          {preview && (
            <motion.img
              src={preview}
              className="preview"
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}

          <button className="primary-btn full" onClick={handleUpload}>
            {loading ? "✨ Styling..." : "Get AI Recommendations"}
          </button>
        </div>
      </section>

      {/* RESULTS */}
      <section className="results-section">
        <h2>Smart Matches</h2>

        <div className="results-grid">
          {loading &&
            [...Array(6)].map((_, i) => (
              <div key={i} className="card skeleton"></div>
            ))}

          {results.map((img, i) => (
            <motion.div
              key={i}
              className="card glass"
              whileHover={{ scale: 1.05 }}
            >
              <img src={img} alt="" />
              <p>Recommendation #{i + 1}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <h3>Stitch AI</h3>
          <p>AI-powered fashion assistant</p>
        </div>

        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>

        <p>© 2026 Zephyra</p>
      </footer>
    </div>
  );
}

export default App;