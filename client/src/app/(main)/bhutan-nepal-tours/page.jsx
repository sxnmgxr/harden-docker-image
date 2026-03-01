import Bhutann from "@/components/Bhutann";
import Faqs from "@/components/Faqs";
import Package from "@/components/Package";
import PhotoGallery from "@/components/PhotoGallery";
import Popular from "@/components/Popular";
import Simple from "@/components/Simple";
import Singlepage from "@/components/Singlepage";
import Travelguide from "@/components/Travelguide";
import Vacationreasons from "@/components/Vacationreasons";

import React from "react";

const page = () => {
  return (
    <div>
      <Bhutann />
      <Popular />
      <Simple />
      <Vacationreasons />
      <PhotoGallery />
      <Travelguide />
      <Faqs />
      <Singlepage />
    </div>
  );
};

export default page;
