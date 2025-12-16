// app/page.tsx
'use client'; 

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header from "../../../components/Header";
import { useState, FC, ComponentProps, useRef, useEffect } from 'react';
import { 
  UserCircle, UserCog, Bell, LogOut, ArrowLeft, KeyRound, 
  MessageSquare, Mail, Lock , UserX, ChevronRight, Eye, EyeOff, 
  ChevronLeft, Contact, LifeBuoy, X // Added X icon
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

      {/* Navigation Links - REVERTED TO ORIGINAL SHORT LIST */}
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
// 4. Change Password View
//================================================================//

const ChangePasswordView: FC<{ setView: (view: string) => void }> = ({ setView }) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="w-full max-w-3xl pt-8 ml-0 lg:ml-40">
            <button 
                onClick={() => setView('profile')} 
                className="group flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-6"
            >
                <ChevronLeft className="w-5 h-5 mr-1 text-gray-500 group-hover:text-gray-900" />
                <span className="underline decoration-gray-400 underline-offset-4 hover:decoration-gray-900">Manage account</span>
            </button>

            <h1 className="text-4xl font-bold text-gray-900 mb-8">Change password</h1>

            <div className="max-w-md">
                <label className="block text-base font-semibold text-gray-900 mb-1">
                    New password <span className="text-red-500">*</span>
                </label>
                <p className="text-sm text-gray-500 mb-3">Your password must be at least 6 characters</p>
                
                <div className="relative">
                    <input 
                        type={showPassword ? "text" : "password"} 
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    />
                    <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                </div>

                <button className="mt-8 bg-[#0866FF] text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Change password
                </button>
            </div>
        </div>
    );
};

//================================================================//
// 5. Delete Account View
//================================================================//

const DeleteAccountView: FC<{ setView: (view: string) => void }> = ({ setView }) => {
    return (
        <div className="w-full max-w-3xl pt-8 ml-0 lg:ml-40">
            <button 
                onClick={() => setView('profile')} 
                className="group flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-6"
            >
                <ChevronLeft className="w-5 h-5 mr-1 text-gray-500 group-hover:text-gray-900" />
                <span className="underline decoration-gray-400 underline-offset-4 hover:decoration-gray-900">Manage account</span>
            </button>

            <h1 className="text-4xl font-bold text-gray-900 mb-6">Delete account</h1>

            <div className="max-w-xl">
                <p className="text-base text-gray-700 mb-8 leading-relaxed">
                    By permanently deleting your account, all your account information will be lost and you won't be able to log in.
                </p>
                
                <button className="bg-[#D32F2F] text-white font-semibold px-6 py-3 rounded-lg hover:bg-red-700 transition-colors">
                    Delete my account
                </button>
            </div>
        </div>
    );
};


//================================================================//
// 6. Main content switching (Payment + Profile conditions)
//================================================================//

const MainContent: FC<{ setView: (view: string) => void; isVerified: boolean }> = ({ setView, isVerified }) => {

  if (isVerified)
    return (
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900">Manage account</h1>

        <div className="mt-10 flex gap-6">
          {/* Change password */}
          <div 
            onClick={() => setView("changePassword")}
            className="w-1/2 border rounded-xl px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3">
              <KeyRound className="w-5 h-5 text-gray-700" />
              <span className="text-gray-700 font-medium">Change password</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </div>

          {/* Delete account */}
          <div 
            onClick={() => setView("deleteAccount")}
            className="w-1/2 border rounded-xl px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-red-50 transition"
          >
            <div className="flex items-center gap-3">
              <UserX className="w-5 h-5 text-[#C14532]" />
              <span className="text-[#C14532] font-medium">Delete account</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#C14532]" />
          </div>
        </div>

      </div>
    );

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-900">Manage Account</h1>
      <div className="mt-8 p-6 rounded-lg border bg-white shadow-sm flex justify-between items-center">
        <div className="flex items-center">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Lock className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <h2 className="text-lg font-semibold text-gray-900">Verify account to access</h2>
            <p className="text-sm text-gray-600">Authenticate your account to unlock access.</p>
          </div>
        </div>
        <button onClick={() => setView('verifyAccount')} className="bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700">
          Verify account
        </button>
      </div>
    </div>
  );
};

//================================================================//
// 7. Auth flow (OTP steps)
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
      <div className="mt-8 flex gap-2">
        {otp.map((value, i) => (
          <input key={i} maxLength={1} className="w-14 h-14 text-center text-2xl border rounded align-middle" />
        ))}
      </div>
      <div className="mt-6 text-center">
        <button disabled={timer > 0} onClick={() => setTimer(55)} className={timer > 0 ? 'text-gray-400' : 'text-blue-600'}>
          Resend code {timer > 0 && `in ${timer}s`}
        </button>
      </div>
      <button onClick={handleVerify} className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
        Verify
      </button>
    </div>
  );
};

//================================================================//
// 8. MAIN PAGE — Header + Footer ALWAYS visible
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
      {/* 🔹 Header shown on ALL screens */}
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
        
        // VIEW 2: Change Password (Left aligned, no sidebar)
        ) : view === 'changePassword' ? (
             <div className="min-h-[60vh] pl-4 sm:pl-0">
                <ChangePasswordView setView={setView} />
             </div>

        // VIEW 3: Delete Account (Left aligned, no sidebar)
        ) : view === 'deleteAccount' ? (
            <div className="min-h-[60vh] pl-4 sm:pl-0">
                <DeleteAccountView setView={setView} />
             </div>

        // VIEW 4: Default Profile Dashboard (Sidebar + Main Content)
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

      {/* 🔹 Footer shown on ALL screens */}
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
    </main>
  );
}