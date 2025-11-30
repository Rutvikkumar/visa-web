// src/components/HeroCartoon.jsx
import React from "react";

export default function HeroCartoon() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-[#091428] dark:to-[#0c1a33] text-white dark:text-gray-100">
      {/* Clouds (decorative) */}
      <div className="cloud cloud-1" aria-hidden="true"></div>
      <div className="cloud cloud-2" aria-hidden="true"></div>
      <div className="cloud cloud-3" aria-hidden="true"></div>

      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-snug md:leading-tight">
              Fly Toward{" "}
              <span className="text-yellow-300 dark:text-yellow-400">
                Your Future
              </span>{" "}
              AMBICA TOURISM LLC
            </h1>

            <p className="mt-4 text-sm sm:text-base md:text-lg text-white/90 dark:text-gray-300 max-w-xl">
              visa assistance for Study, Work, Tourist & PR visas. Fast support,
              clean UI, serious results.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:gap-3 gap-3">
              <a
                href="/contact"
                className="inline-block w-full sm:w-auto text-center bg-yellow-300 dark:bg-yellow-400 text-blue-900 px-5 py-3 rounded-xl font-bold shadow-lg hover:scale-[1.03] transition transform"
              >
                Get Free Consultation
              </a>

              <a
                href="#services"
                className="inline-block w-full sm:w-auto text-center bg-white/20 dark:bg-white/10 backdrop-blur-md border border-white/30 px-5 py-3 rounded-xl font-semibold hover:bg-white/30 dark:hover:bg-white/20 transition"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 items-center text-sm text-white/90 dark:text-gray-300">
              <div className="flex items-center gap-2">
                ✅ <span>Trusted Advisors</span>
              </div>
              <div className="hidden sm:block">•</div>
              <div className="flex items-center gap-2">
                📞 <span>+91 99999 99999</span>
              </div>
            </div>
          </div>

          {/* Right animation */}
          <div className="relative order-1 lg:order-2 w-full h-64 sm:h-72 md:h-80 lg:h-96">
            {/* Glow map blob (scales responsively) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="cartoon-map w-[85%] h-[85%] md:w-[95%] md:h-[95%]"></div>
            </div>

            {/* Responsive SVG path (keeps inside bounds) */}
            <svg
              viewBox="0 0 500 300"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden
            >
              <path
                id="curvePath"
                d="M20 260 C 180 200, 280 150, 470 80"
                fill="none"
                stroke="rgba(255,255,255,0.95)"
                strokeWidth="4"
                strokeDasharray="14 10"
                strokeLinecap="round"
                opacity="0.9"
              />
            </svg>

            {/* cartoon airplane - responsive wrapper */}
            <div className="cartoon-plane-wrapper" aria-hidden>
              <div className="cartoon-plane">✈️</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
