import Choice from "@/components/Choice";
import Form from "@/components/Form";
import Hero from "@/components/Hero";
import Popular from "@/components/Popular";
import Review from "@/components/Review";
import Vacation from "@/components/Vacation";
import React from "react";

const page = () => {
  return (
    <div>
      <Hero />

      <Popular />
      <Vacation />
      <Choice />

      <Review />
      <Form />
    </div>
  );
};

export default page;
