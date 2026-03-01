"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Clock,
  Plus,
  Edit,
  Trash2,
  MapPin,
  AlertCircle,
  X,
  AlertTriangle,
} from "lucide-react";
import { BASE_URL } from "@/config/Config";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import Cookies from "js-cookie";

const Packages = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    package: null,
  });
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchAllPackages = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/package-tour/`);
        if (res.data.data) {
          setData(res.data.data);
        } else if (Array.isArray(res.data)) {
          setData(res.data);
        } else {
          setData([]);
        }
      } catch (error) {
        console.error("Error fetching packages:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPackages();
  }, []);

  const openDeleteModal = (pkg) => {
    const item = pkg.package || pkg;
    const packageId = pkg._id || pkg.id;
    setDeleteModal({
      isOpen: true,
      package: { ...item, id: packageId },
    });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, package: null });
  };

  const handleDelete = async () => {
    if (!deleteModal.package) return;

    setIsDeleting(true);
    const deletingToast = toast.loading("Deleting package...", {
      style: {
        background: "#3b82f6",
        color: "#ffffff",
        fontWeight: "600",
        borderRadius: "12px",
        padding: "16px",
      },
    });

    try {
      const accessToken = Cookies.get("accessToken") || Cookies.get("token");
      if (!accessToken) {
        toast.error("Authentication token not found. Please log in again.", {
          id: deletingToast,
          icon: "🔐",
          duration: 4000,
        });
        setIsDeleting(false);
        return;
      }

      await axios.delete(`${BASE_URL}/package-tour/${deleteModal.package.id}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      setData((prevData) => {
        return prevData.filter((pkg) => {
          const currentId = pkg._id || pkg.id;
          return currentId !== deleteModal.package.id;
        });
      });

      toast.success("Package deleted successfully!", {
        id: deletingToast,
        icon: "✅",
        duration: 3000,
        style: {
          background: "#10b981",
          color: "#ffffff",
          fontWeight: "600",
          borderRadius: "12px",
          padding: "16px",
        },
      });

      closeDeleteModal();
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to delete package. Please try again.",
        {
          id: deletingToast,
          icon: "❌",
          duration: 4000,
          style: {
            background: "#ef4444",
            color: "#ffffff",
            fontWeight: "600",
            borderRadius: "12px",
            padding: "16px",
          },
        }
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = (id) => {
    router.push(`/dashboard/popular-tour-packages/update/${id}`);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="text-gray-600 font-medium">Loading packages...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
        <AlertCircle className="w-12 h-12 text-red-500 mb-2" />
        <div className="text-lg text-gray-800 font-semibold">
          Error Loading Data
        </div>
        <p className="text-gray-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-3 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
              Popular Tour Packages
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm">
              Manage your tour listings efficiently
            </p>
          </div>
          <button
            onClick={() => router.push("/dashboard/popular-tour-packages/add")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            Add New Package
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {data.map((pkg, index) => {
            const item = pkg.package || pkg;
            const packageId = pkg._id || pkg.id;

            return (
              <div
                key={packageId || index}
                className="group flex flex-col bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300"
              >
                <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                  <img
                    src={item.mainImage || item.image || "/bhutan.jpg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-white/90 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full text-xs font-bold text-emerald-600 shadow-sm">
                    {item.tourType || "Featured"}
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex flex-col grow">
                  <div className="mb-3">
                    <h2 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-1 mb-1">
                      {item.title || "Untitled Package"}
                    </h2>
                    <div className="flex items-center text-xs text-gray-500">
                      <MapPin className="w-3 h-3 mr-1" />
                      {item.location || "Nepal"}
                      <span className="mx-2">•</span>
                      <span className="text-yellow-500 font-bold">
                        ★ {item.rating || "5.0"}
                      </span>
                    </div>
                  </div>

                  <div
                    className="text-xs sm:text-sm text-gray-600 mb-4 line-clamp-2"
                    dangerouslySetInnerHTML={{
                      __html:
                        item.descriptions ||
                        item.description ||
                        "No description available.",
                    }}
                  />

                  <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-500 mb-4 sm:mb-6 border-t pt-3 mt-auto">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
                      {item.duration || "N/A"}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
                      {item.tour_type || "Adventure"}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <button
                      onClick={() => handleEdit(packageId)}
                      className="flex items-center justify-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-600 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors"
                      title="Edit Package"
                    >
                      <Edit className="w-3 h-3 sm:w-4 sm:h-4" /> Edit
                    </button>

                    <button
                      onClick={() => openDeleteModal(pkg)}
                      className="flex items-center justify-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors"
                      title="Delete Package"
                    >
                      <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {!loading && data.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
              <div className="bg-gray-100 p-4 rounded-full mb-3">
                <Plus className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 font-medium">No packages found</p>
              <button
                onClick={() =>
                  router.push("/dashboard/popular-tour-packages/add")
                }
                className="mt-2 text-emerald-600 hover:underline text-sm"
              >
                Create your first package
              </button>
            </div>
          )}
        </div>
      </div>

      {deleteModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all">
            <div className="relative p-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="bg-red-100 p-3 rounded-full shrink-0">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                    Delete Package?
                  </h3>
                  <p className="text-sm text-gray-500 mt-0.5">
                    This action cannot be undone
                  </p>
                </div>
                <button
                  onClick={closeDeleteModal}
                  disabled={isDeleting}
                  className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50 shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  You are about to delete:
                </p>
                <p className="font-semibold text-gray-900 text-base wrap-break-words">
                  {deleteModal.package?.title || "Untitled Package"}
                </p>
                {deleteModal.package?.duration && (
                  <p className="text-xs text-gray-500 mt-1">
                    Duration: {deleteModal.package.duration}
                  </p>
                )}
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-red-800">
                  <strong>Warning:</strong> All package data, images, and
                  itinerary details will be permanently removed from the system.
                </p>
              </div>

              <p className="text-sm text-gray-600">
                Are you absolutely sure you want to proceed with this deletion?
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-b-2xl flex flex-col sm:flex-row gap-3">
              <button
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Yes, Delete Package
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <Toaster position="top-right" />
    </div>
  );
};

export default Packages;
