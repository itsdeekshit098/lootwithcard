"use client"; // Only needed if you're using App Router in Next.js

import React, { useState } from "react";
import { Button } from "./button"; // Adjust import based on your folder structure
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <div className="text-xl font-bold text-blue-700">
          <a href="#">LootWithCard</a>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="" className="text-gray-700 hover:text-blue-700">Home</a>
          <a href="#about" className="text-gray-700 hover:text-blue-700">About</a>
          <a href="../contact" className="text-gray-700 hover:text-blue-700">Contact</a>
          <Button>
            Login
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <a href="#" className="block text-gray-700 hover:text-blue-700">Home</a>
          <a href="#offers" className="block text-gray-700 hover:text-blue-700">Offers</a>
          <a href="#apply" className="block text-gray-700 hover:text-blue-700">Apply Now</a>
          <a href="#about" className="block text-gray-700 hover:text-blue-700">About</a>
          <a href="#contact" className="block text-gray-700 hover:text-blue-700">Contact</a>
          <Button className="w-full bg-[#42b0d5] hover:bg-[#3299ba] text-white">
            Get Help Choosing
          </Button>
        </div>
      )}
    </nav>
  );
}
