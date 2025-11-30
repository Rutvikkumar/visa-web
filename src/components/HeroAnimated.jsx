// src/components/HeroAnimated.jsx
import React from "react";

export default function HeroAnimated() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              Global visa assistance —{" "}
              <span className="text-yellow-200">fast, trusted</span> &
              personalised
            </h1>
            <p className="mt-4 text-sm md:text-base max-w-xl text-white/90">
              Document checks • Application filing • Embassy follow-ups. Get a
              free consultation and step-by-step guidance for study, work,
              tourist and PR visas.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/contact"
                className="inline-block bg-white text-blue-700 px-5 py-3 rounded-md font-semibold shadow"
              >
                Get free consultation
              </a>
              <a
                href="#services"
                className="inline-block border border-white/30 text-white px-4 py-3 rounded-md"
              >
                Explore services
              </a>
            </div>

            <div className="mt-6 flex gap-4 items-center text-sm text-white/90">
              <div>✅ Trusted advisors</div>
              <div>•</div>
              <div>📞 +91 99999 99999</div>
            </div>
          </div>

          {/* Right: animated map + airplane */}
          <div className="relative w-full h-64 md:h-80 lg:h-96">
            {/* decorative globe/map SVG */}
            <svg
              viewBox="0 0 1000 600"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden
            >
              {/* subtle cloud / gradient background shapes */}
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0" stopColor="rgba(255,255,255,0.06)" />
                  <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
                </linearGradient>
                <linearGradient id="dashGrad" x1="0" x2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0.6" />
                </linearGradient>
              </defs>

              {/* stylized "map" (abstract continents) */}
              <g
                transform="translate(40,40) scale(0.9)"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1.5"
              >
                <path d="M120 320c60-90 160-120 240-90 40 15 120 10 190-30 40-25 120-40 180-20" />
                <path d="M50 220c40-30 120-60 200-40 60 15 110 10 160-20 50-32 120-38 170-10" />
                <path d="M90 380c60-40 130-40 200-10 80 34 170 28 240-8" />
              </g>

              {/* dashed flight path (a curved path) */}
              <path
                id="flightPath"
                d="M80 420 C 220 340, 420 320, 580 240 C 700 180, 860 160, 920 120"
                fill="none"
                stroke="url(#dashGrad)"
                strokeWidth="2"
                strokeDasharray="8 8"
                strokeLinecap="round"
                className="opacity-80"
              />

              {/* little dot trail using another path (faint) */}
              <path
                d="M80 420 C 220 340, 420 320, 580 240 C 700 180, 860 160, 920 120"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="18"
                strokeLinecap="round"
                className="blur-sm"
              />

              {/* airplane: we will absolutely position a small airplane svg above the path and animate it via CSS */}
            </svg>

            {/* airplane element (absolutely positioned inside container) */}
            <div className="absolute inset-0 pointer-events-none">
              {/* airplane icon (SVG) */}
              <div className="airplane origin-center" aria-hidden>
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" fill="white" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* soft overlay shapes for depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-10 left-0 w-80 h-80 rounded-full bg-white/6 blur-3xl transform -translate-x-1/3"></div>
        <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-white/4 blur-2xl transform translate-x-1/4"></div>
      </div>
    </section>
  );
}
