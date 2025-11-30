// import React from "react";
// import Hero from "@/components/Hero";
// import InfoCard from "@/components/InfoCard";
// import VisaCard from "@/components/VisaCard"; // you can reuse previous VisaCard
// import TopBar from "@/components/TopBar";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import HeroCartoon from "@/components/HeroCartoon";
// import HeroAnimated from "@/components/HeroAnimated";
// import { FiPhone, FiMail, FiMessageCircle } from "react-icons/fi";
// import { visas } from "@/data/visaData";

// export default function Home(){
//   return (
//     <div>
//       <HeroCartoon />

//       <div className="container mx-auto px-4 py-8">
//         <div className="grid md:grid-cols-3 gap-4 mb-8">
//           <InfoCard icon={<FiPhone />} title="Phone" lines={["Call us for help", "+91 99999 99999"]}/>
//           <InfoCard icon={<FiMail />} title="Email" lines={["info@globalvisa.com","support@globalvisa.com"]}/>
//           <InfoCard icon={<FiMessageCircle />} title="WhatsApp" lines={["Chat with us", "+91 99999 99999"]}/>
//         </div>

//         <section id="services" className="mb-10">
//           <h2 className="text-2xl font-bold mb-4">Our Services</h2>
//           <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
//             {visas.map(v => <VisaCard key={v.id} visa={v} />)}
//           </div>
//         </section>

//         {/* Testimonials placeholder */}
//         <div className="bg-white dark:bg-[#071428] rounded-lg p-6 shadow mb-10">
//           <h3 className="font-semibold">Testimonials</h3>
//           <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Happy clients will appear here (testimonial slider can be added).</p>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect } from "react";
import TopBar from "@/components/TopBar";
import HeroCartoon from "@/components/HeroCartoon";
import VisaCard from "@/components/VisaCard";
import Contact from "@/pages/Contact"; // your Contact page/component
import Footer from "@/components/Footer";
import { visas } from "@/data/visaData";
import ContactCard from "@/components/ContactCard"; // small info card
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";


export default function Home() {
  // if user opens URL with hash, scroll to that section on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div>
      <div id="home">
        <HeroCartoon />
      </div>

      {/* Info row */}
      <section id="services" className="container mx-auto px-4 py-10">
        <ServicesSection />
      </section>

      {/* About section */}
      <section id="about" className="bg-white dark:bg-[#071428]">
        <AboutSection/>
      </section>

      {/* Contact - kept inside Home but it's the same Contact component */}
      <section id="contact">
        <Contact />
      </section>

      {/* Footer is rendered by App so optional here; we keep double-safety */}
    </div>
  );
}
