"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/Header";

// --- Helper Data ---
const jobDetails = {
  "Job type": "Loft Conversion",
  "Type of loft conversion": "With structural changes",
  "Type of house": "Terraced",
  "Property ownership": "Property owner",
  "Plans": "Already drawn up",
  "Job ID": "13796107",
};

const attachments = [
  "/images/plan1.jpg",
  "/images/plan2.jpg",
  "/images/plan3.jpg",
  "/images/plan4.jpg",
];

// --- Main Page Component ---
export default function ActivityLoftPage() {
  return (
    <div className="min-h-screen bg-white text-[#374151] font-inter">
      <Header />

      <main className="max-w-7xl mx-auto py-8 px-4">
        {/* Back Navigation */}
        <Link href="/activity" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Shortlisted
        </Link>

        {/* Main Title */}
        <h1 className="text-4xl font-bold text-gray-900">Loft conversion</h1>
        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2 mb-8">
          <span>7 months ago</span>
          <span className="text-gray-300">|</span>
          <span>14 responses</span>
          <span className="text-gray-300">|</span>
          <span>Holloway, London (8 miles)</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Content Column */}
          <div className="w-full lg:w-2/3 space-y-8">
          <h2 className="font-semibold text-gray-800 mb-4">Activity on this lead</h2>
            {/* Activity Stats */}
            <div className="border border-gray-200 rounded-lg p-6">
              
              <div className="flex divide-x text-center align-middle divide-gray-200">
                <div className="w-1/2 pr-4">
                  <p className="text-3xl font-bold text-blue-600">14</p>
                  <p className="text-sm text-black-600">Interested</p>
                  <p className="text-xs text-gray-500 mt-1">Tradespeople who expressed interest</p>
                </div>
                <div className="w-1/2 pl-4">
                  <p className="text-3xl font-bold text-blue-600">7</p>
                  <p className="text-sm text-black-600">Shortlisted</p>
                  <p className="text-xs text-gray-500 mt-1">Tradespeople who received contact details</p>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Job description</h2>
              <div className="space-y-3">
                {Object.entries(jobDetails).map(([key, value]) => (
                  <div key={key} className="flex text-sm">
                    <p className="w-1/3 text-gray-500">{key}:</p>
                    <p className="w-2/3 text-gray-800 font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <hr />

            {/* Customer Description */}
            <div>
                <h3 className="font-semibold text-gray-500 mb-2">Customer description:</h3>
                <div className="border border-gray-200 rounded-md p-4 bg-gray-50">
                    <p>The building is located at finsbury park in London. Rest as above</p>
                </div>
            </div>
            
            {/* Attachments */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">4 attachments</h3>
              <div className="flex gap-4">
                {attachments.map((src, index) => (
                  <Image key={index} src={src} alt={`Attachment ${index + 1}`} width={100} height={100} className="rounded-md border border-gray-300" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="w-full lg:w-1/3 space-y-6">
            {/* Contact Details */}
            <div className="border border-gray-300 rounded-lg p-6">
                <h3 className="font-semibold text-green-800 mb-4">Contact details shared</h3>
                <p className="text-sm text-green-700 bg-green-100 p-2 rounded-md mb-4">✅ You can now contact the customer</p>
                <div className="space-y-3 text-sm">
                    <p className="flex items-center gap-2">👤 Michael chrysostomou</p>
                    <p className="flex items-center gap-2">📞 <a href="tel:+447880247735" className="text-blue-600 hover:underline">+447880247735</a></p>
                    <p className="flex items-center gap-2">✉️ <a href="mailto:andreaschry13@hotmail.com" className="text-blue-600 hover:underline">andreaschry13@hotmail.com</a></p>
                </div>
                <Link
                  href="/activity-chat"
                  className="block text-center w-full mt-4 bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Chat
                </Link>
            </div>

            {/* View Proposal */}
            <div className="border border-gray-200 rounded-lg p-6">
                 <p className="font-semibold text-gray-800">You're interested in this lead</p>
                 <button className="w-full mt-3 flex justify-between items-center text-left py-3 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                    <span>View proposal</span>
                    <span>→</span>
                 </button>
            </div>

            {/* Map */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <Image src="/images/map.png" alt="Map location" width={400} height={200} className="w-full object-cover"/>
                <div className="flex items-center text-sm text-gray-500 mt-2 space-x-4">
                                    <div className="flex items-center gap-1">
                                      <Image src="/icons/location-pin.svg" alt="Location" width={16} height={16} />
                                       <p> Holloway, London</p>
                                    </div>
                                  </div>
                </div>
          </aside>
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