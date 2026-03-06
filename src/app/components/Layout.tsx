import { useState, useCallback } from "react";
import { Outlet } from "react-router";
import { darkTheme, lightTheme, T, ThemeContext } from "./shared-theme";
import type { ThemeMode } from "./shared-theme";
import { Header, Footer, CRTScanlines } from "./RoboDataLanding";

export default function Layout() {
  const [mode, setMode] = useState<ThemeMode>("dark");
  const toggle = useCallback(() => setMode((m) => (m === "dark" ? "light" : "dark")), []);
  const themeVars = mode === "dark" ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ mode, toggle }}>
      <div
        className="min-h-screen transition-colors duration-300"
        style={{ ...themeVars, backgroundColor: T.bg, color: T.text, scrollBehavior: "smooth" } as React.CSSProperties}
      >
        <CRTScanlines />
        <div className="max-w-[1700px] mx-auto border-x" style={{ borderColor: T.border }}>
          <Header />
          <Outlet />
          <Footer />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
