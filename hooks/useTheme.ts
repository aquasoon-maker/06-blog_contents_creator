"use client";

import { useCallback, useEffect, useState } from "react";
import { THEME_STORAGE_KEY } from "@/lib/constants";

export function useTheme() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // localStorage is only readable client-side; syncing here (instead of a lazy
    // initial state) keeps the server/client first-render markup identical and
    // avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDarkMode(window.localStorage.getItem(THEME_STORAGE_KEY) === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? "dark" : "light";
  }, [isDarkMode]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => {
      const next = !prev;
      window.localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
      return next;
    });
  }, []);

  return { isDarkMode, toggleDarkMode };
}
