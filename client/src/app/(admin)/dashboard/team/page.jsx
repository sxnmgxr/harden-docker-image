"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/Config";
import toast, { Toaster } from "react-hot-toast";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <div className="h-48 bg-gray-100 animate-pulse" />,
});

const initialFormData = {
  name: "",
  designation: "",
  description: "",
  imageUrl: "",
};

const TeamMemberAdminPage = () => {
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [photoFile, setPhotoFile] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [teamMembers, setTeamMembers] = useState([]);
  const [editMemberName, setEditMemberName] = useState(null);

  const getToken = () => {
    return Cookies.get("accessToken") || Cookies.get("token");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDescriptionChange = (value) => {
    setFormData({ ...formData, description: value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoFile(e.target.files[0]);
    }
  };

  const handleCancelEdit = () => {
    setEditMemberName(null);
    setFormData(initialFormData);
    setPhotoFile(null);
  };

  const fetchTeamMembers = useCallback(async () => {
    setListLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}/team/`);

      const members =
        response.data?.teams || response.data?.data || response.data || [];

      console.log("Team Members Response:", response.data);

      setTeamMembers(Array.isArray(members) ? members : []);
    } catch (error) {
      console.error("Fetch Team Members Error:", error);
      toast.error("Failed to load team members.");
      setTeamMembers([]);
    } finally {
      setListLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchTeamMembers();
  }, [fetchTeamMembers]);

  const handleEdit = (memberData) => {
    setEditMemberName(memberData.name);
    setFormData({
      name: memberData.name || "",
      designation: memberData.designation || "",
      description: memberData.description || "",
      imageUrl: memberData.imageUrl || "",
    });
    setPhotoFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

      let finalImageUrl = formData.imageUrl;

      if (photoFile) {
        const uploadData = new FormData();
        uploadData.append("document", photoFile);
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
        finalImageUrl = uploadRes.data.result;
      }

      const payload = {
        name: formData.name,
        designation: formData.designation,
        description: formData.description,
        imageUrl: finalImageUrl,
      };

      let successMessage;

      if (editMemberName) {
        await axios.put(
          `${BASE_URL}/team/${encodeURIComponent(editMemberName)}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          }
        );
        successMessage = "Team member updated successfully!";
      } else {
        await axios.post(`${BASE_URL}/team/`, payload, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });
        successMessage = "New team member added successfully!";
      }

      toast.success(successMessage);
      handleCancelEdit();
      fetchTeamMembers();
    } catch (error) {
      console.error("Submit Error:", error);
      const msg =
        error.response?.data?.message ||
        `Failed to ${editMemberName ? "update" : "add"} team member`;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (memberName) => {
    const title = memberName || "This Team Member";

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

      await axios.delete(`${BASE_URL}/team/${encodeURIComponent(memberName)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(`${title} deleted successfully!`, { id: deleteToastId });
      fetchTeamMembers();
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
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-md mb-10">
            <h1 className="text-xl md:text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
              {editMemberName
                ? `Edit Team Member: ${formData.name}`
                : "Add New Team Member"}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border p-2 rounded focus:outline-blue-500 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className="w-full border p-2 rounded focus:outline-blue-500 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Description
                </label>
                <div className="min-h-[300px]">
                  <ReactQuill
                    theme="snow"
                    value={formData.description}
                    onChange={handleDescriptionChange}
                    className="bg-white h-64"
                    modules={{
                      toolbar: [
                        [{ header: [1, 2, 3, false] }],
                        ["bold", "italic", "underline", "strike"],
                        [{ list: "ordered" }, { list: "bullet" }],
                        ["link"],
                        ["clean"],
                      ],
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Profile Photo
                </label>

                {formData.imageUrl && !photoFile && (
                  <div className="mb-3 relative inline-block">
                    <img
                      src={formData.imageUrl}
                      alt="Current profile"
                      className="w-32 h-32 object-cover rounded-lg border-2 border-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, imageUrl: "" }))
                      }
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition"
                    >
                      ×
                    </button>
                  </div>
                )}

                {photoFile && (
                  <div className="mb-3 relative inline-block">
                    <img
                      src={URL.createObjectURL(photoFile)}
                      alt="New upload preview"
                      className="w-32 h-32 object-cover rounded-lg border-2 border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setPhotoFile(null)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition"
                    >
                      ×
                    </button>
                    <span className="absolute -bottom-6 left-0 text-xs text-blue-600 font-semibold">
                      New Image
                    </span>
                  </div>
                )}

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
                      required={!editMemberName && !formData.imageUrl}
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700 transition disabled:opacity-50 text-base"
                >
                  {loading
                    ? "Processing..."
                    : editMemberName
                    ? "Update Team Member"
                    : "Add New Team Member"}
                </button>

                {editMemberName && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="sm:w-40 bg-gray-300 text-gray-800 font-bold py-3 rounded hover:bg-gray-400 transition text-base"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="bg-white shadow-xl rounded-lg p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold mb-4 border-b pb-2">
              All Team Members ({teamMembers.length})
            </h2>

            {listLoading ? (
              <div className="p-4 text-center">Loading team members...</div>
            ) : teamMembers.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                No team members found.
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {teamMembers.map((member) => (
                  <div
                    key={member.name}
                    className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center"
                  >
                    <div className="flex items-start grow mb-3 sm:mb-0 min-w-0">
                      <img
                        src={member.imageUrl || "/default-profile.jpg"}
                        alt={member.name}
                        className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full mr-4 shrink-0 bg-gray-200"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/default-profile.jpg";
                        }}
                      />
                      <div className="min-w-0">
                        <p className="text-base font-semibold truncate">
                          {member.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {member.designation}
                        </p>
                        <div
                          className="text-xs text-gray-400 mt-1 line-clamp-2"
                          dangerouslySetInnerHTML={{
                            __html:
                              member.description?.substring(0, 100) +
                              (member.description?.length > 100 ? "..." : ""),
                          }}
                        />
                      </div>
                    </div>

                    <div className="space-x-4 flex shrink-0">
                      <button
                        onClick={() => handleEdit(member)}
                        className="text-blue-600 hover:text-blue-900 font-medium text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(member.name)}
                        className="text-red-600 hover:text-red-900 font-medium text-sm"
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

export default TeamMemberAdminPage;
