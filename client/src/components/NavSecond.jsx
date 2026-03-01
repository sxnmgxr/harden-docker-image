import Link from "next/link";
import React from "react";

const NavSecond = () => {
  return (
    <div className="w-full bg-white py-4">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Left Side: Navigation Links */}
        <div className="flex items-center gap-8">
          <a
            href="#overview"
            className="text-[#3ba883] text-lg font-medium hover:text-emerald-700 transition"
          >
            Overview
          </a>
          <a
            className="text-[#3ba883] text-lg font-medium hover:text-emerald-700 transition"
            href="#itinerary"
          >
            Detailed Itinerary
          </a>
        </div>

        {/* Right Side: Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Darker Green Button */}
          <a
            href="#booking-form"
            className="bg-[#3ba883] text-white px-6 py-2 rounded-md font-medium hover:bg-[#2e8a6b] transition"
          >
            Ask to Expert
          </a>

          {/* Light Green Button */}
          <Link
            className="bg-[#9dd08d] text-white px-6 py-2 rounded-md font-medium hover:opacity-90 transition"
            href={"/booking"}
          >
            Customize/Book
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NavSecond;
