
"use client";

import { useState } from "react";
import MatrixBackground from "./components/MatrixBackground";
import LoadingScreen from "./components/LoadingScreen";
import AccessGranted from "./components/AccessGranted";

type Screen = "loading" | "access" | "portfolio";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("loading");

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">

      {/* Hacker Background */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hacker-background.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="fixed inset-0 z-[1] bg-black/35 pointer-events-none" />

      {/* Matrix Animation */}
      <MatrixBackground />

      {/* Loading Screen */}
      {screen === "loading" && (
        <LoadingScreen
          onComplete={() => setScreen("access")}
        />
      )}

      {/* Access Granted */}
      {screen === "access" && (
        <AccessGranted
          onComplete={() => setScreen("portfolio")}
        />
      )}

      {/* Temporary Portfolio Screen */}
      {screen === "portfolio" && (
        <section className="relative z-10 flex min-h-screen items-center justify-center px-5 text-center">
          <div>
            <p className="mb-4 font-mono text-sm tracking-[0.3em] text-green-400">
              CONNECTION ESTABLISHED
            </p>

            <h1 className="font-mono text-4xl font-bold text-white sm:text-6xl">
              WELCOME TO MY PORTFOLIO
            </h1>

            <p className="mt-5 font-mono text-sm text-green-400/70">
              SYSTEM READY // SESSION ACTIVE
            </p>
          </div>
        </section>
      )}

    </main>
  );
}
