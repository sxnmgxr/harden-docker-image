import React from "react";
import Image from "next/image";

const Bhutann = () => {
  return (
    <div className="font-sans text-base sm:text-lg lg:text-xl flex items-center justify-center mx-auto container">
      <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12">
          {/* Text Section */}
          <div className="w-full lg:flex-1">
            <p className="text-green-600 font-bold text-sm sm:text-base lg:text-lg">
              Combined multi-countries
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold my-3 sm:my-4 lg:my-5 leading-tight">
              Nepal and Bhutan Tour
            </h1>
            <p className="text-sm sm:text-base lg:text-xl font-semibold mb-3 sm:mb-4 leading-relaxed">
              Exclusive tour: Nepal & Bhutan combined packages | Flexibility in
              duration | Accommodation for personalized experience.
            </p>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-gray-700">
              The Nepal Bhutan Tour is a delightful travel package that combines
              two highly fulfilling destinations in Asia, making it a perfect
              choice for enthusiasts of culture and nature worldwide. Over a
              week, you will immerse yourself in the unparalleled heritage,
              diversity, history, and tradition of these regions, which are
              unlike any other in the world. Each day of this tour is a
              delightful experience, and you’ll be welcomed with open arms. By
              venturing away from modernization and towards nature, Bhutan and
              Nepal provide a refreshing escape from the daily grind. Travelers
              can gain a better understanding of these Himalayan kingdoms by
              visiting major cities and settlements.
            </p>
          </div>

          {/* Image Section */}
          <div className="w-full lg:flex-1 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-full">
              <Image
                src="/new.jpeg"
                alt="Three people on a hill overlooking a village and rice paddies in Bhutan"
                width={600}
                height={400}
                className="rounded-lg w-full h-auto object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bhutann;
