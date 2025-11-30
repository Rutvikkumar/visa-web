import React from "react";
import { Link } from "react-router-dom";

export default function VisaCard({ visa }) {
  return (
    <div className="bg-white dark:bg-[#0d1b2f] border border-gray-200 dark:border-gray-700 p-5 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {visa.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mt-2">{visa.short}</p>

      <ul className="mt-3 text-sm text-gray-700 dark:text-gray-300 space-y-1">
        {visa.countries.map((c, i) => (
          <li key={i}>• {c}</li>
        ))}
      </ul>

      <div className="mt-4 flex justify-between items-center">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {visa.processingTime}
        </span>
        <Link
          to={`/visa/${visa.slug}`}
          className="text-blue-600 dark:text-blue-300 font-medium"
        >
          Learn more →
        </Link>
      </div>
    </div>
  );
}
