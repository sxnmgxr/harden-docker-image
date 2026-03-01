import React from "react";

const New = () => {
  return (
    <div className="font-sans bg-white">
      {/* Header Section */}
      <div className="py-6 px-8 bg-white">
        <h1 className="text-3xl font-semibold text-black mb-2">
          Nepal, Bhutan, Tibet Tour Package
        </h1>

        <div className="flex flex-col items-start gap-4 text-sm text-gray-700">
          <span className="flex items-center gap-1 text-[#68a145] text-2xl">
            <span className="text-[#9ac68a] text-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
              >
                <g fill="none">
                  <path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"></path>
                  <path
                    fill="currentColor"
                    d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2m0 4a1 1 0 0 0-1 1v5a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V7a1 1 0 0 0-1-1"
                  ></path>
                </g>
              </svg>
            </span>
            20 Days, Private Tour
          </span>

          <span className="text-yellow-500 text-lg gap-5">
            ★★★★★<span className="text-gray-700">-Excellent</span>
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row items-start md:gap-10">
          {/* Right Image */}
          <div className="w-full md:w-1/2 order-2 md:order-2 mt-6 md:mt-0">
            <img
              decoding="async"
              src="https://everestnepaltours.com/wp-content/uploads/2024/11/Relaxing-at-Meghauli-Sedai-Resort-Chitwan.jpg"
              alt="Relaxing at Meghauli Sedai Resort, Chitwan"
              className="w-full h-72 md:h-[360px] object-cover rounded-lg shadow-md"
            />
          </div>

          {/* Left Text */}
          <div className="w-full md:w-1/2 order-1 md:order-1">
            <p className="mb-4 text-gray-700 leading-relaxed">
              A 20-day Nepal Bhutan Tibet Tour Package is a great opportunity
              for visitors to experience the fun-filled adventure of a lifetime
              in these fabulous destinations. UNESCO Heritage Sites excursion in
              Kathmandu, Sunrise view at Sarangkot in Pokhara, and Jungle Safari
              in Chitwan connect visitors culturally and naturally.
            </p>

            <p className="mb-4 text-gray-700 leading-relaxed">
              Fly to Bhutan, renowned as ‘The Last Shangri-La’, and tour around
              amazing attractions in Paro, Thimphu, and Punakha. Explore ancient
              Dzongs & Fortresses, sacred Lhakhang & temples. A hike to the
              popular Tiger’s Nest Monastery delights you with beautiful scenic
              landscapes and amazing valley views.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Fly to Lhasa (Tibet), and explore UNESCO Heritage sites and
              Buddhist monasteries in Lhasa and Shigatse-Gyantse. Cultural
              immersion in Tibet helps you understand the lifestyle and heritage
              of Tibetans.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default New;
