"use client";

import { useEffect, useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import DoctorCard from "@/components/DoctorCard";
import { doctorsData } from "@/lib/doctorsData";

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cityFilter, setCityFilter] = useState("All");
  const [userCity, setUserCity] = useState<string | null>(null);

  const cities = ["All", ...new Set(doctorsData.map((d) => d.location))];

  // 🌍 Detect User Location (Browser-based)
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Use OpenStreetMap Reverse Geocoding API
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();
          const cityName =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.state;

          setUserCity(cityName);
          setCityFilter(cityName || "All");
        } catch (err) {
          console.error("Location fetch error:", err);
        }
      });
    }
  }, []);

  // 🩺 Filter Doctors
  const filteredDoctors = doctorsData.filter((doctor) => {
    const matchName = doctor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCity =
      cityFilter === "All" ||
      doctor.location.toLowerCase().includes(cityFilter.toLowerCase());
    return matchName && matchCity;
  });

  return (
    <div className="p-8 text-center">
      <SectionTitle title="🩺 Find a Doctor Near You" />

      {/* 🌍 Location Info */}
      <div className="mt-2 text-gray-600">
        {userCity ? (
          <p>
            📍 Detected Location: <span className="font-semibold">{userCity}</span>
          </p>
        ) : (
          <p>Detecting your location...</p>
        )}
      </div>

      {/* 🔹 Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
        <input
          type="text"
          placeholder="Search doctor by name..."
          className="border p-3 rounded-xl w-full md:w-1/3 focus:ring-2 focus:ring-blue-400 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="border p-3 rounded-xl w-full md:w-1/4 focus:ring-2 focus:ring-blue-400 outline-none"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
        >
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>
      </div>

      {/* 🔹 Doctor Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => <DoctorCard key={doc.id} {...doc} />)
        ) : (
          <p className="text-gray-500 col-span-full text-lg mt-4">
            No doctors found 😕
          </p>
        )}
      </div>
    </div>
  );
}
