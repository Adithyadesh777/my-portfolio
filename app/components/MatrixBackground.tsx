
"use client";

import { useEffect, useRef } from "react";

export default function MatrixBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let fontSize = 16;
        let drops: number[] = [];

        const characters = "010101010101";

        const resizeCanvas = () => {
            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            width = window.innerWidth;
            height = window.innerHeight;

            fontSize = width < 640 ? 12 : 16;

            canvas.width = Math.floor(width * pixelRatio);
            canvas.height = Math.floor(height * pixelRatio);

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(
                pixelRatio, 0, 0, pixelRatio, 0, 0
            );

            const columns = Math.ceil(width / fontSize);

            drops = Array.from(
                { length: columns },
                () => Math.floor(Math.random() * -30)
            );
        };

        const draw = () => {
            // Fade old Matrix characters without painting black
            ctx.globalCompositeOperation = "destination-out";
            ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
            ctx.fillRect(0, 0, width, height);

            // Draw new Matrix characters
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = "#00ff66";
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const character =
                    characters[
                    Math.floor(Math.random() * characters.length)
                    ];

                const x = i * fontSize;
                const y = drops[i] * fontSize;

                ctx.fillText(character, x, y);

                if (y > height && Math.random() > 0.975) {
                    drops[i] = 0;
                } else {
                    drops[i]++;
                }
            }
        };

        resizeCanvas();

        const interval = window.setInterval(draw, 45);

        window.addEventListener("resize", resizeCanvas);

        return () => {
            window.clearInterval(interval);
            window.removeEventListener("resize", resizeCanvas);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[2] h-full w-full pointer-events-none"
        />
    );
}
