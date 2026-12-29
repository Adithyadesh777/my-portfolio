
"use client";

import { useEffect } from "react";

interface AccessGrantedProps {
    onComplete: () => void;
}

export default function AccessGranted({
    onComplete,
}: AccessGrantedProps) {

    useEffect(() => {
        const timer = window.setTimeout(() => {
            onComplete();
        }, 3500);

        return () => window.clearTimeout(timer);
    }, [onComplete]);

    return (
        <main className="access-screen fixed inset-0 z-50 overflow-hidden bg-[#010806] text-green-400">

            {/* Atmospheric green glow */}
            <div className="access-smoke access-smoke-one" />
            <div className="access-smoke access-smoke-two" />
            <div className="access-smoke access-smoke-three" />

            {/* Perspective digital floor */}
            <div className="access-grid" />

            {/* Scanlines */}
            <div className="access-scanlines" />

            {/* Full-screen futuristic border */}
            <div className="access-outer-frame">
                <span className="access-corner access-corner-tl" />
                <span className="access-corner access-corner-tr" />
                <span className="access-corner access-corner-bl" />
                <span className="access-corner access-corner-br" />
            </div>

            {/* Central authentication panel */}
            <div className="access-content">

                <div className="access-panel">

                    {/* Decorative corner details */}
                    <span className="access-panel-line access-line-left" />
                    <span className="access-panel-line access-line-right" />

                    {/* Main glitch heading */}
                    <h1
                        className="access-glitch"
                        data-text="ACCESS GRANTED"
                    >
                        ACCESS GRANTED
                    </h1>

                    <p className="access-welcome">
                        Welcome to my Portfolio
                    </p>

                </div>

            </div>

            {/* Digital interference */}
            <div className="access-interference" />

            {/* Bottom system information */}
            <div className="access-bottom-status">
                <span>AUTHENTICATION SUCCESSFUL</span>
                <span>SECURE SESSION ESTABLISHED</span>
            </div>

        </main>
    );
}
