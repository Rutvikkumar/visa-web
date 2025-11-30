// src/pages/Contact.jsx
import React, { useState } from "react";
import { FiPhone, FiMail, FiMessageCircle } from "react-icons/fi";

import ContactCard from "@/components/ContactCard";

const initial = { name: "", email: "", phone: "", service: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // basic validation
    if (!form.name || !form.email || !form.message) return alert("Please fill required fields");
    console.log("Contact form:", form);
    setForm(initial);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <div className="container mx-auto px-4">
      {/* header */}
      <div className="rounded-lg overflow-hidden mb-8">
        <div className="bg-gradient-to-r text-blue-600 dark:text-blue-300 text-white p-8">
          <h1 className="text-3xl font-bold">Contact Us</h1>
          <p className="mt-2 text-sm">Get in touch with our expert team for personalized assistance</p>
        </div>
      </div>

      {/* top contact cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <ContactCard icon={<FiPhone />} title="Phone">
          <div>Call us for immediate assistance</div>
          <div className="mt-1 font-medium text-blue-600">+91 99999 99999</div>
        </ContactCard>

        <ContactCard icon={<FiMail />} title="Email">
          <div>Send your queries anytime</div>
          <div className="mt-1 font-medium text-blue-600">info@visaagent.com</div>
        </ContactCard>

        <ContactCard icon={<FiMessageCircle />} title="WhatsApp">
          <div>Chat with us on WhatsApp</div>
          <div className="mt-1 font-medium text-blue-600">+91 99999 99999</div>
        </ContactCard>
      </div>

      {/* main grid: form (left) and side panels (right) */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Form */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-[#071428] rounded-xl p-6 shadow border border-gray-100 dark:border-gray-800">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Send Us a Message</h2>
            <p className="text-sm text-gray-500 dark:text-gray-300 mt-1 mb-4">Full service support for all visa categories.</p>

            {sent && <div className="mb-4 p-3 rounded bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200">Thank you — we will contact you soon.</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-gray-700 dark:text-gray-200">Full Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 bg-white dark:bg-[#081225] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-500"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-200">Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 bg-white dark:bg-[#081225] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-500"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-200">Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 bg-white dark:bg-[#081225] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-500"
                    placeholder="+91 99999 99999"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-700 dark:text-gray-200">Service Required *</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 bg-white dark:bg-[#081225] text-gray-900 dark:text-gray-100"
                >
                  <option value="">Select a service</option>
                  <option value="study">Study Visa</option>
                  <option value="work">Work Visa</option>
                  <option value="tourist">Tourist Visa</option>
                  <option value="pr">PR / Settlement</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-700 dark:text-gray-200">Your Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  className="mt-1 w-full rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 bg-white dark:bg-[#081225] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-500"
                  placeholder="Tell us about your case..."
                  required
                />
              </div>

              <div className="flex items-center gap-3">
                <button className="btn-primary" type="submit">Send Message</button>
                <div className="text-sm text-gray-500 dark:text-gray-300">Or call us: <span className="font-medium text-blue-600 dark:text-blue-300">+91 99999 99999</span></div>
              </div>
            </form>
          </div>
        </div>

        {/* Right: Side panels */}
        <div className="space-y-6">
          {/* Office address */}
          <div className="bg-white dark:bg-[#071428] rounded-xl p-4 shadow border border-gray-100 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Office Address</h3>
            <div className="text-sm text-gray-500 dark:text-gray-300 mt-2">
              VisaAgent Consultancy<br />
              123 Business Avenue, Suite 100<br />
              Mumbai, Maharashtra<br />
              India
            </div>
          </div>

          {/* Office hours */}
          <div className="bg-white dark:bg-[#071428] rounded-xl p-4 shadow border border-gray-100 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Office Hours</h3>
            <div className="text-sm text-gray-500 dark:text-gray-300 mt-2">
              Mon - Fri: 09:00 AM - 06:00 PM<br />
              Saturday: 10:00 AM - 04:00 PM<br />
              Sunday: Closed
            </div>
          </div>

          {/* Map */}
          <div className="bg-white dark:bg-[#071428] rounded-xl p-2 shadow border border-gray-100 dark:border-gray-800">
            <div className="text-sm font-medium mb-2 text-gray-900 dark:text-gray-100">Find Us on Map</div>
            <div className="w-full h-40 rounded overflow-hidden">
              {/* Replace src with your Google Maps embed link */}
              <iframe
                title="office-map"
                src="https://maps.google.com/maps?q=mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
