import React from "react";

export default function InfoCard({icon, title, lines=[]}){
  return (
    <div className="bg-white dark:bg-[#071428] rounded-lg shadow p-4 border border-gray-100 dark:border-gray-800">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-md bg-blue-50 dark:bg-white/5 flex items-center justify-center text-blue-600">{icon}</div>
        <div>
          <div className="font-medium text-gray-900 dark:text-white">{title}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">{lines.map((l,i)=><div key={i}>{l}</div>)}</div>
        </div>
      </div>
    </div>
  );
}
