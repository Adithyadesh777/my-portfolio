
"use client";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative z-10 flex min-h-screen flex-col bg-[#030806]/90 px-6 text-white sm:px-10 lg:px-20"
        >
            {/* Navigation */}
            <nav className="mx-auto flex w-full max-w-7xl items-center justify-between border-b border-green-500/20 py-6">

                <a
                    href="#home"
                    className="font-mono text-xl font-bold tracking-wider text-green-400"
                >
                    AD<span className="text-white">.DEV</span>
                    <span className="ml-1 text-green-500">_</span>
                </a>

                <div className="hidden items-center gap-8 font-mono text-xs tracking-wider text-gray-400 md:flex">
                    <a href="#home" className="transition hover:text-green-400">
                        HOME
                    </a>
                    <a href="#about" className="transition hover:text-green-400">
                        ABOUT
                    </a>
                    <a href="#skills" className="transition hover:text-green-400">
                        SKILLS
                    </a>
                    <a href="#projects" className="transition hover:text-green-400">
                        PROJECTS
                    </a>
                    <a href="#contact" className="transition hover:text-green-400">
                        CONTACT
                    </a>
                </div>

                <a
                    href="mailto:your-email@example.com"
                    className="border border-green-500/50 px-4 py-2 font-mono text-xs text-green-400 transition hover:bg-green-500 hover:text-black"
                >
                    LET'S CONNECT
                </a>

            </nav>

            {/* Hero content */}
            <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 py-16 lg:grid-cols-2 lg:gap-20">

                {/* Left content */}
                <div className="order-2 lg:order-1">

                    {/* Availability / status */}
                    <div className="mb-8 inline-flex items-center gap-3 border border-green-500/30 bg-green-500/5 px-4 py-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-[0_0_10px_#00ff66]" />

                        <span className="font-mono text-[10px] tracking-[0.18em] text-green-400 sm:text-xs">
                            CYBERSECURITY JOURNEY // ACTIVE
                        </span>
                    </div>

                    <p className="mb-4 font-mono text-sm tracking-widest text-green-400">
                        HELLO, I'M
                    </p>

                    <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                        Adithya
                        <span className="block text-green-400">
                            Deshanjaya.
                        </span>
                    </h1>

                    <h2 className="mt-6 font-mono text-sm leading-relaxed text-gray-300 sm:text-base">
                        Cybersecurity Student
                        <span className="mx-2 text-green-500">|</span>
                        Aspiring SOC Analyst
                    </h2>

                    <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                        An Information Systems undergraduate passionate about
                        cybersecurity, security monitoring and threat detection.
                        I'm building practical skills through hands-on labs,
                        security projects and continuous learning.
                    </p>

                    {/* Action buttons */}
                    <div className="mt-9 flex flex-wrap gap-4">

                        <a
                            href="#projects"
                            className="border border-green-400 bg-green-500 px-6 py-3 font-mono text-xs font-bold tracking-wider text-black transition hover:bg-green-300"
                        >
                            EXPLORE MY WORK
                            <span className="ml-3">→</span>
                        </a>

                        <a
                            href="#contact"
                            className="border border-white/20 px-6 py-3 font-mono text-xs font-bold tracking-wider text-white transition hover:border-green-400 hover:text-green-400"
                        >
                            CONTACT ME
                        </a>

                    </div>

                    {/* Social links - update URLs later */}
                    <div className="mt-12 flex items-center gap-6 border-t border-white/10 pt-6">

                        <span className="font-mono text-[10px] tracking-widest text-gray-500">
                            FIND ME ON
                        </span>

                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-gray-400 transition hover:text-green-400"
                        >
                            GITHUB ↗
                        </a>

                        <a
                            href="https://linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-gray-400 transition hover:text-green-400"
                        >
                            LINKEDIN ↗
                        </a>

                    </div>
                </div>

                {/* Right profile visual */}
                <div className="order-1 flex justify-center lg:order-2 lg:justify-end">

                    <div className="relative w-full max-w-[390px]">

                        {/* Decorative glow */}
                        <div className="absolute inset-10 rounded-full bg-green-500/10 blur-[90px]" />

                        {/* Photo frame */}
                        <div className="relative aspect-[4/5] overflow-hidden border border-green-500/40 bg-[#07130d]">

                            {/* Frame corners */}
                            <div className="absolute left-0 top-0 z-20 h-8 w-8 border-l-2 border-t-2 border-green-400" />
                            <div className="absolute right-0 top-0 z-20 h-8 w-8 border-r-2 border-t-2 border-green-400" />
                            <div className="absolute bottom-0 left-0 z-20 h-8 w-8 border-b-2 border-l-2 border-green-400" />
                            <div className="absolute bottom-0 right-0 z-20 h-8 w-8 border-b-2 border-r-2 border-green-400" />

                            {/* Temporary photo placeholder */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center">

                                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-green-400/50 bg-green-500/10 shadow-[0_0_40px_rgba(0,255,100,0.12)] sm:h-40 sm:w-40">

                                    <span className="font-mono text-5xl font-bold text-green-400 sm:text-6xl">
                                        AD
                                    </span>

                                </div>

                                <p className="mt-7 font-mono text-xs tracking-[0.25em] text-green-400/80">
                                    PROFILE IMAGE
                                </p>

                                <p className="mt-2 font-mono text-[9px] tracking-widest text-gray-500">
                                    PERSONAL IDENTITY // VERIFIED
                                </p>

                            </div>

                            {/* Bottom image information */}
                            <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between border-t border-green-500/30 pt-4">

                                <span className="font-mono text-[9px] text-green-400/70">
                                    USER_PROFILE_001
                                </span>

                                <span className="font-mono text-[9px] text-green-400">
                                    ONLINE
                                </span>

                            </div>

                        </div>

                        {/* Floating technical label */}
                        <div className="absolute -bottom-5 -left-5 border border-green-500/40 bg-[#061009] px-4 py-3 shadow-xl sm:-left-10">

                            <p className="font-mono text-[9px] tracking-widest text-gray-500">
                                CURRENT FOCUS
                            </p>

                            <p className="mt-1 font-mono text-xs text-green-400">
                                SOC & BLUE TEAM
                            </p>

                        </div>

                        <div className="absolute -right-3 top-8 border border-green-500/30 bg-[#061009] px-3 py-2 sm:-right-6">

                            <span className="font-mono text-[9px] tracking-wider text-green-400">
                                [ SYSTEM_ACTIVE ]
                            </span>

                        </div>

                    </div>
                </div>

            </div>

            {/* Bottom scroll indicator */}
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/10 py-5">

                <span className="font-mono text-[9px] tracking-widest text-gray-600">
                    © 2026 ADITHYA DESHANJAYA
                </span>

                <span className="font-mono text-[9px] tracking-widest text-green-500/70">
                    SCROLL TO EXPLORE ↓
                </span>

            </div>

        </section>
    );
}
