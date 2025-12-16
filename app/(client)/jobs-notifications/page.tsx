// app/page.tsx
'use client'; 

// 1. ADDED IMPORTS for Link and usePathname
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header from "../../../components/Header";
import { useState, FC, ComponentProps } from 'react';
import { 
  UserCircle, Star, Briefcase, MessageSquare, FileText, UserCog, Bookmark, 
  Send, Wrench, MessageSquareText, Bell, Scale, ClipboardList, Info, Tag, 
  LogOut, Pencil, Paperclip, Eye, UserSquare,
  CloudUpload, ChevronDown, ChevronUp, Check, X // Added X icon
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

//================================================================//
// 1. HELPER & SUB-COMPONENTS
//================================================================//

// 2. UPDATED NavItemProps to include href
interface NavItemProps {
  icon: FC<any>;
  text: string;
  active?: boolean;
  href?: string;
}

interface NavHeaderProps {
  text: string;
}

// 3. UPDATED NavItem component to use Next.js Link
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

interface RadioOptionProps extends ComponentProps<'input'> {
    label: string;
}
const RadioOption: FC<RadioOptionProps> = ({ id, label, ...props }) => (
    <label htmlFor={id} className={`p-4 border rounded-lg cursor-pointer flex justify-between items-center transition-all duration-200 ${props.checked ? 'border-blue-600 ring-2 ring-blue-200 bg-blue-50/50' : 'border-gray-300 bg-white'}`}>
        <span className="font-medium text-black">{label}</span>
        <div className="relative flex items-center justify-center h-5 w-5">
            <input id={id} type="radio" className="opacity-0 absolute peer" {...props}/>
            <span className={`h-5 w-5 block rounded-full border-2 transition-colors ${props.checked ? 'border-blue-600' : 'border-gray-400'}`}></span>
            {props.checked && <span className="absolute h-2.5 w-2.5 block rounded-full bg-blue-600 transition-transform"></span>}
        </div>
    </label>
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
// 3. LAYOUT COMPONENTS (Sidebar & Main Content)
//================================================================//

const Sidebar: FC<{ onLogoutClick: () => void }> = ({ onLogoutClick }) => {
  // 4. USE usePathname to get the current URL
  const pathname = usePathname();

  return (
    <aside className="space-y-4">
      {/* Profile Section */}
      <div className="px-4">
        <div className="flex items-center space-x-3 mb-1">
          <UserCircle className="h-10 w-10 text-gray-400" strokeWidth={1}/>
          <div className="flex items-center space-x-2">
            <p className="text-lg font-bold text-gray-900">Fahad</p>
            <Pencil className="h-4 w-4 text-gray-500 cursor-pointer hover:text-gray-800" />
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-4 ml-[52px] -mt-1">St James, London</p>
        <button className="w-full flex items-center justify-center space-x-2 border border-gray-300 text-sm font-semibold py-2 rounded-full hover:bg-gray-100 transition-colors">
          <Eye className="h-4 w-4" />
          <span>View profile</span>
        </button>
      </div>

      <div className="pt-4"><hr/></div>

      <div className="px-4 py-2 relative">
        <div className="flex items-center text-sm font-medium text-gray-800">
          <Paperclip className="h-5 w-5 text-gray-500 mr-3 -rotate-45"/>
          <span>Complete registration</span>
        </div>
        <p className="text-xs text-gray-500 ml-8">1 step left</p>
        <div className="absolute top-1/2 right-4 -translate-y-1/2 h-2 w-2 bg-red-500 rounded-full"></div>
      </div>

      {/* 5. UPDATED Navigation Links with href and dynamic active state */}
      <nav className="space-y-1">
        <NavItem icon={UserSquare} text="Company description" href="/profile-company" active={pathname === '/profile-company'} />
        <NavItem icon={Star} text="Reviews" href="/profile-review" active={pathname === '/profile-review'}/>
        <NavItem icon={Briefcase} text="Portfolio" href="/profile-portfolio" active={pathname === '/profile-portfolio'} />
        <NavItem icon={MessageSquare} text="Ask a trades' person" href="/profile-ask" active={pathname === '/profile-ask'}/>

        <NavHeader text="Account" />
        <NavItem icon={FileText} text="Contact details" href="/account-contact" active={pathname === '/account-contact'}/>
        <NavItem icon={UserCog} text="Manage account" href="/account-manage" active={pathname === '/account-manage'}/>
        <NavItem icon={Bookmark} text="Saved leads" href="/account-saved" active={pathname === '/account-saved'}/>
        
        <NavHeader text="Job settings" />
        <NavItem icon={Send} text="Work area" href="/jobs-area" active={pathname === '/jobs-area'}/>
        <NavItem icon={Wrench} text="Services" href="/jobs-services" active={pathname === '/jobs-services'}/>
        <NavItem icon={MessageSquareText} text="My message templates" href="/jobs-templates" active={pathname === '/jobs-templates'}/>
        <NavItem icon={Bell} text="Notifications" href="/jobs-notifications" active={pathname === '/jobs-notifications'}/>

        <NavHeader text="Payments" />
        <NavItem icon={Scale} text="Balance" href="/payments-balance" active={pathname === '/payments-balance'}/>
        <NavItem icon={ClipboardList} text="Payments" href="/payments-history" active={pathname === '/payments-history'}/>

        <NavHeader text="Support" />
        <NavItem icon={Info} text="Support center" href="/support" active={pathname === '/support'}/>

        <NavHeader text="Discover" />
        <NavItem icon={Tag} text="Trade Perks" href="/discover-perks" active={pathname === '/discover-perks'}/>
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
// 3. RIGHT SIDE COMPONENTS (Updated Layout)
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
// 4. MAIN PAGE EXPORT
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