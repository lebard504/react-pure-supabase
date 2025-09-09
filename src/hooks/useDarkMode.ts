import { useCallback, useEffect, useState } from "react";

const DARK = "dark";
const LIGHT = "light";

export function useDarkMode() {
  const getInitial = () => {
    const saved = localStorage.getItem("theme");
    if (saved === DARK || saved === LIGHT) return saved as typeof DARK | typeof LIGHT;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? DARK : LIGHT;
  };

  const [mode, setMode] = useState<typeof DARK | typeof LIGHT>(getInitial);

  useEffect(() => {
    document.documentElement.classList.toggle(DARK, mode === DARK);
    document.documentElement.style.colorScheme = mode === DARK ? DARK : LIGHT;
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggle = useCallback(() => {
    setMode((m) => (m === DARK ? LIGHT : DARK));
  }, []);

  const reset = useCallback(() => {
    setMode(LIGHT);
    localStorage.setItem("theme", LIGHT);
    const root = document.documentElement;
    const body = document.body;
    root.classList.remove(DARK);
    root.style.colorScheme = LIGHT;
    body.classList.remove(DARK);
    window.dispatchEvent(new CustomEvent("theme:changed", { detail: { theme: LIGHT } }));
  }, []);

  return { mode, toggle, reset, isDark: mode === DARK };
}