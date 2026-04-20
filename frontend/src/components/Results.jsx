import React from "react";
import { motion } from "framer-motion";

function Results({ results, loading }) {
  return (
    <section className="results-section">

      <h2>AI Styled Looks</h2>

      <div className="results-grid">

        {loading &&
          [...Array(6)].map((_, i) => (
            <div key={i} className="card skeleton"></div>
          ))}

        {results.map((img, i) => (
          <motion.div
            key={i}
            className="card glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src={img} alt="result" />
            <p>Look #{i + 1}</p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Results;