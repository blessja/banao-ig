import React from 'react';

interface ScreenSharingDetectedPromptProps {
  onRestartInterview?: () => void;
  onContactSupport?: () => void;
  onClose?: () => void;
}

const ScreenSharingDetectedPrompt: React.FC<ScreenSharingDetectedPromptProps> = ({
  onRestartInterview,
  onContactSupport,
  onClose
}) => {
  return (
    <div className="fixed inset-0 flex justify-center items-center z-50 pointer-events-none">      
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full mx-4 border border-white pointer-events-auto">
        {/* Red warning bar */}
        <div className="rounded-t-lg h-2 bg-[#D11B1B]" />
        
        {/* Three dots menu button */}
        {/* <div className="flex justify-end p-4 pb-0">
          <button
            onClick={onContactSupport}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
            title="Contact Support"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gray-600"
            >
              <circle cx="12" cy="12" r="1" fill="currentColor"/>
              <circle cx="19" cy="12" r="1" fill="currentColor"/>
              <circle cx="5" cy="12" r="1" fill="currentColor"/>
            </svg>
          </button>
        </div> */}

        <div className="px-8 pb-8 text-center">
          {/* Warning Icon */}
          <div className="flex justify-center mb-6">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#D11B1B]"
            >
              <path 
                d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" 
                fill="currentColor" 
              />
              <line x1="12" y1="9" x2="12" y2="13" stroke="white" strokeWidth="2"/>
              <line x1="12" y1="17" x2="12.01" y2="17" stroke="white" strokeWidth="2"/>
            </svg>
          </div>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Screen Sharing Detected
          </h2>
          
          <p className="text-gray-600 mb-2 leading-relaxed">
            We have detected that you may be sharing your screen during this assessment.
          </p>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            Screen sharing is not allowed during interviews or assessments. Please stop screen sharing to continue.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col items-center gap-4 w-full">
            {/* Primary Button - Restart Interview */}
            <div className="relative group">
              <div className="absolute top-1 left-1 w-[300px] h-12 border border-blue-500 rounded-xl group-hover:top-[0.313rem] group-hover:left-[0.313rem]"></div>
              <button
                className="relative w-[300px] h-12 text-white font-semibold text-base rounded-xl transition-all duration-150 whitespace-nowrap
                 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50
                 active:translate-x-0.5 active:translate-y-0.5 shadow-lg 
                 before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-64"
                style={{
                  background: '#1B69F8'
                }}
                onClick={onRestartInterview}
              >
                Stop Sharing & Restart Interview
              </button>
            </div>

            {/* Secondary Button - Issue Not Genuine */}
            {/* <button
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-50 border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors text-base font-medium"
              onClick={onContactSupport}
            >
              This Issue is Not Genuine - Contact Support
            </button> */}
          </div>

          {/* Additional Help Text */}
          <p className="text-sm text-gray-500 mt-6">
            If you believe this detection is incorrect, please contact our support team using the menu above.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScreenSharingDetectedPrompt;