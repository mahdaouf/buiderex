"use client";
import React from "react";
import Image from "next/image";
import Link from 'next/link';
import Header from "../../../components/Header";
import path from "path";

// --- Helper Data & Components ---

// Data for the job listings, mirroring the image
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

// Data for the sidebar status navigation
const statuses = [
  {
    name: "Shortlisted",
    desc: "Discuss job details and your quote",
    path : "/activity",
    icon: "/icons/message.svg",
    active: true,
  },
  {
    name: "Hired",
    desc: "You haven’t been hired for any jobs",
    path : "/activity-hired",
    icon: "/icons/handshake.svg",
    active: false,
  },
  {
    name: "Interested",
    desc: "Waiting for the customer to reply to you",
    path : "/activity-interested",
    icon: "/icons/clock.svg",
    active: false,
  },
  {
    name: "Closed",
    desc: "Inactive leads that have closed or hired someone else",
    path : "/activity-closed",
    icon: "/icons/closed.svg",
    active: false,
  },
];


// --- Main Page Component ---

export default function ActivityPage() {
  return (
    <div className="min-h-screen bg-white text-[#374151] font-inter">
      <Header />

      <main className="max-w-7xl mx-auto py-8 px-4 flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar */}
        <aside className="w-full lg:w-[320px] flex-shrink-0">
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Activity</h1>

            {/* Filters */}
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Company Title or Keywords"
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <Image src="/icons/search.svg" alt="Search" width={20} height={20} />
                </div>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="All Locations"
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <Image src="/icons/location-pin.svg" alt="Location" width={20} height={20} />
                </div>
              </div>
            </div>

            {/* Job Type Checkboxes */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Jobs</h3>
              <hr className="mb-3"/>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                  <span>Loft Conversion (2)</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                  <span>Extensions (1)</span>
                </label>
              </div>
            </div>

            {/* Status Navigation */}
            <div className="border border-gray-200 rounded-md overflow-hidden">
              {statuses.map((status) => (
                <Link
                  key={status.name}
                  href={status.path}
                  className={`flex items-start p-4 gap-4 cursor-pointer border-l-4 ${
                    status.active
                      ? "bg-[#EBF2FF] border-blue-500"
                      : "bg-white border-transparent hover:bg-gray-50"
                  }`}
                >
                  <Image src={status.icon} alt={`${status.name} icon`} width={24} height={24} className="mt-1"/>
                  <div>
                    <p className="font-semibold text-gray-900">{status.name}</p>
                    <p className="text-sm text-gray-600">{status.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Content */}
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
                   <Link href="/activity-loft" className="block text-center w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"> 
                       Send a message
                   </Link>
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
      </main>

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