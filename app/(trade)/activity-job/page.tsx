"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/Header";

// --- Helper Data ---
const workPhotos = [
  "/images/1b.jpg",
  "/images/2b.jpg",
  "/images/3b.jpg",
  "/images/4b.jpg",
  "/images/5b.jpg",
  "/images/6b.jpg",
  "/images/7b.jpg",
  "/images/8b.jpg",
  "/images/9b.jpg",
];

export default function ProposalPage() {
  return (
    <div className="min-h-screen bg-white text-[#374151] font-inter flex flex-col">
      <Header />

      <main className="flex-grow max-w-4xl mx-auto py-8 px-4 w-full">
        {/* Back Navigation */}
        <Link href="/activity-chat" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Job details
        </Link>

        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-900">Your proposal</h1>
        <p className="mt-2 text-gray-600">We shared the information you added with the customer.</p>

        {/* Proposal Cards */}
        <div className="mt-8 space-y-4">
          {/* Price Estimate Card */}
          <div className="border border-gray-200 rounded-lg p-4 flex items-start gap-4">
            <Image src="/images/click.png" alt="Checkmark" width={24} height={24} />
            <div>
              <h3 className="font-semibold text-gray-800">Your price estimate</h3>
              <p className="text-gray-600">Home visit requested</p>
            </div>
          </div>

          {/* Availability Card */}
          <div className="border border-gray-200 rounded-lg p-4 flex items-start gap-4">
             <Image src="/images/click.png" alt="Checkmark" width={24} height={24} />
            <div>
              <h3 className="font-semibold text-gray-800">Your availability</h3>
              <p className="text-gray-600">Depends on job details</p>
            </div>
          </div>

          {/* Photos Card */}
          <div className="border border-gray-200 rounded-lg p-4 flex items-start gap-4">
             <Image src="/images/click.png" alt="Checkmark" width={24} height={24} />
            <div>
              <h3 className="font-semibold text-gray-800">Photos of similar work</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {workPhotos.map((photo, index) => (
                  <Image key={index} src={photo} alt={`Work photo ${index + 1}`} width={80} height={60} className="rounded-md object-cover" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center text-sm">
          <div className="flex space-x-4 text-gray-500">
            <a href="#" className="hover:underline">Support centre</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Cookie policy</a>
          </div>
          <p className="text-gray-500">&copy; 2008-2025 The Builder Network</p>
        </div>
      </footer>
    </div>
  );
}