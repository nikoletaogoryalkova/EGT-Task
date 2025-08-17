import React, { useState, useEffect } from "react";

import lightIcon from "../../../public/assets/icons/app-light-mode.svg";
import darkIcon from "../../../public/assets/icons/app-dark-mode.svg";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button onClick={() => setDarkMode(!darkMode)}>
      <img src={darkMode ? darkIcon : lightIcon} alt="Toggle Theme" />
    </button>
  );
};

export default ThemeToggle;
