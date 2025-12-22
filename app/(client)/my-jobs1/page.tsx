"use client";

import React, { useState } from "react";
import Header from "../../../components/Header";
import { 
  Star, 
  MapPin, 
  CheckCircle, 
  Info, 
  Home, 
  ChevronRight, 
  ArrowUpRight,
  User,
  Phone,
  Check,
  Plus,
  Send,
  ChevronDown,
  Clock,
  Globe,
  MessageSquare,
  CloudUpload,
  ChevronLeft,
  AlertCircle
} from "lucide-react";

// --- Mock Data ---
const TRADESPEOPLE = [
  // --- CHAT / TOP SECTION ---
  {
    id: "np-essex",
    name: "NP Essex",
    rating: 4.8,
    reviews: 280,
    category: "chat", 
    avatarType: "photo",
    avatarColor: "bg-purple-600",
  },
  {
    id: "cbo-architects",
    name: "CBO ARCHITECTS LTD",
    rating: 5,
    reviews: 2,
    category: "interested",
    avatarType: "company",
    avatarColor: "bg-white", 
    details: {
      location: "St James, London",
      distance: "1 mile",
      memberSince: "2018",
      responseReceived: "9 minutes ago",
      description: "At CBO Architects, flexibility is at the core of our services, allowing you to choose between our Architectural Assistance or our Construction team, depending on your project's needs. No project is too small or too large for us to handle.",
      trades: [
        "Architectural Designer",
        "Architectural Technician",
        "Conversions Specialist",
        "Extension Builder",
        "Restoration & Refurbishment Specialist"
      ]
    }
  },

  // --- INVITED SECTION ---
  {
    id: "bischell",
    name: "Bischell Construction Limited",
    rating: 4.9,
    reviews: 138,
    category: "invited",
    avatarType: "person", 
  },
  {
    id: "rm-design",
    name: "R M Design and Management",
    rating: 4.9,
    reviews: 35,
    category: "invited",
    avatarType: "person",
  },
  {
    id: "np-essex-list", 
    name: "NP Essex",
    rating: 4.8,
    reviews: 280,
    category: "invited",
    avatarType: "photo",
    avatarColor: "bg-purple-600",
  },
  {
    id: "a1-planning",
    name: "A1 Planning Portal Ltd",
    rating: 5,
    reviews: 176,
    category: "invited",
    avatarType: "company", 
  },
  {
    id: "afraz-naqvi",
    name: "Afraz Naqvi design studio ltd",
    rating: 4.8,
    reviews: 11,
    category: "invited",
    avatarType: "company",
  },
  {
    id: "steven-atkin",
    name: "Steven Atkin Architects",
    rating: null,
    reviews: 0,
    category: "invited",
    avatarType: "person",
  },
  {
    id: "hj-architect",
    name: "HJ Architect Ltd",
    rating: 5,
    reviews: 3,
    category: "invited",
    avatarType: "person",
    avatarColor: "bg-gray-500", 
  },
  {
    id: "hamish-macpherson",
    name: "Hamish Macpherson Desig...",
    rating: null,
    reviews: 0,
    category: "invited",
    avatarType: "person",
  },
  {
    id: "nak-design",
    name: "NAK Design Ltd",
    rating: 5,
    reviews: 1,
    category: "invited",
    avatarType: "person",
  },
];

const REVIEWS = [
    {
        user: "MyBuilder user from Bristol",
        date: "15 Jul 2025",
        stars: 5,
        title: "Structural calculations for building regs internal wall removal",
        content: "NP Essex was excellent, contact was made extremely quickly, work was completed and sent to me within a couple of days. Can't recommend him enough, as I service it was exactly what you would want. Many thanks."
    },
    {
        user: "Ben, Bury St Edmunds",
        date: "13 Jul 2025",
        stars: 5,
        title: "Structual engineer for Risby renovation",
        content: "Very helpful from the get go, quick to respond and easy to get along with. Would highly recommend."
    },
    {
        user: "Daniel, Worthing",
        date: "11 Jul 2025",
        stars: 5,
        title: "Internal Wall Check for Building Control",
        content: "Great service. Assessed a load-bearing wall as requested by Building Control. Prompt, professional, and clear. Would recommend."
    }
];

export default function JobDashboard() {
  // --- STATE MANAGEMENT ---
  const [view, setView] = useState<"dashboard" | "close-job-reason" | "close-job-confirm">("dashboard"); 
  const [selectedId, setSelectedId] = useState<string | null>("cbo-architects");
  const [activeTab, setActiveTab] = useState<"profile" | "reviews" | "messages">("profile");
  const [closeReason, setCloseReason] = useState<string | null>(null); 

  // --- HELPER: Handle Navigation with Scroll ---
  const handleNavigation = (id: string) => {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- VIEW: STEP 2 - CONFIRM CLOSE ---
  if (view === "close-job-confirm") {
      return (
        <div className="min-h-screen bg-white font-sans text-gray-800">
             <Header />
             <div className="max-w-3xl mx-auto py-8 px-4 mt-10">
                <div 
                    className="flex items-center text-sm text-gray-600 mb-6 cursor-pointer hover:underline"
                    onClick={() => setView("dashboard")}
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Tradespeople overview
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-8">Are you sure you want to close this job?</h1>

                <div className="flex gap-4 mb-6 items-start">
                    <AlertCircle className="text-[#D3381F] w-6 h-6 flex-shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-bold text-gray-700 text-base">No reviews or shortlists</h4>
                        <p className="text-gray-600 mt-1">You won’t be able to leave a review if you hire someone, or shortlist new tradespeople.</p>
                    </div>
                </div>

                <div className="flex gap-4 mb-10 items-start">
                    <AlertCircle className="text-[#D3381F] w-6 h-6 flex-shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-bold text-gray-700 text-base">Closing can’t be undone</h4>
                        <p className="text-gray-600 mt-1">If you change your mind, you won’t be able to reopen this job.</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button 
                        className="px-6 py-2.5 bg-[#D3381F] text-white font-bold rounded hover:bg-red-700 transition shadow-sm text-sm"
                        onClick={() => setView("dashboard")} 
                    >
                        Yes, close job
                    </button>
                    <button 
                        className="px-6 py-2.5 border border-gray-300 text-gray-700 font-bold rounded hover:bg-gray-50 transition text-sm"
                        onClick={() => setView("dashboard")}
                    >
                        No, keep job open
                    </button>
                </div>
             </div>
             <footer className="border-t border-gray-200 mt-30">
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

  // --- VIEW: STEP 1 - SELECT REASON ---
  if (view === "close-job-reason") {
      return (
          <div className="min-h-screen bg-white font-sans text-gray-800">
             <Header />
             <div className="max-w-3xl mx-auto py-8 px-4 mt-10">
                <div 
                    className="flex items-center text-sm text-gray-600 mb-6 cursor-pointer hover:underline"
                    onClick={() => setView("dashboard")}
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Tradespeople overview
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">Why are you closing this job?</h1>
                <p className="text-gray-600 mb-8">Your feedback helps us make MyBuilder even better.</p>

                <div className="flex flex-col gap-3">
                    <div 
                        className={`border rounded-md p-4 flex justify-between items-center cursor-pointer transition-colors ${closeReason === 'hired-np-essex' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        onClick={() => setCloseReason('hired-np-essex')}
                    >
                        <span className="text-gray-800">I hired <strong>NP Essex</strong></span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${closeReason === 'hired-np-essex' ? 'border-blue-600' : 'border-gray-300'}`}>
                             {closeReason === 'hired-np-essex' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                        </div>
                    </div>

                    <div 
                        className={`border rounded-md p-4 flex justify-between items-center cursor-pointer transition-colors ${closeReason === 'no-tradesperson' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        onClick={() => setCloseReason('no-tradesperson')}
                    >
                        <span className="text-gray-800">I couldn’t find a tradesperson on MyBuilder</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${closeReason === 'no-tradesperson' ? 'border-blue-600' : 'border-gray-300'}`}>
                             {closeReason === 'no-tradesperson' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                        </div>
                    </div>

                    <div 
                        className={`border rounded-md p-4 flex justify-between items-center cursor-pointer transition-colors ${closeReason === 'found-elsewhere' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        onClick={() => setCloseReason('found-elsewhere')}
                    >
                        <span className="text-gray-800">I found a tradesperson elsewhere</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${closeReason === 'found-elsewhere' ? 'border-blue-600' : 'border-gray-300'}`}>
                             {closeReason === 'found-elsewhere' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                        </div>
                    </div>

                    <div 
                        className={`border rounded-md p-4 flex justify-between items-center cursor-pointer transition-colors ${closeReason === 'do-myself' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        onClick={() => setCloseReason('do-myself')}
                    >
                        <span className="text-gray-800">I’m going to do the job myself</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${closeReason === 'do-myself' ? 'border-blue-600' : 'border-gray-300'}`}>
                             {closeReason === 'do-myself' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                        </div>
                    </div>

                    <div 
                        className={`border rounded-md p-4 flex justify-between items-center cursor-pointer transition-colors ${closeReason === 'not-going-ahead' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        onClick={() => setCloseReason('not-going-ahead')}
                    >
                        <span className="text-gray-800">Job not going ahead</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${closeReason === 'not-going-ahead' ? 'border-blue-600' : 'border-gray-300'}`}>
                             {closeReason === 'not-going-ahead' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                        </div>
                    </div>

                    <div 
                        className={`border rounded-md p-4 flex justify-between items-center cursor-pointer transition-colors ${closeReason === 'other' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        onClick={() => setCloseReason('other')}
                    >
                        <span className="text-gray-800">Another reason (please specify)</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${closeReason === 'other' ? 'border-blue-600' : 'border-gray-300'}`}>
                             {closeReason === 'other' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex items-center gap-6">
                    <button 
                        className={`px-6 py-2 rounded font-bold text-sm transition ${closeReason ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm' : 'bg-blue-100 text-blue-300 cursor-not-allowed'}`}
                        disabled={!closeReason}
                        onClick={() => setView("close-job-confirm")}
                    >
                        Continue
                    </button>
                    <button 
                        className="text-blue-600 font-bold text-sm hover:underline"
                        onClick={() => setView("dashboard")}
                    >
                        Keep job open
                    </button>
                </div>
             </div>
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

  // --- VIEW: DASHBOARD (Standard Logic) ---
  const isNpEssexSelected = selectedId === "np-essex" || selectedId === "np-essex-list";
  const isCboSelected = selectedId === "cbo-architects";
  const isJobDetailsSelected = selectedId === "job-details";
  const isEditJobSelected = selectedId === "edit-job";

  const selectedTradesperson = TRADESPEOPLE.find((t) => t.id === selectedId) || TRADESPEOPLE.find(t => t.id === 'cbo-architects');
  const chatUser = TRADESPEOPLE.find(t => t.id === 'np-essex');

  const renderAvatar = (person: any) => {
    if (person.avatarType === "person") {
      return (
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center border border-gray-100">
           <User className="w-6 h-6 text-gray-400" />
        </div>
      );
    } else if (person.avatarType === "photo") {
      return (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs ${person.avatarColor || 'bg-gray-300'}`}>
             {person.name.substring(0, 2).toUpperCase()} 
        </div>
      );
    } else {
      return (
        <div className="w-10 h-10 rounded-full bg-white border border-gray-200"></div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 pb-24">
      <Header />
      
      {/* Top Header */}
      <div className="bg-white px-6 py-4 ml-65 mt-10 mr-40">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
          <a
            href="/my-jobs">
          <span className="underline cursor-pointer">My jobs</span></a>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          Responses to your job: Architectural Services
        </h1>
        <div className="flex gap-4 text-sm text-gray-500 mt-2">
          <button 
            className={`hover:text-blue-600 ${isJobDetailsSelected ? 'text-gray-900 font-bold' : ''}`}
            onClick={() => handleNavigation("job-details")}
          >
            View details
          </button>
          <span>|</span>
          <button 
            className={`hover:text-blue-600 ${isEditJobSelected ? 'text-gray-900 font-bold' : ''}`}
            onClick={() => handleNavigation("edit-job")}
          >
            Edit
          </button>
          <span>|</span>
          <button 
            className="hover:text-blue-600"
            onClick={() => setView("close-job-reason")}
          >
            Close job
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start pt-6 gap-6 px-4 ml-65 mr-60">
        
        {/* --- LEFT COLUMN --- */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          
          {/* My Chats */}
          <div className="bg-white border border-gray-200 rounded-md p-4">
            <h3 className="font-bold mb-2 border-b border-gray-200 pb-2">My chats</h3>
            <p className="text-gray-500 text-sm mb-3">These are tradespeople you are chatting with about your job. Hire one of them to get your job done soon.</p>
            
            {chatUser && (
                <div 
                    className={`flex items-center justify-between p-3 cursor-pointer border rounded-md transition-colors
                    ${isNpEssexSelected ? "bg-blue-50 border-blue-600" : "hover:bg-gray-50 border-gray-200"}`}
                    onClick={() => {
                        setSelectedId(chatUser.id);
                        setActiveTab("profile");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                >
                <div className="flex gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs ${chatUser.avatarColor}`}>
                        {chatUser.name.substring(0,2).toUpperCase()}
                    </div>
                    <div>
                        <div className="text-blue-600 font-medium text-sm">{chatUser.name}</div>
                        <div className="flex items-center text-xs mt-1">
                            <Star className="w-3 h-3 text-blue-600 fill-blue-600 mr-1" />
                            <span className="font-bold mr-1">{chatUser.rating}</span>
                            <span className="text-gray-500">({chatUser.reviews} reviews)</span>
                        </div>
                    </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
            )}
          </div>

          {/* Interested Tradespeople */}
          <div className="bg-white border border-gray-200 rounded-md overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-bold border-b border-gray-200 pb-2 mb-2">Interested tradespeople</h3>
              <p className="text-[14px] text-gray-500 mt-1">
                These tradespeople responded to your job. Start chats to exchange contact details, then get in touch to discuss a quote.
              </p>
            </div>
            
            {TRADESPEOPLE.filter(t => t.category === "interested").map((person) => (
              <div
                key={person.id}
                onClick={() => {
                    setSelectedId(person.id);
                    setActiveTab("profile"); // Set tab default
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`
                  p-4 cursor-pointer border-b border-gray-200 last:border-0 transition-colors flex justify-between items-center
                  ${selectedId === person.id ? "bg-blue-50 border-l-4 border-l-blue-600" : "hover:bg-gray-50 border-l-4 border-l-transparent"}
                `}
              >
                 <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-white border border-gray-200"></div>
                    <div>
                        <div className="text-blue-600 font-medium text-sm">{person.name}</div>
                        <div className="flex items-center text-xs mt-1">
                            <Star className="w-3 h-3 text-blue-600 fill-blue-600 mr-1" />
                            <span className="font-bold mr-1">{person.rating}</span>
                            <span className="text-gray-500">({person.reviews} reviews)</span>
                        </div>
                    </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>

          {/* Invited Tradespeople */}
          <div className="bg-white border border-gray-200 rounded-md overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-bold pb-2 border-b border-gray-200">Invited tradespeople</h3>
              <p className="text-[14px] text-gray-500 mt-2">
                We let these tradespeople know you’re interested
              </p>
            </div>
            {TRADESPEOPLE.filter(t => t.category === "invited").map((person) => (
               <div
               key={person.id}
               onClick={() => {
                   setSelectedId(person.id);
                   setActiveTab("profile");
                   window.scrollTo({ top: 0, behavior: "smooth" });
               }}
               className={`
                 p-4 cursor-pointer border-b border-gray-200 last:border-0 transition-colors flex justify-between items-center
                 ${selectedId === person.id ? "bg-blue-50 border-l-4 border-l-blue-600" : "hover:bg-gray-50 border-l-4 border-l-transparent"}
               `}
             >
                <div className="flex gap-3">
                   {renderAvatar(person)}
                   <div>
                       <div className="text-blue-600 font-medium text-sm">{person.name}</div>
                       {person.rating !== null ? (
                           <div className="flex items-center text-xs mt-1">
                               <Star className="w-3 h-3 text-blue-600 fill-blue-600 mr-1" />
                               <span className="font-bold mr-1">{person.rating}/5</span>
                               <span className="text-gray-500">({person.reviews} reviews)</span>
                           </div>
                       ) : (
                           <div className="text-xs text-gray-500 mt-1">No reviews yet</div>
                       )}
                   </div>
               </div>
             </div>
            ))}
          </div>
          
           {/* Job Details Box */}
           <div className={`bg-white border border-gray-200 rounded-md p-4 ${isJobDetailsSelected || isEditJobSelected ? "ring-2 ring-blue-100" : ""}`}>
               <h3 className="font-bold mb-4 pb-4 border-b border-gray-200">Job details</h3>
               <p className="text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">Architectural Services</p>
               
               <div 
                 className={`flex justify-between items-center py-3 border-b border-gray-200 text-blue-600 text-sm font-medium cursor-pointer ${isJobDetailsSelected ? "bg-blue-50 -mx-4 px-4" : ""}`}
                 onClick={() => handleNavigation("job-details")}
               >
                   View details <ChevronRight className="w-4 h-4"/>
               </div>
               <div 
                 className={`flex justify-between items-center py-3 border-b border-gray-200 text-blue-600 text-sm font-medium cursor-pointer ${isEditJobSelected ? "bg-blue-50 -mx-4 px-4" : ""}`}
                 onClick={() => handleNavigation("edit-job")}
               >
                   Edit <ChevronRight className="w-4 h-4"/>
               </div>
               {/* Close Job Trigger */}
               <div 
                 className="flex justify-between items-center py-3 text-blue-600 text-sm font-medium cursor-pointer"
                 onClick={() => setView("close-job-reason")}
               >
                   Close job <ArrowUpRight className="w-4 h-4"/>
               </div>
           </div>
        </div>

        {/* --- RIGHT COLUMN --- */}
        <div className="w-full md:flex-1">

            {/* VIEW 4: EDIT JOB */}
            {isEditJobSelected && (
              <div className="bg-white border border-gray-200 rounded-md p-8 min-h-[600px]">
                  <h2 className="text-2xl font-bold text-gray-900 mb-8">Edit job</h2>
                  
                  <div className="grid grid-cols-[180px_1fr] gap-y-4 text-sm mb-6">
                     <div className="text-gray-500">Job ID:</div>
                     <div className="text-gray-900">14434508</div>
                     
                     <div className="text-gray-500">Job type:</div>
                     <div className="text-gray-900">Architecture</div>
                     
                     <div className="text-gray-500">Service:</div>
                     <div className="text-gray-900">Customer is unsure</div>
                     
                     <div className="text-gray-500">Planning a(n):</div>
                     <div className="text-gray-900">To be specified by customer</div>
                  </div>

                  <div className="flex items-start gap-2 text-gray-500 text-sm mb-6 pb-6 border-b border-gray-200">
                    <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>To edit the job details above, close this job and post a new one. You can always edit your job description and attachments.</p>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-bold text-gray-900 mb-2">Describe what you need the plans for <span className="text-red-500">*</span></label>
                    <p className="text-xs text-gray-500 mb-2">Good descriptions attract good tradespeople. Consider including any details you think might be important.</p>
                    <textarea 
                        className="w-full border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:border-blue-500 h-32"
                        defaultValue="E.g. I need plans for something a little bit different..."
                    ></textarea>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-bold text-gray-900 mb-2">Add photos or blueprints (Optional)</label>
                    <p className="text-xs text-gray-500 mb-2">Photos help tradespeople give you more accurate quotes.Add up to 25 files up to 15 MB each</p>
                    <div className="border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer">
                        <CloudUpload className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm">Select files, drag and drop, or take a photo with your camera.</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-8">
                     <input type="checkbox" id="sendUpdates" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                     <label htmlFor="sendUpdates" className="text-sm text-gray-700">Send updates to tradespeople who have already responded</label>
                  </div>

                  <div className="flex gap-4">
                      <button className="px-6 py-2 border border-blue-600 text-blue-600 font-bold rounded hover:bg-blue-50 transition text-sm">
                          Cancel
                      </button>
                      <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition shadow-sm text-sm">
                          Save
                      </button>
                  </div>
              </div>
            )}

            {/* VIEW 0: JOB DETAILS */}
            {isJobDetailsSelected && (
              <div className="bg-white border border-gray-200 rounded-md overflow-hidden min-h-[500px]">
                <div className="bg-[#A3C6FF] px-6 py-4 flex items-center gap-8 text-sm text-gray-800">
                   <div className="flex items-center gap-2">
                     <MessageSquare className="w-4 h-4" />
                     <span>2 responses</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <Clock className="w-4 h-4" />
                     <span>17 Jul 2025</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <MapPin className="w-4 h-4" />
                     <span>St James, London</span>
                   </div>
                </div>

                <div className="p-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Job description</h2>
                  
                  <div className="grid grid-cols-[180px_1fr] gap-y-4 text-sm mb-8">
                     <div className="text-gray-500">Job ID:</div>
                     <div className="text-gray-900">14434509</div>
                     
                     <div className="text-gray-500">Job type:</div>
                     <div className="text-gray-900">Architecture</div>
                     
                     <div className="text-gray-500">Service:</div>
                     <div className="text-gray-900">Customer is unsure</div>
                     
                     <div className="text-gray-500">Planning a(n):</div>
                     <div className="text-gray-900">To be specified by customer</div>
                  </div>
                  
                  <div className="border-t border-gray-100 pt-6">
                     <div className="text-gray-500 text-sm mb-2">Customer description:</div>
                     <p className="text-gray-900 text-sm leading-relaxed">
                       E.g. I need plans for something a little bit different...
                     </p>
                  </div>
                </div>
              </div>
            )}
            
            {/* VIEW 1: CBO ARCHITECTS */}
            {isCboSelected && (
                <div className="flex flex-col gap-4">
                    <div className="bg-white border border-gray-200 rounded-md p-6">
                        <div className="flex gap-4 items-start">
                            <div className="w-16 h-16 bg-gray-100 rounded-full border border-gray-200"></div>
                            <div>
                                <h2 className="text-xl font-bold uppercase">{selectedTradesperson?.name}</h2>
                                <div className="flex items-center text-sm mt-1 mb-2">
                                    <Star className="w-4 h-4 text-blue-600 fill-blue-600 mr-1" />
                                    <span className="font-bold mr-1">{selectedTradesperson?.rating}/5</span>
                                    <span className="text-gray-500 mr-4">({selectedTradesperson?.reviews} reviews)</span>
                                </div>
                                <div className="flex items-center text-xs text-gray-500">
                                    <CheckCircle className="w-3 h-3 mr-1 text-gray-500" />
                                    Response received - {selectedTradesperson?.details?.responseReceived}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-md p-6 text-center">
                        <h3 className="font-bold text-lg mb-2">{selectedTradesperson?.name} is interested in your job.</h3>
                        <p className="text-gray-600 text-sm mb-6">Start a chat to exchange contact details and discuss the job here, by phone or email.</p>
                        <div className="flex justify-center gap-4">
                            <button className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded hover:bg-gray-50 transition text-sm">Not interested</button>
                            <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition shadow-sm text-sm">Start chat</button>
                        </div>
                    </div>

                    {/* CBO TABS & CONTENT */}
                    <div className="bg-white border border-gray-200 rounded-md min-h-[500px]">
                        {/* Tabs */}
                        <div className="flex border-b border-gray-200">
                            <button 
                                className={`px-6 py-3 font-medium text-sm ${activeTab === 'profile' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('profile')}
                            >
                                Profile
                            </button>
                            <button 
                                className={`px-6 py-3 font-medium text-sm ${activeTab === 'reviews' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                Reviews
                            </button>
                            <button 
                                className={`px-6 py-3 font-medium text-sm ${activeTab === 'messages' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('messages')}
                            >
                                Messages
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            {/* Render Profile Content for CBO when 'profile' tab is active */}
                            {activeTab === 'profile' && (
                                <>
                                    <div className="flex items-center text-gray-500 text-sm mb-6">
                                        <div className="bg-blue-100 text-blue-600 p-1 rounded mr-2">
                                            <Home className="w-4 h-4" /> 
                                        </div>
                                        Member since {selectedTradesperson?.details?.memberSince}
                                    </div>

                                    <h4 className="font-bold mb-3">Good to know</h4>
                                    <ul className="space-y-2 mb-8 text-sm text-gray-700">
                                        <li className="flex items-center">
                                            <div className="w-5 flex justify-center mr-2"><CheckCircle className="w-4 h-4 text-gray-400"/></div>
                                            Verified by MyBuilder <Info className="w-3 h-3 ml-1 text-gray-400"/>
                                        </li>
                                        <li className="flex items-center">
                                            <div className="w-5 flex justify-center mr-2"><CheckCircle className="w-4 h-4 text-gray-400"/></div>
                                            Offers warranty <Info className="w-3 h-3 ml-1 text-gray-400"/>
                                        </li>
                                        <li className="flex items-center">
                                            <div className="w-5 flex justify-center mr-2"><Home className="w-4 h-4 text-gray-400"/></div>
                                            Registered at Companies House
                                        </li>
                                    </ul>

                                    <h4 className="font-bold mb-2">Trades</h4>
                                    <div className="flex flex-wrap gap-1 mb-8">
                                        {selectedTradesperson?.details?.trades.map((trade: any, idx: number) => (
                                            <span key={idx} className="text-gray-600 text-sm">
                                                {trade}{idx < (selectedTradesperson?.details?.trades.length ?? 0) - 1 ? ", " : ""}
                                            </span>
                                        ))}
                                    </div>

                                    <h4 className="font-bold mb-2">About this company</h4>
                                    <div className="text-sm text-gray-700 leading-relaxed space-y-4 mb-8">
                                        <p>Company number - 08319961</p>
                                        <p>{selectedTradesperson?.details?.description}</p>
                                        <p>Feel free to reach out and initiate a conversation with us. We're here to discuss your project, understand your needs, and ensure that we deliver results that exceed your expectations.</p>
                                        <p className="text-xs text-gray-400 italic mt-4">*MyBuilder does not check company descriptions. If you think something is incorrect, let us know.</p>
                                    </div>

                                    <h4 className="font-bold mb-4">Portfolio</h4>
                                    <div className="grid grid-cols-4 md:grid-cols-5 gap-2">
                                        {Array.from({ length: 20 }).map((_, i) => (
                                            <div key={i} className="aspect-square bg-gray-100 rounded-sm"></div>
                                        ))}
                                    </div>
                                </>
                            )}
                            
                            {/* Placeholders for other tabs for CBO */}
                            {activeTab === 'reviews' && (
                                <div className="text-gray-500 text-sm text-center py-10">No reviews to display yet.</div>
                            )}
                            {activeTab === 'messages' && (
                                <div className="text-gray-500 text-sm text-center py-10">Start a chat to see messages here.</div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* VIEW 2: NP ESSEX */}
            {isNpEssexSelected && (
                <div className="flex flex-col gap-4">
                    <div className="bg-white border border-gray-200 rounded-md p-6">
                        <div className="flex gap-4 items-start">
                            <div className="w-16 h-16 rounded-full bg-white border border-gray-200"></div>
                            <div>
                                <h2 className="text-xl font-bold">NP Essex</h2>
                                <div className="flex items-center text-sm mt-1 mb-2">
                                    <Star className="w-4 h-4 text-blue-600 fill-blue-600 mr-1" />
                                    <span className="font-bold mr-1">4.8/5</span>
                                    <span className="text-gray-500 mr-4">(" / "280 reviews)" / "</span>
                                </div>
                                <div className="flex items-center text-xs text-gray-700">
                                    <CheckCircle className="w-3 h-3 mr-1 text-gray-700 fill-gray-200" />
                                    Contact details shared - 10 minutes ago
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-md px-4 py-4 flex flex-col gap-3">
                         <div className="flex items-center text-sm">
                            <MapPin className="w-5 h-5 text-blue-600 mr-2" />
                            <span className="text-gray-900 font-medium">
                                Active within <span className="font-bold">1 mile</span> of St James, London
                            </span>
                        </div>
                        <div className="flex items-center text-sm">
                             <Phone className="w-5 h-5 text-blue-600 mr-2" />
                             <span className="text-gray-700 underline font-medium">+447428679328</span>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-md p-6 text-center">
                        <h3 className="font-bold text-gray-700 mb-4">Did you hire NP Essex?</h3>
                        <div className="flex gap-4">
                             <button className="flex-1 py-2 border border-blue-500 text-blue-600 font-bold rounded hover:bg-blue-50 transition text-sm">No</button>
                             <button className="flex-1 py-2 border border-blue-500 text-blue-600 font-bold rounded hover:bg-blue-50 transition text-sm">Yes</button>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-md min-h-[500px] flex flex-col">
                        <div className="flex border-b border-gray-200">
                            <button 
                                className={`px-6 py-3 font-bold text-sm ${activeTab === 'profile' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('profile')}
                            >
                                Profile
                            </button>
                            <button 
                                className={`px-6 py-3 font-bold text-sm ${activeTab === 'reviews' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                Reviews
                            </button>
                            <button 
                                className={`px-6 py-3 font-bold text-sm ${activeTab === 'messages' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('messages')}
                            >
                                Messages
                            </button>
                        </div>
                        
                        {/* Tab Content Rendering */}
                        {activeTab === 'profile' && (
                            <div className="p-6">
                                <div className="flex items-center text-gray-600 text-sm mb-6">
                                    <div className="bg-blue-100 text-blue-600 p-1.5 rounded mr-2"><Clock className="w-4 h-4" /></div>
                                    Member since 2015
                                </div>
                                <h4 className="font-bold text-gray-900 mb-3">Good to know</h4>
                                <ul className="space-y-2 mb-8 text-sm text-gray-700">
                                    <li className="flex items-center"><div className="w-5 flex justify-center mr-2"><CheckCircle className="w-4 h-4 text-gray-400"/></div>Verified by MyBuilder <Info className="w-3 h-3 ml-1 text-gray-400"/></li>
                                    <li className="flex items-center"><div className="w-5 flex justify-center mr-2"><Globe className="w-4 h-4 text-gray-400"/></div>Registered at Companies House</li>
                                </ul>
                                <h4 className="font-bold text-gray-900 mb-2">Trades</h4>
                                <div className="text-gray-700 text-sm mb-8">Architectural Designer, Architectural Technician, New Home Builder</div>
                                <h4 className="font-bold text-gray-900 mb-2">About this company</h4>
                                <div className="text-sm text-gray-700 leading-relaxed space-y-4 mb-8">
                                    <p>Company number - 7544255</p>
                                    <p>Our experienced team offers a professional and efficient service, providing structural design, drawings and calculations required for property developments and improvements.</p>
                                    <p className="text-xs text-gray-400 italic mt-4">*MyBuilder does not check company descriptions. If you think something is incorrect, <span className="underline cursor-pointer">let us know</span>.</p>
                                </div>
                                <h4 className="font-bold text-gray-900 mb-4">Portfolio</h4>
                                <div className="grid grid-cols-4 md:grid-cols-5 gap-2">
                                    {Array.from({ length: 15 }).map((_, i) => (<div key={i} className="aspect-square bg-gray-100 rounded-sm"></div>))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="p-6">
                                <div className="text-center mb-8">
                                    <div className="text-sm text-gray-600 mb-1">Overall rating</div>
                                    <div className="text-5xl font-bold text-gray-800 mb-1">4.8</div>
                                    <div className="flex justify-center mb-1">
                                        <Star className="w-6 h-6 text-blue-600 fill-blue-600" /><Star className="w-6 h-6 text-blue-600 fill-blue-600" /><Star className="w-6 h-6 text-blue-600 fill-blue-600" /><Star className="w-6 h-6 text-blue-600 fill-blue-600" /><Star className="w-6 h-6 text-blue-600 fill-blue-600" /> 
                                    </div>
                                    <div className="text-sm text-gray-500">based on 280 reviews</div>
                                </div>
                                <div className="border border-gray-200 rounded p-4 text-center mb-6">
                                    <div className="text-sm text-gray-700 font-medium mb-2">How was your experience?</div>
                                    <div className="flex justify-center gap-1">
                                        {[1,2,3,4,5].map(i => (<Star key={i} className="w-8 h-8 text-gray-300 hover:text-gray-400 cursor-pointer" strokeWidth={1.5} />))}
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                                    <h3 className="font-bold text-lg">Reviews (280)</h3>
                                    <button className="flex items-center text-sm text-gray-600 border border-gray-300 rounded px-3 py-1 hover:bg-gray-50">
                                        <ArrowUpRight className="w-4 h-4 mr-2 rotate-90" /> Relevance <ChevronDown className="w-4 h-4 ml-2" />
                                    </button>
                                </div>
                                <div className="space-y-6">
                                    {REVIEWS.map((review, idx) => (
                                        <div key={idx} className="border-b border-gray-100 pb-6 last:border-0">
                                            <div className="text-sm text-gray-800 font-medium mb-1">{review.user}</div>
                                            <div className="flex items-center mb-2">
                                                <div className="flex mr-2">{[...Array(5)].map((_, i) => (<Star key={i} className="w-3 h-3 text-blue-600 fill-blue-600" />))}</div>
                                                <span className="text-xs text-gray-500">Review left on {review.date}</span>
                                            </div>
                                            <h4 className="font-bold text-sm text-gray-900 mb-1">{review.title}</h4>
                                            <p className="text-sm text-gray-700 leading-relaxed">{review.content}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'messages' && (
                            <div className="flex-1 p-6 flex flex-col relative">
                                <div className="flex justify-center mb-6"><span className="text-xs text-gray-400 font-medium">Today</span></div>
                                <div className="self-start max-w-[85%] mb-2">
                                    <div className="border border-gray-300 rounded-md p-4 text-sm text-gray-700 bg-white">Good news – this tradesperson is interested in your job and is ready to discuss the details with you</div>
                                    <div className="text-[10px] text-gray-400 text-right mt-1">11:59</div>
                                </div>
                                <div className="self-start max-w-[85%] mb-10">
                                    <div className="border border-green-200 rounded-md p-4 text-sm text-gray-700 bg-white flex gap-3">
                                        <div className="mt-0.5"><div className="w-5 h-5 rounded-full border border-green-500 flex items-center justify-center"><Check className="w-3 h-3 text-green-500" /></div></div>
                                        <p>You can now contact NP Essex. Reach out to discuss the job details and decide if you want to hire this tradesperson.</p>
                                    </div>
                                    <div className="text-[10px] text-gray-400 text-right mt-1">12:01</div>
                                </div>
                                <div className="mt-auto mb-4">
                                    <h4 className="text-xs font-bold text-gray-700 mb-2">Quick replies</h4>
                                    <div className="flex flex-col gap-2">
                                        <button className="text-left bg-white border border-gray-200 rounded px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex justify-between items-center group">When are you free for a call? <span className="text-gray-300 group-hover:text-gray-500">➤</span></button>
                                        <button className="text-left bg-white border border-gray-200 rounded px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex justify-between items-center group">When can you visit the job? <span className="text-gray-300 group-hover:text-gray-500">➤</span></button>
                                        <button className="text-left bg-white border border-gray-200 rounded px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex justify-between items-center group">Could you give me an idea of the cost? <span className="text-gray-300 group-hover:text-gray-500">➤</span></button>
                                    </div>
                                </div>
                                <div className="flex gap-3 items-center pt-2 border-t border-transparent">
                                    <button className="text-gray-400 hover:text-gray-600"><Plus className="w-6 h-6" /></button>
                                    <div className="flex-1 relative">
                                        <input type="text" placeholder="Your message" className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:border-blue-500"/>
                                        <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300 hover:text-blue-600"><Send className="w-4 h-4 rotate-45" /></button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* EMPTY STATE */}
            {!isCboSelected && !isNpEssexSelected && !isJobDetailsSelected && !isEditJobSelected && (
                <div className="h-full flex items-center justify-center text-gray-400 border border-gray-200 rounded-md bg-white p-10 text-center">
                   <div>
                       <Home className="w-12 h-12 mx-auto mb-4 opacity-20" />
                       <p>Select a tradesperson from the left to view their details.</p>
                   </div>
                </div>
            )}
        </div>
      </div>
      
      {/* FIXED BOTTOM ACTION BAR (ONLY FOR CBO) */}
      {isCboSelected && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex justify-center items-center gap-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
            <button className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded hover:bg-gray-50 transition text-sm">
                Not interested
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition shadow-sm text-sm">
                Start chat
            </button>
        </div>
      )}

    </div>
  );
}