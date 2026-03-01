
"use client";

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Cookies from "js-cookie";

import { BASE_URL } from "@/config/Config";
import toast, { Toaster } from "react-hot-toast";

const ReviewAdminPage = () => {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [listLoading, setListLoading] = useState(true);

 
  const getToken = () => {
    return Cookies.get("accessToken") || Cookies.get("token");
  };

  const fetchReviewsAndRating = useCallback(async () => {
    setListLoading(true);
    const token = getToken();
    const headers = { Authorization: `Bearer ${token}` };

    try {

      const reviewsResponse = await axios.get(`${BASE_URL}/review/`, {
        headers,
      });
      setReviews(reviewsResponse.data.data || []);

    
      const ratingResponse = await axios.get(
        `${BASE_URL}/review/average-rating`,
        {
          headers,
        }
      );
    
      const avgRating = parseFloat(ratingResponse.data.averageRating) || 0;
      setAverageRating(avgRating);
    } catch (error) {
      console.error("Fetch Reviews Error:", error);
      toast.error("Failed to load reviews or average rating.");
      setReviews([]);
      setAverageRating(0);
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviewsAndRating();
  }, [fetchReviewsAndRating]);


  const handleDeleteReview = async (reviewId, guestName) => {
    const title = guestName || "This Review";

 
    const confirmed = await new Promise((resolve) => {
      toast(
        (t) => (
          <div className="flex flex-col p-2 bg-white rounded-lg shadow-lg">
            <p className="text-sm font-semibold mb-3">
              Are you sure you want to delete{" "}
              <span className="text-red-600 font-bold">"{title}"</span>'s
              review?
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

 
    const deleteToastId = toast.loading(`Deleting review by ${title}...`);
    try {
      const token = getToken();

      
      await axios.delete(`${BASE_URL}/review/${reviewId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(`Review by ${title} deleted successfully!`, {
        id: deleteToastId,
      });
    
      fetchReviewsAndRating();
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error(
        error.response?.data?.message || `Failed to delete review by ${title}`,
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
          <div className="bg-white shadow-xl rounded-lg p-6 md:p-8 mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
              Customer Reviews Administration
            </h1>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-3 md:p-4 mb-6">
              <p className="font-semibold text-base md:text-lg text-blue-800">
                Average Rating:{" "}
                <span className="text-xl md:text-2xl font-extrabold text-blue-900">
                  {listLoading ? "..." : Number(averageRating).toFixed(1)} / 5
                </span>
              </p>
              <p className="text-xs md:text-sm text-blue-700">
                Total Reviews: {listLoading ? "..." : reviews.length}
              </p>
            </div>

            <h2 className="text-xl md:text-2xl font-bold mb-4 border-b pb-2">
              All Reviews
            </h2>

            {listLoading ? (
              <div className="p-4 text-center">Loading reviews...</div>
            ) : reviews.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                No customer reviews found.
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {reviews.map((review) => (
                  <div
                    key={review.id || review._id}
                    className="py-6 border-b flex flex-col md:flex-row gap-6 items-start"
                  >
                    {/* Image Section - Left Side */}
                    {review.image && (
                      <div className="shrink-0 w-full md:w-60 h-48 md:h-64 rounded-lg overflow-hidden bg-gray-100 shadow-md">
                        <img
                          src={review.image}
                          alt={review.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Review Details - Right Side */}
                    <div className="grow min-w-0">
                      <p className="text-sm md:text-base font-semibold wrap-break-words">
                        {review.title}
                        <span className="ml-2 text-xs md:text-sm font-normal text-yellow-600">
                          ({review.rating}/5)
                        </span>
                      </p>
                      <p className="text-xs md:text-sm text-gray-700 mt-2 whitespace-pre-wrap">
                        {review.reviewText}
                      </p>
                      <p className="text-xs text-gray-500 mt-3 wrap-break-words">
                        By: {review.guestName} from {review.country}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Tour: {review.tourTitle}
                      </p>

                      {/* Actions */}
                      <div className="mt-4">
                        <button
                          onClick={() =>
                            handleDeleteReview(
                              review.id || review._id,
                              review.guestName
                            )
                          }
                          className="px-4 py-2 text-sm rounded bg-red-100 text-red-600 hover:bg-red-200 transition font-medium"
                        >
                          Delete
                        </button>
                      </div>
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

export default ReviewAdminPage;
