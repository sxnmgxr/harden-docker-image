"use client";
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import dynamic from "next/dynamic";
import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/Config";
import toast, { Toaster } from "react-hot-toast";
import { ImagePlus, X, Plus, Trash2 } from "lucide-react";
import "react-quill-new/dist/quill.snow.css";

const initialFormData = {
  section: "",
  status: true,
  title: "",
  subtitle: "",
  description: "",
  details: "",
  activities: "",
  category: "",
  galleryImages: [],
  faq: [],
  showBookingForm: false,
};

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <div className="h-48 bg-gray-100 animate-pulse" />,
});

const CmsAdminPage = () => {
  const descriptionQuillRef = useRef(null);
  const detailsQuillRef = useRef(null);
  const activitiesQuillRef = useRef(null);
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [editPageId, setEditPageId] = useState(null);
  const [pages, setPages] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [draggedIndex, setDraggedIndex] = useState(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .ql-editor img {
        max-width: 45%;
        height: auto;
        display: inline-block;
        margin: 10px;
        vertical-align: top;
      }
      .ql-editor img.ql-align-center {
        display: block;
        margin: 10px auto;
        max-width: 100%;
      }
      .ql-editor img.ql-align-right {
        float: right;
        margin: 0 0 10px 20px;
      }
      .ql-editor img.ql-align-left {
        float: left;
        margin: 0 20px 10px 0;
      }
      .ql-container {
        overflow: visible !important;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get(`${BASE_URL}/category/`);
      setCategories(response.data.data || []);
    } catch (error) {
      console.error("Fetch Categories Error:", error);
      toast.error("Failed to load categories.");
      setCategories([]);
    }
  }, []);

  const fetchCmsPages = useCallback(async () => {
    setListLoading(true);
    try {
      const token = Cookies.get("accessToken") || Cookies.get("token");
      const response = await axios.get(`${BASE_URL}/cms/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPages(response.data.data || []);
    } catch (error) {
      console.error("Fetch Pages Error:", error);
      toast.error("Failed to load CMS pages.");
      setPages([]);
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
    fetchCmsPages();
  }, [fetchCategories, fetchCmsPages]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleQuillChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addFaq = () => {
    setFormData((prev) => ({
      ...prev,
      faq: [...prev.faq, { id: Date.now(), question: "", answer: "" }],
    }));
  };

  const removeFaq = (index) => {
    setFormData((prev) => ({
      ...prev,
      faq: prev.faq.filter((_, i) => i !== index),
    }));
  };

  const handleFaqChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      faq: prev.faq.map((faq, i) =>
        i === index ? { ...faq, [field]: value } : faq
      ),
    }));
  };

  const handleCancelEdit = () => {
    setEditPageId(null);
    setFormData(initialFormData);
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : "No Category";
  };

  const handleEdit = (pageData) => {
    setEditPageId(pageData.section);
    setFormData({
      section: pageData.section || "",
      status: pageData.status || false,
      title: pageData.content?.title || "",
      subtitle: pageData.content?.subtitle || "",
      description: pageData.content?.description || "",
      details: pageData.content?.details || "",
      activities: pageData.content?.activities || "",
      category: pageData.categoryId || "",
      galleryImages: pageData.content?.galleryImages || [],
      faq: pageData.content?.faq || [],
      showBookingForm: pageData.content?.showBookingForm || false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const uploadToast = toast.loading(`Uploading ${files.length} image(s)...`);

    try {
      const token = Cookies.get("accessToken") || Cookies.get("token");
      const formDataObj = new FormData();
      files.forEach((file) => {
        formDataObj.append("document", file);
      });

      const response = await axios.post(
        `${BASE_URL}/file/multiple`,
        formDataObj,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const uploadedUrls = response.data.result || response.data.data || [];
      setFormData((prev) => ({
        ...prev,
        galleryImages: [...prev.galleryImages, ...uploadedUrls],
      }));

      toast.success(`${uploadedUrls.length} image(s) uploaded!`, {
        id: uploadToast,
      });
    } catch (error) {
      console.error("Gallery Upload Error:", error);
      toast.error("Failed to upload images", { id: uploadToast });
    }
  };

  const removeGalleryImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
    }));
    toast.success("Image removed");
  };

  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;

    const newImages = [...formData.galleryImages];
    const draggedImage = newImages[draggedIndex];
    newImages.splice(draggedIndex, 1);
    newImages.splice(dropIndex, 0, draggedImage);

    setFormData((prev) => ({
      ...prev,
      galleryImages: newImages,
    }));
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const cleanedFaq = formData.faq.map(({ id, ...faq }) => faq);

    const payload = {
      section: formData.section,
      content: {
        subtitle:
          formData.subtitle && formData.subtitle.trim()
            ? formData.subtitle.trim()
            : null,
        title:
          formData.title && formData.title.trim()
            ? formData.title.trim()
            : null,
        description: formData.description,
        details: formData.details,
        activities: formData.activities,
        galleryImages: formData.galleryImages,
        faq: cleanedFaq,
        showBookingForm: formData.showBookingForm,
      },
      status: formData.status,
      categoryId:
        formData.category && formData.category.trim()
          ? formData.category.trim()
          : null,
    };

    try {
      const token = Cookies.get("accessToken") || Cookies.get("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };
      let successMessage;

      if (editPageId) {
        const encodedSection = encodeURIComponent(formData.section);
        await axios.put(`${BASE_URL}/cms/${encodedSection}`, payload, config);
        successMessage = "CMS Page updated successfully!";
      } else {
        const data = await axios.post(`${BASE_URL}/cms/`, payload, config);

        console.log(data.data);
        successMessage = "CMS Page created successfully!";
      }

      toast.success(successMessage);
      handleCancelEdit();
      fetchCmsPages();
    } catch (error) {
      console.error("API Error:", error);

      let errorMessage = `Failed to ${
        editPageId ? "update" : "create"
      } CMS page`;

      if (!error.response) {
        // Network error
        errorMessage =
          "Network error: Cannot connect to the server. Please ensure the backend server is running on " +
          BASE_URL;
      } else if (error.response?.status === 403) {
        errorMessage =
          "Authorization failed. Your admin role may not be properly configured. Contact an administrator.";
      } else if (error.response?.status === 500) {
        errorMessage = "Server error. Please try again later.";
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (section) => {
    const pageToDelete = pages.find((p) => p.section === section);
    const title = pageToDelete?.content?.title || "This Page";

    const confirmed = await new Promise((resolve) => {
      toast(
        (t) => (
          <div className="flex items-center justify-center">
            <p className="text-sm font-semibold mb-2">
              Are you sure you want to delete{" "}
              <span className="text-red-600 font-bold">"{title}"</span>?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(false);
                }}
                className="px-3 py-1 text-sm rounded bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(true);
                }}
                className="px-3 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ),
        { duration: Infinity }
      );
    });

    if (!confirmed) {
      return;
    }

    const deleteToastId = toast.loading(`Deleting ${title}...`);
    try {
      const token = Cookies.get("accessToken") || Cookies.get("token");
      const encodedSection = encodeURIComponent(section);

      await axios.delete(`${BASE_URL}/cms/${encodedSection}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(`${title} deleted successfully!`, { id: deleteToastId });
      fetchCmsPages();
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error(
        error.response?.data?.message || `Failed to delete ${title}`,
        {
          id: deleteToastId,
        }
      );
    }
  };

  const getToken = () => {
    return Cookies.get("accessToken") || Cookies.get("token");
  };

  const createImageHandler = (quillRef) => {
    return () => {
      const input = document.createElement("input");
      input.setAttribute("type", "file");
      input.setAttribute("accept", "image/*");
      input.setAttribute("multiple", "multiple");
      input.click();

      input.onchange = async () => {
        const files = Array.from(input.files);
        if (files.length === 0) return;

        const data = new FormData();
        files.forEach((file) => {
          data.append("document", file);
        });

        const uploadingToast = toast.loading(
          `Uploading ${files.length} image${files.length > 1 ? "s" : ""}...`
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
            { id: uploadingToast }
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

  const descriptionModules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          [
            { align: [] },
            { align: "center" },
            { align: "right" },
            { align: "justify" },
          ],
          ["link", "image"],
          ["clean"],
        ],
        handlers: { image: createImageHandler(descriptionQuillRef) },
      },
    }),
    []
  );

  const detailsModules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          [
            { align: [] },
            { align: "center" },
            { align: "right" },
            { align: "justify" },
          ],
          ["link", "image"],
          ["clean"],
        ],
        handlers: { image: createImageHandler(detailsQuillRef) },
      },
    }),
    []
  );

  const activitiesModules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          [
            { align: [] },
            { align: "center" },
            { align: "right" },
            { align: "justify" },
          ],
          ["link", "image"],
          ["clean"],
        ],
        handlers: { image: createImageHandler(activitiesQuillRef) },
      },
    }),
    []
  );

  const filteredPages = useMemo(() => {
    if (!searchQuery.trim()) return pages;

    const query = searchQuery.toLowerCase();
    return pages.filter((page) => {
      const title = page.content?.title?.toLowerCase() || "";
      const subtitle = page.content?.subtitle?.toLowerCase() || "";
      const section = page.section?.toLowerCase() || "";

      return (
        title.includes(query) ||
        subtitle.includes(query) ||
        section.includes(query)
      );
    });
  }, [pages, searchQuery]);

  const inputClass =
    "w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500";
  const labelClass = "block text-sm font-medium text-gray-700 mt-4";

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50">
      <Toaster position="top-center" />

      <div className="bg-white shadow-xl rounded-lg p-6 mb-10">
        <h1 className="text-3xl font-bold mb-6 border-b pb-2">
          {editPageId
            ? `Edit Page: ${formData.title || editPageId}`
            : "Create New Page Content"}
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label htmlFor="section" className={labelClass}>
                Section Name
              </label>
              <input
                type="text"
                id="section"
                name="section"
                value={formData.section}
                onChange={handleInputChange}
                className={inputClass}
                placeholder="Adventure Sports"
                required
              />
            </div>
            <div className="flex items-end pb-2">
              <input
                type="checkbox"
                id="status"
                name="status"
                checked={formData.status}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded mr-2"
              />
              <label
                htmlFor="status"
                className="text-sm font-medium text-gray-700"
              >
                Publish Page
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="category" className={labelClass}>
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className={inputClass}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id || cat.id} value={cat._id || cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="title" className={labelClass}>
              Content Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className={inputClass}
              placeholder="Easy to Hard Adventure Sports"
              required
            />
          </div>

          <div>
            <label htmlFor="subtitle" className={labelClass}>
              Content Subtitle
            </label>
            <input
              type="text"
              id="subtitle"
              name="subtitle"
              value={formData.subtitle ?? ""}
              onChange={handleInputChange}
              className={inputClass}
              placeholder="Enter subtitle here"
            />
          </div>

          <div>
            <label className={labelClass}>Description </label>
            <ReactQuill
              ref={descriptionQuillRef}
              theme="snow"
              value={formData.description}
              onChange={(value) => handleQuillChange("description", value)}
              modules={descriptionModules}
              className="h-96 mb-12"
            />
          </div>

          <div>
            <label className={labelClass}>Details</label>
            <ReactQuill
              ref={detailsQuillRef}
              theme="snow"
              value={formData.details}
              onChange={(value) => handleQuillChange("details", value)}
              modules={detailsModules}
              className="h-96 mb-12"
            />
          </div>

          <div>
            <label className={labelClass}>Activities</label>
            <ReactQuill
              ref={activitiesQuillRef}
              theme="snow"
              value={formData.activities}
              onChange={(value) => handleQuillChange("activities", value)}
              modules={activitiesModules}
              className="h-96 mb-12"
            />
          </div>

          <div className="mt-8">
            <label className={labelClass}>
              Photo Gallery Images
              <span className="text-sm font-normal text-gray-500 ml-2">
                (Upload multiple images for the photo gallery)
              </span>
            </label>
            <div className="mt-2">
              <label
                htmlFor="galleryUpload"
                className="flex items-center justify-center w-full p-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <div className="text-center">
                  <ImagePlus className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">
                    Click to upload gallery images
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Multiple images supported
                  </p>
                </div>
                <input
                  id="galleryUpload"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleGalleryUpload}
                  className="hidden"
                />
              </label>
            </div>

            {formData.galleryImages.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-3">
                  Uploaded Images ({formData.galleryImages.length})
                  <span className="text-xs text-gray-500 ml-2">
                    (Drag to reorder)
                  </span>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {formData.galleryImages.map((url, index) => (
                    <div
                      key={index}
                      draggable
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`relative group aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-move ${
                        draggedIndex === index
                          ? "border-blue-500 opacity-50 scale-95"
                          : "border-gray-200 hover:border-blue-500"
                      }`}
                    >
                      <img
                        src={url}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 z-10"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* FAQ Section */}
          <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Frequently Asked Questions
              </h3>
              <button
                type="button"
                onClick={addFaq}
                className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
              >
                <Plus size={18} />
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
                          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          placeholder="Enter your question"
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
                          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          rows="3"
                          placeholder="Enter the answer"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                No FAQs added yet. Click "Add FAQ" to create one.
              </p>
            )}
          </div>

          {/* Show Booking Form Toggle */}
          <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Show Booking Form
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Display the booking form on this page
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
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
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
              </label>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 py-3 px-4 rounded-md text-white font-semibold transition duration-200 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading
                ? "Saving..."
                : editPageId
                ? "Update CMS Page"
                : "Save New CMS Page"}
            </button>

            {editPageId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="py-3 px-4 rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300 font-semibold transition duration-200"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="mt-10 bg-white shadow-xl rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 border-b pb-2">
          Existing CMS Pages ({pages.length})
        </h2>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by title, subtitle, or section..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchQuery && (
            <p className="mt-2 text-sm text-gray-600">
              Found {filteredPages.length} page
              {filteredPages.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {listLoading ? (
          <div className="p-4 text-center">Loading pages...</div>
        ) : pages.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            No CMS pages found. Start creating one!
          </div>
        ) : filteredPages.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            No pages match your search.
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredPages.map((page, index) => (
              <div
                key={page._id || `page-${index}`}
                className="py-4 flex justify-between items-center"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-base md:text-lg font-semibold truncate">
                    {page.content?.title || "N/A"}
                  </p>
                  {page.content?.subtitle && (
                    <p className="text-sm md:text-base text-gray-600 truncate">
                      {page.content.subtitle}
                    </p>
                  )}
                  <p className="text-xs md:text-sm text-gray-500 truncate">
                    {page.section} | Status: Status:{" "}
                    {page.status ? "Published" : "Draft"}
                  </p>
                  {page.categoryId && (
                    <p className="text-xs text-blue-600 mt-1">
                      Category: {getCategoryName(page.categoryId)}
                    </p>
                  )}
                </div>
                <div className="space-x-4">
                  <button
                    onClick={() => handleEdit(page)}
                    className="text-blue-600 hover:text-blue-900 font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(page.section)}
                    className="text-red-600 hover:text-red-900 font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CmsAdminPage;
