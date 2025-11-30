import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="md:flex md:items-center md:justify-between">
          <div className="md:w-2/3">
            <h1 className="text-3xl md:text-4xl font-extrabold">
              Visa & Study Abroad Assistance — Fast & Trusted
            </h1>
            <p className="mt-3 text-sm md:text-base max-w-xl">
              Get personalized guidance for study, work, tourist & PR visas.
              Document checks, application filing and embassy follow-ups.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-4 py-2 rounded-md font-semibold"
              >
                Get Free Consultation
              </Link>
              <a
                href="#services"
                className="px-4 py-2 border border-white/30 rounded-md"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="mt-6 md:mt-0 md:w-1/3">
            <div className="bg-white/10 p-4 rounded-lg">
              <div className="text-sm">Popular</div>
              <div className="mt-2 text-white font-semibold">
                Study Visas • Work Visas • Tourist Visas
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
