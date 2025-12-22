// app/page.tsx
'use client'; 

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header from "../../../components/Header"; 
import { useState, FC, ComponentProps } from 'react';
import { 
  UserCircle, UserCog, Bell, LogOut, Pencil, Eye, Check, 
  Contact, LifeBuoy, Mail, X 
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
// 4. RIGHT SIDE COMPONENTS (Updated to match Image)
//================================================================//

const ToggleSwitch: FC<{ checked: boolean; onChange: () => void; id: string }> = ({ checked, onChange, id }) => (
  <label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
    <input type="checkbox" id={id} checked={checked} onChange={onChange} className="sr-only peer" />
    <div className="w-12 h-7 bg-gray-200 rounded-full peer peer-checked:bg-[#0066FF] transition-colors"></div>
    <div className={`absolute left-1 top-1 bg-white rounded-full h-5 w-5 shadow-sm transition-transform peer-checked:translate-x-5`}></div>
  </label>
);

const ToggleSetting: FC<{ label: string, id: string, checked: boolean, onChange: () => void }> = ({ label, id, checked, onChange }) => (
  <div className="flex justify-between items-center w-full py-3">
    <span className="text-gray-600 font-medium">{label}</span>
    <ToggleSwitch id={id} checked={checked} onChange={onChange} />
  </div>
);

// Updated PreferenceRow for the new look
const PreferenceRow: FC<{ title: string; description: string; children: React.ReactNode; noBorder?: boolean }> = ({ title, description, children, noBorder = false }) => (
  <div className={`flex flex-col py-6 ${!noBorder ? 'border-b border-gray-100' : ''}`}>
    <div className="mb-4">
      <h3 className="text-sm font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-xs text-gray-500">{description}</p>
    </div>
    <div className="space-y-0 w-full">
      {children}
    </div>
  </div>
);

const SectionHeader: FC<{ title: string }> = ({ title }) => (
  <h2 className="text-[19px] font-bold text-gray-900 mt-8 mb-4">{title}</h2>
);

const MainContent = () => {
  const [settings, setSettings] = useState({
    // Tradespeople section
    tradesEmail: false,
    tradesSms: true,
    
    // Marketing section
    marketingConsent: true,
    newsletterEmail: true,
    jobReviewsEmail: true,
    promotionsEmail: true,
    promotionsCall: true,
    
    // Research section
    researchEmail: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
      <p className="mt-2 text-sm text-gray-600 mb-8">
        Personalise your notification preferences at any time. See our <a href="#" className="text-blue-500 hover:underline">privacy policy</a>.
      </p>

      {/* --- Section 1: Lead and job updates --- */}
      <SectionHeader title="Lead and job updates" />
      
      <div className="pb-4">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-gray-900">From tradespeople</h3>
          <p className="mt-1 text-xs text-gray-500">Notifications when a tradesperson is interested in your job.</p>
        </div>
        <div className="space-y-1">
          <ToggleSetting label="Email" id="tradesEmail" checked={settings.tradesEmail} onChange={() => handleToggle('tradesEmail')} />
          <ToggleSetting label="SMS" id="tradesSms" checked={settings.tradesSms} onChange={() => handleToggle('tradesSms')} />
        </div>
      </div>

      <div className="border-b border-gray-100 my-2"></div>


      {/* --- Section 2: Marketing communications --- */}
      <SectionHeader title="Marketing communications" />

      {/* Global Checkbox */}
      <div className="py-4">
        <label htmlFor="marketing" className="flex items-center cursor-pointer group select-none">
          <div className="relative">
            <input type="checkbox" id="marketing" checked={settings.marketingConsent} onChange={() => handleToggle('marketingConsent')} className="sr-only peer" />
            <div className="w-5 h-5 border-2 border-gray-600 rounded bg-white peer-checked:bg-[#1F2937] peer-checked:border-[#1F2937] transition-colors flex items-center justify-center">
               <Check className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100" strokeWidth={4} />
            </div>
          </div>
          <span className="ml-3 text-sm font-medium text-gray-800">Receive marketing communications.</span>
        </label>
      </div>

      {/* Sub sections */}
      <PreferenceRow title="Newsletter" description="Our fortnightly newsletter with advice, related services and pricing guides.">
        <ToggleSetting label="Email" id="newsletterEmail" checked={settings.newsletterEmail} onChange={() => handleToggle('newsletterEmail')} />
      </PreferenceRow>

      <PreferenceRow title="Job Reviews" description="Reminders to review the tradesperson on our platform.">
        <ToggleSetting label="Email" id="jobReviewsEmail" checked={settings.jobReviewsEmail} onChange={() => handleToggle('jobReviewsEmail')} />
      </PreferenceRow>

      <PreferenceRow title="Promotions" description="Receive our feedback requests, product news, sweepstakes and surveys.">
        <ToggleSetting label="Email" id="promotionsEmail" checked={settings.promotionsEmail} onChange={() => handleToggle('promotionsEmail')} />
        <ToggleSetting label="Call" id="promotionsCall" checked={settings.promotionsCall} onChange={() => handleToggle('promotionsCall')} />
      </PreferenceRow>


      {/* --- Section 3: Help us improve --- */}
      <SectionHeader title="Help us improve" />

      <PreferenceRow title="Research" description="Participate in paid and unpaid research." noBorder={true}>
        <ToggleSetting label="Email" id="researchEmail" checked={settings.researchEmail} onChange={() => handleToggle('researchEmail')} />
      </PreferenceRow>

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