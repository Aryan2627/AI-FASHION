import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>
          AI That <span>Elevates Your Style</span>
        </h1>

        <p>
          Upload your outfit and get instant, AI-powered fashion
          recommendations tailored just for you.
        </p>

        <div className="hero-actions">
          <button className="primary-btn">Try AI Stylist</button>
          <button className="ghost-btn">See How It Works</button>
        </div>
      </motion.div>

    </section>
  );
}

export default Hero;