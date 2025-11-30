import React from "react";

export default function Footer(){
  return (
    <footer className="bg-white dark:bg-[#071428] border-t border-gray-100 dark:border-gray-800 mt-12">
      <div className="container mx-auto px-4 py-8 text-gray-600 dark:text-gray-300">
        <div className="flex flex-col md:flex-row justify-between">
          <div>
            <div className="font-semibold text-gray-900 dark:text-white">AMBICA TOURISM LLC</div>
            <div className="text-sm mt-1">Trusted visa & study consultants</div>
          </div>
          <div className="mt-4 md:mt-0 text-sm">© {new Date().getFullYear()} AMBICA TOURISM LLC — All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
