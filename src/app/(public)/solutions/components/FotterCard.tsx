import Button from "@/components/Button/Button";
import React from "react";

const FotterCard = () => {
  return (
    <div className="px-4 sm:px-6 md:px-10 mt-10 sm:mt-15 md:mt-20">
      <div className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] p-[1px] rounded-2xl sm:rounded-3xl shadow-lg w-full mb-10 sm:mb-15 md:mb-20">
        <div className="flex flex-col gap-4 sm:gap-5 p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white w-full">
          <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between w-full gap-4 sm:gap-6">
            <h1 className="leading-[150%] text-xl sm:text-2xl md:text-3xl font-semibold text-center sm:text-left">
              Ready to get started?
              <br />{" "}
              <span className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent">
                Talk to us today
              </span>
            </h1>
            <Button className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] border-none rounded-md whitespace-nowrap p-3 w-full sm:w-[140px] md:w-[120px] h-11 sm:h-12 md:h-13 text-sm text-white">
              Contact Us
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-6 sm:py-8 border-b border-gray-200">
            {/* Email us */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 sm:mb-4 text-base sm:text-lg">Email us</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-4 sm:mb-6 break-all">
                  hello@interviewgod.com
                </p>
              </div>
              <p className="text-gray-600 text-xs sm:text-sm">
                809/1, Ferns Paradise, Dodanekundi,
                <br />
                Bengaluru, Karnataka 560037
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 sm:mb-4 text-base sm:text-lg">Navigation</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 text-xs sm:text-sm hover:text-gray-900"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent text-xs sm:text-sm"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 text-xs sm:text-sm hover:text-gray-900"
                  >
                    Terms & Condition
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 text-xs sm:text-sm hover:text-gray-900"
                  >
                    Refund & Cancellation Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 sm:mb-4 text-base sm:text-lg">Social</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 text-xs sm:text-sm hover:text-gray-900"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 text-xs sm:text-sm hover:text-gray-900"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 text-xs sm:text-sm hover:text-gray-900"
                  >
                    X / Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 text-xs sm:text-sm hover:text-gray-900"
                  >
                    Product Hunt
                  </a>
                </li>
              </ul>
            </div>

            {/* Stay up to date */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 sm:mb-4 text-base sm:text-lg">
                Stay up to date
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                Stay inform about our latest new products when it arrives
              </p>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-purple-600 hover:text-purple-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  >
                    <defs>
                      <linearGradient
                        id="grad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#6F0CD3" />
                        <stop offset="100%" stopColor="#39B4BF" />
                      </linearGradient>
                    </defs>
                    <path
                      fill="url(#grad)"
                      d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="text-center py-3 sm:py-4">
            <p className="text-gray-600 text-xs sm:text-sm">
              ©{new Date().getFullYear()} InterviewGod. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FotterCard;