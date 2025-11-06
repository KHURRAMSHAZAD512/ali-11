"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        <h1 className="font-bold text-xl">MedLink Global</h1>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          <Menu />
        </button>

        <div
          className={`${
            open ? "block" : "hidden"
          } md:flex md:space-x-6 space-y-4 md:space-y-0 mt-3 md:mt-0`}
        >
          <Link href="/">Home</Link>
          <Link href="/analytics">Analytics</Link>
          <Link href="/hospitals">Hospitals</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
