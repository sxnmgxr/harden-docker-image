import Image from "next/image";
import React from "react";

const tourImage = {
  src: "/NamobudhaTour.jpg",
  alt: "A white stupa on a hilltop in Nepal with mountains in the background",
  width: 800,
  height: 600,
};

const MultiCountries = () => {
  return (
    <section className="font-sans bg-white py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
          {/* Text Content Column */}
          <div className="md:w-1/2 text-left">
            <h2 className="text-xl font-semibold text-[#20c997]">
              Combined multi-countries
            </h2>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              Nepal and Tibet Tour
            </h1>
            <p className="text-base text-gray-600 mt-6 leading-relaxed">
              A tour of Nepal and Tibet would combine visits to two distinct and
              culturally rich countries in the Himalayas. A combined tour would
              cover the highlights of both countries, including Kathmandu &
              Lhasa City sightseeing, Mountain flight & Potala Palace, and a
              combination of scenic drive and flight. Nepal Tibet Tour offers
              natural beauty in its original form.
            </p>
            <p className="text-base text-gray-600 mt-4 leading-relaxed">
              Travelers can witness the diversity in culture, traditions, and
              festivals, visit the cultural heritages listed in UNESCO World
              Heritage Sites, and Jungle Safari for natural lovers. The true
              beauty of both of these countries is in the countless small, but
              meaningful experiences and cultural interactions that travelers
              can have throughout the trip. Traveling to most major cities and
              settlements here in these both nations, travelers can understand
              these beautiful nations better.
            </p>
          </div>

          {/* Image Column */}
          <div className="md:w-1/2">
            <Image
              src={tourImage.src}
              alt={tourImage.alt}
              width={tourImage.width}
              height={tourImage.height}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MultiCountries;
