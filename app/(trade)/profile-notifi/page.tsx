// app/page.tsx
'use client'; 

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header from "../../../components/Header"; 
import { useState, FC, ComponentProps } from 'react';
import { 
  UserCircle, UserCog, Bell, LogOut, Pencil, Eye, Check, 
  Contact, LifeBuoy, Mail, X // Added X for the close button
} from 'lucide-react';

//================================================================//
// 1. HELPER & SUB-COMPONENTS
//================================================================//

interface NavItemProps {
  icon: FC<any>;
  text: string;
  active?: boolean;
  href?: string;
}

interface NavHeaderProps {
  text: string;
}

const NavItem: FC<NavItemProps> = ({ icon: Icon, text, active = false, href }) => {
  const classNames = `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg cursor-pointer transition-colors ${
    active ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
  }`;

  const content = (
    <>
      <Icon className="mr-3 h-5 w-5 flex-shrink-0" aria-hidden="true" />
      <span className="flex-grow">{text}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classNames}>
        {content}
      </Link>
    );
  }

  return (
    <div className={classNames}>
      {content}
    </div>
  );
};

const NavHeader: FC<NavHeaderProps> = ({ text }) => (
  <h2 className="px-4 pt-8 pb-2 text-xl font-bold text-black">{text}</h2>
);

//================================================================//
// 2. LOGOUT MODAL COMPONENT
//================================================================//

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const LogoutModal: FC<LogoutModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative animate-in fade-in zoom-in duration-200">
        
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-900">Confirm log out</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-gray-600 mb-8">
          Are you sure you want to log out?
        </p>
        
        <div className="flex justify-end space-x-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-blue-600 bg-white border border-blue-100 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#D32F2F] rounded-lg hover:bg-red-700 transition-colors shadow-sm"
          >
            Log out
          </button>
        </div>

      </div>
    </div>
  );
};

//================================================================//
// 3. LAYOUT COMPONENTS (Sidebar)
//================================================================//

const Sidebar: FC<{ onLogoutClick: () => void }> = ({ onLogoutClick }) => {
  const pathname = usePathname();

  return (
    <aside className="space-y-4">
      {/* Profile Section */}
      <div className="px-4">
        <div className="flex items-center space-x-3 mb-1">
          <UserCircle className="h-10 w-10 text-gray-400" strokeWidth={1}/>
          <p className="text-lg font-bold text-gray-900">Fahad</p>
        </div>
      </div>

      {/* Simplified Navigation */}
      <nav className="space-y-1">
        
        <NavHeader text="Account" />
        <NavItem icon={Contact} text="Contact information" href="/contact-information" active={pathname === '/contact-information'}/>
        <NavItem icon={UserCog} text="Manage account" href="/profile-trade" active={pathname === '/profile-trade'}/>
        
        <NavHeader text="Settings" />
        <NavItem icon={Bell} text="Notifications" href="/profile-notifi" active={pathname === '/profile-notifi'}/>
        
        <NavHeader text="Support" />
        <NavItem icon={LifeBuoy} text="Support center" href="/support" active={pathname === '/support'}/>
        <NavItem icon={Mail} text="Contact us" href="/contact-form" active={pathname === '/contact-form'}/>

      </nav>
      
      <div className="pt-6">
        <button 
            onClick={onLogoutClick}
            className="w-full flex items-center px-4 py-2.5 text-sm font-medium text-red-600 cursor-pointer hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
};

//================================================================//
// 4. RIGHT SIDE COMPONENTS (Updated Layout)
//================================================================//

const ToggleSwitch: FC<{ checked: boolean; onChange: () => void; id: string }> = ({ checked, onChange, id }) => (
  <label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
    <input type="checkbox" id={id} checked={checked} onChange={onChange} className="sr-only peer" />
    <div className="w-12 h-7 bg-gray-200 rounded-full peer peer-checked:bg-[#A5B4FC] transition-colors"></div>
    <div className={`absolute left-1 top-1 bg-white rounded-full h-5 w-5 shadow-sm transition-transform peer-checked:translate-x-5`}></div>
  </label>
);

// Updated to use justify-between for full width separation
const ToggleSetting: FC<{ label: string, id: string, checked: boolean, onChange: () => void }> = ({ label, id, checked, onChange }) => (
  <div className="flex justify-between items-center w-full">
    <span className="text-gray-700">{label}</span>
    <ToggleSwitch id={id} checked={checked} onChange={onChange} />
  </div>
);

// Updated Layout: Vertical stack (Text top, Inputs bottom)
const PreferenceRow: FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => (
  <div className="flex flex-col py-6 border-b border-gray-200">
    <div className="mb-4">
      <h3 className="text-[16px] font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
    <div className="space-y-4 w-full">
      {children}
    </div>
  </div>
);

const SectionHeader: FC<{ title: string }> = ({ title }) => (
  <h2 className="text-[19px] font-bold text-gray-900 pt-8 pb-2">{title}</h2>
);

const MainContent = () => {
  const [settings, setSettings] = useState({
    newLeads: true,
    dailySummary: true,
    invitesEmail: false,
    invitesSms: true,
    messages: false,
    closedJobs: true,
    hiredStatus: true,
    marketing: true,
    specialOffersEmail: true,
    specialOffersCall: true,
    research: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
      <p className="mt-2 text-sm text-gray-600">
        Personalize your notification preferences at any time. See our <a href="#" className="text-gray-900 underline">privacy policy</a>.
      </p>

      <div className="mt-4">
        <SectionHeader title="Lead and job updates" />
        
        <PreferenceRow title="New leads" description="Relevant leads as soon as they are posted.">
          <ToggleSetting label="Email" id="newLeads" checked={settings.newLeads} onChange={() => handleToggle('newLeads')} />
        </PreferenceRow>

        <PreferenceRow title="Daily lead summary" description="Summary of relevant leads in the last 24 hours.">
          <ToggleSetting label="Email" id="dailySummary" checked={settings.dailySummary} onChange={() => handleToggle('dailySummary')} />
        </PreferenceRow>
        
        <PreferenceRow title="Invites from customers" description="A customer invites you to talk about a lead.">
          <ToggleSetting label="Email" id="invitesEmail" checked={settings.invitesEmail} onChange={() => handleToggle('invitesEmail')} />
          <ToggleSetting label="SMS" id="invitesSms" checked={settings.invitesSms} onChange={() => handleToggle('invitesSms')} />
        </PreferenceRow>

        <PreferenceRow title="Messages and job status" description="New messages, new contacts, being hired, job completion and reviews.">
          <ToggleSetting label="Email" id="messages" checked={settings.messages} onChange={() => handleToggle('messages')} />
        </PreferenceRow>
        
        <PreferenceRow title="Closed Jobs" description="Closed jobs and unsuccessful hires.">
          <ToggleSetting label="Email" id="closedJobs" checked={settings.closedJobs} onChange={() => handleToggle('closedJobs')} />
        </PreferenceRow>

        <PreferenceRow title="Hired status" description="Let us know if you were hired.">
          <ToggleSetting label="Email" id="hiredStatus" checked={settings.hiredStatus} onChange={() => handleToggle('hiredStatus')} />
        </PreferenceRow>


        <SectionHeader title="Marketing communications" />

        <div className="py-6 border-b border-gray-200">
          <label htmlFor="marketing" className="flex items-center cursor-pointer group select-none">
            <div className="relative">
              <input type="checkbox" id="marketing" checked={settings.marketing} onChange={() => handleToggle('marketing')} className="sr-only peer" />
              <div className="w-6 h-6 border-2 border-gray-400 rounded bg-white peer-checked:bg-[#1F2937] peer-checked:border-[#1F2937] transition-colors flex items-center justify-center">
                 <Check className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} />
              </div>
            </div>
            <span className="ml-3 text-base font-medium text-gray-900">Receive marketing communications.</span>
          </label>
        </div>


        <SectionHeader title="Special offers and promotions" />

        <PreferenceRow title="Special offers and promotions" description="Receive our offers, feedback requests, surveys, product news and related services.">
          <ToggleSetting label="Email" id="specialOffersEmail" checked={settings.specialOffersEmail} onChange={() => handleToggle('specialOffersEmail')} />
          <ToggleSetting label="Call" id="specialOffersCall" checked={settings.specialOffersCall} onChange={() => handleToggle('specialOffersCall')} />
        </PreferenceRow>
        

        <SectionHeader title="Help us improve" />

        <PreferenceRow title="Research" description="Participate in paid and unpaid research.">
          <ToggleSetting label="Email" id="research" checked={settings.research} onChange={() => handleToggle('research')} />
        </PreferenceRow>
      </div>
    </div>
  );
};


//================================================================//
// 5. MAIN PAGE EXPORT
//================================================================//

export default function ProfilePage() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    // Implement logout logic here
    console.log("Logged out");
    setShowLogoutModal(false);
  };

  return (
    <main className="min-h-screen font-sans bg-white text-gray-800">
        <Header />
      
      {/* Logout Modal */}
      <LogoutModal 
        isOpen={showLogoutModal} 
        onClose={() => setShowLogoutModal(false)} 
        onConfirm={handleLogout} 
      />

      <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 px-4 sm:px-0">Profile</h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Sidebar Area - White Background */}
          <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4 h-fit">
            <Sidebar onLogoutClick={() => setShowLogoutModal(true)} />
          </div>

          {/* Main Content Area - White Background */}
          <div className="lg:col-span-9 bg-white rounded-xl shadow-sm p-8 sm:p-12">
            <MainContent />
          </div>

        </div>
      </div>
      <footer className="border-t border-gray-200 mt-12 bg-white">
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
    </main>
  );
}