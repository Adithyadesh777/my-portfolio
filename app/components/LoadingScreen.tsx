
"use client";

import { useEffect, useRef, useState } from "react";
import MatrixBackground from "./MatrixBackground";

interface LoadingScreenProps {
    onComplete: () => void;
}

export default function LoadingScreen({
    onComplete,
}: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);

    const audioRef = useRef<HTMLAudioElement>(null);
    const unlockedRef = useRef(false);
    const completedRef = useRef(false);

    // Background soundtrack
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        audio.volume = 0.35;
        audio.loop = true;

        const tryPlay = async () => {
            if (unlockedRef.current) return;

            try {
                await audio.play();
                unlockedRef.current = true;
            } catch {
                // Browser autoplay may be blocked.
                // Sound will retry after the visitor interacts.
            }
        };

        void tryPlay();

        const unlockAudio = () => {
            void tryPlay();
        };

        window.addEventListener("pointerdown", unlockAudio);
        window.addEventListener("keydown", unlockAudio);

        return () => {
            window.removeEventListener("pointerdown", unlockAudio);
            window.removeEventListener("keydown", unlockAudio);

            audio.pause();
            audio.currentTime = 0;
        };
    }, []);

    // Loading progress
    useEffect(() => {
        const interval = window.setInterval(() => {
            setProgress((previous) => {
                if (previous >= 100) {
                    window.clearInterval(interval);
                    return 100;
                }

                return previous + 1;
            });
        }, 25);

        return () => window.clearInterval(interval);
    }, []);

    // Stop soundtrack when loading finishes
    useEffect(() => {
        if (progress === 100 && audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, [progress]);

    // Move to Access Granted screen
    useEffect(() => {
        if (progress === 100 && !completedRef.current) {
            completedRef.current = true;
            onComplete();
        }
    }, [progress, onComplete]);

    return (
        <div className="fixed inset-0 z-10 isolate overflow-hidden bg-black text-green-400">

            {/* Hacker background image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/images/hacker-background.jpg')",
                }}
            />

            {/* Dark overlay to preserve text readability */}
            <div className="absolute inset-0 z-[1] bg-black/55" />

            {/* Matrix animation */}
            <MatrixBackground variant="loading" />

            {/* Additional cinematic atmosphere */}
            <div className="absolute inset-0 z-[2] pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.55)_100%)]" />

            {/* Loading soundtrack */}
            <audio
                ref={audioRef}
                src="/sound/loading-sound.mp3"
                preload="auto"
                loop
            />

            {/* Outer futuristic frame */}
            <div className="absolute inset-3 z-[5] border border-green-500/40 sm:inset-6">

                <div className="absolute left-0 top-0 h-5 w-10 border-l-2 border-t-2 border-green-400" />
                <div className="absolute right-0 top-0 h-5 w-10 border-r-2 border-t-2 border-green-400" />
                <div className="absolute bottom-0 left-0 h-5 w-10 border-b-2 border-l-2 border-green-400" />
                <div className="absolute bottom-0 right-0 h-5 w-10 border-b-2 border-r-2 border-green-400" />

            </div>

            {/* Top left terminal */}
            <div className="absolute left-8 top-8 z-[5] font-mono text-[9px] leading-5 text-green-300 sm:left-12 sm:top-12 sm:text-xs">

                <p>&gt; Initializing secure environment...</p>
                <p>&gt; Loading assets...</p>
                <p>&gt; Establishing connection...</p>
                <p>&gt; System ready.</p>

            </div>

            {/* Top right system status */}
            <div className="absolute right-8 top-8 z-[5] flex items-center gap-2 rounded-md border border-green-500/50 bg-black/80 px-3 py-2 font-mono text-[9px] sm:right-12 sm:top-12 sm:text-xs">

                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-[0_0_10px_#00ff66]" />

                SYSTEM ONLINE

            </div>

            {/* Main center interface */}
            <div className="absolute inset-0 z-[5] flex flex-col items-center justify-center px-5">

                {/* Circular lock HUD */}
                <div className="relative mb-5 flex h-36 w-36 items-center justify-center sm:h-48 sm:w-48">

                    <div className="absolute inset-0 rounded-full border border-green-500/40 shadow-[0_0_25px_rgba(0,255,100,0.12)]" />

                    <div className="absolute inset-3 rounded-full border border-green-400/60" />

                    <div className="absolute inset-6 animate-spin rounded-full border-2 border-transparent border-t-green-400 border-r-green-400/50" />

                    {/* Lock icon */}
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-green-400 bg-black/60 shadow-[0_0_30px_rgba(0,255,100,0.35)] sm:h-20 sm:w-20">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#45ff9a"
                            strokeWidth="1.8"
                            className="h-9 w-9 sm:h-11 sm:w-11"
                        >
                            <rect x="4" y="10" width="16" height="11" rx="2" />
                            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                            <circle cx="12" cy="15" r="1" fill="#45ff9a" />
                        </svg>

                    </div>

                </div>

                {/* Loading title */}
                <h1 className="font-mono text-xl font-bold tracking-[0.25em] text-green-300 drop-shadow-[0_0_10px_rgba(0,255,100,0.7)] sm:text-3xl">
                    LOADING...
                </h1>

                {/* Progress bar */}
                <div className="mt-4 flex w-full max-w-xs items-center gap-3 sm:max-w-sm">

                    <div className="h-2 flex-1 overflow-hidden rounded-full border border-green-400 bg-black/90 p-[2px]">

                        <div
                            className="h-full rounded-full bg-green-400 shadow-[0_0_12px_#00ff66] transition-all duration-200"
                            style={{ width: `${progress}%` }}
                        />

                    </div>

                    <span className="min-w-9 font-mono text-xs text-green-300">
                        {progress}%
                    </span>

                </div>

            </div>

        </div>
    );
}
