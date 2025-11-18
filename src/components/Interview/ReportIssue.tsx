"use client";

import { reportIssue } from "@/services/candidate";
import { useParams, useSearchParams } from "next/navigation";
import { FC, useEffect, useState } from "react";

interface ReportProps {
  phone?: string;
  onClose?: () => void;
  onSuccess?: () => void;
}

const ReportIssue: FC<ReportProps> = ({
  phone = '',
  onClose,
  onSuccess
}) => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const name = searchParams.get("name") ?? "";
  const token = searchParams.get("token") ?? "";
  const [formData, setFormData] = useState({
    phone: phone,
    email: email
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData(prevData => ({
      ...prevData,
      phone: phone || prevData.phone,
      email: email || prevData.email
    }));
  }, [phone, email]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Handle form submission logic here
      // console.log('Technical issue reported:', formData);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Close this form and show success form
      const payload = {
        token : token,
        email : formData.email,
        phone : formData.phone
      }
      const response = await reportIssue(payload)
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error submitting report:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleFormCancel = () => {
    setFormData({
      phone: phone || '',
      email: email || ''
    });
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      <div className="absolute top-[86px] right-0 bg-opacity-50 z-50 flex items-center justify-center">
        <div className="bg-white w-[344px] h-[463px] rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] relative">
          <h2 className="text-[16px] font-semibold text-black mt-4 mb-2 p-4">Having Technical Issues?</h2>
          <hr className="border-1 border-[#E1E2E5]" />
          <span className="text-[14px] text-gray-600 block p-4">
            In case of any issues, we’ll reach out to you via your contact information below.
          </span>
          <form onSubmit={handleFormSubmit} className="space-y-4 p-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-regular text-[#152137] mb-2">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-3 py-2 focus:outline-none border border-gray-300 rounded-lg shadow-[1px_2px_0px_0px_rgba(0,0,0,0.08)]"
                placeholder="+91 9876543210"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-regular text-[#152137] mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 focus:outline-none border border-gray-300 rounded-lg shadow-[1px_2px_0px_0px_rgba(0,0,0,0.08)]"
                placeholder="user@gmail.com"
                required
              />
            </div>

            <div className="flex flex-col w-full items-center justify-center gap-2 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-[248px] h-[40px] bg-[#1B69F8] rounded-lg text-white text-[14px] font-medium transition-all duration-200"
              >
                {isSubmitting ? 'Sending...' : 'Send Report'}
              </button>
              <button
                type="button"
                onClick={handleFormCancel}
                className="px-4 py-2 text-[#8F949F] transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>

  );
};

export default ReportIssue;