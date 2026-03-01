import React from "react";
import {
  FaMedal,
  FaUsers,
  FaHandHoldingUsd,
  FaGlobe,
  FaUserTie,
  FaCalendarAlt,
} from "react-icons/fa";

// Mock data for the features. This makes the code cleaner and easier to update.
const features = [
  {
    icon: <FaMedal className="w-8 h-8" />,
    text: "High-Standard Services",
  },
  {
    icon: <FaGlobe className="w-8 h-8" />,
    text: "Private & Tailor Made Trip",
  },
  {
    icon: <FaUsers className="w-8 h-8" />,
    text: "Local Leaders",
  },
  {
    icon: <FaUserTie className="w-8 h-8" />,
    text: "Experienced Cultural Guide",
  },
  {
    icon: <FaHandHoldingUsd className="w-8 h-8" />,
    text: "Competitive & Reasonable Price",
  },
  {
    icon: <FaCalendarAlt className="w-8 h-8" />,
    text: "Flexible Date & Accommodation",
  },
];

const Choice = () => {
  return (
    // Main section with the green background and padding
    <section className="bg-[#198754] text-white font-sans">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Side: Title */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-thin leading-tight sm:leading-snug">
              What
              <br />
              makes us
              <br />
              your
              <br />
              preferred
              <br />
              choice?
            </h2>
          </div>

          {/* Right Side: Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 sm:gap-4 rounded-lg border border-white/40 p-4 sm:p-5 transition-colors hover:bg-white/10"
              >
                <div className="text-white/90 shrink-0">{feature.icon}</div>
                <p className="text-sm sm:text-base font-light leading-snug">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choice;
