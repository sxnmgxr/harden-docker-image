"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { BASE_URL } from "@/config/Config";

const TeamMemberCard = ({ member }) => {
  return (
    <Link href={`/team/${encodeURIComponent(member.name)}`}>
      <div className="font-sans bg-white rounded-lg sm:rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:scale-[1.02] overflow-hidden cursor-pointer group h-full">
        {/* Photo Section */}
        <div className="h-40 sm:h-48 md:h-56 lg:h-64 w-full overflow-hidden bg-gray-200">
          <img
            src={member.imageUrl || "/placeholder-team.jpg"}
            alt={member.name}
            className="w-full h-full object-cover group-hover:scale-[1.05] transition duration-500 ease-in-out"
          />
        </div>

        {/* Text/Info Section */}
        <div className="p-3 sm:p-4 lg:p-5 text-center">
          <h3 className="font-bold text-base sm:text-lg lg:text-xl text-gray-800 leading-tight">
            {member.name}
          </h3>
          <p className="text-xs sm:text-sm lg:text-base text-indigo-500 font-medium mt-1 sm:mt-2 wrap-break-words">
            {member.designation}
          </p>
        </div>
      </div>
    </Link>
  );
};

const Team = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/team/`);
        const members = response.data?.teams || response.data?.data || [];
        setTeamMembers(Array.isArray(members) ? members : []);
        setError(null);
      } catch (err) {
        console.error("Error fetching team members:", err);
        setError("Failed to load team members");
        setTeamMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8 sm:py-12 lg:py-16">
        <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 sm:py-12 lg:py-16 text-red-500 text-sm sm:text-base">
        {error}
      </div>
    );
  }

  if (!teamMembers || teamMembers.length === 0) {
    return (
      <div className="text-center py-8 sm:py-12 lg:py-16 text-gray-500 text-sm sm:text-base">
        No team members found.
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-800 mb-6 sm:mb-8  lg:mb-12 leading-tight">
          Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={member.name || index} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
