"use client";
import { useState } from "react";
import { Plus, ChevronDown } from "lucide-react";
import { countryCodes } from "@/constants/countryCode";

interface InformationFormProps {
  fullName: string;
  setFullName: (value: string) => void;
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  linkedinProfile: string;
  setLinkedinProfile: (value: string) => void;
  invites: string[];
  setInvites: (value: string[]) => void;
  onBack?: () => void;
  onConfirm: () => void;
  selectedCode: string;
  setSelectedCode: (value: string) => void;
  captchaComponent?: React.ReactNode;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  linkedinProfile?: string;
}

export default function InformationForm({
  fullName,
  setFullName,
  phoneNumber,
  setPhoneNumber,
  email,
  setEmail,
  linkedinProfile,
  setLinkedinProfile,
  invites,
  setInvites,
  onBack,
  onConfirm,
  selectedCode,
  setSelectedCode,
  captchaComponent,
}: InformationFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const isCompanyEmail = (email: string) => {
    if (!email) return false;
    const personalDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com"];
    const domain = email.split("@")[1]?.toLowerCase();
    return domain && !personalDomains.includes(domain);
  };

  const addInvite = () => {
    setInvites([...invites, ""]);
  };

  const updateInvite = (index: number, value: string) => {
    const newInvites = [...invites];
    newInvites[index] = value;
    setInvites(newInvites);
  };

  const validateForm = () => {
    const newErrors = {} as any;
    if (!fullName?.trim()) newErrors.fullName = "Full name is required";
    if (!phoneNumber?.trim()) newErrors.phoneNumber = "Phone number is required";
    if (!email?.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }
    if (email && !isCompanyEmail(email) && !linkedinProfile?.trim()) {
      newErrors.linkedinProfile = "LinkedIn profile is required for personal email addresses";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirm = () => {
    if (validateForm()) {
      onConfirm();
    }
  };

  return (
    <div className="w-full max-w-[900px] mx-auto bg-white rounded-lg shadow-sm p-4 sm:p-8">
      <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">
        Your Information
      </h2>

      <div className="space-y-5 sm:space-y-6">
        {/* Full Name and Phone */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs sm:text-sm text-gray-600 mb-2">Full name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 border ${
                errors.fullName ? "border-red-500" : "border-gray-200"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs sm:text-sm text-gray-600 mb-2">Phone number</label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative w-full sm:w-[100px]">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex items-center gap-2 px-3 py-2 w-full justify-between border border-gray-200 rounded-lg bg-gray-50"
                >
                  <span>+{selectedCode}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <ul className="absolute z-10 mt-1 max-h-48 overflow-y-auto w-full sm:w-[200px] bg-white border border-gray-200 rounded-lg shadow-lg">
                    {countryCodes.map((c) => (
                      <li
                        key={c.iso}
                        onClick={() => {
                          setSelectedCode(c.code);
                          setIsOpen(false);
                        }}
                        className="px-3 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                      >
                        +{c.code} — {c.country}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="2823429834"
                className={`flex-1 px-3 py-2 sm:px-4 sm:py-2.5 border ${
                  errors.phoneNumber ? "border-red-500" : "border-gray-200"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            {errors.phoneNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>
            )}
          </div>
        </div>

        {/* Email and LinkedIn */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs sm:text-sm text-gray-600 mb-2">
              Email ID (Work email preferred)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="johndoe@atg.com"
              className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 border ${
                errors.email ? "border-red-500" : "border-gray-200"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-xs sm:text-sm text-gray-600 mb-2">
              LinkedIn Profile link
              {!isCompanyEmail(email) && email && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            <input
              type="url"
              value={linkedinProfile}
              onChange={(e) => setLinkedinProfile(e.target.value)}
              placeholder="https://linkedin.com/in/..."
              className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 border ${
                errors.linkedinProfile ? "border-red-500" : "border-gray-200"
              } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            {errors.linkedinProfile && (
              <p className="text-red-500 text-xs mt-1">{errors.linkedinProfile}</p>
            )}
          </div>
        </div>

        {/* Invites */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2 sm:mb-3">Invites</label>
          <div className="grid grid-cols-1 gap-3">
            {invites.map((invite, index) => (
              <input
                key={index}
                value={invite}
                onChange={(e) => updateInvite(index, e.target.value)}
                placeholder="johndoe@atg.com"
                className="px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            ))}
          </div>
          <button
            onClick={addInvite}
            className="mt-3 px-3 py-2 sm:px-4 sm:py-2.5 border border-gray-200 rounded-lg flex items-center justify-center gap-2 text-sm text-gray-700 hover:text-gray-900"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {/* CAPTCHA */}
      {captchaComponent && (
        <div className="flex justify-center mt-6">
          {captchaComponent}
        </div>
      )}

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8">
        <button
          onClick={onBack}
          className="flex-1 px-4 py-2.5 sm:px-6 sm:py-2 border border-[#1B69F8] text-[#1B69F8] text-[14px] leading-5 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          Back
        </button>
        <button
          onClick={handleConfirm}
          className="flex-1 px-4 py-2.5 sm:px-6 sm:py-2 bg-slate-900 text-white rounded-lg text-[14px] leading-5 hover:bg-slate-800 transition-colors font-medium"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}