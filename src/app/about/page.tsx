"use client";

import React, { useState } from "react";
import { Mail, Phone, Globe, HeartHandshake, Send } from "lucide-react";

const AboutContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("✅ Thank you for reaching out!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      {/* About Section */}
      <section className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          About MedLink Global 🌍
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
          <strong>MedLink Global</strong> is a worldwide healthcare network that
          connects doctors, hospitals, and patients for better medical
          accessibility and faster care. Our mission is to empower communities
          with reliable and affordable healthcare — anytime, anywhere.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          <InfoCard
            icon={<Globe className="text-blue-600 w-8 h-8" />}
            title="Global Reach"
            desc="Available in 30+ countries with expanding partnerships."
          />
          <InfoCard
            icon={<HeartHandshake className="text-red-500 w-8 h-8" />}
            title="Trusted Partners"
            desc="Collaboration with leading hospitals and health experts."
          />
          <InfoCard
            icon={<Phone className="text-green-600 w-8 h-8" />}
            title="24/7 Support"
            desc="Our healthcare support team is available round-the-clock."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Contact Us 📬
        </h2>

        <div className="flex flex-col md:flex-row gap-8 justify-between mb-8">
          <ContactInfo
            icon={<Mail className="text-blue-600" />}
            title="Email"
            detail="support@medlinkglobal.com"
          />
          <ContactInfo
            icon={<Phone className="text-green-600" />}
            title="Phone"
            detail="+92 300 1234567"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <textarea
            placeholder="Your Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-2 h-32 focus:ring-2 focus:ring-blue-400 outline-none resize-none"
          ></textarea>

          <button
            type="submit"
            className="flex items-center justify-center w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            <Send className="mr-2" size={18} />
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
};

export default AboutContactPage;

// 🔹 Reusable Components
function InfoCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-white shadow-md p-6 rounded-2xl flex flex-col items-center text-center hover:shadow-lg transition">
      {icon}
      <h3 className="font-semibold text-lg mt-3">{title}</h3>
      <p className="text-gray-600 text-sm mt-2">{desc}</p>
    </div>
  );
}

function ContactInfo({
  icon,
  title,
  detail,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex flex-col items-center bg-gray-100 rounded-xl p-4 w-full">
      <div className="mb-2">{icon}</div>
      <h2 className="font-semibold text-gray-800">{title}</h2>
      <p className="text-gray-600 text-sm">{detail}</p>
    </div>
  );
}
