import React from "react";
import { motion } from "framer-motion";

function Upload({ handleFileChange, preview, handleUpload, loading }) {
  return (
    <section className="upload-section">

      <motion.div 
        className="upload-card glass"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >

        <h3>Upload Your Outfit</h3>

        <label className="upload-box">
          <input type="file" onChange={handleFileChange} hidden />
          <span>📸 Click or Drag Image</span>
        </label>

        {preview && (
          <motion.img
            src={preview}
            className="preview"
            alt="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}

        <button className="primary-btn full" onClick={handleUpload}>
          {loading ? "✨ Styling in Progress..." : "Generate AI Looks"}
        </button>

      </motion.div>

    </section>
  );
}

export default Upload;