"use client";
import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/Config";
import { Upload, X, Image as ImageIcon, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <div className="h-48 bg-gray-100 animate-pulse" />,
});

const HeroImageCard = ({ image, onDelete }) => (
  <div className="group relative w-full h-64 overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-200">
    <img
      src={image.url}
      alt={image.alt || "Hero image"}
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <button
      onClick={() => onDelete(image.id)}
      className="absolute top-3 right-3 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-300"
    >
      <Trash2 size={18} />
    </button>
  </div>
);

const NewImagePreview = ({ file, onRemove }) => (
  <div className="relative w-full h-64 overflow-hidden rounded-xl shadow-lg border-2 border-indigo-400">
    <img
      src={file.preview}
      alt={file.name}
      onLoad={() => URL.revokeObjectURL(file.preview)}
      className="w-full h-full object-cover"
    />
    <span className="absolute top-3 left-3 bg-indigo-500 text-white text-sm px-3 py-1.5 rounded-full font-semibold">
      New
    </span>
    <button
      onClick={() => onRemove(file.name)}
      className="absolute top-3 right-3 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all"
    >
      <X size={18} />
    </button>
  </div>
);

const AdminHomePage = () => {
  const [savedImages, setSavedImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(true);
  const [settingId, setSettingId] = useState(null);
  const [formData, setFormData] = useState({ blogContant: "" });
  const fileInputRef = useRef(null);
  const quillRef = useRef(null);

  const handleEditorChange = (content) => {
    setFormData({ ...formData, blogContant: content });
  };

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  useEffect(() => {
    const fetchHeroImages = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/settings/get`);
        console.log(response.data);
        const settings = response.data?.data || [];
        const heroSetting = settings.find((s) => s.name === "hero");

        if (heroSetting) {
          setSettingId(heroSetting.id);
          setSavedImages(heroSetting.settings?.images || []);
        }
      } catch (error) {
        console.error("Failed to fetch hero images:", error);
        toast.error("Failed to load hero images");
      } finally {
        setLoading(false);
      }
    };

    fetchHeroImages();
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith("image/")
    );

    if (files.length > 0) {
      setNewFiles((prev) => [
        ...prev,
        ...files.map((file) =>
          Object.assign(file, { preview: URL.createObjectURL(file) })
        ),
      ]);
      toast.success(`${files.length} image(s) added`);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setNewFiles((prev) => [
        ...prev,
        ...files.map((file) =>
          Object.assign(file, { preview: URL.createObjectURL(file) })
        ),
      ]);
      toast.success(`${files.length} image(s) selected`);
    }
  };

  const handleRemoveNewFile = (name) => {
    setNewFiles(newFiles.filter((file) => file.name !== name));
  };

  const handleUpload = async () => {
    if (newFiles.length === 0) {
      toast.info("No new images to upload");
      return;
    }

    try {
      const token = Cookies.get("accessToken") || Cookies.get("token");
      if (!token) {
        toast.error("Authentication required. Please login again.");
        return;
      }

      toast.loading("Uploading images...");

      const uploadedImages = [];
      for (const file of newFiles) {
        const formData = new FormData();
        formData.append("document", file);

        const response = await axios.post(`${BASE_URL}/file/single`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });

        if (response.data?.result) {
          uploadedImages.push({
            id: Date.now() + Math.random(),
            url: response.data.result,
            alt: file.name,
          });
        }
      }

      const allImages = [...savedImages, ...uploadedImages];

      // Save to database
      if (settingId) {
        await axios.patch(
          `${BASE_URL}/settings/update?id=${settingId}`,
          {
            name: "hero",
            settings: { images: allImages },
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      } else {
        const response = await axios.post(
          `${BASE_URL}/settings/create`,
          {
            name: "hero",
            settings: { images: allImages },
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setSettingId(response.data?.data?.id);
      }

      setSavedImages(allImages);
      setNewFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = "";

      toast.dismiss();
      toast.success(`Successfully uploaded ${uploadedImages.length} image(s)!`);
    } catch (error) {
      console.error("Upload Error:", error);
      toast.dismiss();
      toast.error(error.response?.data?.message || "Failed to upload images");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) {
      return;
    }

    try {
      const updatedImages = savedImages.filter((img) => img.id !== id);

      // Update database
      const token = Cookies.get("accessToken") || Cookies.get("token");
      if (token && settingId) {
        await axios.patch(
          `${BASE_URL}/settings/update?id=${settingId}`,
          {
            name: "hero",
            settings: { images: updatedImages },
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }

      setSavedImages(updatedImages);
      toast.success("Image deleted successfully!");
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("Failed to delete image");
    }
  };

  useEffect(() => {
    return () => newFiles.forEach((file) => URL.revokeObjectURL(file.preview));
  }, [newFiles]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <Toaster />
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Hero Images</h1>
          <p className="text-gray-600">
            Upload and manage your home page hero images
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10">
          <div className="flex justify-end mb-6">
            <button
              onClick={handleUpload}
              disabled={newFiles.length === 0}
              className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${
                newFiles.length === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-xl"
              }`}
            >
              <Upload size={20} />
              Upload {newFiles.length > 0 && `(${newFiles.length})`}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {savedImages.map((img) => (
              <HeroImageCard key={img.id} image={img} onDelete={handleDelete} />
            ))}
            {newFiles.map((file, index) => (
              <NewImagePreview
                key={file.name + index}
                file={file}
                onRemove={handleRemoveNewFile}
              />
            ))}
          </div>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative p-16 rounded-2xl border-4 border-dashed transition-all cursor-pointer text-center ${
              isDragging
                ? "border-indigo-500 bg-indigo-50"
                : "border-gray-300 bg-gray-50 hover:border-indigo-400 hover:bg-indigo-50"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <ImageIcon className="text-indigo-600" size={36} />
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">
                {isDragging ? "Drop your images here!" : "Upload Hero Images"}
              </h4>
              <p className="text-gray-600 mb-2">
                Drag and drop or click to browse
              </p>
              <p className="text-sm text-gray-500">Supports: JPG, PNG, JPEG</p>
            </div>
          </div>
        </div>
        {/* <div>
          <label className="block text-xl font-semibold mb-2 mt-9">
            Blog Content
          </label>
          <div className="min-h-[100px] md:min-h-[100px]">
            <ReactQuill
              ref={quillRef}
              theme="snow"
              value={formData.blogContant}
              onChange={handleEditorChange}
              modules={modules}
              className="bg-white h-96 md:h-[100px] lg:h-[200px] mb-12"
            />
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default AdminHomePage;
