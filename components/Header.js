"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Header() {
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Placeholder for registration pending check
  const isRegistrationPending = false; // In a real app, this would check user registration status

  // Placeholder for tradesperson's name
  const tradespersonName = "John Doe"; // In a real app, this would come from auth state

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isClientAuthenticatedPage = [
    "/dashboard",
  
   
  ].includes(pathname);
  const isTradespersonAuthenticatedPage = [
    "/new-leads",
    "/activity",
    "/activity-loft",
    "/activity-chat",
    "/activity-job",
    "/activity-hired",
    "/activity-interested",
    "/activity-closed",
    "/contact",
    "/my-account",
     "/profile-company",
     "/profile-ask",
     "/profile-portfolio",
     "/profile-review",
     "/account-contact",
     "/account-manage",
     "/account-saved",
     "/jobs-area",
     "/jobs-notifications",
     "/jobs-services",
     "/jobs-templates",
     "/payments-balance",
     "/payments-history",
     "/discover-perks",
     "/trade",
  ].includes(pathname);
  const isTradespersonAuthenticatedPage2 = [
    "/profile-trade",
    "/contact-information",
    "/profile-notifi",
    "/my-jobs1",
    "/my-jobs",
  ].includes(pathname);
  const supportcenter = [
   "/support",
   "/contact-form",
  ].includes(pathname);
  const isOnboardingPage =
    pathname.startsWith("/signup") ||
    pathname.startsWith("/id-check") ||
    pathname.startsWith("/safety-and-quality") ||
    pathname.startsWith("/profile-setup") ||
    // pathname.startsWith("/account-contact") ||
    pathname.startsWith("/payment-method");

  return (
    <header className="bg-white shadow-sm py-4">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-6">
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/images/logo.png"
              alt="The Builder Network Logo"
              width={375}
              height={100}
              className="object-contain"
            />
          </Link>
        </div>
        {!isOnboardingPage && (
          <nav className="flex space-x-6">
            {isClientAuthenticatedPage ? (
              <>
                <Link
                  href="/dashboard"
                  className={`text-[#4A4A4A] font-medium font-inter ${
                    pathname === "/dashboard"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  href="/my-jobs"
                  className={`text-[#4A4A4A] font-medium font-inter ${
                    pathname === "/my-jobs"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  My Jobs
                </Link>
                <Link
                  href="/profile"
                  className={`text-[#4A4A4A] font-medium font-inter ${
                    pathname === "/profile"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  Profile
                </Link>
                <Link
                  href="/"
                  className="text-[#4A4A4A] font-medium font-inter"
                >
                  Log out
                </Link>
              </>
            ) : supportcenter ? (
              <>
                <Link
                  href="/support"
                  className={`text-[#4A4A4A] font-medium font-inter ${
                    pathname === "/dashboard"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/contact-form"
                  className={`text-[#4A4A4A] font-medium font-inter ${
                    pathname === "/my-jobs"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  Contact Form
                </Link>              
              </>
            ) : isTradespersonAuthenticatedPage ? (
              <>
                <Link
                  href="/new-leads"
                  className={`font-medium font-inter ${
                    pathname === "/new-leads"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  New Leads
                </Link>
                <Link
                  href="/activity"
                  className={`font-medium font-inter ${
                    pathname === "/activity"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  Activity
                </Link>
                <Link
                  href="/contact"
                  className={`font-medium font-inter ${
                    pathname === "/contact"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  Contact
                </Link>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`font-medium font-inter ${
                      pathname === "/my-account"
                        ? "text-[#A1C5FF]"
                        : "text-[#000000]"
                    }`}
                  >
                    My Account
                  </button>
                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-md z-10">
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="font-inter text-sm font-medium text-[#1F2937]">
                          {tradespersonName}
                        </p>
                      </div>
                      {isRegistrationPending && (
                        <Link
                          href="/signup"
                          className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          Complete Registration
                        </Link>
                      )}
                      <Link
                        href="/saved-leads"
                        className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Saved Leads
                      </Link>
                      <Link
                        href="/profile-company"
                        className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Profile
                      </Link>
                      <Link
                        href="/"
                        className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Log out
                      </Link>
                    </div>
                  )}
                </div>
              </>
            ) : isTradespersonAuthenticatedPage2 ? (
              <>
                <Link
                  href="/post-a-job"
                  className={`font-medium font-inter ${
                    pathname === "/new-leads"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  Post a job
                </Link>
                <Link
                  href="/my-jobs"
                  className={`font-medium font-inter ${
                    pathname === "/activity"
                      ? "text-[#A1C5FF]"
                      : "text-[#000000]"
                  }`}
                >
                  My jobs
                </Link>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`font-medium font-inter ${
                      pathname === "/my-account"
                        ? "text-[#A1C5FF]"
                        : "text-[#000000]"
                    }`}
                  >
                    My Account
                  </button>
                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-md z-10">
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="font-inter text-sm font-medium text-[#1F2937]">
                          {tradespersonName}
                        </p>
                      </div>
                      {isRegistrationPending && (
                        <Link
                          href="/signup"
                          className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          Complete Registration
                        </Link>
                      )}
                      <Link
                        href="/saved-leads"
                        className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Saved Leads
                      </Link>
                      <Link
                        href="/profile-trade"
                        className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Profile
                      </Link>
                      <Link
                        href="/"
                        className="block px-4 py-2 text-[#4A4A4A] font-inter text-sm hover:bg-[#F5F6F5]"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Log out
                      </Link>
                    </div>
                  )}
                </div>
              </>
            ): (
              <>
                <Link
                  href="/post-a-job"
                  className="text-[#003087] font-medium font-inter"
                >
                  Post a job
                </Link>
                <Link
                  href="/tradesperson-landing"
                  className="text-[#4A4A4A] font-medium font-inter"
                >
                  Sign up as a trades person
                </Link>
                <Link
                  href="/login"
                  className="text-[#4A4A4A] font-medium font-inter"
                >
                  Log in
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
