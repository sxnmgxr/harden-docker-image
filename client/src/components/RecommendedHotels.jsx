import React from "react";

// Data for the hotels, making the JSX cleaner and easier to manage
const hotelData = {
  lhasa: [
    { name: "St. Regis Lhasa", details: "5-star international luxury hotels" },
    {
      name: "Shangri La Hotel Lhasa",
      details: "5-star international luxury hotels",
    },
    { name: "XinDing Hotel", details: "4-star hotel locally" },
    { name: "Dekang Hotel", details: "4-star hotel locally" },
    { name: "Kyichu Hotel / Yak Hotel", details: "3-star hotel locally" },
  ],
  shigatse: [
    { name: "Qomo Langzong Hotel", details: "4 to 5-star hotel" },
    { name: "Hilton Shigatse", details: "5-star hotel" },
    { name: "Gesar Hotel", details: "3 to 4-star hotel locally" },
  ],
  gyirung: [
    { name: "Gyirong Qomo Langzong Hotel", details: "3 to 4-star locally" },
  ],
};

// A reusable component for rendering each list of hotels
const HotelList = ({ hotels }) => (
  <ul className="mt-4 space-y-2 text-gray-700">
    {hotels.map((hotel, index) => (
      <li key={index} className="flex items-start">
        <span className="mr-3 text-gray-600 font-semibold">►</span>
        <span>
          <span className="text-[#20c997]">{hotel.name}</span> – {hotel.details}
        </span>
      </li>
    ))}
  </ul>
);

const RecommendedHotels = () => {
  return (
    <section className="font-sans bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-2xl font-semibold text-[#20c997]">
          Recommended Hotels in Lhasa, Shigatse, Rongbuk (EBC) and Qyirung
        </h1>

        {/* Lhasa Hotels */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-800">Lhasa:</h2>
          <HotelList hotels={hotelData.lhasa} />
        </div>

        {/* Shigatse Hotels */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-800">Shigatse:</h2>
          <HotelList hotels={hotelData.shigatse} />
        </div>

        {/* Gyirung Hotels */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-800">Gyirung:</h2>
          <HotelList hotels={hotelData.gyirung} />
        </div>

        {/* Rongbuk/EBC Information */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-gray-800">Rongbuk/EBC:</h2>
          <p className="text-base text-gray-600 mt-4 leading-relaxed">
            Accommodation in Rongbuk/EBC is limited. Since Rongbuk is a remote
            area, expect the accommodation to be very basic. However, after the
            renovation, Rongbuk Hotel now offers well-heated rooms with attached
            toilet and stunning views of Mount Everest right from the windows.
            Travelers may not get hot water facilities (Shower) and due to high
            altitude, the internet connectivity and phone network are also not
            strong. During the peak season, nomad tents are the means of
            accommodation. It has dorm beds, and a shared bathroom mostly
            outside. Travelers must be prepared for cold temperatures, high
            altitudes, and limited amenities.
          </p>
          <p className="text-base text-gray-600 mt-4 leading-relaxed">
            Alternatively, you will have the option to stay in Tashi Zom or
            Shegar, which are located about 1-2 hours from Rongbuk, instead of
            staying at Rongbuk/Base Camp. In that case, you can visit Rongbuk
            either on the day of arrival or the following day before continuing
            your journey to the next town.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RecommendedHotels;
