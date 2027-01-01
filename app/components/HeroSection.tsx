
"use client";

import MatrixBackground from "./MatrixBackground";
import "./HeroSection.css";

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/Adithyadesh777",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.28-2.6 5.23-5.08 5.5.4.35.75 1.03.75 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.4h3.8v11.3H3.3V9.4Zm6.1 0H13v1.55h.05c.5-.94 1.72-1.93 3.54-1.93 3.78 0 4.48 2.48 4.48 5.7v5.98h-3.8v-5.3c0-1.27-.02-2.9-1.77-2.9-1.78 0-2.05 1.38-2.05 2.8v5.4H9.4V9.4Z" />
            </svg>
        ),
    },
    {
        label: "Email",
        href: "mailto:your-email@example.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
            </svg>
        ),
    },
];

export default function HeroSection() {
    return (
        <main className="cyber-hero" id="home">

            {/* Matrix is restricted to this Hero Section */}
            <MatrixBackground />

            {/* Background atmosphere */}
            <div className="cyber-hero-glow" />
            <div className="cyber-hero-circuit" />

            <div className="cyber-hero-frame">

                {/* Navigation */}
                <header className="cyber-nav">

                    <a href="#home" className="cyber-brand">
                        <span className="cyber-brand-shield">
                            <svg viewBox="0 0 40 44" fill="none">
                                <path
                                    d="M20 2 36 9v12c0 10-6.5 16-16 21C10.5 37 4 31 4 21V9L20 2Z"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                />
                                <path
                                    d="m20 9 9 5-9 5-9-5 9-5Zm-7 9 7 4 7-4v8l-7 5-7-5v-8Z"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                />
                            </svg>
                        </span>
                        <span>King</span>
                    </a>

                    <nav className="cyber-nav-links">
                        <a className="active" href="#home">Home</a>
                        <a href="#skills">Skills</a>
                        <a href="#projects">Projects</a>
                        <a href="#labs">Labs</a>
                        <a href="#experience">Experience</a>
                        <a href="#contact">Contact</a>
                    </nav>

                    <a href="/cv.pdf" className="cyber-cv-button" download>
                        Download CV
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 3v12m-5-5 5 5 5-5M5 19h14" />
                        </svg>
                    </a>

                </header>

                {/* Hero content */}
                <section className="cyber-hero-content">

                    {/* Left introduction */}
                    <div className="cyber-intro">

                        <div className="cyber-role-badge">
                            <span />
                            Aspiring SOC Analyst
                        </div>

                        <h1>
                            Cybersecurity Student
                            <br />
                            &amp; <span>Security Enthusiast</span>
                        </h1>

                        <p className="cyber-intro-description">
                            Focused on Threat Detection, Incident Investigation
                            <br className="desktop-break" />
                            and Building a Safer Digital World.
                        </p>

                        <div className="cyber-socials">
                            {socialLinks.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target={item.label === "Email" ? undefined : "_blank"}
                                    rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                                    aria-label={item.label}
                                    title={item.label}
                                >
                                    {item.icon}
                                </a>
                            ))}
                        </div>

                    </div>

                    {/* Center profile placeholder */}
                    <div className="cyber-portrait-area">

                        <div className="cyber-hud-ring cyber-hud-ring-one" />
                        <div className="cyber-hud-ring cyber-hud-ring-two" />
                        <div className="cyber-hud-ring cyber-hud-ring-three" />

                        <div className="cyber-portrait-placeholder">

                            <div className="cyber-placeholder-content">
                                <svg viewBox="0 0 80 80" fill="none">
                                    <circle cx="40" cy="27" r="15" stroke="currentColor" strokeWidth="2" />
                                    <path d="M13 70c2-17 12-25 27-25s25 8 27 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>

                                <span>YOUR PHOTO</span>
                                <small>PROFILE IMAGE PLACEHOLDER</small>
                            </div>

                        </div>

                    </div>

                    {/* Right terminal */}
                    <div className="cyber-terminal">

                        <div className="cyber-terminal-header">

                            <div className="cyber-terminal-dots">
                                <span />
                                <span />
                                <span />
                            </div>

                            <span className="cyber-terminal-close">×</span>

                        </div>

                        <div className="cyber-terminal-body">

                            <p>
                                <span>/home/king$</span> whoami
                            </p>

                            <p className="terminal-output">King</p>

                            <p>
                                <span>/home/king$</span> cat mission.txt
                            </p>

                            <br />

                            <p className="terminal-highlight">
                                &gt; Learn. Analyze. Defend.
                            </p>

                            <p className="terminal-highlight">
                                &gt; Become a SOC Analyst.
                            </p>

                            <br />

                            <p className="terminal-prompt">
                                &gt; <span className="terminal-cursor" />
                            </p>

                        </div>

                    </div>

                </section>

                <div className="cyber-hero-bottom">
                    <span />
                    <span />
                    <span />
                </div>

            </div>
        </main>
    );
}
