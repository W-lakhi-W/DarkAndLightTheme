import React, { useState, useEffect } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState("for_light_theme");

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "for_light_theme";
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  // Apply theme on change
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      onClick={() =>
        setTheme(
          theme === "for_light_theme" ? "for_dark_theme" : "for_light_theme"
        )
      }
      style={{
        margin: "6px",
        padding: "2px 2px",
        cursor: "pointer",
        borderRadius: "8px",
        border: "1px solid var(--primary-color)",
        background: "var(--bg-color)",
        color: "var(--font-color)",
        transition: "all 0.3s ease",
      }}
    >
      {theme === "for_light_theme" ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default ThemeToggle;
