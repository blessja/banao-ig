import React, { useState } from "react";
import { X } from "lucide-react";
import { makePayment } from "@/services/payment";
import { CustomSpinner } from "@/svg";

interface AddMinutesModalProps {
  isOpen: boolean;
  setShowAddMinuteModal: (show: boolean) => void;
  initialMins: string;
}

const AddMinutesModal: React.FC<AddMinutesModalProps> = ({
  isOpen,
  setShowAddMinuteModal,
  initialMins,
}) => {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState<string>(initialMins);
  const [isTermsAccepted, setIsTermsAccepted] = useState<boolean>(false);
  const [showPricingDetail, setShowPricingDetail] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [inputError, setInputError] = useState<string>("");
  // Add this inside your component, before the return statement

  // Payment handler
  const initiatePayment = async () => {
    setLoading(true);

    const orderData = {
      order_amount: total,
      order_type: "credit",
      server_type: process.env.NEXT_PUBLIC_SERVER_TYPE,
      order_currency: "USD",
    };
    const paymentResponse = await makePayment(orderData);

    if (paymentResponse && paymentResponse?.transaction_id) {
      setLoading(false);
    } else {
      console.error("Payment response does not contain a transaction_id.");
      setLoading(false);
    }
  };

  const isButtonEnabled =
    isTermsAccepted && inputValue.trim() !== "" && !inputError;

  const handleClose = () => {
    setShowAddMinuteModal(false);
  };

  const packages = [
    { minutes: 600, total: 100, rate: 0.1667 },
    { minutes: 7500, total: 1000, rate: 0.1333 },
    { minutes: 45000, total: 5000, rate: 0.1111 },
  ];

  const minutes = Number(inputValue) || 0;
  const selectedPkg =
    [...packages].reverse().find((pkg) => minutes >= pkg.minutes) ||
    packages[0];
  const rate = selectedPkg.rate;

  const subtotal = +(minutes * rate).toFixed(2);
  const gst = +(subtotal * 0.18).toFixed(2);
  const total = +(subtotal + gst).toFixed(2);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[561px] relative overflow-y-auto h-[652px] scrollbar-hidden">
        {/* h-[652px] */}
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#C5C8CD]">
          <h2 className="text-lg font-semibold text-gray-900">Add Minutes</h2>
          <button
            onClick={handleClose}
            className="text-gray-800 hover:text-gray-900"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Input Section */}
          <div className="mb-8">
            <label className="block text-sm text-gray-600 mb-2">
              <span className="text-black">Enter Minutes</span> (min 600, max
              45,000)
            </label>
            <input
              type="number"
              placeholder="eg., 800"
              min={600}
              max={45000}
              value={inputValue}
              onChange={(e) => {
                const val = e.target.value;
                if (val === "") {
                  setInputValue("");
                  setInputError("");
                  return;
                }
                const num = Number(val);
                if (num < 600) {
                  setInputError("Minimum value is 600 minutes");
                  setInputValue(val);
                } else if (num > 45000) {
                  setInputError("Maximum value is 45,000 minutes");
                  setInputValue(val);
                } else {
                  setInputError("");
                  setInputValue(val);
                }
              }}
              className="w-full h-[48px] px-4 py-3 border border-[#E1E2E5] rounded-md text-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-[2px_2px_0px_0px_#1B69F81A]"
            />
            {inputError && (
              <div className="text-red-500 text-xs mt-1">{inputError}</div>
            )}
          </div>

          {/* View Pricing Detail */}
          <div className="mb-6">
            <button
              className="text-blue-500 text-sm flex items-center"
              onClick={() => setShowPricingDetail(!showPricingDetail)}
            >
              View Pricing Detail
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          {/* Pricing Table */}
          {showPricingDetail && (
            <div className="mb-8">
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Table Header */}
                <div className="bg-[#F6F6F7] grid grid-cols-3 px-4 py-3 text-sm font-bold text-black border-b border-gray-600">
                  <div>Minutes</div>
                  <div>Total</div>
                  <div>Rate/Min</div>
                </div>

                {/* Table Rows */}
                {packages.map((pkg, index) => (
                  <div
                    key={index}
                    className={`grid grid-cols-3 px-4 py-4 bg-[#F6F6F7] cursor-pointer 
                
                    }`}
                  >
                    <div className="text-gray-900">
                      {pkg.minutes.toLocaleString()}
                    </div>
                    <div className="text-gray-900">
                      ${pkg.total.toLocaleString()}
                    </div>
                    <div className="text-gray-900">${pkg.rate.toFixed(4)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="w-full mx-auto border border-[#CCCCCC] rounded-lg px-6 py-4 shadow-sm">
            {/* Usage Line */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-black">
                {minutes ? `${minutes} ` : "— "} minutes
              </span>
              <span className="text-black font-medium">
                {rate ? `$${rate} / min` : "—"}
              </span>
            </div>

            {/* Subtotal */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-black">Subtotal</span>
              <span className="text-black font-medium">
                {minutes ? `$${subtotal}` : "—"}
              </span>
            </div>

            {/* GST */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-black">GST (18%)</span>
              <span className="text-black font-medium">
                {minutes ? `$${gst}` : "—"}
              </span>
            </div>

            {/* Separator Line */}
            <hr className="border-gray-200 mb-4" />

            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="text-black font-bold text-xl">Total</span>
              <span className="text-black font-bold text-xl">
                {minutes ? `$${total}` : "—"}
              </span>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="my-8">
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="terms"
                checked={isTermsAccepted}
                onChange={(e) => setIsTermsAccepted(e.target.checked)}
                className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label
                htmlFor="terms"
                className="text-xs text-[#737780] leading-relaxed cursor-pointer"
              >
                I agree to the terms of service and privacy policy. Plus credits
                are non-refundable and expire one year from purchase date.
              </label>
            </div>
          </div>

          {/* Pay Button */}
          <button
            disabled={!isButtonEnabled || loading}
            className={`w-full h-[44px] rounded-md text-base font-medium transition-all ${
              isButtonEnabled
                ? "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
                : "bg-[#A2C2FC] text-white cursor-not-allowed"
            }`}
            onClick={() => initiatePayment()}
          >
            <span className="flex items-center justify-center">
              <span>Pay & Add Minutes</span>
              {loading ? (
                <span className="ml-2">
                  <CustomSpinner />
                </span>
              ) : total ? (
                <span className="ml-2">{`- $${total}`}</span>
              ) : null}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Demo wrapper component to show the modal
interface AddMinutesModalDemoProps {
  setShowAddMinuteModal: (show: boolean) => void;
  initialMins: string;
}

const AddMinutesModalDemo: React.FC<AddMinutesModalDemoProps> = ({
  setShowAddMinuteModal,
  initialMins,
}) => {
  return (
    <AddMinutesModal
      isOpen={true}
      setShowAddMinuteModal={setShowAddMinuteModal}
      initialMins={initialMins}
    />
  );
};

export default AddMinutesModalDemo;
