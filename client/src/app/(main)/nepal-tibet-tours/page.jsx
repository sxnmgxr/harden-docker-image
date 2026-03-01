import Attraction from "@/components/Attraction";
import DrivingDistances from "@/components/DrivingDistances";
import Flight from "@/components/Flight";
import Gallery from "@/components/Gallery";
import MultiCountries from "@/components/MultiCoutries";
import PhotoGallery from "@/components/PhotoGallery";
import Popular from "@/components/Popular";
import RecommendedHotels from "@/components/RecommendedHotels";
import React from "react";

const page = () => {
  return (
    <div>
      <MultiCountries />
      <Popular />
      <Attraction />
      <PhotoGallery />
      <Flight />
      <DrivingDistances />
      <RecommendedHotels />
    </div>
  );
};

export default page;
