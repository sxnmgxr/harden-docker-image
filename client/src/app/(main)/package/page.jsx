"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Clock } from "lucide-react";
import { BASE_URL } from "@/config/Config";
import { useRouter } from "next/navigation";

const Packages = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchAllPackages = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/package-tour/`);
        setData(res.data.data);
        console.log("Fetched packages:", res.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPackages();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-gray-900 mb-10 text-start">
          <span> Our Popular Tour Packages</span>
        </h3>
        <p className="mb-5">
          We offer popular tours in these magical destinations of Nepal, Bhutan,
          and Tibet. Under these popular tours, we have multi-country combined
          tours and solo nation tours. There are Nepal-Bhutan combined tours as
          well as Nepal-Tibet combined tours. We also have a cultural tour with
          Jungle Safari in the beautiful cities of Nepal. These popular tours
          are flexible and customizable as per traveler’s preference. We assure
          travelers will create wonderful memories with these Popular Tours in
          these amazing destinations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {data.map((pkg, index) => {
            const item = pkg.package;
            const slug = item.title
              .toLowerCase()
              .replace(/,/g, "") // remove commas
              .replace(/\s+/g, "-");
            return (
              <div
                key={index}
                className="flex flex-col bg-white rounded-lg overflow-hidden"
              >
                <div
                  className="relative w-full overflow-hidden rounded-lg cursor-pointer aspect-4/3"
                  onClick={() => router.push(`/package/${slug}`)}
                >
                  <img
                    src={item.mainImage || item.image || "bhutan.jpg"}
                    alt={item.title}
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="pt-5 flex flex-col grow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2 leading-tight">
                    {item.title || "Amazing Tour Package"}
                  </h3>

                  <div className="mb-4">
                    <p className="text-sm text-emerald-600 inline leading-relaxed">
                      {item.description
                        ? item.description.slice(0, 120) + "..."
                        : "Experience the beauty of nature with our exclusive tour package."}
                    </p>
                    <span className="text-sm text-gray-400 ml-1">
                      ({item.reviewCount || 5} reviews)
                    </span>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1 text-gray-600 text-sm">
                      <Clock className="w-4 h-4 text-emerald-600" />
                      <span>
                        {item.duration || "5 Days"},{" "}
                        {item.tourType || "Private Tour"}
                      </span>
                    </div>

                    <button
                      onClick={() => router.push(`/package/${slug}`)}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded shadow-sm transition-colors duration-200"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Packages;
