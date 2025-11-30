// src/components/ServiceCard.jsx
import React from "react";

export default function ServiceCard({ service, onOpen }) {
  const Icon = service.icon;
  return (
    <article
      className="bg-white dark:bg-[#071428] border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
      role="article"
      aria-labelledby={`svc-${service.id}-title`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-50 dark:bg-white/5 flex items-center justify-center text-blue-600">
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <h3 id={`svc-${service.id}-title`} className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {service.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{service.short}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={() => onOpen(service)}
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
          aria-label={`Read more about ${service.title}`}
        >
          Read more
        </button>

        <a
          href="#contact"
          onClick={(e) => {
            // smooth scroll to contact section (same helper used in Navbar)
            e.preventDefault();
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="btn-primary text-xs px-3 py-2"
        >
          Get help
        </a>
      </div>
    </article>
  );
}
