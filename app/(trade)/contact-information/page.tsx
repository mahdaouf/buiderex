// app/page.tsx
'use client'; 

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header from "../../../components/Header";
import { useState, FC, ComponentProps, useEffect } from 'react';
import { 
  UserCircle, UserCog, Bell, LogOut, ArrowLeft, KeyRound, 
  MessageSquare, Mail, Lock, Contact, LifeBuoy, X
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

  return href ? <Link href={href} className={classNames}>{content}</Link> : <div className={classNames}>{content}</div>;
};

const NavHeader: FC<ComponentProps<'h2'>> = ({ children }) => (
  <h2 className="px-4 pt-8 pb-2 text-xl font-bold text-black">{children}</h2>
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
      {/* Profile Summary */}
      <div className="px-4">
        <div className="flex items-center space-x-3 mb-1">
          <UserCircle className="h-10 w-10 text-gray-400" strokeWidth={1}/>
          <p className="text-lg font-bold text-gray-900">Fahad</p>
        </div>
      </div>

      <nav className="space-y-1">
        
        <NavHeader>Account</NavHeader>
        <NavItem icon={Contact} text="Contact information" href="/contact-information" active={pathname === '/contact-information'}/>
        <NavItem icon={UserCog} text="Manage account" href="/profile-trade" active={pathname === '/profile-trade'}/>
        
        <NavHeader>Settings</NavHeader>
        <NavItem icon={Bell} text="Notifications" href="/profile-notifi" active={pathname === '/profile-notifi'}/>
        
        <NavHeader>Support</NavHeader>
        <NavItem icon={LifeBuoy} text="Support center" href="/support" active={pathname === '/support'}/>
        <NavItem icon={Mail} text="Contact us" href="/contact-form" active={pathname === '/contact-form'}/>

      </nav>
      
      {/* Logout */}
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
// 4. MAIN CONTENT (Updated with Contact Details)
//================================================================//

const MainContent: FC<{ setView: (view: string) => void; isVerified: boolean }> = ({ setView, isVerified }) => {

  // 4a. Verified View: Contact Details Form
  if (isVerified)
    return (
      <div className="max-w-xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Contact details</h1>
        
        <div className="space-y-6">
            {/* Email */}
            <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">
                    Email <span className="text-red-500">*</span>
                </label>
                <input 
                    type="email" 
                    defaultValue="fahad@marvix.solutions" 
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>

            {/* First Name */}
            <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">
                    First name <span className="text-red-500">*</span>
                </label>
                <input 
                    type="text" 
                    defaultValue="fahad" 
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>

            {/* Last Name */}
            <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                    Last name (Optional)
                </label>
                <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>

            {/* Phone Number */}
            <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">
                    Phone number <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-3">
                     <div className="w-24 border border-gray-300 rounded-lg px-3 py-3 bg-white flex items-center justify-center font-bold text-gray-900">
                        +44
                     </div>
                     <input 
                        type="text" 
                        defaultValue="7822031678" 
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                     />
                </div>
            </div>

            {/* Save Button */}
            <div className="pt-4">
                <button className="bg-[#0066FF] text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Save
                </button>
            </div>
        </div>
      </div>
    );

  // 4b. Unverified View: Locked State
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900">Contact details</h1>
      <div className="mt-8 p-6 rounded-lg border bg-white shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center">
          <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
            <Lock className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-semibold text-gray-900">Verify account to access</h2>
            <p className="text-sm text-gray-600">Authenticate your account to unlock access.</p>
          </div>
        </div>
        <button onClick={() => setView('verifyAccount')} className="bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 whitespace-nowrap">
          Verify account
        </button>
      </div>
    </div>
  );
};

//================================================================//
// 5. AUTH FLOW (OTP steps)
//================================================================//

const VerifyAccountFlow: FC<{ setView: (view: string) => void; setIsVerified: (v: boolean) => void }> = ({ setView, setIsVerified }) => {
  const [authStep, setAuthStep] = useState(1);
  const [otp, setOtp] = useState<string[]>(new Array(5).fill(""));
  const [timer, setTimer] = useState(55);

  useEffect(() => {
    if (authStep === 2 && timer > 0) {
      const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [authStep, timer]);

  const handleVerify = () => {
    setIsVerified(true);
    setView('profile');
  };

  if (authStep === 1)
    return (
      <div className="w-full max-w-md bg-white p-8 rounded-lg border shadow-lg">
        <button onClick={() => setView('profile')} className="flex items-center text-sm font-medium text-[#0866FF]">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mt-6">Login to The Builder Network</h1>
        <div className="mt-4 flex items-center text-gray-500">
          <KeyRound className="w-4 h-4 mr-2"/> <span>fahadmarvixediting@gmail.com</span>
        </div>
        <div className="mt-8 space-y-3">
          <button onClick={() => setAuthStep(2)} className="w-full p-4 border rounded hover:bg-gray-50 flex justify-between items-center">
            <span className="flex items-center"><Mail className="w-5 h-5 mr-3 text-[#0866FF]"/> Get code via Email</span>
            &gt;
          </button>
          <button onClick={() => setAuthStep(2)} className="w-full p-4 border rounded hover:bg-gray-50 flex justify-between items-center">
            <span className="flex items-center"><MessageSquare className="w-5 h-5 mr-3 text-[#0866FF]"/> Get code via SMS</span>
            &gt;
          </button>
          <button onClick={() => setAuthStep(2)} className="w-full p-4 border rounded hover:bg-gray-50 flex justify-between items-center">
            <span className="flex items-center"><KeyRound  className="w-5 h-5 mr-3 text-[#0866FF]"/> Enter your password</span>
            &gt;
          </button>
        </div>
      </div>
    );

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-lg border shadow-lg">
      <button onClick={() => setAuthStep(1)} className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>
      <h1 className="text-3xl font-bold text-gray-900 mt-6">Enter the code</h1>
      <p className='mt-3'>If there's an account linked to your email address, you will receive a code via email</p>
       <p className='mt-10'>Enter the code below</p>
      <div className="mt-8 flex gap-2 justify-center">
        {otp.map((value, i) => (
          <input key={i} maxLength={1} className="w-14 h-14 text-center text-2xl border border-gray-300 rounded-lg align-middle focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        ))}
      </div>
      <div className="mt-6 text-center">
        <button disabled={timer > 0} onClick={() => setTimer(55)} className={timer > 0 ? 'text-gray-400' : 'text-blue-600'}>
          Resend code {timer > 0 && `in ${timer}s`}
        </button>
      </div>
      <button onClick={handleVerify} className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
        Verify
      </button>
    </div>
  );
};

//================================================================//
// 6. MAIN PAGE
//================================================================//

export default function ProfilePage() {
  const [view, setView] = useState('profile');
  const [isAccountVerified, setIsAccountVerified] = useState(false);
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
        
        {/* VIEW 1: Verify Account (Centered, no sidebar) */}
        {view === 'verifyAccount' ? (
          <div className="grid place-items-center min-h-[70vh]">
            <VerifyAccountFlow setView={setView} setIsVerified={setIsAccountVerified} />
          </div>
        
        // VIEW 2: Default Profile Dashboard (Sidebar + Main Content)
        ) : (
          <>
            <h1 className="text-4xl font-bold text-gray-900 mb-8 px-4 sm:px-0">Profile</h1>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4">
                <Sidebar onLogoutClick={() => setShowLogoutModal(true)} />
              </div>
              <div className="lg:col-span-9 bg-white rounded-xl shadow-sm p-8">
                <MainContent setView={setView} isVerified={isAccountVerified} />
              </div>
            </div>
          </>
        )}
      </div>

      <footer className="border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center text-sm text-gray-500 gap-4">
          <div className="flex flex-wrap space-x-4">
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