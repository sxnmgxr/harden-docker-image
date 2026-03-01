"use client";
import React, { useState, useEffect, useMemo } from "react";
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
  Layers,
  DollarSign,
  Type,
  List,
  CheckCircle2,
  AlertCircle,
  Image as ImageIconLucide,
  ArrowLeft,
} from "lucide-react";
import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/Config";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div className="h-64 bg-gray-50 animate-pulse rounded-lg border border-gray-200" />
  ),
});

const CreatePackage = () => {
  const router = useRouter();
  const [isPublishing, setIsPublishing] = useState(false);
  const [categories, setCategories] = useState([]);
  const [cmsPages, setCmsPages] = useState([]);
  const [errors, setErrors] = useState({});
  const [tempTag, setTempTag] = useState("");
  const [draggedItineraryIndex, setDraggedItineraryIndex] = useState(null);
  const [hoverItineraryIndex, setHoverItineraryIndex] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    descriptions: "",
    duration: "",
    tour_type: "Challenging",
    rating: "Excellent",
    category: "",
    section: "",
    cost: "",
    mainImage: null,
    mainImagePreview: "",
    itinerary: [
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
    tags: [],
    faq: [],
    showBookingForm: false,
    customSections: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = Cookies.get("accessToken") || Cookies.get("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        const [categoryRes, cmsRes] = await Promise.all([
          axios.get(`${BASE_URL}/category/`),
          axios.get(`${BASE_URL}/cms/`, { headers }),
        ]);

        setCategories(categoryRes.data.data || []);
        setCmsPages(cmsRes.data.data || []);
      } catch (error) {
        console.error("Data Fetch Error:", error);
        toast.error("Failed to load initial data.");
      }
    };
    fetchData();
  }, []);

  const availableSections = useMemo(() => {
    if (!formData.category) return [];
    return cmsPages.filter(
      (page) =>
        String(page.categoryId) === String(formData.category) && page.section,
    );
  }, [formData.category, cmsPages]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "category") {
      setFormData({ ...formData, category: value, section: "" });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleDescriptionChange = (value) => {
    setFormData({ ...formData, descriptions: value });
    if (errors.descriptions) {
      setErrors({ ...errors, descriptions: "" });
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
      });
      if (errors.mainImage) setErrors({ ...errors, mainImage: "" });
    }
  };

  const removeMainImage = () => {
    setFormData({ ...formData, mainImage: null, mainImagePreview: "" });
  };

  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newImages = files.map((file) => ({
        file: file,
        preview: URL.createObjectURL(file),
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!formData.title || formData.title.trim().length < 5)
      newErrors.title = "Title must be at least 5 characters";
    if (!formData.category) newErrors.category = "Category is required";
    if (
      !formData.descriptions ||
      formData.descriptions.replace(/<[^>]*>/g, "").trim().length < 20
    )
      newErrors.descriptions = "Description is too short";
    if (!formData.duration) newErrors.duration = "Duration is required";
    if (!formData.mainImage)
      newErrors.mainImage = "Main cover image is required";
    if (!formData.cost) newErrors.cost = "Cost is required";

    formData.itinerary.forEach((day, i) => {
      if (!day.title || day.title.trim().length < 3)
        newErrors[`itinerary_${i}_title`] = "Day title required";
      day.activities.forEach((act, j) => {
        if (!act || act.trim().length < 3)
          newErrors[`itinerary_${i}_activity_${j}`] = "Activity required";
      });
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix validation errors");
      return;
    }

    setIsPublishing(true);
    const publishingToast = toast.loading("Publishing package...", {
      duration: Infinity,
    });

    try {
      const accessToken = Cookies.get("accessToken") || Cookies.get("token");
      if (!accessToken) throw new Error("Authentication failed");

      const uploadedImageUrls = [];

      if (formData.mainImage) {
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
        if (mainImageResponse.data?.imageUrls?.[0]) {
          uploadedImageUrls.push(mainImageResponse.data.imageUrls[0]);
        }
      }

      if (formData.imageGallary.length > 0) {
        const galleryFormData = new FormData();
        formData.imageGallary.forEach((img) =>
          galleryFormData.append("images", img.file),
        );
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
        if (galleryResponse.data?.imageUrls) {
          uploadedImageUrls.push(...galleryResponse.data.imageUrls);
        }
      }

      const cleanedCustomSections = formData.customSections
        .filter((section) => section.title && section.title.trim() !== "")
        .map((section) => ({
          ...section,
          content: section.content.filter((item) => item && item.trim() !== ""),
        }))
        .filter((section) => section.content.length > 0);

      const finalTags = [...formData.tags];
      if (formData.section && !finalTags.includes(formData.section)) {
        finalTags.push(formData.section);
      }

      // Clean FAQ data - remove id field for backend
      const cleanedFaq = formData.faq.map(({ id, ...faq }) => faq);

      const payload = {
        package: {
          title: formData.title,
          descriptions: formData.descriptions,
          duration: formData.duration,
          tour_type: formData.tour_type,
          rating: formData.rating,
          categoryId: Number(formData.category),
          cost: formData.cost,
          mainImage: uploadedImageUrls[0] || "",
          itinerary: formData.itinerary,
          imageGallary: uploadedImageUrls.slice(1),
          tags: finalTags,
          faq: cleanedFaq,
          showBookingForm: formData.showBookingForm,
          customSections: cleanedCustomSections,
        },
      };

      await axios.post(`${BASE_URL}/package-tour/`, payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });

      toast.success("Package published successfully!", { id: publishingToast });
      setTimeout(() => {
        router.push("/dashboard/popular-tour-packages");
      }, 1000);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to create package", {
        id: publishingToast,
      });
      setIsPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8 font-sans text-gray-800">
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />

      <header className="max-w-7xl mx-auto mb-8  p-4 sm:p-6 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] sticky top-4 z-40 backdrop-blur-sm  border border-gray-100">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="bg-blue-600 p-3 rounded-xl text-white shadow-lg shadow-blue-200 hidden sm:block">
              <Layout className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                Create New Package
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                Design a new travel experience
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="hidden sm:block px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isPublishing}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-black shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isPublishing ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              <span>Publish Package</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6 sm:space-y-8">
            <div className="border-b border-gray-100 pb-6 mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-gray-900">
                <Type className="w-5 h-5 text-blue-500" />
                Basic Information
              </h2>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Package Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full text-lg p-3.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all ${
                  errors.title ? "border-red-500 bg-red-50" : "border-gray-200"
                }`}
                placeholder="Ex: Everest Base Camp Trek"
              />
              {errors.title && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.title}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Layers className="absolute left-3.5 top-3.5 text-gray-400 w-5 h-5" />
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`w-full pl-10 p-3.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none appearance-none cursor-pointer transition-all ${
                      errors.category ? "border-red-500" : "border-gray-200"
                    }`}
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Section{" "}
                  <span className="text-xs font-normal text-gray-400">
                    (Filtered by Category)
                  </span>
                </label>
                <div className="relative">
                  <List className="absolute left-3.5 top-3.5 text-gray-400 w-5 h-5" />
                  <select
                    name="section"
                    value={formData.section}
                    onChange={handleChange}
                    disabled={!formData.category}
                    className="w-full pl-10 p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none appearance-none cursor-pointer disabled:bg-gray-100 disabled:text-gray-400 transition-all"
                  >
                    <option value="">
                      {formData.category
                        ? availableSections.length > 0
                          ? "Select Section"
                          : "No Sections Available"
                        : "Select Category First"}
                    </option>
                    {availableSections.map((page, idx) => (
                      <option key={idx} value={page.section}>
                        {page.section}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Detailed Description <span className="text-red-500">*</span>
              </label>
              <div
                className={`prose-editor border rounded-xl overflow-hidden ${
                  errors.descriptions
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-gray-200"
                }`}
              >
                <ReactQuill
                  theme="snow"
                  value={formData.descriptions}
                  onChange={handleDescriptionChange}
                  className="h-64 bg-white"
                />
              </div>
              {errors.descriptions && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.descriptions}
                </p>
              )}
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
              <h2 className="text-xl font-bold flex items-center gap-2 text-gray-900">
                <MapPin className="w-5 h-5 text-blue-500" />
                Itinerary
                <span className="text-xs text-gray-500 font-normal ml-2">
                  (Drag to reorder)
                </span>
              </h2>
              <button
                type="button"
                onClick={addItineraryDay}
                className="group flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all font-semibold text-sm"
              >
                <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                Add Day
              </button>
            </div>

            <div className="space-y-6">
              {formData.itinerary.map((day, dIndex) => (
                <div
                  key={dIndex}
                  draggable
                  onDragStart={() => handleItineraryDragStart(dIndex)}
                  onDragOver={(e) => handleItineraryDragOver(e, dIndex)}
                  onDragLeave={handleItineraryDragLeave}
                  onDrop={(e) => handleItineraryDrop(e, dIndex)}
                  onDragEnd={handleItineraryDragEnd}
                  className={`relative pl-6 sm:pl-12 transition-all duration-200 ${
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

                  <div className="absolute left-0 sm:left-2 top-0 bottom-0 w-0.5 bg-gray-200 rounded-full" />
                  <div className="absolute left-1.25 sm:left-px top-6 w-6 h-6 bg-white border-2 border-blue-600 rounded-full flex items-center justify-center z-10 cursor-move">
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                  </div>

                  <div
                    className={`bg-white border-2 rounded-xl p-5 transition-all duration-300 group cursor-move ${
                      draggedItineraryIndex === dIndex
                        ? "border-blue-500 bg-blue-50 shadow-xl"
                        : hoverItineraryIndex === dIndex
                        ? "border-green-400 bg-green-50 shadow-lg"
                        : "border-gray-200 hover:border-blue-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      <div className="w-20 pt-2">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                          Day {day.day}
                        </span>
                      </div>
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder="Title of the day (e.g., Arrival in Kathmandu)"
                          value={day.title}
                          onChange={(e) =>
                            handleItineraryChange(
                              dIndex,
                              "title",
                              e.target.value,
                            )
                          }
                          className={`w-full text-base font-semibold text-gray-900 border-b border-gray-200 focus:border-blue-500 outline-none pb-1 placeholder-gray-300 transition-colors ${
                            errors[`itinerary_${dIndex}_title`]
                              ? "border-red-300"
                              : ""
                          }`}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItineraryDay(dIndex)}
                        className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Description */}
                    <div className="pl-0 sm:pl-24 mb-4">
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
                        className="w-full text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none resize-none"
                      />
                    </div>

                    {/* Accommodation, Meal, Elevation, Duration */}
                    <div className="pl-0 sm:pl-24 mb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-2 block">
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
                          className="w-full text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-2 block">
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
                          className="w-full text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-2 block">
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
                          className="w-full text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-2 block">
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
                          className="w-full text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
                        />
                      </div>
                    </div>

                    <div className="pl-0 sm:pl-24 space-y-3">
                      <label className="text-xs font-semibold text-gray-600 block">
                        Activities (Optional)
                      </label>
                      {day.activities.map((activity, aIndex) => (
                        <div key={aIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-2.5 shrink-0" />
                          <div className="flex-1">
                            <textarea
                              value={activity}
                              onChange={(e) =>
                                handleActivityChange(
                                  dIndex,
                                  aIndex,
                                  e.target.value,
                                )
                              }
                              placeholder="Describe activity..."
                              rows={1}
                              className={`w-full text-sm text-gray-600 bg-gray-50 border rounded-lg p-2 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none resize-none overflow-hidden ${
                                errors[`itinerary_${dIndex}_activity_${aIndex}`]
                                  ? "border-red-300 bg-red-50"
                                  : "border-gray-200"
                              }`}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeActivity(dIndex, aIndex)}
                            className="p-1.5 text-gray-300 hover:text-red-500 transition-colors"
                            disabled={day.activities.length === 1}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addActivity(dIndex)}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline decoration-blue-200 underline-offset-4 flex items-center gap-1 mt-2"
                      >
                        <Plus className="w-3 h-3" /> Add another activity
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                Custom Sections
              </h3>
              <button
                type="button"
                onClick={addCustomSection}
                className="text-sm px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Section
              </button>
            </div>

            <div className="space-y-6">
              {formData.customSections.map((section, sIndex) => (
                <div
                  key={section.id}
                  className="p-5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Header (e.g., Includes)"
                        value={section.title}
                        onChange={(e) =>
                          handleCustomSectionChange(
                            sIndex,
                            "title",
                            e.target.value,
                          )
                        }
                        className="w-full p-2.5 border border-gray-300 rounded-lg text-sm font-bold text-gray-800 focus:ring-2 focus:ring-blue-100 outline-none"
                      />
                    </div>
                    <div className="w-full sm:w-40">
                      <select
                        value={section.type}
                        onChange={(e) =>
                          handleCustomSectionChange(
                            sIndex,
                            "type",
                            e.target.value,
                          )
                        }
                        className="w-full p-2.5 border border-gray-300 rounded-lg text-sm bg-white"
                      >
                        <option value="list">List View</option>
                        <option value="paragraph">Text Block</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCustomSection(sIndex)}
                      className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {section.type === "list" ? (
                    <div className="space-y-3">
                      {section.content.map((item, iIndex) => (
                        <div key={iIndex} className="flex gap-3">
                          <span className="text-gray-400 mt-2">•</span>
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
                            placeholder="List item description..."
                            className="flex-1 p-2 border border-gray-200 rounded-lg text-sm focus:border-blue-400 outline-none"
                          />
                          <button
                            onClick={() =>
                              removeCustomSectionItem(sIndex, iIndex)
                            }
                            className="text-gray-300 hover:text-red-500"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addCustomSectionItem(sIndex)}
                        className="text-xs font-semibold text-blue-600 uppercase tracking-wide flex items-center gap-1 mt-2 hover:text-blue-800"
                      >
                        <Plus className="w-3 h-3" /> Add Item
                      </button>
                    </div>
                  ) : (
                    <textarea
                      value={section.content[0] || ""}
                      onChange={(e) =>
                        handleCustomSectionItemChange(sIndex, 0, e.target.value)
                      }
                      placeholder="Enter content text..."
                      rows={3}
                      className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:border-blue-400 outline-none"
                    />
                  )}
                </div>
              ))}
              {formData.customSections.length === 0 && (
                <div className="text-center py-10 bg-white border-2 border-dashed border-gray-200 rounded-xl">
                  <p className="text-gray-400 text-sm">
                    Enhance your package details by adding custom sections.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ImageIconLucide className="w-5 h-5 text-blue-500" />
              Cover Image
            </h3>
            <div
              className={`relative group ${
                errors.mainImage ? "ring-2 ring-red-500 rounded-xl" : ""
              }`}
            >
              {!formData.mainImagePreview ? (
                <label className="flex flex-col items-center justify-center h-52 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 hover:border-blue-400 transition-all duration-300">
                  <div className="bg-blue-50 p-3 rounded-full mb-3 text-blue-500">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-gray-600">
                    Upload Cover
                  </span>
                  <span className="text-xs text-gray-400 mt-1">
                    Max 5MB (JPG, PNG)
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleMainImageChange}
                    accept="image/*"
                  />
                </label>
              ) : (
                <div className="relative h-52 rounded-xl overflow-hidden shadow-md">
                  <img
                    src={formData.mainImagePreview}
                    alt="Cover"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button
                      onClick={removeMainImage}
                      className="bg-red-500 text-white p-2.5 rounded-full hover:bg-red-600 shadow-lg transform hover:scale-110 transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
            {errors.mainImage && (
              <p className="mt-2 text-xs text-red-600 font-medium">
                Cover image is required
              </p>
            )}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Gallery</h3>
              <label className="cursor-pointer text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
                + Add Photos
                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleGalleryUpload}
                  accept="image/*"
                />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {formData.imageGallary.map((img, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg overflow-hidden group shadow-sm border border-gray-100"
                >
                  <img
                    src={img.preview}
                    alt="Gallery"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removeGalleryImage(index)}
                    className="absolute top-1 right-1 bg-black/60 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {formData.imageGallary.length === 0 && (
                <div className="col-span-3 h-24 flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg text-gray-400 text-xs font-medium">
                  No images added
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
            <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">
              Tour Specifics
            </h3>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                Duration
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className={`w-full pl-9 p-2.5 bg-gray-50 border rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 ${
                    errors.duration ? "border-red-500" : "border-gray-200"
                  }`}
                  placeholder="Ex: 12 Days"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                Total Cost
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  name="cost"
                  value={formData.cost}
                  onChange={handleChange}
                  className={`w-full pl-9 p-2.5 bg-gray-50 border rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 ${
                    errors.cost ? "border-red-500" : "border-gray-200"
                  }`}
                  placeholder="Ex: 1400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  Difficulty
                </label>
                <select
                  name="tour_type"
                  value={formData.tour_type}
                  onChange={handleChange}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium outline-none cursor-pointer"
                >
                  <option>Easy</option>
                  <option>Moderate</option>
                  <option>Challenging</option>
                  <option>Strenuous</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  Rating
                </label>
                <div className="relative">
                  <Star className="absolute left-2.5 top-2.5 text-yellow-500 w-4 h-4 fill-yellow-500" />
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="w-full pl-8 p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium outline-none cursor-pointer"
                  >
                    <option>Good</option>
                    <option>Very Good</option>
                    <option>Excellent</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Tags & SEO */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3">SEO & Tags</h3>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={tempTag}
                onChange={(e) => setTempTag(e.target.value)}
                onKeyDown={addTag}
                placeholder="Type tag & hit enter..."
                className="flex-1 p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-100 outline-none"
              />
              <button
                onClick={addTag}
                className="bg-gray-900 text-white px-4 rounded-lg text-sm font-medium hover:bg-black transition-colors"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 border border-blue-100"
                >
                  #{tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="hover:text-red-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {formData.tags.length === 0 && (
                <span className="text-xs text-gray-400 italic">
                  No tags added yet.
                </span>
              )}
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-gray-800 flex items-center gap-2">
                  <AlertCircle size={18} className="text-blue-600" />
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
              <div className="space-y-4">
                {formData.faq.map((faq, index) => (
                  <div
                    key={faq.id}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xs font-semibold text-gray-500">
                        FAQ #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFaq(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="Remove FAQ"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                          Question
                        </label>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) =>
                            handleFaqChange(index, "question", e.target.value)
                          }
                          placeholder="Enter the question..."
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                          Answer
                        </label>
                        <textarea
                          value={faq.answer}
                          onChange={(e) =>
                            handleFaqChange(index, "answer", e.target.value)
                          }
                          placeholder="Enter the answer..."
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 px-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                <AlertCircle size={32} className="text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">
                  No FAQs added yet. Click "Add FAQ" to create one.
                </p>
              </div>
            )}
          </div>

          {/* Show Booking Form Toggle */}
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-sm border border-gray-100">
            <div className="pt-4 border-t border-gray-100">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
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
                    className="sr-only peer"
                  />
                  <div className="w-10 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                </div>
                <div className="flex-1">
                  <span className="text-sm font-bold text-gray-700 block group-hover:text-green-600 transition-colors">
                    Show Booking Form
                  </span>
                  <span className="text-xs text-gray-500">
                    Display "Ask to Expert" booking form on public page
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePackage;