import { useEffect, useState } from "react";
import styles from "./Footer.module.css";

import { AVAILABLE_THEMES, DEFAULT_THEME, THEME_STORAGE_KEY } from "../../utils/websiteThemes";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export default function ThemePicker() {
  const [theme, setTheme] = useState(DEFAULT_THEME);

  useEffect(() => {
    const syncTheme = (storedTheme) => {
      const nextTheme = AVAILABLE_THEMES.some(({ value }) => value === storedTheme)
        ? storedTheme
        : DEFAULT_THEME;
      applyTheme(nextTheme);
      setTheme(nextTheme);
    };

    // _document applies the saved palette before the first paint.
    syncTheme(document.documentElement.dataset.theme);

    try {
      const storage = window.localStorage;
      const handleStorage = (event) => {
        if (event.storageArea === storage && (event.key === THEME_STORAGE_KEY || event.key === null)) {
          syncTheme(storage.getItem(THEME_STORAGE_KEY));
        }
      };
      window.addEventListener("storage", handleStorage);
      return () => window.removeEventListener("storage", handleStorage);
    } catch {
      // The picker still works for this page view when storage is unavailable.
    }
  }, []);

  const handleThemeChange = (event) => {
    const nextTheme = event.target.value;
    setTheme(nextTheme);
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The selected palette still applies for this page view.
    }
  };

  return (
    <fieldset className={styles.themePicker}>
      <legend>Website theme</legend>
      <div className={styles.themeOptions}>
        {AVAILABLE_THEMES.map(({ value, label }) => (
          <label className={styles.themeOption} key={value} title={label}>
            <input
              type="radio"
              name="website-theme"
              value={value}
              aria-label={label}
              checked={theme === value}
              onChange={handleThemeChange}
            />
            <span className={styles.themeSwatch} data-palette={value} aria-hidden="true" />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
