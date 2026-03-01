"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

import { BASE_URL } from "@/config/Config";

const page = () => {
  const [tour, setTour] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/category/`);
        setTour(response.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      {tour.map((item) => (
        <div key={item._id || item.id}>{item.name}</div>
      ))}
    </div>
  );
};

export default page;
