"use client";
import { MapPin } from "lucide-react";

export default function HospitalMap() {
  return (
    <div className="p-4 bg-gray-50 border rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-3 text-blue-700 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-blue-500" /> Nearby Hospitals
      </h2>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.742116568523!2d67.03266157479053!3d24.80329454872371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e52d6f1731b%3A0x2d79e67f95e0e3c!2sAga%20Khan%20University%20Hospital!5e0!3m2!1sen!2s!4v1698483123123!5m2!1sen!2s"
        width="100%"
        height="400"
        className="rounded-lg"
        loading="lazy"
      ></iframe>
    </div>
  );
}
