"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import {
  Plus,
  Trash2,
  X,
  Save,
  MapPin,
  Calendar,
  Star,
  Layout,
  ImageIcon,
  Loader2,
  DollarSign,
} from "lucide-react";
import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/Config";
import toast, { Toaster } from "react-hot-toast";
import { useRouter, useParams } from "next/navigation";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-50 animate-pulse rounded-lg" />,
});

const EditPackage = () => {
  const router = useRouter();
  const params = useParams();
  const packageId = params?.id;

  // Quill editor ref for description
  const descriptionQuillRef = useRef(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [categories, setCategories] = useState([]);
  const [draggedItineraryIndex, setDraggedItineraryIndex] = useState(null);
  const [hoverItineraryIndex, setHoverItineraryIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    descriptions: "",
    duration: "",
    tour_type: "Challenging",
    rating: "Excellent",
    category: "",
    cost: "",
    mainImage: null,
    mainImagePreview: "",
    existingMainImage: "",
    itinerary: [
      {
        day: 1,
        title: "",
        description: "",
        accommodation: "",
        meal: "",
        elevation: "",
        activities: [""],
      },
    ],
    imageGallary: [],
    existingGalleryImages: [],
    tags: [],
    faq: [],
    showBookingForm: false,
    customSections: [],
  });

  useEffect(() => {
    console.log("FormData updated:", formData);
  }, [formData]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/category/`);
        setCategories(response.data.data || []);
      } catch (error) {
        console.error("Fetch Categories Error:", error);
        toast.error("Failed to load categories.");
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    console.log("Update page - packageId:", packageId);
    if (packageId) {
      fetchPackageData();
    } else {
      console.log("No packageId found in params");
      setIsLoading(false);
    }
  }, [packageId]);

  const fetchPackageData = async () => {
    try {
      setIsLoading(true);
      const accessToken = Cookies.get("accessToken") || Cookies.get("token");
      console.log("Fetching package data for ID:", packageId);
      console.log("Access token:", accessToken ? "Present" : "Missing");

      const response = await axios.get(
        `${BASE_URL}/package-tour/${packageId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      console.log("API Response:", response.data);

      // The database stores all package data inside a 'package' JSONB field
      const packageRecord = response.data?.data;
      const packageData = packageRecord?.package || packageRecord;

      console.log("Package record:", packageRecord);
      console.log("Package data extracted:", packageData);
      console.log("Package data type:", typeof packageData);
      console.log("Package title:", packageData?.title);
      console.log("Package descriptions:", packageData?.descriptions);

      if (!packageData || typeof packageData !== "object") {
        console.error("Invalid package data structure");
        toast.error("Invalid package data received");
        setIsLoading(false);
        return;
      }

      setFormData({
        title: packageData.title || "",
        descriptions: packageData.descriptions || "",
        duration: packageData.duration || "",
        tour_type: packageData.tour_type || "Challenging",
        rating: packageData.rating || "Excellent",
        category: packageData.category || "",
        cost: packageData.cost || "",
        mainImage: null,
        mainImagePreview: "",
        existingMainImage:
          packageData.mainImage && !packageData.mainImage.startsWith("blob:")
            ? packageData.mainImage
            : "",
        itinerary: packageData.itinerary || [
          {
            day: 1,
            title: "",
            description: "",
            accommodation: "",
            meal: "",
            elevation: "",
            duration: "",
            activities: [""],
          },
        ],
        imageGallary: [],
        existingGalleryImages: (packageData.imageGallary || []).filter(
          (img) => img && !img.startsWith("blob:"),
        ),
        tags: packageData.tags || [],
        faq: packageData.faq || [],
        showBookingForm: packageData.showBookingForm || false,
        customSections: packageData.customSections || [],
      });

      console.log("Form data set successfully");
      console.log("Final formData:", formData);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching package:", error);
      console.error("Error details:", error.response?.data);
      toast.error("Failed to load package data");
      setIsLoading(false);
    }
  };

  const handleMainImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setFormData({
        ...formData,
        mainImage: file,
        mainImagePreview: previewUrl,
        existingMainImage: "",
      });
    }
  };

  const removeMainImage = () => {
    setFormData({
      ...formData,
      mainImage: null,
      mainImagePreview: "",
      existingMainImage: "",
    });
  };

  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newImages = files.map((file) => ({
        file: file,
        preview: URL.createObjectURL(file),
        isNew: true,
      }));

      setFormData({
        ...formData,
        imageGallary: [...formData.imageGallary, ...newImages],
      });
    }
  };

  const removeGalleryImage = (index) => {
    setFormData({
      ...formData,
      imageGallary: formData.imageGallary.filter((_, i) => i !== index),
    });
  };

  const removeExistingGalleryImage = (index) => {
    setFormData({
      ...formData,
      existingGalleryImages: formData.existingGalleryImages.filter(
        (_, i) => i !== index,
      ),
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDescriptionChange = (value) => {
    setFormData({ ...formData, descriptions: value });
  };

  // Token helper
  const getToken = () => {
    return Cookies.get("accessToken") || Cookies.get("token");
  };

  // Image upload handler for ReactQuill (inserts uploaded images at cursor)
  const createImageHandler = (quillRef) => {
    return () => {
      const input = document.createElement("input");
      input.setAttribute("type", "file");
      input.setAttribute("accept", "image/*");
      input.setAttribute("multiple", "multiple");
      input.click();

      input.onchange = async () => {
        const files = Array.from(input.files || []);
        if (files.length === 0) return;

        const data = new FormData();
        files.forEach((file) => {
          data.append("document", file);
        });

        const uploadingToast = toast.loading(
          `Uploading ${files.length} image${files.length > 1 ? "s" : ""}...`,
        );

        try {
          const token = getToken();
          const res = await axios.post(`${BASE_URL}/file/multiple`, data, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          });

          const quill = quillRef.current?.getEditor();
          const range = quill?.getSelection();
          let currentIndex = range?.index || 0;

          const uploadedUrls = res.data.result || res.data.data || [];

          uploadedUrls.forEach((imageUrl, index) => {
            quill?.insertEmbed(currentIndex, "image", imageUrl);
            currentIndex += 1;
            if (index < uploadedUrls.length - 1) {
              quill?.insertText(currentIndex, "\n");
              currentIndex += 1;
            }
          });

          toast.success(
            `${uploadedUrls.length} image${
              uploadedUrls.length > 1 ? "s" : ""
            } uploaded successfully!`,
            { id: uploadingToast },
          );
        } catch (err) {
          console.error("Editor Image Upload Error:", err);
          toast.error(err.response?.data?.message || "Image upload failed", {
            id: uploadingToast,
          });
        }
      };
    };
  };

  // Quill toolbar with custom image handler
  const descriptionModules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image"],
          ["clean"],
        ],
        handlers: { image: createImageHandler(descriptionQuillRef) },
      },
    }),
    [],
  );

  const addItineraryDay = () => {
    setFormData({
      ...formData,
      itinerary: [
        ...formData.itinerary,
        {
          day: formData.itinerary.length + 1,
          title: "",
          description: "",
          accommodation: "",
          meal: "",
          elevation: "",
          duration: "",
          activities: [""],
        },
      ],
    });
  };

  const removeItineraryDay = (index) => {
    const newItinerary = formData.itinerary.filter((_, i) => i !== index);
    const reindexed = newItinerary.map((item, i) => ({ ...item, day: i + 1 }));
    setFormData({ ...formData, itinerary: reindexed });
  };

  const handleItineraryChange = (index, field, value) => {
    const newItinerary = [...formData.itinerary];
    newItinerary[index][field] = value;
    setFormData({ ...formData, itinerary: newItinerary });
  };

  const handleActivityChange = (dayIndex, activityIndex, value) => {
    const newItinerary = [...formData.itinerary];
    newItinerary[dayIndex].activities[activityIndex] = value;
    setFormData({ ...formData, itinerary: newItinerary });
  };

  const addActivity = (dayIndex) => {
    const newItinerary = [...formData.itinerary];
    newItinerary[dayIndex].activities.push("");
    setFormData({ ...formData, itinerary: newItinerary });
  };

  const removeActivity = (dayIndex, activityIndex) => {
    const newItinerary = [...formData.itinerary];
    newItinerary[dayIndex].activities = newItinerary[
      dayIndex
    ].activities.filter((_, i) => i !== activityIndex);
    setFormData({ ...formData, itinerary: newItinerary });
  };

  const handleItineraryDragStart = (index) => {
    setDraggedItineraryIndex(index);
  };

  const handleItineraryDragOver = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedItineraryIndex !== null && draggedItineraryIndex !== index) {
      setHoverItineraryIndex(index);
    }
  };

  const handleItineraryDragLeave = (e) => {
    e.preventDefault();
    setHoverItineraryIndex(null);
  };

  const handleItineraryDrop = (e, dropIndex) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedItineraryIndex === null || draggedItineraryIndex === dropIndex)
      return;

    const newItinerary = [...formData.itinerary];
    const draggedItem = newItinerary[draggedItineraryIndex];
    newItinerary.splice(draggedItineraryIndex, 1);
    newItinerary.splice(dropIndex, 0, draggedItem);

    // Reindex day numbers
    const reindexed = newItinerary.map((item, i) => ({ ...item, day: i + 1 }));
    setFormData({ ...formData, itinerary: reindexed });
    setDraggedItineraryIndex(null);
    setHoverItineraryIndex(null);
  };

  const handleItineraryDragEnd = () => {
    setDraggedItineraryIndex(null);
    setHoverItineraryIndex(null);
  };

  const [tempTag, setTempTag] = useState("");
  const addTag = (e) => {
    if ((e.key === "Enter" || e.type === "click") && tempTag) {
      e.preventDefault();
      if (!formData.tags.includes(tempTag)) {
        setFormData({ ...formData, tags: [...formData.tags, tempTag] });
      }
      setTempTag("");
    }
  };
  const removeTag = (tag) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tag),
    });
  };

  const addFaq = () => {
    setFormData({
      ...formData,
      faq: [...formData.faq, { id: Date.now(), question: "", answer: "" }],
    });
  };

  const removeFaq = (index) => {
    setFormData({
      ...formData,
      faq: formData.faq.filter((_, i) => i !== index),
    });
  };

  const handleFaqChange = (index, field, value) => {
    const newFaqs = [...formData.faq];
    newFaqs[index][field] = value;
    setFormData({ ...formData, faq: newFaqs });
  };

  // Custom Sections Handlers
  const addCustomSection = () => {
    setFormData({
      ...formData,
      customSections: [
        ...formData.customSections,
        { id: Date.now(), title: "", type: "list", content: [""] },
      ],
    });
  };

  const removeCustomSection = (index) => {
    setFormData({
      ...formData,
      customSections: formData.customSections.filter((_, i) => i !== index),
    });
  };

  const handleCustomSectionChange = (index, field, value) => {
    const newSections = [...formData.customSections];
    newSections[index][field] = value;
    setFormData({ ...formData, customSections: newSections });
  };

  const addCustomSectionItem = (sectionIndex) => {
    const newSections = [...formData.customSections];
    newSections[sectionIndex].content.push("");
    setFormData({ ...formData, customSections: newSections });
  };

  const handleCustomSectionItemChange = (sectionIndex, itemIndex, value) => {
    const newSections = [...formData.customSections];
    newSections[sectionIndex].content[itemIndex] = value;
    setFormData({ ...formData, customSections: newSections });
  };

  const removeCustomSectionItem = (sectionIndex, itemIndex) => {
    const newSections = [...formData.customSections];
    newSections[sectionIndex].content = newSections[
      sectionIndex
    ].content.filter((_, i) => i !== itemIndex);
    setFormData({ ...formData, customSections: newSections });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);

    const updatingToast = toast.loading("Updating package...", {
      duration: Infinity,
    });

    try {
      const accessToken = Cookies.get("accessToken") || Cookies.get("token");
      if (!accessToken) {
        toast.dismiss(updatingToast);
        toast.error("Authentication token not found. Please log in again.");
        setIsUpdating(false);
        return;
      }

      let uploadedImageUrls = [...formData.existingGalleryImages];

      if (formData.mainImage) {
        toast.loading("Uploading new main image...", { id: updatingToast });
        const mainImageFormData = new FormData();
        mainImageFormData.append("images", formData.mainImage);

        const mainImageResponse = await axios.post(
          `${BASE_URL}/package-tour/upload-images`,
          mainImageFormData,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "multipart/form-data",
            },
          },
        );

        if (
          mainImageResponse.data &&
          mainImageResponse.data.imageUrls &&
          mainImageResponse.data.imageUrls.length > 0
        ) {
          uploadedImageUrls.unshift(mainImageResponse.data.imageUrls[0]);
        }
      } else if (formData.existingMainImage) {
        uploadedImageUrls.unshift(formData.existingMainImage);
      }

      if (formData.imageGallary.length > 0) {
        toast.loading("Uploading new gallery images...", { id: updatingToast });
        const galleryFormData = new FormData();
        formData.imageGallary.forEach((img) => {
          galleryFormData.append("images", img.file);
        });

        const galleryResponse = await axios.post(
          `${BASE_URL}/package-tour/upload-images`,
          galleryFormData,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "multipart/form-data",
            },
          },
        );

        if (
          galleryResponse.data &&
          galleryResponse.data.imageUrls &&
          galleryResponse.data.imageUrls.length > 0
        ) {
          uploadedImageUrls.push(...galleryResponse.data.imageUrls);
        }
      }

      toast.loading("Updating package details...", { id: updatingToast });

      // Clean up custom sections - remove empty ones and filter empty content
      const cleanedCustomSections = formData.customSections
        .filter((section) => section.title && section.title.trim() !== "")
        .map((section) => ({
          ...section,
          content: section.content.filter((item) => item && item.trim() !== ""),
        }))
        .filter((section) => section.content.length > 0);

      // Clean FAQ data - remove id field for backend
      const cleanedFaq = formData.faq.map(({ id, ...faq }) => faq);

      const payload = {
        package: {
          title: formData.title,
          descriptions: formData.descriptions,
          duration: formData.duration,
          tour_type: formData.tour_type,
          rating: formData.rating,
          cost: formData.cost,
          ...(formData.category &&
            formData.category.trim() !== "" && {
              categoryId: formData.category,
            }),
          mainImage: uploadedImageUrls[0] || "",
          itinerary: formData.itinerary,
          imageGallary: uploadedImageUrls.slice(1),
          tags: formData.tags,
          faq: cleanedFaq,
          showBookingForm: formData.showBookingForm,
          customSections: cleanedCustomSections,
        },
      };

      console.log("Sending update payload:", payload);
      console.log("Update URL:", `${BASE_URL}/package-tour/${packageId}`);

      const response = await axios.put(
        `${BASE_URL}/package-tour/${packageId}`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      console.log("Update Response:", response.data);
      toast.success("Package updated successfully!", {
        id: updatingToast,
        duration: 2000,
      });

      setTimeout(() => {
        router.push("/dashboard/popular-tour-packages");
      }, 1500);
    } catch (error) {
      console.error(" Error updating package:", error);
      console.error(" Error response:", error.response?.data);
      toast.error(error.response?.data?.message || "Failed to update package", {
        id: updatingToast,
      });
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading package data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-3 sm:p-4 md:p-6 font-sans">
      <Toaster position="top-right" />
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-4 sm:mb-6 md:mb-8 bg-white p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-sm">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-blue-100 p-1.5 sm:p-2 rounded-lg text-blue-600">
              <Layout className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                Edit Package
              </h1>
              <p className="text-xs sm:text-sm text-gray-500">
                Update package information
              </p>
            </div>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition disabled:opacity-50"
              disabled={isUpdating}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isUpdating}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg text-sm sm:text-base font-semibold hover:bg-blue-700 shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUpdating ? (
                <>
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">Update Package</span>
                  <span className="sm:hidden">Update</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-4 sm:space-y-6 md:space-y-8">
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <div className="mb-4 sm:mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Package Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full text-base sm:text-lg p-2.5 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. Jomsom Muktinath Trekking"
              />
            </div>

            <div className="mb-4 sm:mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full text-base sm:text-lg p-2.5 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Detailed Description
              </label>
              <style>{`
                .prose-editor {
                  position: relative;
                }
                .prose-editor .ql-editor {
                  line-height: 1.6;
                }
                .prose-editor .ql-editor img {
                  float: right;
                  margin: -0.5rem 0 1rem 1.5rem !important;
                  max-width: 45%;
                  height: auto;
                  border-radius: 8px;
                  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                  display: block;
                }
                @media (max-width: 768px) {
                  .prose-editor .ql-editor img {
                    float: none;
                    max-width: 100%;
                    margin: 1rem 0 !important;
                  }
                }
              `}</style>
              <div className="prose-editor">
                <ReactQuill
                  key={isLoading ? "loading" : "loaded"}
                  theme="snow"
                  value={formData.descriptions}
                  onChange={handleDescriptionChange}
                  ref={descriptionQuillRef}
                  modules={descriptionModules}
                  className="h-48 sm:h-56 md:h-64 mb-12"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4 sm:mb-6">
              <h2 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                Day-to-Day Itinerary
                <span className="text-xs text-gray-500 font-normal ml-2">
                  (Drag to reorder)
                </span>
              </h2>
              <button
                type="button"
                onClick={addItineraryDay}
                className="text-sm bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg font-medium hover:bg-blue-100 transition flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Day
              </button>
            </div>

            <div className="space-y-4 sm:space-y-6 relative before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-200">
              {formData.itinerary.map((day, dIndex) => (
                <div
                  key={dIndex}
                  draggable
                  onDragStart={() => handleItineraryDragStart(dIndex)}
                  onDragOver={(e) => handleItineraryDragOver(e, dIndex)}
                  onDragLeave={handleItineraryDragLeave}
                  onDrop={(e) => handleItineraryDrop(e, dIndex)}
                  onDragEnd={handleItineraryDragEnd}
                  className={`relative pl-8 sm:pl-10 transition-all duration-200 ${
                    draggedItineraryIndex === dIndex
                      ? "opacity-40 scale-95"
                      : ""
                  } ${
                    hoverItineraryIndex === dIndex &&
                    draggedItineraryIndex !== dIndex
                      ? "transform translate-y-2"
                      : ""
                  }`}
                >
                  {/* Drop zone indicator */}
                  {hoverItineraryIndex === dIndex &&
                    draggedItineraryIndex !== dIndex && (
                      <div className="absolute -top-2 left-0 right-0 h-1 bg-blue-500 rounded-full z-20 shadow-lg" />
                    )}

                  <div className="absolute left-0 top-3 w-6 h-6 sm:w-8 sm:h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shadow-sm z-10 border-2 sm:border-4 border-white cursor-move">
                    {day.day}
                  </div>

                  <div
                    className={`bg-gray-50 border-2 rounded-lg p-3 sm:p-4 md:p-5 transition-all duration-200 group cursor-move ${
                      draggedItineraryIndex === dIndex
                        ? "border-blue-500 bg-blue-50 shadow-xl"
                        : hoverItineraryIndex === dIndex
                        ? "border-green-400 bg-green-50 shadow-lg"
                        : "border-gray-200 hover:border-blue-300"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-3">
                      <input
                        type="text"
                        placeholder="Day Title"
                        value={day.title}
                        onChange={(e) =>
                          handleItineraryChange(dIndex, "title", e.target.value)
                        }
                        className="flex-1 text-sm sm:text-base font-semibold text-gray-800 bg-transparent border-b border-transparent focus:border-blue-500 outline-none placeholder-gray-400"
                      />
                      <button
                        type="button"
                        onClick={() => removeItineraryDay(dIndex)}
                        className="text-gray-400 hover:text-red-500 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition shrink-0"
                      >
                        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <label className="text-xs font-semibold text-gray-600 mb-2 block">
                        Description
                      </label>
                      <textarea
                        value={day.description || ""}
                        onChange={(e) =>
                          handleItineraryChange(
                            dIndex,
                            "description",
                            e.target.value,
                          )
                        }
                        placeholder="Detailed description of the day..."
                        rows={3}
                        className="w-full text-sm text-gray-600 bg-white border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none resize-none"
                      />
                    </div>

                    {/* Accommodation, Meal, Elevation, Duration */}
                    <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">
                          Accommodation
                        </label>
                        <input
                          type="text"
                          value={day.accommodation || ""}
                          onChange={(e) =>
                            handleItineraryChange(
                              dIndex,
                              "accommodation",
                              e.target.value,
                            )
                          }
                          placeholder="e.g., 3star to Luxury hotels"
                          className="w-full text-xs sm:text-sm text-gray-600 bg-white border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">
                          Meal
                        </label>
                        <input
                          type="text"
                          value={day.meal || ""}
                          onChange={(e) =>
                            handleItineraryChange(
                              dIndex,
                              "meal",
                              e.target.value,
                            )
                          }
                          placeholder="e.g., Breakfast"
                          className="w-full text-xs sm:text-sm text-gray-600 bg-white border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">
                          Elevation
                        </label>
                        <input
                          type="text"
                          value={day.elevation || ""}
                          onChange={(e) =>
                            handleItineraryChange(
                              dIndex,
                              "elevation",
                              e.target.value,
                            )
                          }
                          placeholder="e.g., 3656m"
                          className="w-full text-xs sm:text-sm text-gray-600 bg-white border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">
                          Duration
                        </label>
                        <input
                          type="text"
                          value={day.duration || ""}
                          onChange={(e) =>
                            handleItineraryChange(
                              dIndex,
                              "duration",
                              e.target.value,
                            )
                          }
                          placeholder="e.g., 6-7 hours"
                          className="w-full text-xs sm:text-sm text-gray-600 bg-white border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-600 block">
                        Activities (Optional)
                      </label>
                      {day.activities.map((activity, aIndex) => (
                        <div key={aIndex} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full shrink-0"></div>
                          <input
                            type="text"
                            value={activity}
                            onChange={(e) =>
                              handleActivityChange(
                                dIndex,
                                aIndex,
                                e.target.value,
                              )
                            }
                            placeholder="Activity detail"
                            className="flex-1 text-xs sm:text-sm bg-transparent border-b border-gray-200 focus:border-blue-500 outline-none py-1"
                          />
                          <button
                            type="button"
                            onClick={() => removeActivity(dIndex, aIndex)}
                            className="text-gray-300 hover:text-red-500 shrink-0"
                            disabled={day.activities.length === 1}
                          >
                            <X className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addActivity(dIndex)}
                        className="text-xs text-blue-600 font-medium mt-2 hover:underline flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> Add Activity
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Sections */}
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4 sm:mb-6">
              <div>
                <h3 className="font-bold text-sm sm:text-base text-gray-800">
                  Custom Sections
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Add sections like "Why Travel With Us", "Cost Inclusion",
                  "Outdoor Activities", etc.
                </p>
              </div>
              <button
                type="button"
                onClick={addCustomSection}
                className="text-sm bg-green-50 text-green-600 px-3 py-1.5 rounded-lg font-medium hover:bg-green-100 transition flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Section
              </button>
            </div>

            {formData.customSections.length === 0 && (
              <div className="text-center py-8 text-gray-400 text-sm">
                No custom sections yet. Click "Add Section" to create one.
              </div>
            )}

            <div className="space-y-6">
              {formData.customSections.map((section, sIndex) => (
                <div
                  key={section.id}
                  className="border border-gray-200 rounded-lg p-4 bg-gray-50 hover:border-green-300 transition"
                >
                  <div className="flex justify-between items-start gap-2 mb-4">
                    <div className="flex-1 space-y-3">
                      <input
                        type="text"
                        placeholder="Section Title (e.g., Why Travel With Us?)"
                        value={section.title}
                        onChange={(e) =>
                          handleCustomSectionChange(
                            sIndex,
                            "title",
                            e.target.value,
                          )
                        }
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm font-semibold"
                      />
                      <select
                        value={section.type}
                        onChange={(e) =>
                          handleCustomSectionChange(
                            sIndex,
                            "type",
                            e.target.value,
                          )
                        }
                        className="w-full sm:w-auto p-2 border border-gray-300 rounded-lg text-sm bg-white"
                      >
                        <option value="list">List Items</option>
                        <option value="paragraph">Paragraph</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCustomSection(sIndex)}
                      className="text-gray-400 hover:text-red-500 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {section.type === "list" ? (
                    <div className="space-y-2">
                      {section.content.map((item, iIndex) => (
                        <div key={iIndex} className="flex items-center gap-2">
                          <span className="text-gray-400">•</span>
                          <input
                            type="text"
                            value={item}
                            onChange={(e) =>
                              handleCustomSectionItemChange(
                                sIndex,
                                iIndex,
                                e.target.value,
                              )
                            }
                            placeholder="List item..."
                            className="flex-1 p-2 border border-gray-300 rounded-lg text-sm bg-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              removeCustomSectionItem(sIndex, iIndex)
                            }
                            className="text-gray-400 hover:text-red-500"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addCustomSectionItem(sIndex)}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 mt-2"
                      >
                        <Plus className="w-4 h-4" /> Add Item
                      </button>
                    </div>
                  ) : (
                    <textarea
                      value={section.content[0] || ""}
                      onChange={(e) =>
                        handleCustomSectionItemChange(sIndex, 0, e.target.value)
                      }
                      placeholder="Enter paragraph content..."
                      rows={4}
                      className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-sm sm:text-base text-gray-800 mb-3 sm:mb-4">
              Main Cover Image
            </h3>

            {!formData.mainImagePreview && !formData.existingMainImage ? (
              <label className="border-2 border-dashed border-gray-300 rounded-lg sm:rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition h-40 sm:h-48">
                <div className="bg-blue-50 p-2 sm:p-3 rounded-full text-blue-600 mb-2 sm:mb-3">
                  <ImageIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-600">
                  Click to upload image
                </span>
                <span className="text-xs text-gray-400 mt-1">
                  SVG, PNG, JPG or GIF
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleMainImageChange}
                  accept="image/*"
                />
              </label>
            ) : (
              <div className="relative rounded-lg sm:rounded-xl overflow-hidden group h-40 sm:h-48">
                <img
                  src={formData.mainImagePreview || formData.existingMainImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  <label className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 cursor-pointer">
                    <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleMainImageChange}
                      accept="image/*"
                    />
                  </label>
                  <button
                    onClick={removeMainImage}
                    className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                  >
                    <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Gallery Upload */}
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h3 className="font-bold text-sm sm:text-base text-gray-800">
                Gallery Images
              </h3>
              <label className="cursor-pointer text-xs sm:text-sm text-blue-600 font-medium hover:underline">
                + Add Images
                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleGalleryUpload}
                  accept="image/*"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {/* Existing Gallery Images */}
              {formData.existingGalleryImages.map((img, index) => (
                <div
                  key={`existing-${index}`}
                  className="relative aspect-square rounded-lg overflow-hidden group"
                >
                  <img
                    src={img}
                    alt="Gallery"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removeExistingGalleryImage(index)}
                    className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition hover:bg-red-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {formData.imageGallary.map((img, index) => (
                <div
                  key={`new-${index}`}
                  className="relative aspect-square rounded-lg overflow-hidden group border-2 border-blue-400"
                >
                  <img
                    src={img.preview}
                    alt="Gallery"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded">
                    New
                  </div>
                  <button
                    onClick={() => removeGalleryImage(index)}
                    className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition hover:bg-red-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {formData.imageGallary.length === 0 &&
                formData.existingGalleryImages.length === 0 && (
                  <div className="col-span-3 py-4 sm:py-6 text-center text-gray-400 text-xs sm:text-sm italic bg-gray-50 rounded-lg">
                    No gallery images yet
                  </div>
                )}
            </div>
          </div>

          {/* Package Details */}
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100 space-y-3 sm:space-y-4">
            <h3 className="font-bold text-sm sm:text-base text-gray-800 border-b pb-2">
              Tour Details
            </h3>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                Duration
              </label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={16}
                />
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full pl-9 p-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="e.g. 13 Days"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                Difficulty
              </label>
              <select
                name="tour_type"
                value={formData.tour_type}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white"
              >
                <option>Easy</option>
                <option>Moderate</option>
                <option>Challenging</option>
                <option>Strenuous</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                Rating
              </label>
              <div className="relative">
                <Star
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={16}
                />
                <select
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  className="w-full pl-9 p-2 border border-gray-300 rounded-lg text-sm bg-white"
                >
                  <option>Good</option>
                  <option>Very Good</option>
                  <option>Excellent</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                Price (USD)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                <input
                  type="number"
                  name="cost"
                  value={formData.cost}
                  onChange={handleChange}
                  className="w-full pl-9 p-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Enter price in USD (e.g. 1400)"
                  min="0"
                />
              </div>
            </div>

            {/* Show Booking Form Toggle */}
            <div className="pt-3 border-t border-gray-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="showBookingForm"
                  checked={formData.showBookingForm}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      showBookingForm: e.target.checked,
                    })
                  }
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Show Booking Form
                  </span>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Display "Ask to Expert" booking form on this package page
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Tags & SEO */}
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-sm sm:text-base text-gray-800 mb-3">
              Tags & SEO
            </h3>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={tempTag}
                onChange={(e) => setTempTag(e.target.value)}
                onKeyDown={addTag}
                placeholder="Add tag..."
                className="flex-1 p-2 border border-gray-300 rounded-lg text-sm"
              />
              <button
                onClick={addTag}
                className="bg-gray-800 text-white px-3 sm:px-4 rounded-lg text-sm whitespace-nowrap"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs flex items-center gap-1 border border-gray-200"
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="hover:text-red-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-gray-800">
                  Frequently Asked Questions
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Add custom FAQ items for this package
                </p>
              </div>
              <button
                type="button"
                onClick={addFaq}
                className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5"
              >
                <Plus size={14} />
                Add FAQ
              </button>
            </div>

            {formData.faq.length > 0 ? (
              <div className="space-y-3">
                {formData.faq.map((faq, index) => (
                  <div
                    key={index}
                    className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500">
                        FAQ #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFaq(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="Remove FAQ"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Question
                        </label>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) =>
                            handleFaqChange(index, "question", e.target.value)
                          }
                          placeholder="Enter the question..."
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          Answer
                        </label>
                        <textarea
                          value={faq.answer}
                          onChange={(e) =>
                            handleFaqChange(index, "answer", e.target.value)
                          }
                          placeholder="Enter the answer..."
                          rows={2}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 px-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                <p className="text-sm text-gray-500">
                  No FAQs added yet. Click "Add FAQ" to create one.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPackage;
