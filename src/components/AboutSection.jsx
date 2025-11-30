import React, { useEffect, useRef } from "react";

/**
 * AboutSection.jsx
 * Drop into Home.jsx: <AboutSection />
 * Replace team images in /public/team1.jpg etc or use real URLs.
 */

const stats = [
  { id: "s1", label: "Visas Approved", value: 1250 },
  { id: "s2", label: "Happy Clients", value: 980 },
  { id: "s3", label: "Countries Served", value: 18 },
];

const team = [
  { id: "t1", name: "Mitesh Solanki", role: "Founder & Director", img: "/images/profile-img.png" },
  { id: "t2", name: "Aisha Patel", role: "Senior Visa Advisor", img: "/images/profile-img.png" },
  { id: "t3", name: "Aram Hakobyan", role: "Local Liaison (Yerevan)", img: "/images/profile-img.png" },
];

export default function AboutSection() {
  const refs = useRef({});

  // simple counter animation on scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = Number(el.dataset.target) || 0;
            const duration = 1000;
            const start = performance.now();
            const run = (t) => {
              const progress = Math.min((t - start) / duration, 1);
              el.innerText = Math.floor(progress * target).toLocaleString();
              if (progress < 1) requestAnimationFrame(run);
              else el.innerText = target.toLocaleString();
            };
            requestAnimationFrame(run);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    Object.values(refs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-12 bg-white dark:bg-[#071428] text-gray-900 dark:text-gray-100">
      <div className="container mx-auto px-4">
        {/* header */}
        <div className="grid gap-6 md:grid-cols-2 items-center mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
              About <span className="text-blue-600 dark:text-blue-300">AMBICA TOURISM LLC</span>
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-xl">
              Founded by <strong>Mitesh Solanki</strong>, we are a trusted study & travel consultancy helping clients with visas, flight bookings,
              airport pickup and job placement. Our local presence in Armenia (Yerevan) helps clients with in-country support.
            </p>

            <div className="mt-6 flex gap-3 flex-wrap">
              <a href="#contact" className="btn-primary">Get Consultation</a>
              <a href="#services" className="btn-outline">Our Services</a>
            </div>
          </div>

          {/* image / brand card */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-sm bg-gradient-to-br from-blue-50 to-white/60 dark:from-transparent dark:bg-[#071428] rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                  {/* replace with real logo or svg */}
                  <img src="/public/logo.jpg" alt="Ambica Tourism logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="text-lg font-semibold">AMBICA TOURISM LLC</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Mitesh Solanki — Founder</div>
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-700 dark:text-gray-300">
                <p><strong>Location:</strong> Armenia (Yerevan city)</p>
                <p className="mt-2"><strong>Contact:</strong> <a href="tel:+919898282988" className="text-blue-600">+91 98982 82988</a></p>
              </div>
            </div>
          </div>
        </div>

        {/* stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.id} className="bg-white dark:bg-[#071428] border border-gray-100 dark:border-gray-800 rounded-xl p-6 text-center shadow">
              <div
                className="text-3xl font-extrabold text-blue-600 dark:text-blue-300"
                data-target={s.value}
                ref={(el) => (refs.current[s.id] = el)}
              >
                0
              </div>
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">{s.label}</div>
            </div>
          ))}
        </div>

        {/* why choose us */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">Why choose AMBICA TOURISM?</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-5 bg-white dark:bg-[#071428] rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="text-xl font-semibold text-blue-600 dark:text-blue-300">Local Support</div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">On-the-ground assistance in Yerevan for pickups and follow-ups.</p>
            </div>
            <div className="p-5 bg-white dark:bg-[#071428] rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="text-xl font-semibold text-blue-600 dark:text-blue-300">Transparent Fees</div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Clear pricing and no hidden charges — you get step by step guidance.</p>
            </div>
            <div className="p-5 bg-white dark:bg-[#071428] rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="text-xl font-semibold text-blue-600 dark:text-blue-300">Fast Processing</div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Optimized checklists & filing so your application is complete and timely.</p>
            </div>
          </div>
        </div>

        {/* timeline / process */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">How we work</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-white dark:bg-[#071428] border border-gray-100 dark:border-gray-800 text-center">
              <div className="text-2xl font-bold text-blue-600">1</div>
              <div className="mt-2 font-medium">Consultation</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">Share your plan & docs</div>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#071428] border border-gray-100 dark:border-gray-800 text-center">
              <div className="text-2xl font-bold text-blue-600">2</div>
              <div className="mt-2 font-medium">Document Prep</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">We check & prepare forms</div>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#071428] border border-gray-100 dark:border-gray-800 text-center">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="mt-2 font-medium">File Application</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">We submit and track</div>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#071428] border border-gray-100 dark:border-gray-800 text-center">
              <div className="text-2xl font-bold text-blue-600">4</div>
              <div className="mt-2 font-medium">Follow-up</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">Embassy & post-approval help</div>
            </div>
          </div>
        </div>

        {/* team */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-4">Meet the Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.id} className="bg-white dark:bg-[#071428] rounded-xl p-4 border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-white/5 flex items-center justify-center">
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-gray-100">{t.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{t.role}</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                  {/* short bio placeholder */}
                  Experienced advisor with local knowledge and trusted client support. Replace with real bio.
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {/* <div className="rounded-xl p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-lg font-bold">Ready to start?</div>
              <div className="text-sm mt-1">Book a free consultation with our advisor — quick 15-minute call to check your case.</div>
            </div>
            <div>
              <a href="#contact" className="btn-primary">Book Free Consultation</a>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
