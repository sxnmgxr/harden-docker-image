import React from "react";
import Head from "next/head";

const Simple = () => {
  const highlights = [
    "Complete tour of two stunning kingdoms in the Himalayas.",
    "Immersion in local culture, hospitality, and culture exploration in a short time frame.",
    "Access to refreshing trails and sub-tours that lead to majestic destinations.",
    "Promise unique and memorable experiences for diverse types of travelers.",
    "Availability of adventure options and easy customization of activities.",
    "Authentic experiences of underrated travel destinations in South Asia.",
    "Professionally planned itinerary featuring picturesque and sublime sites in a single tour of Bhutan and Nepal.",
    "Kathmandu cultural tour, Chitwan national park, Pokhara tour, Taktsang (Tiger’s Nest) Monastery, Paro Valley, Thimphu and Dochu La Pass, Punakha Tour, Bumthang valley tour etc.",
  ];

  return (
    <>
      <Head>
        <title>Major Attractions of Multi-countries Tours</title>
        <meta
          name="description"
          content="Explore the wonders of Nepal and Bhutan with our multi-country tour packages."
        />
      </Head>

      <div className="font-sans bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-bold text-green-700 mb-6 sm:mb-8 lg:mb-10 leading-tight">
            Major Attractions of Multi-countries Tours
          </h1>

          <div className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed lg:leading-loose space-y-4 sm:space-y-5 lg:space-y-6">
            <p>
              The Nepal Bhutan Tour starts in the lively city of Kathmandu. The
              Nepalese capital is no stranger to travelers. Once known as the
              prime destination for hippies in the 60’s it has transformed into
              a backpackers paradise. With Patan and Bhaktapur included,
              travelers can explore seven UNESCO world heritage sites here.
              Nepal tour is recognized around the world for its fantastic value
              for money. From here you could add Pokhara for adventure, Chitwan
              for a wildlife safari, Lumbini for a pilgrimage, and many more.
              Nepal is a nation that has surprises on hold every time you are
              here. It couldn’t be a better start for your wonderful
              multi-country tour of Nepal and Bhutan.
            </p>
            <p>
              Bhutan composes the second half of this tour and is known as the
              destination for travelers in Asia. Landing straight in Paro you
              can’t miss the beauty and uniqueness of this nation. Welcoming you
              with traditional dress and hospitality, prepare for a sublime time
              here. From the monuments of Thimphu to the landmarks of Punakha,
              every place and the road between them is a sublime experience. To
              cap it all lies the iconic monasteries and Dzongs that define
              Bhutan. Natural views and landscapes complete your Bhutan tour
              with happiness in your heart.
            </p>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-4xl font-bold text-green-700 mt-8 sm:mt-10 lg:mt-14 mb-6 sm:mb-7 lg:mb-8 leading-tight">
            Highlights:
          </h2>

          <ul className="space-y-3 sm:space-y-4 lg:space-y-5">
            {highlights.map((highlight, index) => (
              <li
                key={index}
                className="flex items-start gap-3 sm:gap-4 lg:gap-5"
              >
                <span className="text-green-600 font-bold text-base sm:text-lg lg:text-xl xl:text-2xl shrink-0 mt-0.5 sm:mt-0">
                  &gt;
                </span>
                <span className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl flex-1 leading-relaxed lg:leading-loose wrap-break-words">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Simple;
