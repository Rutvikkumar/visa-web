import React from "react";

export default function TopBar() {
  return (
    <div className="bg-white dark:bg-[#061324] text-sm border-b border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <div className="text-gray-700 dark:text-gray-300">
          GlobalVisa — Study & Travel Consultancy
        </div>
        <div className="text-gray-600 dark:text-gray-400 flex items-center gap-4">
          <span>📞 +91 99999 99999</span>
          <span>✉️ info@globalvisa.com</span>
        </div>
      </div>
    </div>
  );
}
