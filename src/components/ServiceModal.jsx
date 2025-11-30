// src/components/ServiceModal.jsx
import React, { useEffect } from "react";

export default function ServiceModal({ open, service, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative max-w-2xl w-full bg-white dark:bg-[#071428] rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 p-6 z-10">
        <header className="flex items-start justify-between gap-4">
          <h2 id="modal-title" className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {service.title}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            aria-label="Close details"
          >
            ✕
          </button>
        </header>

        <div className="mt-4 text-gray-700 dark:text-gray-300">
          <p>{service.details}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button onClick={onClose} className="mr-3 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
            Close
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onClose();
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="btn-primary"
          >
            Contact us
          </a>
        </div>
      </div>
    </div>
  );
}
