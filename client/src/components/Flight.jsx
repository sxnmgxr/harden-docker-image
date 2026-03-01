import Image from "next/image";
import React from "react";

// Define image metadata
const flightMapImage = {
  src: "/blockchain.png",
  alt: "Map showing flight routes to Lhasa, Tibet",
  width: 600,
  height: 400,
};

const Flight = () => {
  return (
    <section className="font-sans bg-white py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
          {/* Left Column: Flight Details */}
          <div className="md:w-1/2">
            <h1 className="text-3xl md:text-4xl font-bold text-[#20c997] leading-tight">
              Direct Flight Lhasa – Tibet flight schedule available
            </h1>
            <p className="text-base text-gray-700 mt-6 leading-relaxed">
              Great! Himalaya Airlines starts 4 flights per week (every
              Monday/Tuesday, Wednesday, Thursday & Friday) from
              Kathmandu(Nepal) to Lhasa(Tibet) and 1 flight per week from
              Pokhara(Nepal) to Lhasa(Tibet).
            </p>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>Air China: 6 daily flight from Chengdu to Lhasa</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  Air China: 08:30 4h 30 Direct PEK 13:00 LXA (Daily from
                  Beijing)
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  China Eastern: 08:20 KMG 2h 50 Direct 11:10 LXA (Daily from
                  Kunming)
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  China Eastern: 08:35 TFU 2h 10 Direct 10:45 LXA (Daily from
                  Chengdu)
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  China Southern: 8 daily flight from Chongqing to Lhasa
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  AirChina: Xian to Lhasa, Xining to Lhasa, Hongyuan to Lhasa
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  4 flights per week from Kathmandu (Nepal) to Lhasa (Tibet) or
                  vice-versa
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  1 flight per week from Pokhara (Nepal) to Lhasa (Tibet) or
                  vice-versa
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-gray-500">►</span>
                <span>
                  For direct flight: Only one international destination is
                  Kathmandu (Nepal) + Pokhara (Nepal) for Lhasa (Tibet) flight.
                </span>
              </li>
            </ul>
          </div>

          {/* Right Column: Image and Note */}
          <div className="md:w-1/2 mt-6 md:mt-0">
            <Image
              src={flightMapImage.src}
              alt={flightMapImage.alt}
              width={flightMapImage.width}
              height={flightMapImage.height}
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-6 border-l-4 border-[#20c997] pl-4">
              <p className="text-gray-600 leading-relaxed">
                We offer short tours for Chengdu, Beijing, Xining, and various
                mainland cities in China for those planning to reach Tibet via
                the Chinese mainland. It’s essential to bring your China visa
                from your home. We will provide you required Tibet travel permit
                to fly or take a train to Lhasa (Tibet) from any city in China
                where you land.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Flight;
