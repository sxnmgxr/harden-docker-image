import React from "react";

const Vacationreasons = () => {
  const reasons = [
    "Each destination is unique here with fantastic experiences awaiting you.",
    "Both Nepal and Bhutan have some of the liveliest and most welcoming people to chat and share stories.",
    "Adventure opportunities with many side trips available in all these countries.",
    "The abundance of UNESCO World Heritage sites accessible through brief drives.",
    "Unique and delicious local cuisine with twists from both Tibetan and Indian cuisine for you to try.",
    "Scenic views never leave you at times offering some of the most beautiful sunrise/sunset views of your life.",
    "A peek into Nepalese and Bhutanese art of living where happiness is worth more than money and possessions.",
    "Perfect fit for both luxury and budget travelers with different ways to enjoy your vacation.",
    "Safe for traveling: Both Nepal and Bhutan are some of the safest places to travel for solo or family vacations.",
    "A perfect blend of nature and culture. Visiting these nations you will have an exquisite experience of both in a single visit.",
    "For art and photography lovers, there are few places more promising than these with magnificent monuments, unique architecture, centuries-old sculptures and paintings to enjoy, and more.",
    "The views of the marvelous Himalayas to highlight your visit.",
    "A close encounter with rare and majestic wildlife and birds if you aim for different safaris here.",
    "A spiritual break from your everyday hassle into the peaceful and serene destinations of Nepal and Bhutan.",
    "Festivals celebrated with the communities here give you a different look at humanity and love.",
    "Positive vibe in the atmosphere as two of the most tourist-friendly nations await you.",
    "The journey to reach the destination is always full of life, adventure, and some fantastic moments to cherish.",
  ];

  return (
    <div className="w-full bg-linear-to-b from-white to-gray-50 py-8 sm:py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-green-700 mb-6 sm:mb-8 lg:mb-10 leading-tight">
          Why do you love these Nations for a Vacation?
        </h2>
        <ul className="space-y-3 sm:space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {reasons.map((reason, index) => (
            <li key={index} className="flex items-start gap-3 sm:gap-4">
              <span className="text-green-600 font-bold shrink-0 text-sm sm:text-base mt-0.5">
                ▸
              </span>
              <span className="text-gray-700 text-sm sm:text-base lg:text-lg flex-1 leading-relaxed">
                {reason}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Vacationreasons;
