"use client";

import React, {
  useState,
  useMemo,
  useRef,
  useEffect,
  useCallback,
} from "react";
import dynamic from "next/dynamic";
import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/Config";
import toast, { Toaster } from "react-hot-toast";
import "react-quill-new/dist/quill.snow.css";

const initialFormData = {
  mainTitle: "",
  slug: "",
  description: "",
  date: new Date().toISOString().split("T")[0],
  blogContant: "",
  coverImage: "",
};

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <div className="h-48 bg-gray-100 animate-pulse" />,
});

const BlogAdminPage = () => {
  const quillRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [coverFile, setCoverFile] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [blogPosts, setBlogPosts] = useState([]);
  const [editBlogSlug, setEditBlogSlug] = useState(null);

  const getToken = () => {
    return Cookies.get("accessToken") || Cookies.get("token");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setCoverFile(e.target.files[0]);
    }
  };

  const handleEditorChange = (content) => {
    setFormData({ ...formData, blogContant: content });
  };

  const handleCancelEdit = () => {
    setEditBlogSlug(null);
    setFormData(initialFormData);
    setCoverFile(null);
  };

  const fetchBlogPosts = useCallback(async () => {
    setListLoading(true);
    try {
      const token = getToken();
      const response = await axios.get(`${BASE_URL}/blog/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogPosts(response.data.data || response.data || []);
    } catch (error) {
      console.error("Fetch Blogs Error:", error);
      toast.error("Failed to load blog posts.");
      setBlogPosts([]);
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogPosts();
  }, [fetchBlogPosts]);

  const handleEdit = (postData) => {
    setEditBlogSlug(postData.slug);
    setFormData({
      mainTitle: postData.mainTitle || "",
      slug: postData.slug || "",
      description: postData.description || "",
      date: new Date(postData.date).toISOString().split("T")[0],
      blogContant: postData.blogContant || "",
      coverImage: postData.coverImage || "",
    });
    setCoverFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const imageHandler = () => {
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

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, false] }],
          ["bold", "italic", "underline"],
          ["link", "image"],
        ],
        handlers: { image: imageHandler },
      },
    }),
    []
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const accessToken = getToken();
      if (!accessToken) {
        toast.error("Authentication required");
        setLoading(false);
        return;
      }

      let finalCoverImageUrl = formData.coverImage;

      if (coverFile) {
        const uploadData = new FormData();
        uploadData.append("document", coverFile);
        const uploadRes = await axios.post(
          `${BASE_URL}/file/single`,
          uploadData,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        finalCoverImageUrl = uploadRes.data.result;
      }

      const payload = {
        ...formData,
        coverImage: finalCoverImageUrl,
      };

      let successMessage;

      if (editBlogSlug) {
        await axios.patch(`${BASE_URL}/blog/${editBlogSlug}`, payload, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });
        successMessage = "Blog updated successfully!";
      } else {
        await axios.post(`${BASE_URL}/blog/`, payload, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });
        successMessage = "Blog published successfully!";
      }

      toast.success(successMessage);
      handleCancelEdit();
      fetchBlogPosts();
    } catch (error) {
      console.error("Submit Error:", error);
      const msg =
        error.response?.data?.message ||
        `Failed to ${editBlogSlug ? "update" : "publish"}`;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postTitle) => {
    const title = postTitle || "This Blog Post";

    const confirmed = await new Promise((resolve) => {
      toast(
        (t) => (
          <div className="flex flex-col p-2 bg-white rounded-lg shadow-lg">
            <p className="text-sm font-semibold mb-3">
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
      const token = getToken();

      await axios.delete(
        `${BASE_URL}/blog/by-name?name=${encodeURIComponent(postTitle)}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(`${title} deleted successfully!`, { id: deleteToastId });
      fetchBlogPosts();
      handleCancelEdit();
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

  return (
    <>
      <Toaster position="top-center" />

      <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8 flex justify-center">
        <div className="w-full max-w-7xl">
          <div className="bg-white p-4 md:p-6 lg:p-8 rounded-xl shadow-md mb-6 md:mb-10">
            <h1 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 text-gray-800 border-b pb-2">
              {editBlogSlug
                ? `Edit Blog: ${formData.mainTitle}`
                : "Add New Blog"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Main Title
                  </label>
                  <input
                    type="text"
                    name="mainTitle"
                    value={formData.mainTitle}
                    onChange={handleChange}
                    className="w-full border p-2 md:p-3 rounded focus:outline-blue-500 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Slug
                  </label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    className="w-full border p-2 md:p-3 rounded focus:outline-blue-500 bg-gray-100 text-sm"
                    required
                    readOnly={!!editBlogSlug}
                  />
                  {editBlogSlug && (
                    <p className="text-xs text-gray-500 mt-1">
                      Slug cannot be changed
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border p-2 md:p-3 rounded focus:outline-blue-500 text-sm"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Cover Image
                </label>

                {/* Current Image Preview */}
                {formData.coverImage && !coverFile && (
                  <div className="mb-3 relative inline-block">
                    <img
                      src={formData.coverImage}
                      alt="Current cover"
                      className="w-32 h-32 object-cover rounded-lg border-2 border-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, coverImage: "" }))
                      }
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition"
                    >
                      ×
                    </button>
                  </div>
                )}

                {/* New File Preview */}
                {coverFile && (
                  <div className="mb-3 relative inline-block">
                    <img
                      src={URL.createObjectURL(coverFile)}
                      alt="New upload preview"
                      className="w-32 h-32 object-cover rounded-lg border-2 border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setCoverFile(null)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition"
                    >
                      ×
                    </button>
                    <span className="absolute -bottom-6 left-0 text-xs text-blue-600 font-semibold">
                      New Image
                    </span>
                  </div>
                )}

                {/* File Input */}
                <div className="mt-8">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg
                        className="w-10 h-10 mb-3 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span>{" "}
                        or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        PNG, JPG or JPEG (MAX. 5MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      required={!editBlogSlug && !formData.coverImage}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Blog Content
                </label>
                <div className="min-h-[400px] md:min-h-[600px]">
                  <ReactQuill
                    ref={quillRef}
                    theme="snow"
                    value={formData.blogContant}
                    onChange={handleEditorChange}
                    modules={modules}
                    className="bg-white h-96 md:h-[600px] lg:h-[900px] mb-12"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white font-bold py-2.5 md:py-3 rounded hover:bg-blue-700 transition disabled:opacity-50 text-sm md:text-base"
                >
                  {loading
                    ? "Processing..."
                    : editBlogSlug
                    ? "Update Blog Post"
                    : "Publish New Blog"}
                </button>

                {editBlogSlug && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="sm:w-40 bg-gray-300 text-gray-800 font-bold py-2.5 md:py-3 rounded hover:bg-gray-400 transition text-sm md:text-base"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="bg-white shadow-xl rounded-lg p-4 md:p-6 lg:p-8">
            <h2 className="text-lg md:text-xl lg:text-2xl font-bold mb-4 border-b pb-2">
              Your Blog Posts ({blogPosts.length})
            </h2>

            {listLoading ? (
              <div className="p-4 text-center text-sm md:text-base">
                Loading blog posts...
              </div>
            ) : blogPosts.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm md:text-base">
                No blog posts found.
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {blogPosts.map((post) => (
                  <div
                    key={post.slug}
                    className="py-3 md:py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                  >
                    <div className="flex items-start grow min-w-0 w-full sm:w-auto">
                      <img
                        src={post.coverImage || "/default-blog-cover.jpg"}
                        alt={post.mainTitle}
                        className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded mr-3 sm:mr-4 shrink-0"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/default-blog-cover.jpg";
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm md:text-base font-semibold truncate">
                          {post.mainTitle}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {new Date(post.date).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          Slug: {post.slug}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 sm:gap-4 shrink-0 w-full sm:w-auto justify-end">
                      <button
                        onClick={() => handleEdit(post)}
                        className="text-blue-600 hover:text-blue-900 font-medium text-sm px-3 py-1.5 border border-blue-600 rounded hover:bg-blue-50 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(post.mainTitle)}
                        className="text-red-600 hover:text-red-900 font-medium text-sm px-3 py-1.5 border border-red-600 rounded hover:bg-red-50 transition"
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
      </div>
    </>
  );
};

export default BlogAdminPage;
