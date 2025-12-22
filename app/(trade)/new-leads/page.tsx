"use client";
import React, { useState } from "react";
import Image from "next/image";
import Header from "../../../components/Header";

interface Lead {
  id: number;
  title: string;
  category: string;
  location: string;
  distance: string;
  timePosted: string;
  responses: number;
  description: string;
  budget: string;
}

export default function NewLeads() {
  const [activeTab, setActiveTab] = useState("all-leads");
  const [selectedJob, setSelectedJob] = useState<Lead | null>(null);
  
  // State for the Modal
  const [showModal, setShowModal] = useState(false);

  // Data Source
  const leads: Lead[] = [
    {
      id: 14435659,
      title: "Structural Engineer",
      category: "Architecture",
      location: "Edinburgh",
      distance: "7 miles",
      timePosted: "1hr ago",
      responses: 14,
      description: "Looking for a structural engineer for a new build project. The land is currently empty.",
      budget: "Greater than £1m"
    },
    {
      id: 14435660,
      title: "Residential Builder",
      category: "Construction",
      location: "Glasgow",
      distance: "3 miles",
      timePosted: "3hrs ago",
      responses: 5,
      description: "Need a builder for a 2-story extension. Plans are already approved.",
      budget: "£50k - £100k"
    },
    {
      id: 14435661,
      title: "Interior Designer",
      category: "Design",
      location: "London",
      distance: "12 miles",
      timePosted: "5hrs ago",
      responses: 8,
      description: "Full interior redesign for a 3-bedroom apartment in central London.",
      budget: "£20k - £30k"
    },
    {
      id: 14435662,
      title: "Plumbing Specialist",
      category: "Plumbing",
      location: "Manchester",
      distance: "2 miles",
      timePosted: "8hrs ago",
      responses: 2,
      description: "Urgent fix needed for a burst pipe in the kitchen.",
      budget: "Under £500"
    },
    {
      id: 14435663,
      title: "Electrical Contractor",
      category: "Electrical",
      location: "Birmingham",
      distance: "5 miles",
      timePosted: "12hrs ago",
      responses: 10,
      description: "Rewiring required for an old commercial property.",
      budget: "£10k+"
    },
  ];

  // Handler to go back to list
  const handleBackToList = () => {
    setSelectedJob(null);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans relative">
      <Header />
      
      <div className="flex-grow flex flex-col items-center p-4">
        <div className="w-full max-w-6xl px-4 mb-4">
          
          {/* =========================================
              VIEW 1: LIST OF LEADS
             ========================================= */}
          {!selectedJob && (
            <>
              <h1 className="font-kollektif text-[40px] font-bold text-[#1F2937] mb-4">
                New Leads
              </h1>
              <div className="bg-[#136eff] text-white p-4 rounded-md mb-6">
                <p className="font-inter text-sm">
                  Complete your free registration to express interest.{" "}
                  <a href="/complete-registration" className="underline">
                    Complete now
                  </a>
                </p>
              </div>
              
              {/* Search & Filter Bar */}
              <div className="flex space-x-4 mb-4">
                <input
                  type="text"
                  placeholder="Search by keyword, location, or material"
                  className="w-full border border-gray-300 rounded-md p-2 font-inter text-base text-[#4A4A4A] focus:outline-none focus:ring-2 focus:ring-[#A1C5FF]"
                />
                <button className="bg-[#A1C5FF] text-white px-4 py-2 rounded-md font-inter text-sm hover:bg-[#8EB5FF] transition">
                  Search
                </button>
                <button className="text-[#A1C5FF] border border-[#A1C5FF] bg-white px-4 py-2 rounded-md font-inter text-sm hover:bg-[#F0F5FF] transition">
                  Filters
                </button>
              </div>

              {/* Tabs */}
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveTab("all-leads")}
                  className={`px-4 py-2 rounded-md font-inter text-sm border transition ${
                    activeTab === "all-leads"
                      ? "bg-[#A1C5FF] text-white border-[#A1C5FF]"
                      : "text-black border-black bg-white hover:bg-gray-100"
                  }`}
                >
                  All Leads
                </button>
                <button
                  onClick={() => setActiveTab("low-competition")}
                  className={`px-4 py-2 rounded-md font-inter text-sm border transition ${
                    activeTab === "low-competition"
                      ? "bg-[#A1C5FF] text-white border-[#A1C5FF]"
                      : "text-black border-black bg-white hover:bg-gray-100"
                  }`}
                >
                  Low competition
                </button>
              </div>

              {/* List Cards */}
              <div className="space-y-4">
                {leads.map((lead, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedJob(lead)}
                    className="flex items-center border rounded-md p-4 bg-white shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="w-1 h-full bg-[#acccff] mr-4"></div>
                    <div className="flex-grow">
                      <h4 className="font-kollektif text-[18px] font-bold text-[#A1C5FF] mb-2">
                        {lead.title}
                      </h4>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Image src="/icons/category.svg" alt="Category" width={16} height={16} />
                          <p className="font-inter text-sm text-[#4A4A4A]">{lead.category}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Image src="/icons/location.svg" alt="Location" width={16} height={16} />
                          <p className="font-inter text-sm text-[#4A4A4A]">{lead.location}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Image src="/icons/clock.svg" alt="Time" width={16} height={16} />
                          <p className="font-inter text-sm text-[#4A4A4A]">{lead.timePosted}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* =========================================
              VIEW 2: DETAIL VIEW
             ========================================= */}
          {selectedJob && (
            <div>
              {/* Back Navigation */}
              <button
                onClick={handleBackToList}
                className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6 group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Leads
              </button>

              {/* DYNAMIC HEADER SECTION */}
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">{selectedJob.title}</h1>
                
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-blue-600 font-medium">
                    <span>{selectedJob.location}</span>
                    <span className="text-gray-500 font-normal">({selectedJob.distance})</span>
                  </div>
                  <div className="text-sm text-gray-500">{selectedJob.timePosted}</div>
                </div>
              </div>

              <hr className="border-gray-200 mb-8" />

              {/* Main Layout Split */}
              <div className="flex flex-col lg:flex-row gap-12">
                
                {/* Left Content Column */}
                <div className="flex-1 min-w-0 space-y-10">
                  
                  {/* Activity Stats */}
                  <div>
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Activity on this lead</h2>
                    <div className="border border-gray-200 rounded-lg p-6 bg-white">
                      <div className="flex divide-x text-center align-middle divide-gray-200">
                        <div className="w-1/2 pr-4 flex flex-col items-center">
                          <div className="flex items-baseline gap-1">
                              <p className="text-2xl font-bold text-blue-600">{selectedJob.responses}</p>
                              <p className="text-base font-semibold text-gray-900">Interested</p>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Tradespeople who expressed interest</p>
                        </div>
                        <div className="w-1/2 pl-4 flex flex-col items-center">
                           <div className="flex items-baseline gap-1">
                              <p className="text-2xl font-bold text-blue-600">1</p>
                              <p className="text-base font-semibold text-gray-900">Shortlisted</p>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Tradespeople who received contact details</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Job Description */}
                  <div>
                    <h2 className="text-lg font-bold text-gray-800 mb-6">Job description</h2>
                    <div className="space-y-4 text-sm text-gray-700">
                      <div className="flex">
                        <p className="w-1/3 text-gray-500">Job type:</p>
                        <p className="w-2/3 text-gray-900">New Builds</p>
                      </div>
                      <div className="flex">
                        <p className="w-1/3 text-gray-500">Property ownership:</p>
                        <p className="w-2/3 text-gray-900">Doesn&apos;t own the land</p>
                      </div>
                      <div className="flex">
                        <p className="w-1/3 text-gray-500">Planning permission:</p>
                        <p className="w-2/3 text-gray-900">Granted</p>
                      </div>
                       <div className="flex">
                        <p className="w-1/3 text-gray-500">Budget:</p>
                        <p className="w-2/3 text-gray-900">{selectedJob.budget}</p>
                      </div>
                      <div className="flex">
                        <p className="w-1/3 text-gray-500">Job ID:</p>
                        <p className="w-2/3 text-gray-900">{selectedJob.id}</p>
                      </div>
                    </div>
                  </div>

                  <hr className="border-gray-200" />

                  {/* Customer Description */}
                  <div>
                    <h3 className="text-gray-500 mb-3">Customer description:</h3>
                    <p className="text-gray-900 text-sm leading-relaxed">
                      {selectedJob.description}
                    </p>
                  </div>
                </div>

                {/* Right Sidebar */}
                <aside className="w-full lg:w-[360px] flex-shrink-0 space-y-6">
                  
                  {/* Shortlist Fee Card */}
                  <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Shortlist fee</h3>
                    <p className="text-blue-600 font-bold text-lg mb-4">£64.00 + VAT</p>

                    <div className="bg-gray-100 rounded-md p-4 mb-5 border border-gray-200">
                       <div className="flex-1">
                          <p className="font-semibold text-gray-800 text-sm">Expressing interest is free</p>
                          <p className="text-xs text-gray-600 mt-1">You only pay a fee if the customer shortlists you.</p>
                       </div>
                    </div>

                    <div className="text-xs text-gray-500 mb-4 flex gap-1">
                       <span>{selectedJob.responses} Interested</span>
                       <span>•</span>
                       <span>1 Shortlisted</span>
                    </div>

                    <div className="flex items-start gap-3 mb-6">
                       <div className="bg-blue-100 p-1 rounded-full text-blue-600">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                         </svg>
                       </div>
                       <p className="text-sm text-gray-700">
                         <span className="font-bold text-gray-900">Skills evaluation required</span> to express interest in this job
                       </p>
                    </div>

                    <button 
                      onClick={() => setShowModal(true)}
                      className="block text-center w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
                    >
                      What are my options?
                    </button>
                  </div>

                  {/* Map */}
                  <div className="rounded-lg overflow-hidden border border-gray-200">
                  <div className="relative h-48 w-full bg-gray-200">
                      <Image 
                        src="/images/map.png"  
                        alt="Location Map"
                        fill                  
                        className="object-cover"
                      />
                  </div>
                     <div className="bg-white p-3 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                           <Image src="/icons/location.svg" alt="Location" width={16} height={16} />
                           {selectedJob.location}
                        </div>
                     </div>
                  </div>
                </aside>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =========================================
          MODAL IMPLEMENTATION (Updated)
         ========================================= */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[1px]">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-[500px] relative p-8 transform transition-all">
            
            {/* Close Button */}
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Header: Icon + Text */}
            <div className="flex items-center gap-4 mb-6 pr-8">
              {/* Custom Blue Rosette Icon */}
              <div className="flex-shrink-0">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#0d6efd]">
                  {/* Ribbon tails */}
                  <path d="M8.5 13L8.5 21L12 19L15.5 21L15.5 13" fill="#0d6efd" stroke="#0d6efd" strokeWidth="2" strokeLinejoin="round"/>
                  {/* Badge shape */}
                  <path d="M12 2C16.97 2 21 6.03 21 11C21 15.97 16.97 20 12 20C7.03 20 3 15.97 3 11C3 6.03 7.03 2 12 2Z" fill="#0d6efd"/>
                  {/* Inner Star/Check placeholder (White) */}
                  <path d="M9 11L11 13L15 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Scalloped edge effect (simplified as circle for clean look matching image) */}
                  <circle cx="12" cy="11" r="7" stroke="white" strokeWidth="1.5" strokeDasharray="1 3" fill="none" opacity="0.5"/>
                </svg>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                {selectedJob.category} evaluation required
              </h2>
            </div>

            {/* Body Text */}
            <p className="text-gray-600 mb-8 text-base">
              Complete this skills evaluation to be able to express interest in this job.
            </p>

            {/* Start Button */}
            <button 
              className="w-full bg-[#0d6efd] hover:bg-blue-700 text-white font-semibold text-[17px] py-3.5 rounded-lg transition-colors mb-6 shadow-sm"
              onClick={() => {
                 alert("Starting evaluation...");
                 setShowModal(false);
              }}
            >
              Start evaluation
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center mb-6">
               <div className="w-full border-t border-gray-200"></div>
               <span className="bg-white px-3 text-sm text-gray-500 font-medium absolute">OR</span>
            </div>

            {/* Footer Link */}
            <div className="text-center text-sm text-gray-600">
              Stop receiving jobs by adjusting <a href="/settings" className="text-[#0d6efd] hover:underline">your settings</a>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}