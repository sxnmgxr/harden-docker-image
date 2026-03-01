"use client";
import { BASE_URL } from "@/config/Config";
import axios from "axios";
import { useEffect, useState } from "react";

export default function PackageTourList() {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios({
          url: `${BASE_URL}/package-tour/`,
          method: "GET",
        });
        const result = response?.data?.data || [];

        setPackages(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="font-sans grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 min-h-screen">
      {packages.map((value, index) => {
        return (
          <div key={index}>
            <h1>{value?.package?.title}</h1>
          </div>
        );
      })}
    </div>
  );
}
