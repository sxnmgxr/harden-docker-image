// "use client";

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, Link } from "next/navigation";
// import {
//   Clock,
//   MapPin,
//   CheckCircle,
//   HelpCircle,
//   ThumbsUp,
//   Calendar,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   DollarSign,
//   ChevronDown,
//   ChevronUp,
//   Hotel,
//   Utensils,
//   Mountain,
// } from "lucide-react";
// import { BASE_URL } from "@/config/Config";
// import NavSecond from "@/components/NavSecond";
// import Faqs from "@/components/Faqs";
// import Form from "@/components/Form";

// const TourDetailPage = () => {
//   const params = useParams();
//   const slugFromUrl = params.title || "";

//   const [tourData, setTourData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showStickyNav, setShowStickyNav] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [openItineraryIndex, setOpenItineraryIndex] = useState(null);

//   useEffect(() => {
//     const getSpecificPackage = async () => {
//       try {
//         // Fetch all packages and find the one matching the slug
//         const res = await axios.get(`${BASE_URL}/package-tour/`);
//         const allPackages = res.data.data;

//         // Find package by matching slug generation logic (same as in package list)
//         const found = allPackages.find((pkg) => {
//           const item = pkg.package;
//           const packageSlug = item.title
//             .toLowerCase()
//             .replace(/,/g, "")
//             .replace(/\s+/g, "-");
//           return packageSlug === slugFromUrl;
//         });

//         if (found) {
//           setTourData(found.package);
//         } else {
//           setTourData(null);
//         }
//       } catch (error) {
//         console.error("Error fetching specific package:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (slugFromUrl) {
//       getSpecificPackage();
//     }
//   }, [slugFromUrl]);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 400) {
//         setShowStickyNav(true);
//       } else {
//         setShowStickyNav(false);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.textContent = `
//       .prose img {
//         max-width: 45%;
//         height: auto;
//         float: right !important;
//         margin: 0 0 15px 20px !important;
//         display: inline !important;
//       }
//       .ql-editor img {
//         max-width: 45%;
//         height: auto;
//         float: right !important;
//         margin: 0 0 15px 20px !important;
//         display: inline !important;
//       }
//       .ql-container {
//         overflow: visible !important;
//       }
//       .prose {
//         overflow: visible !important;
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   // Function to check if FAQs should be shown for this package
//   const shouldShowFaqs = () => {
//     if (!tourData) return false;

//     // Primary option: Check if admin enabled showFaqs for this package
//     if (tourData.showFaqs === true) {
//       return true;
//     }

//     // Fallback option: Show FAQs based on specific tags (if showFaqs field is not set)
//     const tagsToShowFaqs = ["kathmandu"];
//     const hasMatchingTag = tourData.tags?.some((tag) =>
//       tagsToShowFaqs.includes(tag.toLowerCase())
//     );

//     // Fallback option 2: Show FAQs based on tour type
//     const tourTypesToShowFaqs = ["cultural", "pilgrimage", "adventure"];
//     const hasMatchingTourType = tourTypesToShowFaqs.includes(
//       tourData.tour_type?.toLowerCase()
//     );

//     // Return true if any fallback condition matches
//     return hasMatchingTag || hasMatchingTourType;
//   };

//   if (loading)
//     return (
//       <div className="h-screen flex items-center justify-center">
//         Loading...
//       </div>
//     );
//   if (!tourData)
//     return (
//       <div className="h-screen flex items-center justify-center">Not Found</div>
//     );

//   return (
//     <div className="min-h-screen bg-white font-sans text-slate-800 overflow-x-hidden">
//       <div
//         className={`fixed top-0 left-0 w-full z-50 bg-white shadow-md transition-transform duration-300 ease-in-out ${
//           showStickyNav ? "translate-y-0" : "-translate-y-full"
//         }`}
//       >
//         <NavSecond />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
//         <div className="mb-8 border-b pb-8">
//           <div className="flex flex-wrap gap-2 mb-4">
//             {tourData.tags?.map((tag, i) => (
//               <span
//                 key={i}
//                 className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase rounded-full"
//               >
//                 {tag}
//               </span>
//             ))}
//           </div>

//           <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
//             <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight wrap-break-word break-all flex-1">
//               {tourData.title}
//             </h1>

//             {tourData.cost && (
//               <div className="bg-white border-2 border-green-200 rounded-lg p-4 text-center min-w-[180px]">
//                 <p className="text-sm font-semibold text-slate-700 mb-1">
//                   Starting Price
//                 </p>
//                 <p className="text-3xl font-bold text-green-600 mb-1">
//                   US ${tourData.cost}
//                 </p>
//                 <p className="text-xs italic text-slate-500 mb-3">
//                   based on per person
//                 </p>
//                 <button
//                   className="inline-block bg-green-400 hover:bg-green-500 text-white font-semibold px-6 py-2 rounded transition-colors duration-200"
//                   onClick={() => (window.location.href = "/booking")}
//                 >
//                   Book Now
//                 </button>
//               </div>
//             )}
//           </div>

//           <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base text-slate-600">
//             <div className="flex items-center gap-2">
//               <Clock className="w-5 h-5 text-emerald-500 shrink-0" />
//               <span className="font-medium">{tourData.duration}</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
//               <span className="capitalize">{tourData.tour_type}</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <ThumbsUp className="w-5 h-5 text-amber-500 shrink-0" />
//               <span className="font-bold text-slate-900">
//                 {tourData.rating}
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="space-y-12">
//           <div>
//             <h2 className="text-2xl font-bold mb-4" id="overview">
//               Overview
//             </h2>
//             <div
//               className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed
//                wrap-break-word break-all whitespace-pre-line
//                 [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5"
//               dangerouslySetInnerHTML={{ __html: tourData.descriptions }}
//             />
//           </div>

//           {tourData.highlights?.length > 0 && (
//             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
//               <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
//                 <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />{" "}
//                 Trip Highlights
//               </h3>
//               <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 {tourData.highlights.map((highlight, index) => (
//                   <li
//                     key={index}
//                     className="flex items-start gap-2 text-slate-700"
//                   >
//                     <span className="mt-2 w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></span>
//                     <span className="wrap-break-word break-all">
//                       {highlight}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Full-width Gallery */}
//           {tourData.imageGallary &&
//             tourData.imageGallary.length > 0 &&
//             !tourData.imageGallary[0].includes("#") && (
//               <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
//                 <div className="w-full bg-[#86c167] py-12">
//                   <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
//                     <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
//                       Visual Gallery
//                     </h3>
//                   </div>
//                   <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2 md:gap-3 px-2 sm:px-4">
//                     {tourData.imageGallary
//                       .filter((img) => img !== tourData.mainImage)
//                       .map((img, i) => (
//                         <div
//                           key={i}
//                           className="relative w-full overflow-hidden rounded-lg shadow-sm aspect-square"
//                           onClick={() => setSelectedImage(img)}
//                         >
//                           <img
//                             src={img}
//                             alt={`Gallery ${i}`}
//                             className="w-full h-full object-cover hover:scale-105 transition duration-300 cursor-pointer"
//                           />
//                         </div>
//                       ))}
//                   </div>
//                 </div>
//               </div>
//             )}

//           {tourData.itinerary?.length > 0 && (
//             <div>
//               <h2
//                 className="text-2xl font-bold mb-6 flex items-center gap-2"
//                 id="itinerary"
//               >
//                 <Calendar className="w-6 h-6 text-green-600 shrink-0" />{" "}
//                 Itinerary
//               </h2>
//               <div
//                 className="ml-3 md:ml-4 space-y-6"
//                 style={{ borderLeft: "2px dotted rgb(158, 202, 131)" }}
//               >
//                 {tourData.itinerary.map((item, index) => (
//                   <div key={index} className="relative pl-6 md:pl-8">
//                     <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-600 border-4 border-white shadow-sm"></div>

//                     {/* Clickable Header */}
//                     <div
//                       className="cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
//                       onClick={() =>
//                         setOpenItineraryIndex(
//                           openItineraryIndex === index ? null : index
//                         )
//                       }
//                     >
//                       <div className="flex items-start justify-between gap-4">
//                         <div className="flex-1">
//                           <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-3">
//                             Day {item.day}: {item.title}
//                           </h4>

//                           {/* Icons Row */}
//                           <div className="flex flex-wrap items-center gap-4 text-sm">
//                             {item.accommodation && (
//                               <div className="flex items-center gap-2 text-slate-600">
//                                 <Hotel className="w-4 h-4 text-green-600 shrink-0" />
//                                 <span>{item.accommodation}</span>
//                               </div>
//                             )}
//                             {item.meal && (
//                               <div className="flex items-center gap-2 text-slate-600">
//                                 <Utensils className="w-4 h-4 text-green-600 shrink-0" />
//                                 <span>{item.meal}</span>
//                               </div>
//                             )}
//                             {item.elevation && (
//                               <div className="flex items-center gap-2 text-slate-600">
//                                 <Mountain className="w-4 h-4 text-green-600 shrink-0" />
//                                 <span>Elevation: {item.elevation}</span>
//                               </div>
//                             )}
//                           </div>
//                         </div>

//                         {/* Toggle Icon */}
//                         <div className="shrink-0 mt-1">
//                           <div
//                             className={`transition-transform duration-300 ${
//                               openItineraryIndex === index
//                                 ? "rotate-180"
//                                 : "rotate-0"
//                             }`}
//                           >
//                             <ChevronDown className="w-5 h-5 text-slate-400" />
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Collapsible Content */}
//                     <div
//                       className={`overflow-hidden transition-all duration-500 ease-in-out ${
//                         openItineraryIndex === index
//                           ? "max-h-[2000px] opacity-100"
//                           : "max-h-0 opacity-0"
//                       }`}
//                     >
//                       <div className="mt-4 pl-3 pb-2">
//                         {item.description && (
//                           <p className="text-slate-600 text-sm md:text-base mb-4 whitespace-pre-line leading-relaxed">
//                             {item.description}
//                           </p>
//                         )}
//                         {item.activities?.length > 0 && (
//                           <ul className="space-y-2">
//                             {item.activities.map((act, i) => (
//                               <li
//                                 key={i}
//                                 className="text-slate-600 text-sm md:text-base flex items-start gap-2"
//                               >
//                                 <span className="shrink-0">•</span>{" "}
//                                 <span className="wrap-break-word break-all">
//                                   {act}
//                                 </span>
//                               </li>
//                             ))}
//                           </ul>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Conditional FAQs Section */}
//           {shouldShowFaqs() && (
//             <div>
//               <Faqs />
//             </div>
//           )}

//           {/* Custom Sections */}
//           {tourData.customSections?.length > 0 && (
//             <div className="space-y-8">
//               {tourData.customSections.map((section, index) => (
//                 <div
//                   key={section.id || index}
//                   className="bg-slate-50 p-6 rounded-xl border border-slate-100"
//                 >
//                   <h3 className="text-xl font-bold text-slate-900 mb-4">
//                     {section.title}
//                   </h3>
//                   {section.type === "list" ? (
//                     <ul className="space-y-3">
//                       {section.content.map((item, i) => (
//                         <li
//                           key={i}
//                           className="flex items-start gap-3 text-slate-600"
//                         >
//                           <span className="mt-2 w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></span>
//                           <span className="wrap-break-word break-all leading-relaxed">
//                             {item}
//                           </span>
//                         </li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <p className="text-slate-600 leading-relaxed whitespace-pre-line">
//                       {section.content[0]}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="mt-16 pt-10 border-t grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//           {tourData.suitable_for?.length > 0 && (
//             <div>
//               <h3 className="text-xl font-bold text-[#2FB99E] mb-4">
//                 Is It Right for You?
//               </h3>
//               <ul className="space-y-2">
//                 {tourData.suitable_for.map((item, i) => (
//                   <li
//                     key={i}
//                     className="flex items-start gap-3 text-sm text-slate-600"
//                   >
//                     <span className="text-red-500 text-[10px] mt-[5px] shrink-0">
//                       ▶
//                     </span>
//                     <span className="leading-relaxed wrap-break-word">
//                       {item}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>

//         {/* Custom Package FAQs */}
//         {tourData.faq && tourData.faq.length > 0 && (
//           <div className="mt-16 pt-10 border-t">
//             <h2 className="text-2xl md:text-3xl font-bold text-teal-700 mb-8 text-center">
//               Frequently Asked Questions
//             </h2>
//             <div className="space-y-4 max-w-4xl mx-auto">
//               {tourData.faq.map((faqItem, index) => (
//                 <details
//                   key={index}
//                   className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
//                 >
//                   <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-gray-800 hover:bg-gray-50">
//                     <span className="text-sm sm:text-base lg:text-lg pr-4">
//                       {faqItem.question}
//                     </span>
//                     <svg
//                       className="w-5 h-5 text-teal-600 shrink-0"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M19 9l-7 7-7-7"
//                       />
//                     </svg>
//                   </summary>
//                   <div className="px-5 pb-5 text-sm sm:text-base text-gray-600 leading-relaxed">
//                     {faqItem.answer}
//                   </div>
//                 </details>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Booking Form */}
//         {tourData.showBookingForm && (
//           <div className="mt-16" id="booking-form">
//             <Form />
//           </div>
//         )}
//       </div>

//       {/* Lightbox Modal */}
//       {selectedImage &&
//         (() => {
//           const galleryImages = tourData.imageGallary.filter(
//             (img) => img !== tourData.mainImage
//           );
//           const currentIndex = galleryImages.indexOf(selectedImage);
//           const goToPrevious = () => {
//             const prevIndex =
//               currentIndex > 0 ? currentIndex - 1 : galleryImages.length - 1;
//             setSelectedImage(galleryImages[prevIndex]);
//           };
//           const goToNext = () => {
//             const nextIndex =
//               currentIndex < galleryImages.length - 1 ? currentIndex + 1 : 0;
//             setSelectedImage(galleryImages[nextIndex]);
//           };

//           return (
//             <div
//               className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
//               onClick={() => setSelectedImage(null)}
//             >
//               <div className="relative max-w-4xl max-h-full p-4 flex items-center">
//                 {/* Previous Button */}
//                 <button
//                   className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     goToPrevious();
//                   }}
//                 >
//                   <ChevronLeft className="w-8 h-8" />
//                 </button>

//                 {/* Image */}
//                 <img
//                   src={selectedImage}
//                   alt="Gallery"
//                   className="max-w-full max-h-full object-contain"
//                   onClick={(e) => e.stopPropagation()}
//                 />

//                 {/* Next Button */}
//                 <button
//                   className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     goToNext();
//                   }}
//                 >
//                   <ChevronRight className="w-8 h-8" />
//                 </button>

//                 {/* Close Button */}
//                 <button
//                   className="absolute top-2 right-2 text-white hover:text-gray-300 transition-colors"
//                   onClick={() => setSelectedImage(null)}
//                 >
//                   <X className="w-8 h-8" />
//                 </button>

//                 {/* Image Counter */}
//                 <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-white text-sm">
//                   {currentIndex + 1} / {galleryImages.length}
//                 </div>
//               </div>
//             </div>
//           );
//         })()}
//     </div>
//   );
// };

// export default TourDetailPage;

"use client";

import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import {
  Clock,
  MapPin,
  CheckCircle,
  ThumbsUp,
  Calendar,
  Hotel,
  Utensils,
  Mountain,
  ChevronDown,
} from "lucide-react";
import { BASE_URL } from "@/config/Config";
import NavSecond from "@/components/NavSecond";
import Faqs from "@/components/Faqs";
import Form from "@/components/Form";

// --- INLINE ICONS FOR LIGHTBOX (Guaranteed to work) ---
const IconSearch = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);
const IconZoomOut = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    <line x1="8" y1="11" x2="14" y2="11"></line>
  </svg>
);
const IconPlay = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polygon points="5 3 19 12 5 21 5 3"></polygon>
  </svg>
);
const IconPause = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="6" y="4" width="4" height="16"></rect>
    <rect x="14" y="4" width="4" height="16"></rect>
  </svg>
);
const IconMaximize = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
  </svg>
);
const IconMinimize = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
  </svg>
);
const IconGrid = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);
const IconX = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
const IconChevronLeft = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);
const IconChevronRight = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const TourDetailPage = () => {
  const params = useParams();
  const slugFromUrl = params.title || "";

  const [tourData, setTourData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [openItineraryIndex, setOpenItineraryIndex] = useState(null);

  // --- LIGHTBOX STATE ---
  const [selectedImageIndex, setSelectedImageIndex] = useState(null); // Stores Index, not URL
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const thumbnailRef = useRef(null);

  // --- DATA FETCHING ---
  useEffect(() => {
    const getSpecificPackage = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/package-tour/`);
        const allPackages = res.data.data;

        const found = allPackages.find((pkg) => {
          const item = pkg.package;
          const packageSlug = item.title
            .toLowerCase()
            .replace(/,/g, "")
            .replace(/\s+/g, "-");
          return packageSlug === slugFromUrl;
        });

        if (found) {
          console.log("Package found:", found.package);
          console.log("Custom sections:", found.package.customSections);
          setTourData(found.package);
        } else {
          setTourData(null);
        }
      } catch (error) {
        console.error("Error fetching specific package:", error);
      } finally {
        setLoading(false);
      }
    };

    if (slugFromUrl) {
      getSpecificPackage();
    }
  }, [slugFromUrl]);

  // --- SCROLL & STYLES ---
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyNav(true);
      } else {
        setShowStickyNav(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .prose img { max-width: 45%; height: auto; float: right !important; margin: 0 0 15px 20px !important; display: inline !important; }
      .ql-editor img { max-width: 45%; height: auto; float: right !important; margin: 0 0 15px 20px !important; display: inline !important; }
      .ql-container { overflow: visible !important; }
      .prose { overflow: visible !important; }
      .scrollbar-hide::-webkit-scrollbar { display: none; }
      .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // --- PREPARE GALLERY IMAGES ---
  // Filter out the main image or just use all images as per requirement
  const galleryImages = tourData?.imageGallary
    ? tourData.imageGallary.filter((img) => img !== tourData.mainImage)
    : [];

  // --- LIGHTBOX LOGIC ---
  const openLightbox = (index) => {
    setSelectedImageIndex(index);
    setIsPlaying(false);
    setIsZoomed(false);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
    setIsPlaying(false);
    setIsZoomed(false);
    document.body.style.overflow = "auto";
    if (document.fullscreenElement)
      document.exitFullscreen().catch((e) => console.log(e));
  };

  const goToPrevious = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev > 0 ? prev - 1 : galleryImages.length - 1
    );
  };

  const goToNext = () => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) =>
      prev < galleryImages.length - 1 ? prev + 1 : 0
    );
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch((e) => console.log(e));
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch((e) => console.log(e));
    }
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  // Slideshow Effect
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        goToNext();
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedImageIndex]); // Added selectedImageIndex dependency to keep closure fresh

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImageIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, isPlaying]);

  // Scroll Thumbnail
  useEffect(() => {
    if (selectedImageIndex !== null && thumbnailRef.current) {
      const activeThumb = thumbnailRef.current.children[selectedImageIndex];
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [selectedImageIndex]);

  // Helper for FAQs
  const shouldShowFaqs = () => {
    if (!tourData) return false;
    if (tourData.showFaqs === true) return true;
    const tagsToShowFaqs = ["kathmandu"];
    const hasMatchingTag = tourData.tags?.some((tag) =>
      tagsToShowFaqs.includes(tag.toLowerCase())
    );
    const tourTypesToShowFaqs = ["cultural", "pilgrimage", "adventure"];
    const hasMatchingTourType = tourTypesToShowFaqs.includes(
      tourData.tour_type?.toLowerCase()
    );
    return hasMatchingTag || hasMatchingTourType;
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  if (!tourData)
    return (
      <div className="h-screen flex items-center justify-center">Not Found</div>
    );

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 overflow-x-hidden">
      {/* Sticky Nav */}
      <div
        className={`fixed top-0 left-0 w-full z-40 bg-white shadow-md transition-transform duration-300 ease-in-out ${
          showStickyNav ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <NavSecond />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* Header Section */}
        <div className="mb-8 border-b pb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {tourData.tags?.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight wrap-break-word break-all flex-1">
              {tourData.title}
            </h1>

            {tourData.cost && (
              <div className="bg-white border-2 border-green-200 rounded-lg p-4 text-center min-w-45">
                <p className="text-sm font-semibold text-slate-700 mb-1">
                  Starting Price
                </p>
                <p className="text-3xl font-bold text-green-600 mb-1">
                  US ${tourData.cost}
                </p>
                <p className="text-xs italic text-slate-500 mb-3">
                  based on per person
                </p>
                <button
                  className="inline-block bg-green-400 hover:bg-green-500 text-white font-semibold px-6 py-2 rounded transition-colors duration-200"
                  onClick={() => (window.location.href = "/booking")}
                >
                  Book Now
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base text-slate-600">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-500 shrink-0" />
              <span className="font-medium">{tourData.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
              <span className="capitalize">{tourData.tour_type}</span>
            </div>
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-5 h-5 text-amber-500 shrink-0" />
              <span className="font-bold text-slate-900">
                {tourData.rating}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          {/* Overview */}
          <div>
            <h2 className="text-2xl font-bold mb-4" id="overview">
              Overview
            </h2>
            <div
              className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed wrap-break-word break-all whitespace-pre-line [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 mt-5"
              dangerouslySetInnerHTML={{ __html: tourData.descriptions }}
            />
          </div>

          {/* Highlights */}
          {tourData.highlights?.length > 0 && (
            <div className="bg-white rounded-xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-slate-900">
                Tour Highlights
              </h3>
              <ul className="space-y-4">
                {tourData.highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-slate-700 text-base md:text-lg"
                  >
                    <span className="text-emerald-600 text-lg mt-1 shrink-0">
                      ❯
                    </span>
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* --- Visual Gallery (Triggers Lightbox) --- */}
          {galleryImages.length > 0 && !galleryImages[0].includes("#") && (
            <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 mt-16">
              <div className="w-full bg-[#82ba5e] font-sans">
                <div className="w-full px-4 py-8 md:px-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
                    Photo/Visual Gallery
                  </h2>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                    {galleryImages.map((img, i) => (
                      <div
                        key={i}
                        className="relative aspect-4/3 group cursor-pointer overflow-hidden bg-gray-100"
                        onClick={() => openLightbox(i)}
                      >
                        <img
                          src={img}
                          alt={`Gallery image ${i + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Itinerary */}
          {tourData.itinerary?.length > 0 && (
            <div>
              <h2
                className="text-2xl font-bold mb-6 flex items-center gap-2"
                id="itinerary"
              >
                <Calendar className="w-6 h-6 text-green-600 shrink-0" />{" "}
                Itinerary
              </h2>
              <div
                className="ml-3 md:ml-4 space-y-6"
                style={{ borderLeft: "2px dotted rgb(158, 202, 131)" }}
              >
                {tourData.itinerary.map((item, index) => (
                  <div key={index} className="relative pl-6 md:pl-8">
                    <div className="absolute -left-2.25 top-0 w-4 h-4 rounded-full bg-green-600 border-4 border-white shadow-sm"></div>
                    <div
                      className="cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
                      onClick={() =>
                        setOpenItineraryIndex(
                          openItineraryIndex === index ? null : index
                        )
                      }
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-3">
                            Day {item.day}: {item.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-4 text-sm">
                            {item.accommodation && (
                              <div className="flex items-center gap-2 text-slate-600">
                                <Hotel className="w-4 h-4 text-green-600 shrink-0" />{" "}
                                <span>{item.accommodation}</span>
                              </div>
                            )}
                            {item.meal && (
                              <div className="flex items-center gap-2 text-slate-600">
                                <Utensils className="w-4 h-4 text-green-600 shrink-0" />{" "}
                                <span>{item.meal}</span>
                              </div>
                            )}
                            {item.elevation && (
                              <div className="flex items-center gap-2 text-slate-600">
                                <Mountain className="w-4 h-4 text-green-600 shrink-0" />{" "}
                                <span>Elevation: {item.elevation}</span>
                              </div>
                            )}
                            {item.duration && (
                              <div className="flex items-center gap-2 text-slate-600">
                                <Clock className="w-4 h-4 text-green-600 shrink-0" />{" "}
                                <span>{item.duration}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="shrink-0 mt-1">
                          <div
                            className={`transition-transform duration-300 ${
                              openItineraryIndex === index
                                ? "rotate-180"
                                : "rotate-0"
                            }`}
                          >
                            <ChevronDown className="w-5 h-5 text-slate-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        openItineraryIndex === index
                          ? "max-h-500 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="mt-4 pl-3 pb-2">
                        {item.description && (
                          <p className="text-slate-600 text-sm md:text-base mb-4 whitespace-pre-line leading-relaxed">
                            {item.description}
                          </p>
                        )}
                        {item.activities?.length > 0 && (
                          <ul className="space-y-2">
                            {item.activities.map((act, i) => (
                              <li
                                key={i}
                                className="text-slate-600 text-sm md:text-base flex items-start gap-2"
                              >
                                <span className="shrink-0">•</span>{" "}
                                <span className="wrap-break-word break-all">
                                  {act}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Sections */}
          {console.log("Checking custom sections:", tourData.customSections)}
          {console.log(
            "Custom sections length:",
            tourData.customSections?.length
          )}
          {console.log("Is array?:", Array.isArray(tourData.customSections))}
          {tourData.customSections &&
            Array.isArray(tourData.customSections) &&
            tourData.customSections.length > 0 && (
              <div className="space-y-8">
                {console.log("Rendering custom sections")}
                {tourData.customSections.map((section, index) => {
                  console.log(`Rendering section ${index}:`, section);
                  return (
                    <div
                      key={section.id || index}
                      className="bg-slate-50 p-6 rounded-xl border border-slate-100"
                    >
                      <h3 className="text-xl font-bold text-slate-900 mb-4">
                        {section.title}
                      </h3>
                      {section.type === "list" ? (
                        <ul className="space-y-3">
                          {Array.isArray(section.content) &&
                            section.content.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 text-slate-600"
                              >
                                <span className="mt-2 w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></span>
                                <span className="wrap-break-word break-all leading-relaxed">
                                  {item}
                                </span>
                              </li>
                            ))}
                        </ul>
                      ) : (
                        <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                          {Array.isArray(section.content) && section.content[0]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

          {/* FAQs Section */}
          {shouldShowFaqs() && (
            <div>
              <Faqs />
            </div>
          )}
        </div>

        {/* Suitable For */}
        <div className="mt-16 pt-10 border-t grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {tourData.suitable_for?.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-[#2FB99E] mb-4">
                Is It Right for You?
              </h3>
              <ul className="space-y-2">
                {tourData.suitable_for.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <span className="text-red-500 text-[10px] mt-1.25 shrink-0">
                      ▶
                    </span>
                    <span className="leading-relaxed wrap-break-word">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Package Specific FAQ */}
        {tourData.faq && tourData.faq.length > 0 && (
          <div className="mt-16 pt-10 border-t">
            <h2 className="text-2xl md:text-3xl font-bold text-teal-700 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 max-w-4xl mx-auto">
              {tourData.faq.map((faqItem, index) => (
                <details
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-gray-800 hover:bg-gray-50">
                    <span className="text-sm sm:text-base lg:text-lg pr-4">
                      {faqItem.question}
                    </span>
                    <svg
                      className="w-5 h-5 text-teal-600 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <div className="px-5 pb-5 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {faqItem.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* Booking Form */}
        {tourData.showBookingForm && (
          <div className="mt-16" id="booking-form">
            <Form />
          </div>
        )}
      </div>

      {/* --- REPLACED: NEW SOPHISTICATED LIGHTBOX --- */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-100 bg-black flex flex-col h-screen w-screen">
          {/* Top Bar */}
          <div className="flex justify-between items-center px-4 py-3 bg-black/40 z-20 text-white select-none backdrop-blur-sm">
            <div className="text-lg font-medium">
              {selectedImageIndex + 1} / {galleryImages.length}
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <button
                onClick={toggleZoom}
                className="hover:text-blue-400 transition-colors hidden sm:block"
                title={isZoomed ? "Zoom Out" : "Zoom In"}
              >
                {isZoomed ? (
                  <IconZoomOut className="w-5 h-5" />
                ) : (
                  <IconSearch className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`hover:text-blue-400 transition-colors hidden sm:block ${
                  isPlaying ? "text-blue-400" : ""
                }`}
                title="Slideshow"
              >
                {isPlaying ? (
                  <IconPause className="w-5 h-5" />
                ) : (
                  <IconPlay className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={toggleFullscreen}
                className="hover:text-blue-400 transition-colors hidden sm:block"
                title="Fullscreen"
              >
                {isFullscreen ? (
                  <IconMinimize className="w-5 h-5" />
                ) : (
                  <IconMaximize className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={closeLightbox}
                className="hover:text-blue-400 transition-colors hidden sm:block"
                title="Back to Grid"
              >
                <IconGrid className="w-5 h-5" />
              </button>

              <button
                onClick={closeLightbox}
                className="hover:text-red-500 transition-colors"
                title="Close"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Main Image Area */}
          <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black group w-full">
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 p-2 bg-black/30 hover:bg-black/60 rounded-full text-white transition-all z-10 hidden sm:flex"
            >
              <IconChevronLeft className="w-8 h-8" />
            </button>

            {/* Main Image with Zoom and Size Control */}
            <div
              className={`relative w-full h-full p-2 flex items-center justify-center transition-transform duration-300 ease-out ${
                isZoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
              }`}
              onClick={toggleZoom}
            >
              <img
                src={galleryImages[selectedImageIndex]}
                alt="Full View"
                className="max-w-full max-h-full object-contain select-none shadow-2xl"
                style={{ maxHeight: "calc(100vh - 160px)" }}
              />
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 p-2 bg-black/30 hover:bg-black/60 rounded-full text-white transition-all z-10 hidden sm:flex"
            >
              <IconChevronRight className="w-8 h-8" />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="h-20 bg-black/90 w-full flex items-center px-2 py-2 overflow-x-auto whitespace-nowrap scrollbar-hide z-20 border-t border-gray-800">
            <div className="flex gap-2 mx-auto" ref={thumbnailRef}>
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative h-14 w-20shrink-0 cursor-pointer overflow-hidden transition-all duration-200 rounded-sm ${
                    selectedImageIndex === idx
                      ? "border-2 border-blue-500 opacity-100 scale-105"
                      : "opacity-50 hover:opacity-100 border border-transparent"
                  }`}
                >
                  <img
                    src={img}
                    alt="thumbnail"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TourDetailPage;
