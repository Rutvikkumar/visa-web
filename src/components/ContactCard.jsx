// src/components/ContactCard.jsx
import React from "react";

export default function ContactCard({ icon, title, children }) {
  return (
    <div className="bg-white dark:bg-[#071428] rounded-xl shadow p-4 flex gap-3 items-start border border-gray-100 dark:border-gray-800">
      <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-white/5 flex items-center justify-center text-blue-600">
        {icon}
      </div>
      <div className="text-sm">
        <div className="font-medium text-gray-800 dark:text-gray-100">
          {title}
        </div>
        <div className="text-gray-500 dark:text-gray-300 mt-1">{children}</div>
      </div>
    </div>
  );
}
