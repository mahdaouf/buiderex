"use client";
import React, { useState } from "react";
import Image from "next/image";
import Header from "../../../components/Header"; 
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  MapPin, 
  MessageSquare, 
  Phone, 
  Mail, 
  CheckCircle2, 
  UserCircle,
  Plus,
  Send
} from "lucide-react";

// --- MOCK DATA ---
const contactsData = [
  {
    id: 1,
    name: "Elsa",
    initial: "E",
    title: "Works need doing",
    location: "Gillingham, Kent",
    messagePreview: "Dear Elsa, We sincerely apologize for the short notice...",
    date: "20 Mar",
    color: "bg-blue-100 text-blue-600",
    phone: "+447789906691",
    email: "roomletts88@gmail.com",
    price: "£55.00",
    isActive: true 
  },
  {
    id: 2,
    name: "Michael chrysostomou",
    initial: "M",
    title: "Loft conversion",
    location: "Holloway, London",
    messagePreview: "Dear Michael, We hope this email finds you well...",
    date: "16 Dec",
    color: "bg-[#9ca3af] text-white" 
  },
  {
    id: 3,
    name: "Mehta",
    initial: "M",
    title: "Garden outbuilding 6mx4m",
    location: "Watford",
    messagePreview: "Could you give me an idea of the cost?",
    date: "15 Nov",
    color: "bg-[#5D5D5D] text-white" 
  },
  {
    id: 4,
    name: "Roberto",
    initial: "R",
    title: "Loft conversion terraced house n17",
    location: "Tottenham, London",
    messagePreview: "Yes sure even whats app me",
    date: "10 Nov",
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 5,
    name: "Andrei",
    initial: "A",
    title: "Just empty",
    location: "Luton",
    messagePreview: "let me arranged our director on board. Did you get hired?",
    date: "06 Nov",
    color: "bg-[#9ca3af] text-white"
  },
  {
    id: 6,
    name: "Ewa",
    initial: "E",
    title: "loft conversion needed",
    location: "Chesham",
    messagePreview: "Subject: Follow-up on Loft Development Proposal...",
    date: "30 Oct",
    color: "bg-[#5D5D5D] text-white"
  },
  {
    id: 7,
    name: "joe thring",
    initial: "j",
    title: "New Dormer inc velux & ensuite",
    location: "Orpington",
    messagePreview: "https://media.onthemarket.com/properties/1877154/...",
    date: "22 Oct",
    color: "bg-gray-100 text-gray-600"
  },
  {
    id: 8,
    name: "S Soroya",
    initial: "S",
    title: "Rotting timber Bressummer beam repair...",
    location: "Edgware",
    messagePreview: "Dear Sir/Madam, We hope this message finds you well...",
    date: "15 Oct",
    color: "bg-[#5D5D5D] text-white"
  },
];

export default function ContactPage() {
  const [activeSection, setActiveSection] = useState("messages");
  const [selectedContact, setSelectedContact] = useState<any>(null);
  
  // Chat state
  const [messageInput, setMessageInput] = useState("");
  const [chatHistory, setChatHistory] = useState<any[]>([]);

  const router = useRouter();

  // Function to handle clicking a contact
  const handleContactSelect = (contact: any) => {
    setSelectedContact(contact);
    
    // Extract first name for the message
    const firstName = contact.name.split(' ')[0];

    // Reset chat history with the specific contact's name dynamically inserted
    setChatHistory([
        { type: 'system', text: "Good news – this tradesperson is interested in your job and is ready to discuss the details with you", time: "13:00", date: "Wed, 19 Mar" },
        { type: 'system-payment', text: "The consumer accepted to share their contact details with you. You have been charged £55.00.", time: "13:12" },
        { type: 'card', time: "13:12" }, 
        { type: 'received', text: "Hi do you have an email and then I can send you the outstanding works to get a quote?", time: "13:12" },
        // DYNAMIC NAME INSERTED HERE:
        { type: 'sent', text: `Dear ${firstName},\n\nThank you for reaching out. Kindly send the details of the outstanding works to contact@granddesigns-international.com, and we will review them to provide you with...`, time: "13:14" }
    ]);
  };

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    setChatHistory([...chatHistory, {
        type: 'sent',
        text: messageInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setMessageInput("");
  };

  // --- DETAIL VIEW (CHAT - PAGE 2) ---
  if (selectedContact) {
    return (
      <div className="min-h-screen bg-white flex flex-col font-sans text-gray-800">
        <Header />
        
        {/* UPDATED: mx-[17rem] which equals "68" Tailwind spacing units */}
        <div className="mx-[17rem] w-auto py-6">
            {/* Back Button */}
            <button 
                onClick={() => setSelectedContact(null)}
                className="flex items-center text-sm text-gray-500 hover:text-gray-900 mb-6"
            >
                <ArrowLeft className="w-4 h-4 mr-1" /> Contacts
            </button>

            {/* Chat Container */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                
                {/* LEFT: Chat Area */}
                <div className="flex-1 w-full border border-gray-200 rounded-sm bg-white flex flex-col h-[800px]">
                    
                    {/* Chat Header */}
                    <div className="p-4 border-b border-gray-200">
                         <h1 className="text-xl font-bold">{selectedContact.name}</h1>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
                        
                        {chatHistory.map((msg, index) => (
                            <div key={index} className="w-full flex flex-col">
                                
                                {/* Date Separator */}
                                {msg.date && (
                                    <div className="text-center text-xs text-gray-400 mb-4">{msg.date}</div>
                                )}

                                {/* System Message (Gray Box) */}
                                {msg.type === 'system' && (
                                    <div className="self-center bg-gray-100 p-4 rounded-md text-sm text-gray-800 max-w-xl w-full text-left relative mb-2">
                                        <p>{msg.text}</p>
                                        <span className="absolute bottom-2 right-4 text-[10px] font-bold text-gray-500">Read {msg.time}</span>
                                    </div>
                                )}

                                {/* Payment Notification (White Box with Border) */}
                                {msg.type === 'system-payment' && (
                                    <div className="self-center border border-gray-200 bg-white p-4 rounded-md flex gap-3 items-start max-w-xl w-full mb-2 shadow-sm">
                                        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-800 font-medium">
                                                The consumer accepted to share their contact details with you. You have been charged <span className="font-bold">£55.00</span>.
                                            </p>
                                        </div>
                                        <span className="text-[10px] text-gray-400 self-end">{msg.time}</span>
                                    </div>
                                )}

                                {/* Contact Card (Inside Chat) */}
                                {msg.type === 'card' && (
                                    <div className="self-center bg-white border border-gray-200 rounded-md p-0 max-w-sm w-full mb-2 shadow-sm overflow-hidden">
                                        <div className="p-4 flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                                <UserCircle className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-gray-900">{selectedContact.name}</p>
                                                <p className="text-xs font-bold text-gray-900">{selectedContact.phone || "+447789906691"}</p>
                                                <p className="text-xs text-gray-600">{selectedContact.email || "email@example.com"}</p>
                                            </div>
                                        </div>
                                        <div className="flex border-t border-gray-200">
                                            <button className="flex-1 py-3 text-blue-600 text-sm font-semibold hover:bg-gray-50">Call</button>
                                            <div className="w-px bg-gray-200"></div>
                                            <button className="flex-1 py-3 text-blue-600 text-sm font-semibold hover:bg-gray-50">Email</button>
                                        </div>
                                    </div>
                                )}

                                {/* Incoming Message (Left Aligned) */}
                                {msg.type === 'received' && (
                                    <div className="flex gap-3 items-end max-w-[85%] self-start mt-2">
                                        {/* Avatar */}
                                        <div className={`w-8 h-8 rounded-full ${selectedContact.color} flex items-center justify-center text-xs font-bold shrink-0 mb-4`}>
                                            {selectedContact.initial}
                                        </div>
                                        {/* Bubble */}
                                        <div className="bg-[#F3F4F6] p-4 rounded-lg rounded-tl-none text-sm text-gray-800 relative">
                                            <p className="font-bold text-blue-600 text-xs mb-1">{selectedContact.name}</p>
                                            <p className="leading-relaxed">{msg.text}</p>
                                            <span className="absolute bottom-1 right-2 text-[10px] text-gray-400">{msg.time}</span>
                                        </div>
                                    </div>
                                )}

                                {/* Outgoing Message (Right Aligned) */}
                                {msg.type === 'sent' && (
                                    <div className="flex flex-col items-end max-w-[85%] self-end mt-2">
                                        <div className="bg-[#F3F4F6] p-4 rounded-lg rounded-tr-none text-sm text-gray-800 whitespace-pre-wrap relative min-w-[120px]">
                                            <p className="leading-relaxed">{msg.text}</p>
                                            {/* Spacer for time */}
                                            <div className="h-2 w-full"></div> 
                                            <span className="absolute bottom-1 right-2 text-[10px] text-gray-400">{msg.time}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-gray-200 bg-white">
                        <form onSubmit={handleSendMessage} className="flex gap-3 items-center">
                            <button type="button" className="text-gray-400 hover:text-gray-600">
                                <Plus className="w-6 h-6" />
                            </button>
                            <div className="flex-1 relative">
                                <input 
                                    type="text" 
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                    placeholder="Your message"
                                    className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-blue-400"
                                />
                            </div>
                            <button type="submit" className="text-gray-300 hover:text-blue-600">
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* RIGHT: Sidebar Info */}
                <div className="w-full lg:w-[350px] space-y-6">
                    
                    {/* Contact Details Card */}
                    <div className="border border-gray-200 rounded-md p-5 bg-white shadow-sm">
                        <h3 className="font-bold text-gray-800 mb-4 text-base">Contact details</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm">
                                <Phone className="w-4 h-4 text-gray-400" />
                                <span className="underline decoration-gray-400 text-gray-800 font-medium">{selectedContact.phone || "+447789906691"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <span className="underline decoration-gray-400 text-gray-800 font-medium">{selectedContact.email || "email@example.com"}</span>
                            </div>
                        </div>
                    </div>

                    {/* Works Details Card */}
                    <div className="border border-gray-200 rounded-md p-5 bg-white shadow-sm">
                        <h3 className="font-bold text-gray-800 mb-3 text-base">Works need doing</h3>
                        
                        <span className="inline-block bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-sm font-bold mb-4 border border-blue-100">
                           <span className="mr-1">↻</span> Repeat customer
                        </span>

                        <div className="space-y-4 text-sm text-gray-600">
                            <div className="flex items-center gap-3">
                                <MessageSquare className="w-4 h-4 text-gray-400" />
                                <span>3 responses</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-4 text-center text-gray-400 text-xs">🕒</span>
                                <span>4 months ago</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="w-4 text-center font-bold text-gray-400">£</span>
                                <div>
                                    <p className="text-gray-900 font-bold">You've been charged {selectedContact.price || "£55.00"}</p>
                                    <p className="text-xs">+ VAT</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span>{selectedContact.location} (26 miles)</span>
                            </div>
                            
                            <div className="pt-2">
                                <a href="#" className="text-gray-500 underline text-sm hover:text-gray-700">Job details &gt;</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        {/* NO FOOTER ON PAGE 2 */}
      </div>
    );
  }

  // --- LIST VIEW (MAIN - PAGE 1) ---
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header />
      <div className="flex-grow pt-8">
        
        {/* UPDATED: mx-[17rem] which equals "68" Tailwind spacing units */}
        <div className="mx-[17rem]">
          <h1 className="text-3xl font-bold text-[#1F2937] mb-6">
            Contacts
          </h1>
          
          {/* Tabs */}
          <div className="flex space-x-6 mb-8 border-b border-gray-200">
            <button
              onClick={() => handleSectionChange("messages")}
              className={`flex items-center space-x-2 pb-3 text-sm font-bold ${
                activeSection === "messages"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Messages</span>
            </button>
          </div>

          <div className="border-t border-gray-200">
              {contactsData.map((contact) => (
                <div 
                    key={contact.id} 
                    onClick={() => handleContactSelect(contact)}
                    className="flex items-start py-6 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer relative pl-5 group"
                >
                  {/* Active Blue Line Indicator */}
                  {contact.isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-blue-600"></div>
                  )}

                  {/* Avatar */}
                  <div className={`w-12 h-12 rounded-full ${contact.color} flex items-center justify-center text-lg font-bold shrink-0 mr-4`}>
                      {contact.initial}
                  </div>

                  {/* Content */}
                  <div className="flex-grow min-w-0 pr-2">
                     <div className="flex justify-between items-start mb-1">
                        <div>
                             <h3 className="font-bold text-gray-900 text-sm">{contact.name}</h3>
                             <p className="font-bold text-gray-900 text-sm">{contact.title}</p>
                        </div>
                        <span className="text-xs text-gray-500 whitespace-nowrap">{contact.date}</span>
                     </div>
                    
                    <div className="flex items-center text-xs text-gray-500 mb-2">
                        <MapPin className="w-3 h-3 mr-1" />
                        <span>{contact.location}</span>
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-1 leading-snug">
                        {contact.messagePreview}
                    </p>

                    {contact.name === 'Andrei' && (
                        <div className="flex items-center mt-2 text-xs font-bold text-gray-800">
                             <span className="mr-2">✏️</span> Did you get hired?
                        </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      
      {/* Footer (ONLY ON PAGE 1) - UPDATED: mx-[17rem] */}
      <footer className="border-t border-gray-200 mt-12 bg-white">
        <div className="mx-[17rem] py-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <div className="flex space-x-4 mb-4 md:mb-0">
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