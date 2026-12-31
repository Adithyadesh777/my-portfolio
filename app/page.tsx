
"use client";

import { useCallback, useState } from "react";

import MatrixBackground from "./components/MatrixBackground";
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

      {/* Hacker background - loading only */}
      {screen === "loading" && (
        <>
          <div
            className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                "url('/images/hacker-background.jpg')",
            }}
          />

          <div className="fixed inset-0 z-[1] bg-black/35 pointer-events-none" />
        </>
      )}

      {/* Matrix animation */}
      <MatrixBackground />

      {/* Loading */}
      {screen === "loading" && (
        <LoadingScreen onComplete={showAccessGranted} />
      )}

      {/* Access Granted */}
      {screen === "access" && (
        <AccessGranted onComplete={showPortfolio} />
      )}

      {/* Main portfolio */}
      {screen === "portfolio" && (
        <HeroSection />
      )}

    </main>
  );
}
