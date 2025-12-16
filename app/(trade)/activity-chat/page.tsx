"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/Header";

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-white text-[#374151] font-inter">
      <Header />

      <main className="max-w-7xl mx-auto py-8 px-4">
        {/* Back Navigation */}
        <Link href="/activity-loft" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Shortlisted
        </Link>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Contact Header */}
            <div className="border border-gray-200 rounded-t-lg p-4">
              <h2 className="text-xl font-bold text-gray-900">Michael chrysostomou</h2>
              <div className="text-sm text-gray-600">
                <p>+447880247735</p>
                <p>andreaschry13@hotmail.com</p>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 border border-gray-300 rounded-md py-2 text-sm font-semibold hover:bg-gray-50">Call</button>
                <button className="flex-1 border border-gray-300 rounded-md py-2 text-sm font-semibold hover:bg-gray-50">Email</button>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 border-x border-b border-gray-200 p-4 space-y-4">
              <div className="text-center text-xs text-gray-500">Mon, 16 Dec 2024</div>
              <div className="p-4 bg-gray-100 rounded-lg text-sm text-gray-800 space-y-3 relative">
                <p>Dear Michael,</p>
                <p>We hope this email finds you well.</p>
                <p>Following our recent phone conversation regarding the loft conversion with structural changes at this property in Finsbury Park, London, we wanted to kindly follow up as we're waiting to hear back from you. We're keen to move forward and would like to know when we can discuss the next steps in more detail.</p>
                <p>Please let us know your availability at your earliest convenience.</p>
                <p>Looking forward to your response.</p>
                <p>Best Regards,<br />Grand Designs International</p>
                <span className="absolute bottom-2 right-3 text-xs text-gray-400">1/100</span>
              </div>
            </div>

            {/* Message Input */}
            <div className="border border-gray-200 rounded-b-lg p-2 flex items-center gap-2">
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </button>
              <textarea
                placeholder="Your message"
                rows={1}
                className="flex-1 resize-none border-none focus:ring-0 p-2 placeholder-gray-500"
              ></textarea>
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Contact details</h3>
              <p className="text-sm text-gray-600">📞 +447880247735</p>
              <p className="text-sm text-gray-600">✉️ andreaschry13@hotmail.com</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 text-sm">
              <h3 className="font-semibold text-gray-800 text-base mb-2">Loft conversion</h3>
              <div className="space-y-1 text-gray-600">
                <p>💬 14 responses</p>
                <p>🕒 7 months ago</p>
                <p>💰 You've been charged **£78.00** + VAT</p>
                <p>📍 Holloway, London (6 miles)</p>
              </div>
              <Link href="/activity-job" className="font-semibold text-blue-600 mt-3 inline-block hover:underline">
                Job details &gt;
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}