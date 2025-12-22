"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation"; // 1. Import useRouter
// Header component import
import Header from "../../../components/Header";

// --- TYPES ---
interface Job {
  id: number;
  title: string;
  description: string;
  location: string;
  time: string;
}

type Message = {
  id: number;
  text: string;
  sender: "me" | "them";
  timestamp: string;
};

// View states
type ViewState = "list" | "detail" | "chat" | "proposal";

// --- MOCK DATA ---
const jobs: Job[] = [
  {
    id: 1,
    title: "Loft Conversion",
    description: "Loft Conversion with possible Rear Extension",
    location: "Muswell Hill, London",
    time: "2 days ago",
  },
  {
    id: 2,
    title: "Loft Conversion",
    description: "New dormer loft extension - SE14",
    location: "New Cross, London",
    time: "29 days ago",
  },
  {
    id: 3,
    title: "Loft Conversion",
    description: "Loft Conversion/Rear Extension/Garage Conversion",
    location: "Dartford",
    time: "3 months ago",
  },
  {
    id: 4,
    title: "Extensions",
    description: "Two storey side extension + internal alterations + chimney removal",
    location: "Grove Park, London",
    time: "3 months ago",
  },
];

const jobIcons = [
  "/icons/flask.png",
  "/icons/graph.png",
  "/icons/gem.png",
  "/icons/rocket.png",
];

const statuses = [
  {
    name: "Shortlisted",
    desc: "Discuss job details and your quote",
    path: "/activity",
    icon: "/icons/message.svg",
    active: true,
  },
  {
    name: "Hired",
    desc: "You haven’t been hired for any jobs",
    path: "/activity-hired",
    icon: "/icons/handshake.svg",
    active: false,
  },
  {
    name: "Interested",
    desc: "Waiting for the customer to reply to you",
    path: "/activity-interested",
    icon: "/icons/clock.svg",
    active: false,
  },
  {
    name: "Closed",
    desc: "Inactive leads that have closed or hired someone else",
    path: "/activity-closed",
    icon: "/icons/closed.svg",
    active: false,
  },
];

// Data for Detail View
const jobDetailsMock = {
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

// Data for Proposal View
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

// --- MAIN COMPONENT ---

export default function ActivityPage() {
  // --- STATE MANAGEMENT ---
  const router = useRouter(); // 2. Initialize Router
  
  const [view, setView] = useState<ViewState>("list");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Chat Specific State
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "them",
      timestamp: "17:00",
      text: "Dear Michael,\n\nWe hope this email finds you well.\n\nFollowing our recent phone conversation regarding the loft conversion with structural changes at this property in Finsbury Park, London, we wanted to kindly follow up as we're waiting to hear back from you. We're keen to move forward and would like to know when we can discuss the next steps in more detail.\n\nPlease let us know your availability at your earliest convenience.\n\nLooking forward to your response.\n\nBest Regards,\nGrand Designs International",
    },
  ]);

  // --- HANDLERS ---

  // Navigation Handlers
  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
    setView("detail");
    window.scrollTo(0, 0);
  };

  const handleBackToList = () => {
    setSelectedJob(null);
    setView("list");
  };

  const handleBackToDetail = () => {
    setView("detail");
    window.scrollTo(0, 0);
  };

  const handleOpenChat = () => {
    setView("chat");
    window.scrollTo(0, 0);
  };

  const handleViewProposal = () => {
    setView("proposal");
    window.scrollTo(0, 0);
  };

  // 3. Handler for Sidebar Navigation
  const handleStatusClick = (path: string) => {
    router.push(path);
  };

  // Chat Logic
  useEffect(() => {
    if (view === "chat") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, view]);

  const handleSendMessage = () => {
    if (inputText.trim() === "") return;

    const newMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: "me",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setInputText("");
  };

  const handleChatKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };


  return (
    <div className="min-h-screen bg-white text-[#374151] font-inter flex flex-col">
      <Header />

      <main className="max-w-7xl mx-auto py-8 px-4 flex-grow w-full">
        
        {/* ==============================
            VIEW 1: LIST VIEW
           ============================== */}
        {view === "list" && (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Sidebar (Filters) */}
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

                {/* Checkboxes */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Jobs</h3>
                  <hr className="mb-3" />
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
                    <div
                      key={status.name}
                      // 4. Added onClick handler here
                      onClick={() => handleStatusClick(status.path)}
                      className={`flex items-start p-4 gap-4 cursor-pointer border-l-4 ${
                        status.active
                          ? "bg-[#EBF2FF] border-blue-500"
                          : "bg-white border-transparent hover:bg-gray-50"
                      }`}
                    >
                      <Image src={status.icon} alt={`${status.name} icon`} width={24} height={24} className="mt-1" />
                      <div>
                        <p className="font-semibold text-gray-900">{status.name}</p>
                        <p className="text-sm text-gray-600">{status.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Content (Job List) */}
            <div className="flex-1">
              <div className="space-y-4">
                {jobs.map((job, index) => (
                  <div
                    key={index}
                    className="flex items-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <Image
                      src={jobIcons[index % jobIcons.length]}
                      alt="Job Icon"
                      width={60}
                      height={60}
                      className="mr-6"
                    />
                    <div className="flex-grow">
                      <p className="text-sm text-gray-500 mt-3">{job.title}</p>
                      <button
                        onClick={() => handleJobClick(job)}
                        className="text-lg font-semibold text-blue-600 hover:underline text-left"
                      >
                        {job.description}
                      </button>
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
                      <button
                        onClick={() => handleJobClick(job)}
                        className="block text-center w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                      >
                        Send a message
                      </button>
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
        )}


        {/* ==============================
            VIEW 2: DETAIL VIEW
           ============================== */}
        {view === "detail" && selectedJob && (
          <div>
            {/* Back Navigation */}
            <button
              onClick={handleBackToList}
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-4"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Activity
            </button>

            {/* Title Section */}
            <h1 className="text-4xl font-bold text-gray-900">{selectedJob.title}</h1>
            
            <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2 mb-8">
              <span>{selectedJob.time}</span>
              <span className="text-gray-300">|</span>
              <span>14 responses</span>
              <span className="text-gray-300">|</span>
              <span>{selectedJob.location} (8 miles)</span>
            </div>

            {/* Layout Split: Fixed Sidebar Width + Flex Grow Content */}
            <div className="flex flex-col lg:flex-row gap-8">
              
              {/* Left Content Column */}
              <div className="flex-1 min-w-0 space-y-8">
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
                    {Object.entries(jobDetailsMock).map(([key, value]) => (
                      <div key={key} className="flex text-sm">
                        <p className="w-1/3 text-gray-500">{key}:</p>
                        <p className="w-2/3 text-gray-800 font-medium">{value}</p>
                      </div>
                    ))}
                    <div className="flex text-sm">
                          <p className="w-1/3 text-gray-500">Summary:</p>
                          <p className="w-2/3 text-gray-800 font-medium">{selectedJob.description}</p>
                    </div>
                  </div>
                </div>
                <hr />

                {/* Customer Description */}
                <div>
                  <h3 className="font-semibold text-gray-500 mb-2">Customer description:</h3>
                  <div className="border border-gray-200 rounded-md p-4 bg-gray-50">
                    <p>The building is located at {selectedJob.location}. Rest as above.</p>
                  </div>
                </div>

                {/* Attachments */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">4 attachments</h3>
                  <div className="flex gap-4 overflow-x-auto pb-2">
                    {attachments.map((src, index) => (
                      <Image
                        key={index}
                        src={src}
                        alt={`Attachment ${index + 1}`}
                        width={100}
                        height={100}
                        className="rounded-md border border-gray-300 flex-shrink-0"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar: Fixed Width */}
              <aside className="w-full lg:w-[350px] flex-shrink-0 space-y-6">
                {/* Contact Details */}
                <div className="border border-gray-300 rounded-lg p-6">
                  <h3 className="font-semibold text-green-800 mb-4">Contact details shared</h3>
                  <p className="text-sm text-green-700 bg-green-100 p-2 rounded-md mb-4">
                    ✅ You can now contact the customer
                  </p>
                  <div className="space-y-3 text-sm">
                    <p className="flex items-center gap-2">👤 Michael chrysostomou</p>
                    <p className="flex items-center gap-2">
                      📞 <a href="tel:+447880247735" className="text-blue-600 hover:underline">+447880247735</a>
                    </p>
                    <p className="flex items-center gap-2">
                      ✉️ <a href="mailto:andreaschry13@hotmail.com" className="text-blue-600 hover:underline">
                        andreaschry13@hotmail.com
                      </a>
                    </p>
                  </div>
                  {/* BUTTON TO SWITCH TO CHAT VIEW */}
                  <button
                    onClick={handleOpenChat}
                    className="block text-center w-full mt-4 bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Chat
                  </button>
                </div>

                {/* View Proposal */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <p className="font-semibold text-gray-800">You&apos;re interested in this lead</p>
                  {/* TRIGGER PROPOSAL VIEW */}
                  <button 
                    onClick={handleViewProposal}
                    className="w-full mt-3 flex justify-between items-center text-left py-3 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    <span>View proposal</span>
                    <span>→</span>
                  </button>
                </div>

                {/* Map */}
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <Image
                    src="/images/map.png"
                    alt="Map location"
                    width={400}
                    height={200}
                    className="w-full object-cover"
                  />
                  <div className="flex items-center text-sm text-gray-500 mt-2 space-x-4 p-2">
                    <div className="flex items-center gap-1">
                      <Image src="/icons/location-pin.svg" alt="Location" width={16} height={16} />
                      <p>{selectedJob.location}</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* ==============================
            VIEW 3: CHAT VIEW
           ============================== */}
        {view === "chat" && selectedJob && (
          <div>
             {/* Back Navigation */}
            <button
              onClick={handleBackToDetail}
              className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline mb-6 font-medium"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Lead Details
            </button>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* --- LEFT COLUMN: CHAT INTERFACE --- */}
              <div className="flex-1 flex flex-col border border-gray-200 rounded-sm bg-white shadow-sm h-[800px]">
                
                {/* Chat Header Area */}
                <div className="p-5 border-b border-gray-100">
                  <h1 className="text-lg font-bold text-gray-900 mb-4">Michael chrysostomou</h1>
                  
                  {/* Contact Card Inside Header */}
                  <div className="border border-gray-200 rounded-sm max-w-md mx-auto">
                    <div className="p-4 flex flex-col items-center justify-center gap-1 bg-white">
                        <div className="flex items-center gap-2 font-bold text-gray-800 text-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            +447880247735
                        </div>
                        <div className="flex items-center gap-2 font-bold text-gray-800 text-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                            andreaschry13@hotmail.com
                        </div>
                    </div>
                    <div className="grid grid-cols-2 border-t border-gray-200 divide-x divide-gray-200">
                        <button className="py-3 text-sm font-semibold text-blue-600 hover:bg-gray-50 transition">Call</button>
                        <button className="py-3 text-sm font-semibold text-blue-600 hover:bg-gray-50 transition">Email</button>
                    </div>
                  </div>
                </div>

                {/* Scrollable Message Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                   {/* Date Separator */}
                   <div className="text-center text-xs text-gray-400 mb-4">
                      Mon, 16 Dec 2024
                   </div>

                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`relative p-5 text-sm max-w-[90%] md:max-w-[80%] rounded-sm whitespace-pre-line leading-relaxed ${
                          msg.sender === "me"
                            ? "bg-blue-600 text-white"
                            : "bg-[#EAEBED] text-gray-800"
                        }`}
                      >
                        {msg.text}
                        {/* Timestamp inside bubble */}
                        <div className={`text-[10px] text-right mt-3 ${msg.sender === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                            {msg.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Footer */}
                <div className="p-4 border-t border-gray-200 flex items-center gap-3 bg-white">
                  <button className="text-gray-400 hover:text-gray-600 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                  
                  <div className="flex-1 relative">
                      <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={handleChatKeyDown}
                        placeholder="Your message"
                        rows={1}
                        className="w-full border border-gray-200 rounded-sm py-3 px-4 focus:outline-none focus:border-gray-400 focus:ring-0 resize-none text-sm placeholder-gray-400"
                        style={{ minHeight: '46px' }}
                      ></textarea>
                  </div>
                  
                  <button 
                    onClick={handleSendMessage}
                    className="text-gray-300 hover:text-blue-600 transition"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* --- RIGHT COLUMN: SIDEBAR --- */}
              <aside className="w-full lg:w-80 flex-shrink-0 space-y-4">
                
                {/* Contact Details Card */}
                <div className="border border-gray-200 rounded-sm p-5 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-4 text-base">Contact details</h3>
                  <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 underline decoration-gray-400 decoration-1 underline-offset-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        +447880247735
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 underline decoration-gray-400 decoration-1 underline-offset-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                        andreaschry13@hotmail.com
                      </div>
                  </div>
                </div>

                {/* Loft Conversion Card */}
                <div className="border border-gray-200 rounded-sm p-5 bg-white shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-4 text-base">{selectedJob.title}</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                        14 responses
                    </div>
                    <div className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        7 months ago
                    </div>
                    <div className="flex items-start gap-3">
                         <span className="text-gray-400 text-sm font-light mt-0.5">£</span>
                        <span>You've been charged <strong className="text-gray-800">£76.00</strong> <br/> + VAT</span>
                    </div>
                    <div className="flex items-start gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {selectedJob.location} (6 miles)
                    </div>
                  </div>
                  <div className="mt-4 pt-2">
                      {/* --- UPDATED HANDLER HERE --- */}
                      <button onClick={handleViewProposal} className="text-gray-500 underline text-sm hover:text-blue-600">
                        Job details &gt;
                      </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* ==============================
            VIEW 4: PROPOSAL VIEW
           ============================== */}
        {view === "proposal" && selectedJob && (
          <div className="max-w-4xl mx-auto w-full">
            {/* Back Navigation */}
            <button 
              onClick={handleBackToDetail} 
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Job details
            </button>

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
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#" className="hover:underline">Support centre</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Cookie policy</a>
            <a href="#" className="hover:underline">Cookie settings</a>
            <a href="#" className="hover:underline">Terms and conditions</a>
          </div>
          <p className="mt-4 md:mt-0">&copy; 2008-2025 The Builder Network</p>
        </div>
      </footer>
    </div>
  );
}