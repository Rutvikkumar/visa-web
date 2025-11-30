import React from "react";
import { useParams } from "react-router-dom";
import { visas } from "@/data/visaData";

export default function VisaDetail() {
  const { slug } = useParams();
  const visa = visas.find((v) => v.slug === slug);
  if (!visa)
    return <div className="container mx-auto px-4 py-12">Visa not found</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold">{visa.title}</h1>
        <p className="text-gray-600 mt-2">{visa.short}</p>

        <div className="mt-4">
          <h3 className="font-medium">Requirements</h3>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            {visa.requirements.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium">Processing time</h4>
            <p className="text-gray-700">{visa.processingTime}</p>
          </div>
          <div>
            <h4 className="font-medium">Fees</h4>
            <p className="text-gray-700">{visa.fees}</p>
          </div>
        </div>

        <div className="mt-6">
          <a
            href="/contact"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Contact us for help
          </a>
        </div>
      </div>
    </div>
  );
}
