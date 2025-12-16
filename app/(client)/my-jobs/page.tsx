"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/Header";
// --- Mock Data for Jobs ---
const jobs = [
  {
    id: 1,
    title: "Architectural Services",
    postedDate: "17 Jul 2025",
    status: "active",
    interestedCount: 1,
    chatCount: 1,
  },
  {
    id: 2,
    title: "Architectural Services",
    postedDate: "15 Jul 2025",
    status: "closed",
  },
];

// --- Sub-Components ---



// The dismissible banner component
const IdeasBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="bg-blue-100 border border-blue-200 rounded-lg p-6 flex items-start gap-4 relative">
      <Image src="/images/spann.png" alt="Lightbulb" width={24} height={24} />
      <div>
        <h3 className="font-bold text-gray-800">Got another job to do?</h3>
        <p className="text-sm text-gray-600 mt-1">Find inspiration for your next project</p>
        <Link href="#" className="text-sm font-semibold text-blue-600 mt-2 inline-block hover:underline">
          Explore ideas &gt;
        </Link>
      </div>
      <button 
        onClick={() => setIsVisible(false)} 
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        aria-label="Close banner"
      >
        ✕
      </button>
    </div>
  );
};


// --- Main Page Component ---

export default function MyJobsPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Header />

      <main className="flex-grow max-w-4xl w-full mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My jobs</h1>

        <IdeasBanner />

        <div className="mt-8 space-y-6">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <Link href={`/my-jobs/${job.id}`} className="flex justify-between items-start p-6 hover:bg-gray-50 rounded-t-lg">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>
                  <p className="text-sm text-gray-500 mt-1">Posted {job.postedDate}</p>
                </div>
                <span className="text-gray-400 text-2xl font-light">&gt;</span>
              </Link>
              
              {job.status === 'active' && (
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-200 pt-4 flex divide-x divide-gray-200">
                    <Link href={`/my-jobs1`} className="w-1/2 text-center hover:bg-gray-50 rounded-l-md py-2">
                      <p className="text-3xl font-bold text-blue-600">{job.interestedCount}</p>
                      <p className="text-sm font-semibold text-gray-800">Interested</p>
                      <p className="text-xs text-gray-500">Waiting for your decision</p>
                    </Link>
                    <Link href={`/my-jobs/${job.id}/chats`} className="w-1/2 text-center hover:bg-gray-50 rounded-r-md py-2">
                      <p className="text-3xl font-bold text-blue-600">{job.chatCount}</p>
                      <p className="text-sm font-semibold text-gray-800">Chat</p>
                      <p className="text-xs text-gray-500">Chat started to discuss job</p>
                    </Link>
                  </div>
                  <div className=" mt-4 pt-4 border-t border-gray-200">
                     <Link href={`/my-jobs/${job.id}/review`} className="text-sm font-semibold text-blue-600 hover:underline">
                        Job completed? Leave a review
                    </Link>
                  </div>
                </div>
              )}

              {job.status === 'closed' && (
                 <div className="px-6 pb-6 border-t border-gray-200 pt-4">
                    <p className="text-sm text-gray-600">Job closed</p>
                 </div>
              )}
            </div>
          ))}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center text-sm text-gray-500">
            <div className="flex space-x-4">
                <Link href="#" className="hover:underline">Support centre</Link>
                <Link href="#" className="hover:underline">Privacy</Link>
                <Link href="#" className="hover:underline">Cookie policy</Link>
                <Link href="#" className="hover:underline">Cookie settings</Link>
                <Link href="#" className="hover:underline">Terms and conditions</Link>
            </div>
            <p>&copy; 2008-2025 The Builder Network</p>
        </div>
      </footer>
    </div>
  );
}