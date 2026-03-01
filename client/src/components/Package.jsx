"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const tours = [
  {
    id: 1,
    title: "Nepal Bhutan Tour 3 nights 4 days",
    days: "3 nights 4 days",
    type: "Private Tour",
    img: "/picture2.jpg",
    href: "/nepal-bhutan-tour-3-nights-4-days/",
  },
  {
    id: 2,
    title: "Nepal Bhutan Tour 4 nights 5 days",
    days: "4 nights 5 days",
    type: "Private Tour",
    img: "/picture2.jpg",
    href: "/nepal-bhutan-tour-4-nights-5-days/",
  },
  {
    id: 3,
    title: "Nepal Bhutan Tour 5 nights 6 days",
    days: "5 nights 6 days",
    type: "Private Tour",
    img: "/picture3.jpg",
    href: "/nepal-bhutan-tour-5-nights-6-days/",
  },
  {
    id: 4,
    title: "Nepal Bhutan Tour 6 nights 7 days",
    days: "6 nights 7 days",
    type: "Private Tour",
    img: "/picture4.jpg",
    href: "/nepal-bhutan-tour-6-nights-7-days/",
  },
  {
    id: 5,
    title: "Nepal Bhutan Tour 7 nights 8 days",
    days: "7 nights 8 days",
    type: "Private Tour",
    img: "/picture3.jpg",
    href: "/nepal-bhutan-tour-7-nights-8-days/",
  },
  {
    id: 6,
    title: "Nepal Bhutan Tour 10 nights 11 days",
    days: "10 nights 11 days",
    type: "Private Tour",
    img: "/picture2.jpg",
    href: "/nepal-bhutan-tour-10-nights-11-days/",
  },
  {
    id: 7,
    title: "Nepal Bhutan Tour 5 nights 6 days",
    days: "4 nights Kathmandu & Pokhara, 4 nights Bhutan (5 reviews)",
    type: " 9 days, Private Tour",
    img: "/picture5.jpg",
    href: "/",
  },
  {
    id: 8,
    title: "Nepal Bhutan Tour 8 nights 9 days",
    days: "5 nights in Nepal including Pokhara and 4 nights in Bhutan (6 reviews)",
    type: " 10 days, Private Tour",
    img: "/picture6.jpg",
    href: "/",
  },
  {
    id: 9,
    title: "Nepal Bhutan Tour 10 days",
    days: "6 nights in Kathmandu, Pokhara & Chitwan and 3 nights in Bhutan (5 reviews)",
    type: " 10 days, Private Tour",
    img: "/picture3.jpg",
    href: "/",
  },
  {
    id: 10,
    title: "Bhutan Nepal Tour 9 nights 10 days",
    days: "4 nights Kathmandu, Pokhara and 5 nights Bhutan (5 reviews)",
    type: " 10 days, Private Tour",
    img: "/picture2.jpg",
    href: "/",
  },
  {
    id: 11,
    title: "Nepal Bhutan Tour 11 days",
    days: "7 nights Kathmandu, Pokhara, Chitwan and 3 nights Bhutan (5 reviews)",
    type: "11 days, Private Tour",
    img: "/picture4.jpg",
    href: "/",
  },
  {
    id: 12,
    title: "Nepal Bhutan Tour 10 nights 11 days",
    days: "5 nights in Nepal with Pokhara, 5 nights in Bhutan with Pobhjikha (6 reviews)",
    type: " 11 days, Private Tour",
    img: "/picture5.jpg",
    href: "/",
  },
  {
    id: 13,
    title: "Nepal Bhutan Tour 11 nights 12 days",
    days: "3 nights in Kathmandu, 8 nights in Bhutan with Bunthang Valley3 nights in Kathmandu, 8 nights in Bhutan with Bunthang Valley (4 reviews)",
    days: "",
    type: " 12 days, Private Tour",
    img: "/picture6.jpg",
    href: "/",
  },
  {
    id: 14,
    title: "Bhutan Nepal Tour 11 nights 12 days",
    days: "8 nights in Kathmandu, Pokhara, Lumbini, Chitwan and 3 nights in Bhutan (8 reviews)",
    type: " 12 days, Private Tour",
    img: "/picture5.jpg",
    href: "/",
  },
  {
    id: 15,
    title: "Nepal Bhutan Tour 12 days",
    days: "7 nights in Kathmandu, Pokhara, Chitwan and 4 nights in Bhutan (5 reviews)",
    type: " 12 days, Private Tour",
    img: "/picture4.jpg",
    href: "/",
  },
];

const TourCard = ({ tour }) => {
  return (
    <div className="rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <Link href={tour.href} className="block cursor-pointer">
        <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-gray-200">
          <Image
            src={tour.img}
            alt={tour.title}
            fill
            className="object-cover hover:scale-110 transition duration-700"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-3 sm:p-4 flex flex-col h-full">
        <Link
          href={tour.href}
          className="block text-base sm:text-lg lg:text-xl font-semibold text-gray-800 hover:text-green-600 leading-tight transition-colors line-clamp-2"
        >
          {tour.title}
        </Link>

        {/* Light green strip */}
        <div className="mt-2 inline-block px-2 sm:px-3 py-1 bg-green-100 text-green-600 text-xs sm:text-sm lg:text-base rounded w-fit">
          {tour.type}
        </div>

        <p className="text-xs sm:text-sm lg:text-base mt-2 text-gray-600 line-clamp-2 grow">
          {tour.days}
        </p>

        <div className="mt-3 sm:mt-4">
          <Link
            href={tour.href}
            className="inline-block border border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm lg:text-base rounded font-medium cursor-pointer"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

const Package = () => {
  return (
    <section className="font-sans py-8 sm:py-10 lg:py-12 bg-white px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
          Recommended Nepal & Bhutan Package Tours
        </h2>
        <p className="text-sm sm:text-base lg:text-lg text-gray-600 mt-3 sm:mt-4 leading-relaxed max-w-3xl">
          Nepal & Bhutan Tours showcase a perfect blend of culture,
          spirituality, mountains, greenery, and warm hospitality. You can
          explore the rich cultural essence, experience breathtaking Himalayan
          views, and enjoy the calm environment.
        </p>

        {/* Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Package;
