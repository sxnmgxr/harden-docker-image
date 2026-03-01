// // Add this directive at the very top of the file
// "use client";

// import Image from "next/image";
// import React, { useState, useEffect } from "react";

// const PhotoGallery = ({ galleryImages = [] }) => {
//   // State to manage which image is currently open in the lightbox
//   const [currentImageIndex, setCurrentImageIndex] = useState(null);

//   // Default gallery images if none provided
//   const defaultImages = [
//     { src: "/photo1.jpg", alt: "Boudhanath Stupa in Nepal" },
//     { src: "/photo2.jpg", alt: "Group of tourists at a temple in Nepal" },
//     { src: "/photo3.jpg", alt: "Historic architecture in Bhaktapur" },
//     { src: "/photo4.jpg", alt: "Ancient city square in Nepal" },
//     { src: "/photo5.jpeg", alt: "Silhouette of a person against a sunset" },
//     { src: "/photo6.jpeg", alt: "Sadhus in traditional orange robes in Nepal" },
//     { src: "/photo7.jpg", alt: "Potala Palace illuminated at night in Lhasa" },
//     { src: "/photo8.jpg", alt: "Pathway leading to a Tibetan monastery" },
//     { src: "/photo9.jpeg", alt: "The white walls of Potala Palace" },
//     { src: "/photo10.jpg", alt: "A tour guide in the Himalayan region" },
//     { src: "/photo11.jpg", alt: "Tourists at a stone monument in Tibet" },
//     { src: "/photo12.jpg", alt: "Yamdrok Lake in Tibet under a cloudy sky" },
//     { src: "/photo13.jpg", alt: "Mount Everest seen at sunrise" },
//   ];

//   // Convert galleryImages array to the format needed for display
//   const formattedImages =
//     galleryImages && galleryImages.length > 0
//       ? galleryImages.map((src, index) => ({
//           src: src,
//           alt: `Gallery image ${index + 1}`,
//         }))
//       : defaultImages;

//   // Don't render if no images
//   if (!formattedImages || formattedImages.length === 0) {
//     return null;
//   }

//   // Function to open the lightbox
//   const openLightbox = (index) => {
//     setCurrentImageIndex(index);
//   };

//   // Function to close the lightbox
//   const closeLightbox = () => {
//     setCurrentImageIndex(null);
//   };

//   // Function to show the next image
//   const showNextImage = (e) => {
//     e.stopPropagation(); // Prevent closing the modal if the button is clicked
//     if (currentImageIndex === null) return;
//     const nextIndex = (currentImageIndex + 1) % formattedImages.length;
//     setCurrentImageIndex(nextIndex);
//   };

//   // Function to show the previous image
//   const showPrevImage = (e) => {
//     e.stopPropagation(); // Prevent closing the modal
//     if (currentImageIndex === null) return;
//     const prevIndex =
//       (currentImageIndex - 1 + formattedImages.length) % formattedImages.length;
//     setCurrentImageIndex(prevIndex);
//   };

//   // Effect to handle keyboard navigation (Escape, Arrow keys)
//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (currentImageIndex === null) return;

//       if (e.key === "Escape") {
//         closeLightbox();
//       } else if (e.key === "ArrowRight") {
//         showNextImage(e);
//       } else if (e.key === "ArrowLeft") {
//         showPrevImage(e);
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [currentImageIndex]);

//   const isLightboxOpen = currentImageIndex !== null;

//   return (
//     <section className="bg-[#a4d08c] py-8 sm:py-12 md:py-16">
//       <div className="font-sans w-full px-4 sm:px-6 lg:px-8 mb-8">
//         <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
//           Photo Gallery with varieties
//         </h2>
//       </div>

//       {/* Full-width Gallery Grid */}
//       <div className="w-full px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
//           {formattedImages.map((image, index) => (
//             <div
//               key={index}
//               className="aspect-square overflow-hidden rounded-md shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300"
//               onClick={() => openLightbox(index)}
//             >
//               <Image
//                 src={image.src}
//                 alt={image.alt}
//                 width={400}
//                 height={400}
//                 quality={95}
//                 className="object-cover w-full h-full"
//                 sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16.67vw"
//               />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox Modal */}
//       {isLightboxOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
//           onClick={closeLightbox}
//         >
//           {/* Close Button */}
//           <button
//             className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white text-3xl sm:text-4xl z-50 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
//             onClick={closeLightbox}
//             aria-label="Close"
//           >
//             &times;
//           </button>

//           {/* Previous Button */}
//           <button
//             className="absolute left-2 sm:left-4 md:left-10 text-white text-3xl sm:text-4xl z-50 p-2 sm:p-3 bg-black bg-opacity-50 hover:bg-opacity-70 rounded-full transition-all"
//             onClick={showPrevImage}
//             aria-label="Previous"
//           >
//             &#8249;
//           </button>

//           {/* Image Container - Improved for better quality */}
//           <div
//             className="relative w-full max-w-[90vw] max-h-[80vh] sm:max-w-4xl lg:max-w-5xl xl:max-w-6xl"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="relative w-full h-full">
//               <Image
//                 src={formattedImages[currentImageIndex].src}
//                 alt={formattedImages[currentImageIndex].alt}
//                 width={1920}
//                 height={1080}
//                 quality={95}
//                 className="object-contain w-full h-full max-h-[80vh]"
//                 priority
//                 sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 1200px"
//               />
//             </div>
//           </div>

//           {/* Next Button */}
//           <button
//             className="absolute right-2 sm:right-4 md:right-10 text-white text-3xl sm:text-4xl z-50 p-2 sm:p-3 bg-black bg-opacity-50 hover:bg-opacity-70 rounded-full transition-all"
//             onClick={showNextImage}
//             aria-label="Next"
//           >
//             &#8250;
//           </button>
//         </div>
//       )}
//     </section>
//   );
// };

// export default PhotoGallery;
"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import axios from "axios";
import { BASE_URL } from "@/config/Config";

// --- Inline Icon Components (Guaranteed to work) ---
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

const PhotoGallery = ({ categoryId = null, categoryName = null }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Lightbox States
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false); // Slideshow state
  const [isFullscreen, setIsFullscreen] = useState(false); // Fullscreen state
  const [isZoomed, setIsZoomed] = useState(false); // Zoom state

  const thumbnailRef = useRef(null);

  // --- Fetch Data ---
  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/cms/`);
        const pages = response.data.data || [];

        let filteredPages = pages.filter((page) => page.status === true);

        if (categoryId) {
          filteredPages = filteredPages.filter(
            (page) => String(page.categoryId) === String(categoryId)
          );
        }

        const extractedImages = [];
        filteredPages.forEach((page) => {
          const content = page.content || {};
          const galleryImages = content.galleryImages || [];
          if (galleryImages.length > 0) {
            extractedImages.push(...galleryImages);
          }
        });

        setImages(extractedImages.length > 0 ? extractedImages : []);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch images:", err);
        setError("Failed to load gallery images");
        setImages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [categoryId]);

  // --- Helpers & Logic ---
  const displayImages =
    images.length > 0
      ? images
      : Array.from(
          { length: 12 },
          (_, i) => `https://picsum.photos/seed/${i + 10}/800/600`
        );

  const openLightbox = (index) => {
    setSelectedImage(index);
    setIsPlaying(false);
    setIsZoomed(false);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsPlaying(false);
    setIsZoomed(false);
    document.body.style.overflow = "auto";
    if (document.fullscreenElement)
      document.exitFullscreen().catch((e) => console.log(e));
  };

  const goToPrevious = () => {
    if (selectedImage === null) return;
    setSelectedImage((prev) =>
      prev > 0 ? prev - 1 : displayImages.length - 1
    );
  };

  const goToNext = () => {
    if (selectedImage === null) return;
    setSelectedImage((prev) =>
      prev < displayImages.length - 1 ? prev + 1 : 0
    );
  };

  // Slideshow Logic
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        goToNext();
      }, 2500); // Change slide every 2.5 seconds
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedImage]); // specific dependency to keep closure fresh

  // Fullscreen Logic
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch((err) => console.log(err));
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch((err) => console.log(err));
    }
  };

  // Zoom Logic
  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImage === null) return;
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
  }, [selectedImage, isPlaying]);

  // Scroll active thumbnail into view
  useEffect(() => {
    if (selectedImage !== null && thumbnailRef.current) {
      const activeThumb = thumbnailRef.current.children[selectedImage];
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [selectedImage]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-gray-500">
        Loading gallery...
      </div>
    );
  }

  return (
    <div className="w-full bg-[#82ba5e] font-sans">
      {/* --- Main Gallery Grid --- */}
      <div className="w-full px-4 py-8 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
          {categoryName ? `${categoryName} Gallery` : "Photo Gallery"}
        </h2>

        {error && <div className="text-red-500 text-center mb-4">{error}</div>}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
          {displayImages.map((src, index) => (
            <div
              key={index}
              className="relative aspect-4/3 group cursor-pointer overflow-hidden bg-gray-100"
              onClick={() => openLightbox(index)}
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* --- Full Screen Lightbox --- */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-100 bg-black flex flex-col h-screen w-screen">
          {/* Top Bar */}
          <div className="flex justify-between items-center px-4 py-3 bg-black/40 z-20 text-white select-none backdrop-blur-sm">
            <div className="text-lg font-medium">
              {selectedImage + 1} / {displayImages.length}
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Search / Zoom Button */}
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

              {/* Play / Pause Slideshow Button */}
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

              {/* Fullscreen Button */}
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

              {/* Grid / Close Button */}
              <button
                onClick={closeLightbox}
                className="hover:text-blue-400 transition-colors hidden sm:block"
                title="Back to Grid"
              >
                <IconGrid className="w-5 h-5" />
              </button>

              {/* Main Close Button */}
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
            {/* Left Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 p-2 bg-black/30 hover:bg-black/60 rounded-full text-white transition-all z-10 hidden sm:flex"
            >
              <IconChevronLeft className="w-8 h-8" />
            </button>

            {/* The Image Wrapper - Fixes sizing issues */}
            <div
              className={`relative w-full h-full p-2 flex items-center justify-center transition-transform duration-300 ease-out ${
                isZoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
              }`}
              onClick={toggleZoom}
            >
              <img
                src={displayImages[selectedImage]}
                alt="Full View"
                className="max-w-full max-h-full object-contain select-none shadow-2xl"
                style={{ maxHeight: "calc(100vh - 160px)" }} // Ensures space for top bar and thumbnails
              />
            </div>

            {/* Right Arrow */}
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
              {displayImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden transition-all duration-200 rounded-sm ${
                    selectedImage === idx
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

export default PhotoGallery;
