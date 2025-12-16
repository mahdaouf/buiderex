"use client";
import React, { useState } from "react";
import Image from "next/image";
import Header from "../../../components/Header";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const [activeSection, setActiveSection] = useState("messages");
  const router = useRouter();

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  const handleViewNewLeads = () => {
    router.push("/new-leads");
  };

  const jobs = [
  {
    title: "Loft Conversion",
    description: "Loft Conversion with possible Rear Extension",
    location: "Muswell Hill, London",
    time: "2 days ago",
  },
  {
    title: "Loft Conversion",
    description: "New dormer loft extension - SE14",
    location: "New Cross, London",
    time: "29 days ago",
  },
  {
    title: "Loft Conversion",
    description: "Loft Conversion/Rear Extension/Garage Conversion",
    location: "Dartford",
    time: "3 months ago",
  },
  {
    title: "Extensions",
    description: "Two storey side extension + internal alterations + chimney removal",
    location: "Grove Park, London",
    time: "3 months ago",
  },
];

// Array of icons to be assigned to job cards
const jobIcons = [
  "/icons/flask.png",
  "/icons/graph.png",
  "/icons/gem.png",
  "/icons/rocket.png",
];
  return (
    <div className="min-h-screen bg-[#F5F6F5] flex flex-col">
      <Header />
      <div className="flex-grow p-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-kollektif text-[40px] font-bold text-[#1F2937] mb-6">
            Contacts
          </h1>
          <div className="flex space-x-4 mb-8">
            <button
              onClick={() => handleSectionChange("messages")}
              className={`flex items-center space-x-2 font-inter text-base ${
                activeSection === "messages"
                  ? "text-[#A1C5FF] underline"
                  : "text-[#000000]"
              }`}
            >
              <Image
                src="/icons/text.svg"
                alt="Messages Icon"
                width={16}
                height={16}
              />
              <span>Messages</span>
            </button>
            <button
              onClick={() => handleSectionChange("archive")}
              className={`flex items-center space-x-2 font-inter text-base ${
                activeSection === "archive"
                  ? "text-[#A1C5FF] underline"
                  : "text-[#000000]"
              }`}
            >
              <Image
                src="/icons/archive.svg"
                alt="Archive Icon"
                width={16}
                height={16}
              />
              <span>Archive</span>
            </button>
          </div>
          <div className="flex-1">
                    <div className="space-y-4 ">
                      {jobs.map((job, index) => (
                        <div key={index} className="flex items-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                          <Image
                            src={jobIcons[index % jobIcons.length]} // Assign icons sequentially
                            alt="Job Icon"
                            width={60}
                            height={60}
                            className="mr-6"
                          />
                          <div className="flex-grow ">
                            <p className="text-sm text-gray-500 mt-3">{job.title}</p>
                            <a href="#" className="text-lg font-semibold text-blue-600 hover:underline">
                              {job.description}
                            </a>
                            <div className="flex items-center text-sm text-gray-500 mt-2 space-x-4">
                              <div className="flex items-center gap-1">
                                <Image src="/icons/location-pin.svg" alt="Location" width={16} height={16} />
                                <span>{job.location}</span>
                              </div>
                              
                            </div>
                            <div className="flex items-center text-sm text-gray-500 mt-2 space-x-4 mb-3">
                            <div className="flex items-center gap-1">
                                 <Image src="/icons/share-icon.png" alt="Share" width={16} height={16} />
                                <span>You shared a proposal for this lead.</span>
                              </div>
                              </div>
                          </div>
                          <div className="text-right flex-shrink-0 ml-4 w-48">
                             <p className="text-sm text-gray-500 mb-2">{job.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
          
                      {/* Pagination */}
                      <div className="flex justify-center items-center mt-8 space-x-2">
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-md">1</button>
                          <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">2</button>
                          <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">→</button>
                      </div>
                  </div>
                
          
                 
        </div>
      </div>
      {/* Footer */}
                <footer className="border-t border-gray-200 mt-12">
                  <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center text-sm text-gray-500">
                      <div className="flex space-x-4">
                          <a href="#" className="hover:underline">Support centre</a>
                          <a href="#" className="hover:underline">Privacy</a>
                          <a href="#" className="hover:underline">Cookie policy</a>
                          <a href="#" className="hover:underline">Cookie settings</a>
                          <a href="#" className="hover:underline">Terms and conditions</a>
                      </div>
                      <p>&copy; 2008-2025 The Builder Network</p>
                  </div>
                </footer>
</div>
  );
}
