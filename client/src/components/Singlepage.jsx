import React from "react";

const Singlepage = () => {
  const points = [
    "Over a decade long experience in planning and organizing tours in Asia.",
    "We are a dedicated team of professionals always seeking more ways to improve the quality of our services.",
    "We do update our itinerary regularly for the best traveling experiences that you can enjoy.",
    "Our guides are mostly local with good knowledge of local dialect and culture.",
    "Our tours are customizable and flexible perfect to fulfill your travel needs.",
    "We provide the best value of money with our services.",
    "With us, you have to worry no more from the visas, permits, transport, and all the other necessities to the end of your vacation.",
    "We are modern by practice but traditional by heart meaning ‘Athithi Devo Bhawa’ is still implemented for our clients.",
  ];

  return (
    // 1. Outer Container: Centers the inner block horizontally
    <div className="font-sans flex justify-center w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
      {/* 2. Inner Wrapper: Controls the width and stacks items vertically */}
      <div className="w-full max-w-5xl">
        {/* Heading */}
        {/* Removed 'flex justify-center' so it stays left-aligned like the image */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-medium text-[#20a69a] mb-6 sm:mb-8 lg:mb-10 leading-tight">
          What makes Everest Vacation different?
        </h1>

        {/* List Container */}
        <ul className="flex flex-col gap-3 sm:gap-4 lg:gap-5 text-gray-700">
          {points.map((point, index) => (
            <li key={index} className="flex items-start gap-3 sm:gap-4">
              {/* Custom Triangular Bullet Point */}
              <span className="mt-1 sm:mt-1.5 text-gray-600 shrink-0">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M24 12l-24 12v-24z" />
                </svg>
              </span>

              {/* Text */}
              <p className="text-sm sm:text-base lg:text-lg leading-relaxed lg:leading-loose">
                {point}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Singlepage;
