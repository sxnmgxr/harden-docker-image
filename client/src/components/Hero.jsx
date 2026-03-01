"use client";

import React, { useState, useEffect, useRef } from "react";
import config, { BASE_URL } from "@/config/Config";
import axios from "axios";

const Hero = () => {
  const [images, setImages] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const fetchHeroImages = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/settings/get`);
        console.log(response.data);

        const heroSetting = response.data?.data?.find(
          (setting) => setting.name === "hero"
        );

        if (heroSetting?.settings?.images) {
          setImages(heroSetting.settings.images);
        }
      } catch (error) {
        console.error("Error fetching hero images:", error);
      }
    };
    fetchHeroImages();
  }, []);

  // Auto slide every 3 seconds
  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  // Swipe handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }
    if (touchEndX.current - touchStartX.current > 50) {
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }
  };

  return (
    <div
      className="
  font-sans
  relative
  w-full
  h-[55vh] sm:h-[60vh] md:h-[40vh] lg:h-screen

  max-h-[700px]
  overflow-hidden
  px-4 sm:px-6 md:px-8  
"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      {images.map((image, index) => (
        <div
          key={image.id}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={image.url}
            alt={image.alt}
            className="w-full h-full object-cover"
          />

          {/* Place name overlay - top-left with line break after comma */}
          {/* {image.alt && (
            <div className="absolute top-10 left-24 text-white text-5xl md:text-7xl font-bold bg-opacity-40 px-5 py-3 rounded max-w-xl">
              {image.alt.split(" ").map((part, i) => (
                <div key={i}>{part.trim()}</div>
              ))}
            </div>
          )} */}
        </div>
      ))}

      {/* Vertical circle indicators on right side */}
      <div className="absolute right-2 sm:right-4 md:right-5 top-1/2 transform -translate-y-1/2 flex flex-col gap-2 sm:gap-3 z-10">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full cursor-pointer transition-all duration-300 ${
              currentIndex === idx ? "bg-white scale-125" : "bg-gray-400"
            }`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;

// "use client";

// import React, { useState, useEffect, useRef } from "react";

// // SVG Icons for vehicles - in a real app, these might be separate components
// const CarIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-6 w-6 mr-2"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       strokeWidth={2}
//       d="M9 19V6h6v13M9 6l6 3-6 3"
//     />
//   </svg>
// );
// const VanIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-6 w-6 mr-2"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       strokeWidth={2}
//       d="M20 9v10a2 2 0 01-2 2H6a2 2 0 01-2-2V9m16-5H4a2 2 0 00-2 2v14a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2z"
//     />
//   </svg>
// );
// const JeepIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-6 w-6 mr-2"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       strokeWidth={2}
//       d="M4 4v5h16V4M4 15h16v5H4v-5z"
//     />
//   </svg>
// );
// const MinibusIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-6 w-6 mr-2"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       strokeWidth={2}
//       d="M19 14l-7 7m0 0l-7-7m7 7V3"
//     />
//   </svg>
// );
// const BusIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="h-6 w-6 mr-2"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//   >
//     <path
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       strokeWidth={2}
//       d="M13 10V3L4 14h7v7l9-11h-7z"
//     />
//   </svg>
// );

// const mockImages = [
//   { id: 1, src: "/bhutan.jpg", alt: "Punakha, Bhutan" },
//   { id: 2, src: "/lhasa.jpg", alt: "Lhasa, tibet" },
//   { id: 3, src: "/pokhara.jpg", alt: "Pokhara, Nepal" },
// ];

// const Hero = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const touchStartX = useRef(0);
//   const touchEndX = useRef(0);

//   // Auto slide every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) =>
//         prevIndex === mockImages.length - 1 ? 0 : prevIndex + 1
//       );
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   // Swipe handlers
//   const handleTouchStart = (e) => {
//     touchStartX.current = e.changedTouches[0].screenX;
//   };

//   const handleTouchEnd = (e) => {
//     touchEndX.current = e.changedTouches[0].screenX;
//     handleSwipe();
//   };

//   const handleSwipe = () => {
//     if (touchStartX.current - touchEndX.current > 50) {
//       setCurrentIndex((prev) =>
//         prev === mockImages.length - 1 ? 0 : prev + 1
//       );
//     }
//     if (touchEndX.current - touchStartX.current > 50) {
//       setCurrentIndex((prev) =>
//         prev === 0 ? mockImages.length - 1 : prev - 1
//       );
//     }
//   };

//   return (
//     <div
//       className="relative w-full h-screen overflow-hidden"
//       onTouchStart={handleTouchStart}
//       onTouchEnd={handleTouchEnd}
//     >
//       {/* Slides */}
//       {mockImages.map((image, index) => (
//         <div
//           key={image.id}
//           className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
//             index === currentIndex ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <img
//             src={image.src}
//             alt={image.alt}
//             className="w-full h-full object-cover"
//           />

//           {/* Place name overlay - top-left with line break after comma */}
//           <div className="absolute top-10 left-24 text-white text-5xl md:text-7xl font-bold bg-opacity-40 px-5 py-3 rounded max-w-xl">
//             {image.alt.split(" ").map((part, i) => (
//               <div key={i}>{part.trim()}</div>
//             ))}
//           </div>
//         </div>
//       ))}

//       {/* Vertical circle indicators on right side */}
//       <div className="absolute right-5 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
//         {mockImages.map((_, idx) => (
//           <span
//             key={idx}
//             className={`w-4 h-4 rounded-full cursor-pointer transition-all duration-300 ${
//               currentIndex === idx ? "bg-white scale-125" : "bg-gray-400"
//             }`}
//             onClick={() => setCurrentIndex(idx)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// const VehicleBooking = () => {
//   const [bookingData, setBookingData] = useState({
//     vehicleType: "Cars",
//     pickupLocation: "",
//     destination: "",
//     pickupDate: "",
//     pickupTime: "",
//   });

//   const vehicleTypes = [
//     { name: "Cars", icon: <CarIcon /> },
//     { name: "Van/Hiace", icon: <VanIcon /> },
//     { name: "Scorpio/Jeep", icon: <JeepIcon /> },
//     { name: "Minibus/Coaster", icon: <MinibusIcon /> },
//     { name: "Sutlej Bus", icon: <BusIcon /> },
//   ];

//   const locations = ["Kathmandu", "Pokhara", "Lumbini", "Chitwan"];

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setBookingData({ ...bookingData, [name]: value });
//   };

//   const handleVehicleTypeChange = (vehicle) => {
//     setBookingData({ ...bookingData, vehicleType: vehicle });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle booking submission logic here
//     console.log("Booking Data:", bookingData);
//   };

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-lg">
//       <div className="flex mb-4">
//         {vehicleTypes.map((vehicle) => (
//           <button
//             key={vehicle.name}
//             className={`flex items-center px-4 py-2 mr-2 rounded-md ${
//               bookingData.vehicleType === vehicle.name
//                 ? "bg-blue-500 text-white"
//                 : "bg-gray-200"
//             }`}
//             onClick={() => handleVehicleTypeChange(vehicle.name)}
//           >
//             {vehicle.icon}
//             {vehicle.name}
//           </button>
//         ))}
//       </div>
//       <form onSubmit={handleSubmit}>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Pick-up
//             </label>
//             <select
//               name="Location"
//               value={bookingData.pickupLocation}
//               onChange={handleInputChange}
//               className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
//             >
//               <option value="">Select pickup location</option>
//               {locations.map((location) => (
//                 <option key={location} value={location}>
//                   {location}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Destination
//             </label>
//             <select
//               name="destination"
//               value={bookingData.destination}
//               onChange={handleInputChange}
//               className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
//             >
//               <option value="">Select destination</option>
//               {locations.map((location) => (
//                 <option key={location} value={location}>
//                   {location}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Pick-up date
//             </label>
//             <div className="flex">
//               <input
//                 type="date"
//                 name="pickupDate"
//                 value={bookingData.pickupDate}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-[50%] pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-l-md"
//               />
//               <input
//                 type="time"
//                 name="pickupTime"
//                 value={bookingData.pickupTime}
//                 onChange={handleInputChange}
//                 className="mt-1 block w-1/2 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-r-md"
//               />
//             </div>
//           </div>
//           <div className="self-end">
//             <button
//               type="submit"
//               className="w-full bg-blue-500 text-white py-2 px-4 rounded-md"
//             >
//               Search
//             </button>
//           </div>
//         </div>
//         <div className="mt-4">
//           <button
//             type="button"
//             className="bg-gray-200 text-gray-700 py-2 px-4 rounded-md"
//           >
//             Add another destination
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default function App() {
//   return (
//     <div className="relative h-screen">
//       <Hero />
//       <div className="absolute top-[1.2rem] left-[500px] w-full max-w-3xl">
//         <VehicleBooking />
//       </div>
//     </div>
//   );
// }
