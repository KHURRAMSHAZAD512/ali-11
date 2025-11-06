"use client";

import React, { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("✅ Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Contact Us 📩
        </h1>

        <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
          <ContactInfo
            icon={<Mail className="text-blue-600" />}
            title="Email"
            detail="support@medlinkglobal.com"
          />
          <ContactInfo
            icon={<Phone className="text-green-600" />}
            title="Phone"
            detail="+92 455150512"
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
      </div>
    </div>
  );
};

export default ContactPage;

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
