
"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setProgress((previous) => {
                if (previous >= 100) {
                    window.clearInterval(interval);
                    return 100;
                }

                return Math.min(previous + 1, 100);
            });
        }, 25);

        return () => window.clearInterval(interval);
    }, []);

    return (
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-8 text-center">

            {/* Glass Loading Panel */}
            <div className="w-full max-w-md rounded-2xl border border-green-500/20 bg-[#080D0B]/95 p-8 shadow-[0_0_60px_rgba(0,255,100,0.08)] backdrop-blur-md sm:p-12">

                {/* Cyber Lock */}
                <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-2xl border border-green-500/40 bg-green-500/10 shadow-[0_0_35px_rgba(0,255,100,0.15)] sm:h-28 sm:w-28">

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#00ff66"
                        strokeWidth="1.5"
                        className="h-12 w-12 sm:h-14 sm:w-14"
                    >
                        <rect x="4" y="10" width="16" height="11" rx="2" />
                        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                        <circle cx="12" cy="15" r="1" />
                    </svg>

                </div>

                {/* Loading Heading */}
                <h1 className="text-xl font-bold tracking-[0.2em] text-white sm:text-2xl">
                    SYSTEM INITIALIZING
                </h1>

                <p className="mt-3 text-xs tracking-[0.15em] text-gray-400 sm:text-sm">
                    ESTABLISHING SECURE CONNECTION...
                </p>

                {/* Progress Section */}
                <div className="mt-10 w-full">

                    <div className="mb-3 flex justify-between font-mono text-sm">
                        <span className="text-gray-400">LOADING</span>
                        <span className="text-green-400">{progress}%</span>
                    </div>

                    {/* Progress Bar Background */}
                    <div className="h-1.5 overflow-hidden rounded-full bg-gray-800">

                        {/* Progress Bar Fill */}
                        <div
                            className="h-full rounded-full bg-green-400 shadow-[0_0_15px_#00ff66] transition-all duration-200"
                            style={{ width: `${progress}%` }}
                        />

                    </div>

                </div>

                {/* System Status */}
                <div className="mt-8 flex items-center justify-center gap-2">

                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

                    <p className="font-mono text-[10px] tracking-[0.15em] text-green-500">
                        ENCRYPTION PROTOCOL ACTIVE
                    </p>

                </div>

            </div>

        </div>
    );
}
