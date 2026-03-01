"use client";
import React, { useEffect, useState } from "react";
import Popular from "@/components/Popular";
import { BASE_URL } from "@/config/Config";

const EasyHikingPage = () => {
  const [cmsData, setCmsData] = useState(null);
  const [loading, setLoading] = useState(true);

  const IMAGE_BASE_URL = `${BASE_URL}/uploads/`;

  const API_URL = `${BASE_URL}/cms/${encodeURIComponent(
    "Easy Hiking (01-03 Days)"
  )}`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API_URL);

        if (response.ok) {
          const responseJson = await response.json();
          console.log("API Response:", responseJson);

          if (responseJson.success && responseJson.data) {
            setCmsData(responseJson.data);
          }
        } else {
          console.error("Server Error:", response.status);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return <div className="p-10 text-center">Loading Content...</div>;
  if (!cmsData)
    return <div className="p-10 text-center text-red-500">No data found.</div>;

  const content = cmsData.content || {};

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans text-gray-700">
      <div className="mb-10">
        {(cmsData.subtitle || cmsData.content?.title) && (
          <span className="text-lime-600 font-medium text-sm uppercase tracking-wide">
            {cmsData.subtitle || cmsData.content?.title}
          </span>
        )}

        <h1 className="text-3xl font-bold text-gray-800 mt-1 mb-6">
          {cmsData.content?.title || cmsData.section}
        </h1>

        <div className="text-sm text-gray-600 space-y-4 leading-relaxed text-justify whitespace-pre-line">
          {content.description && content.description !== "<p><br></p>" && (
            <div dangerouslySetInnerHTML={{ __html: content.description }} />
          )}
        </div>
      </div>

      <Popular
        tags={[
          "hike",
          "easy hiking",
          "easy hiking (01-03 days)",
          "short hiking",
        ]}
        titleKeyword={content.title}
        heading={content.title}
      />

      {content.details && content.details !== "<p><br></p>" && (
        <div className="mt-12 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Details</h2>
          <div
            className="text-sm text-gray-600 space-y-4 leading-relaxed text-justify"
            dangerouslySetInnerHTML={{ __html: content.details }}
          />
        </div>
      )}

      {content.activities && content.activities !== "<p><br></p>" && (
        <div className="mt-12 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Activities</h2>
          <div
            className="text-sm text-gray-600 space-y-4 leading-relaxed text-justify"
            dangerouslySetInnerHTML={{ __html: content.activities }}
          />
        </div>
      )}
    </div>
  );
};

export default EasyHikingPage;
