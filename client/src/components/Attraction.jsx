import React from "react";

const Attraction = () => {
  return (
    <section className="font-sans bg-white py-12 md:py-5">
      <div className="container mx-auto px-4   max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold  text-[#20c997]">
          Major Attractions of Multi-countries Tours
        </h1>
        <p className="text-base text-gray-600 mt-6 leading-relaxed">
          Nepal is known for its stunning mountain landscapes, including Mount
          Everest, the highest peak in the world. Travelers can take a scenic
          flight around the mountain, do short hikes, sightsee around World
          Heritage Sites, do jungle Safari, and enjoy the sunrise views from the
          destinations like Nagarkot, and Sarangkot.
        </p>
        <p className="text-base text-gray-600 mt-4 leading-relaxed">
          Tibet is an Autonomous Region of China that lies in a plateau region
          in Asia. This Himalayan kingdom has its unique culture, religion, and
          history. Lhasa is the capital city of Tibet and has many important
          Tibetan Buddhist sites. Some major attractions of Tibet are Potala
          Palace, Jokhang Temple, and Sera Monastery. Travelers can also visit
          Northern EBC (Everest Base Camp), explore a large turquoise lake
          Yamdrok Lake, and visit sacred monasteries.
        </p>

        <h2 className="text-2xl md:text-3xl font-bold text-[#20c997] mt-10">
          Major Attractions:
        </h2>
        <p className="text-base text-gray-600 mt-4 leading-relaxed">
          Nepal and Tibet offer a variety of attractions for visitors to
          experience. Here are a few of the major attractions in each country:
        </p>

        {/* Nepal Attractions */}
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-800">Nepal:</h3>
          <ul className="mt-3 space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>
                UNESCO World Heritage sites sightseeing such as Pashupatinath
                Temple, Swoyambhunath (Monkey Temple), Boudhanath Stupa, and 3
                Durbar Squares
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>Stunning Sunrise views from Nagarkot or Sarangkot</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>
                Adventure outdoor sports such as white water rafting,
                paragliding, bungee jumping, and boating
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>
                Wildlife Jungle Safari, Lake-side visit and boating there
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>
                Everest Mountain Flight or Everest Helicopter Tour and get
                close-up views of Everest and the surrounding mountains
              </span>
            </li>
          </ul>
        </div>

        {/* Tibet Attractions */}
        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-800">Tibet:</h3>
          <ul className="mt-3 space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>UNESCO World Heritage-listed Potala Palace</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>Tibetan Buddhist’s most sacred Jokhang Temple</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>
                Dadong Village, an authentic Tibetan village, famous for its hot
                springs, old Tibetan monastery, and traditional folklore.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>
                Overland Tour at Northern EBC (Everest Base Camp from Tibet
                side)
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>Holy Turquoise Blue Water Lake Yamdrok</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#20c997] font-bold mr-2">&gt;</span>
              <span>
                Sacred Monasteries such as Tashilhunpo Monastery, Sera
                Monastery, Rongbuk Monastery, Drepung Monastery
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Attraction;
