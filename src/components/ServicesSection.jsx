// src/components/ServicesSection.jsx
import React, { useState } from "react";
import { services } from "@/data/servicesData";
import ServiceCard from "./ServiceCard";
import ServiceModal from "./ServiceModal";

export default function ServicesSection() {
  const [openService, setOpenService] = useState(null);

  return (
    <section id="services" className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Our Services</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} onOpen={(svc) => setOpenService(svc)} />
        ))}
      </div>

      <ServiceModal open={!!openService} service={openService} onClose={() => setOpenService(null)} />
    </section>
  );
}
