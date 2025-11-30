import React from "react";
import { visas } from "@/data/visaData";
import VisaCard from "@/components/VisaCard";

export default function VisaTypes() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Visa Types</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visas.map((v) => (
          <VisaCard key={v.id} visa={v} />
        ))}
      </div>
    </div>
  );
}
