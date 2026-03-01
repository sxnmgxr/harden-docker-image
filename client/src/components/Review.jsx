import React from "react";
import Image from "next/image";
import { BsChatQuote } from "react-icons/bs";
import { FaStar } from "react-icons/fa";

// --- Mock Data ---
// In a real application, you would fetch this data from a database or a CMS.
const reviewData = {
  reviewer: {
    name: "Paul Wang",
    location: "Texas, USA",
    travelDate: "September 27, 2025",
    imageUrl: "/review.jpg", // Using an Imgur link for the example
  },
  rating: 5,
  title: "Exceptional Customized Tour Across Chengdu, Tibet, Nepal, and Bhutan",
  content: [
    `I recently worked with Everest Vacation to plan a solo trip across multiple countries, and it was an outstanding experience. Netra (the owner) and his team designed a customized itinerary around my schedule in September and October, covering everything I wanted to see.`,
    `They flawlessly coordinated flights, hotels, guides, and transportation for my journey through Chengdu (China); Lhasa, Shigatse, and Mt. Everest Base Camp (Tibet); Kathmandu (Nepal); and Thimphu and Paro (Bhutan)—including all necessary permits and travel arrangements.`,
    `I was able to cross several bucket-list experiences off my list, such as visiting the Potala Palace, seeing Mount Everest, and hiking up to Tiger’s Nest Monastery.`,
    `Throughout the trip, Netra regularly checked in to ensure everything was going smoothly. The communication and attention to detail were exceptional.`,
    `While a tailor-made solo trip isn’t inexpensive, Everest Vacation’s pricing was more competitive than other operators I compared, and the quality of service was never compromised.`,
    `I definitely plan to return to Southeast Asia in the future—and I’ll be reaching out to Netra and his team again to organize my next adventure.`,
  ],
};

// --- Star Rating Component ---
// A small helper component to generate the stars dynamically.
const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(rating)].map((_, index) => (
        <FaStar key={index} className="text-yellow-500" />
      ))}
    </div>
  );
};

// --- Main Review Component ---
const Review = () => {
  const { reviewer, rating, title, content } = reviewData;

  return (
    <section className="font-sans bg-[#e9ecef] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h2 className="flex items-center gap-2 sm:gap-3 text-xl sm:text-2xl lg:text-3xl font-semibold text-[#3c9f87]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={20}
              height={20}
              className="sm:w-6 sm:h-6"
              viewBox="0 0 16 16"
            >
              <path
                fill="currentColor"
                d="M14 14.2c0-.6 2-1.8 2-3.1c0-1.5-1.4-2.7-3.1-3.2c.7-.8 1.1-1.7 1.1-2.8C14 2.3 11.1 0 7.4 0C3.9 0 0 2.1 0 5.1c0 2.1 1.6 3.6 2.3 4.2c-.1 1.2-.6 1.7-.6 1.7L.5 12H2c1.6 0 2.9-.5 3.7-1.1v.2c0 2 2.2 3.6 5 3.6h.6c.4.5 1.7 1.4 3.4 1.4c.1-.1-.7-.5-.7-1.9M7.4 1C10.5 1 13 2.9 13 5.1s-2.6 4.1-5.8 4.1H6.1l-.1.2c-.3.4-1.5 1.2-3.1 1.5c.1-.4.1-1 .1-1.8v-.3C2 8 .9 6.6.9 5.2C.9 3 4.1 1 7.4 1"
              ></path>
            </svg>
            Recent Review
          </h2>
        </div>

        {/* Review Card Layout */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:gap-12 md:grid-cols-3">
          {/* Left Column: Image and Reviewer Info */}
          <div className="md:col-span-1">
            <div className="relative mb-4 sm:mb-6 aspect-3/4 w-full overflow-hidden rounded-lg shadow-md">
              <Image
                src="/review.jpg"
                alt={`Photo of ${reviewer.name}`}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 33vw"
                quality={90}
              />
            </div>
            <div className="text-center">
              <p className="font-bold text-sm sm:text-base lg:text-lg text-gray-800">
                {reviewer.name}
              </p>
              <p className="text-xs sm:text-sm lg:text-base text-gray-600">
                {reviewer.location}
              </p>
              <p className="text-xs sm:text-sm text-gray-400 mt-2 lg:mt-3">
                Travel time: {reviewer.travelDate}
              </p>
            </div>
          </div>

          {/* Right Column: Review Details */}
          <div className="md:col-span-2">
            <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-semibold text-gray-800 leading-tight mb-3 sm:mb-4 lg:mb-5">
              {title}
            </h3>
            <div className="my-3 sm:my-4 lg:my-5">
              <StarRating rating={rating} />
            </div>
            <div className="space-y-3 sm:space-y-4 lg:space-y-5 text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed lg:leading-loose">
              {content.map((paragraph, index) => (
                <p key={index} className="wrap-break-words">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Review;
