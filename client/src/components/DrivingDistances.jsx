import React from "react";

const trainRoutes = [
  "Chengdu – Lhasa: 3070KM – 36 hours",
  "Xining – Lhasa: 1956KM – 22 hours",
  "Chongqing – Lhasa: 3030KM – 36 hours",
  "Lanzhou – Lhasa: 2188KM – 24 hours",
  "Xian – Lhasa: 2864KM – 33 hours",
  "Beijing – Lhasa: 3757KM – 40 hours",
];

const drivingDistances = [
  "Lhasa (3650m) to Yamdrok Lake (4441m) = 114KM",
  "Lhasa to Shigatse (3845m) via Karo La Pass (5045m) = 350KM",
  "Shigatse to Rongbuk/EBC (5000m) via Gyatchu La pass (5,220m) = 320KM",
  "Rongbuk to Gyirung (2700m) via Lalung La Pass (5,124m) and Tong La Pass (5,120m) = 350KM",
  "Gyirung (Kyirong or Kerung) to Rasuwa Gadhi (1983m)(Tibet-Nepal Border) = 24KM",
  "Rasuwa Gadhi to Kathmandu (1330m) = 152KM (approx. 6 hours)",
  "Kathmandu to Nagarkot (2175m) = 27KM (1 hour drive)",
  "Kathmandu to Pokhara (820m) = 200KM (approx. 6 hours by drive or 30 minutes by flight)",
  "Pokhara to Chitwan (415m) = 140KM (approx. 4 hours by drive or 20 minutes by flight)",
  "Chitwan to Kathmandu = 160KM (approx. 5 hours by drive or 25 minutes by flight)",
];

const DrivingDistances = () => {
  return (
    <section className="font-sans bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Train & Driving Routes & Distances
        </h1>

        {/* Train Routes Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-[#20c997]">
            Train Routes to Lhasa (Tibet) from mainland China
          </h2>
          <ul className="mt-4 space-y-2 text-gray-700">
            {trainRoutes.map((route, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-3 text-gray-600 font-semibold">►</span>
                <span>{route}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Driving Distances Section */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-[#20c997]">
            Driving distance between major cities with elevation:
          </h2>
          <ul className="mt-4 space-y-2 text-gray-700">
            {drivingDistances.map((distance, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-3 text-gray-600 font-semibold">►</span>
                <span>{distance}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DrivingDistances;
