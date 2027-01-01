
"use client";

import { useCallback, useState } from "react";

import LoadingScreen from "./components/LoadingScreen";
import AccessGranted from "./components/AccessGranted";
import HeroSection from "./components/HeroSection";

type Screen = "loading" | "access" | "portfolio";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("loading");

  const showAccessGranted = useCallback(() => {
    setScreen("access");
  }, []);

  const showPortfolio = useCallback(() => {
    setScreen("portfolio");
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">

      {screen === "loading" && (
        <LoadingScreen onComplete={showAccessGranted} />
      )}

      {screen === "access" && (
        <AccessGranted onComplete={showPortfolio} />
      )}

      {screen === "portfolio" && (
        <HeroSection />
      )}

    </main>
  );
}
