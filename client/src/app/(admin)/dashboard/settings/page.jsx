"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

const page = ({ settingsId }) => {
  const [name, setName] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [header, setHeader] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:3000/settings/${settingsId}`
        );
        const data = response.data;

        if (data.success) {
          setName(data.data.name || "");
          setImageURL(data.data.settings?.image || "");
          setImagePreview(data.data.settings?.image || "");
          setHeader(data.data.settings?.header || "");
        }
      } catch (error) {
        console.error(
          "Error fetching settings:",
          error.response?.data || error.message
        );
        setMessage("Failed to load current settings.");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [settingsId]);

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  // Handle URL input change
  const handleURLChange = (e) => {
    setImageURL(e.target.value);
    // only use URL if no file is selected
    if (!imageFile) setImagePreview(e.target.value);
  };

  // Handle update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const finalImage = imageFile ? imagePreview : imageURL;

      const response = await axios.patch(
        `http://localhost:3000/settings/update?id=${settingsId}`,
        {
          name: name,
          settings: { image: finalImage, header },
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        setMessage("Settings updated successfully!");
      } else {
        setMessage("Failed to update settings.");
      }
    } catch (error) {
      console.error(
        "Error updating settings:",
        error.response?.data || error.message
      );
      setMessage("Failed to update settings.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded-md">
      <h2 className="text-xl font-semibold mb-4">Update Settings</h2>

      {loading && <p className="mb-2 text-sm text-gray-500">Loading...</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        {/* Header */}
        <div>
          <label className="block text-sm font-medium mb-1">Header Text</label>
          <input
            type="text"
            value={header}
            onChange={(e) => setHeader(e.target.value)}
            className="w-full border px-3 py-2 rounded"
          />
          {header && (
            <p className="mt-2 text-lg font-semibold text-gray-700">{header}</p>
          )}
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-medium mb-1">Image URL</label>
          <input
            type="text"
            value={imageURL}
            onChange={handleURLChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="Enter live image URL"
          />
        </div>

        {/* Image File */}
        <div>
          <label className="block text-sm font-medium mb-1">
            select from device
          </label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>

        {/* Preview */}
        {imagePreview && (
          <div className="mt-2">
            <p className="text-xs text-gray-500 mb-1">Preview:</p>
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-48 object-contain border rounded"
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Saving..." : "Update Settings"}
        </button>

        {message && <p className="mt-2 text-sm">{message}</p>}
      </form>
    </div>
  );
};

export default page;
