import React, { useCallback, useState } from 'react';

interface FullscreenPromptProps {
  requestFullScreen: () => void;
  type: "normal" | "warning" | "close";
  onClose: () => void;
  isExiting: boolean;
}

const FullscreenPrompt: React.FC<FullscreenPromptProps> = ({
  requestFullScreen,
  type = "normal",
  onClose

}) => {
  // Define variables with default values
  let popupRectangle = "";
  let title = "";
  let message = "";
  let messageColor = "";
  let buttonText = "";
  let popupStyle = "";
  let buttonStyle = "";

  switch (type) {
    case "warning":
      popupRectangle = "bg-[#D11B1B]";
      title = "Interview can only happen in full-screen";
      message = "Interview will end if you exit full screen again.";
      messageColor = "text-[#D11B1B]";
      buttonText = "Back to Full Screen";
      buttonStyle = "mt-8 px-5 py-2.5 sm:px-6 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors text-sm sm:text-base font-medium";
      break;

    case "close":
      popupRectangle = "bg-[#D11B1B]";
      title = "Interview Terminated";
      message = "Your actions were inconsistent with our test-taking policies and triggered an automatic end to the interview.";
      messageColor = "text-gray-500";
      buttonText = "Close Window";
      buttonStyle = "mt-8 px-5 py-2.5 sm:px-6 sm:py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors text-sm sm:text-base font-medium";
      break;

    case "normal":
    default:
      popupRectangle = "bg-blue-500";
      title = "Interview can only happen in full-screen";
      message = "Minimizing the screen is not allowed.";
      messageColor = "text-gray-500";
      buttonText = "Back to Full Screen";
      buttonStyle = "mt-8 px-6 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700";
      break;
  }
  // return (
  //   <div className="bg-white text-center flex flex-col items-center w-[913px] p-10 rounded-2xl">
  //     <div className='flex gap-4 items-center'>
  //       <svg
  //         width="49"
  //         height="49"
  //         viewBox="0 0 24 24"
  //         fill="none"
  //         stroke="currentColor"
  //         strokeWidth="2"
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //       >
  //         <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" fill="#FFDD15" />
  //         <line x1="12" y1="9" x2="12" y2="13" />
  //         <line x1="12" y1="17" x2="12.01" y2="17" />
  //       </svg>

  //       <span className="font-inter text-[40px] font-bold text-[#003566] tracking-[-2%] leading-[52px] whitespace-nowrap">
  //         Interview can only happen in full-screen
  //       </span>
  //     </div>

  //     <p className="font-normal text-[20px] leading-[28px] tracking-tighter text-[#4C5054] mt-4">
  //       Minimizing the screen is not allowed. If you minimize the screen your interview progress will be lost. Please complete the interview.
  //     </p>

  //     <button
  //       onClick={requestFullScreen}
  //       className="mt-16 px-5 py-2.5 sm:px-6 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors text-sm sm:text-base font-medium"
  //     >
  //       Back to Full Screen
  //     </button>
  //   </div>
  // );
   const handleCloseTab = useCallback(() => {
    window.close();

    window.open("", "_self");
    window.close();
  }, []);
  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      <div className={`bg-white rounded-lg shadow-lg max-w-2xl w-full mx-4 border border-white ${popupStyle}`}>
        <div className={`rounded-t-lg h-2 ${popupRectangle}`} />
        <div className="p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            {title}
          </h2>
          <p className={`mt-2 ${messageColor}`}>
            {message}
          </p>

          {type == "close" ? (<button
            className={`${buttonStyle}`}
            onClick={handleCloseTab}
          >
            {buttonText}
          </button>) : (<div className="flex flex-col items-center gap-4 w-full mt-8">
            <div className="relative group">
              <div className="absolute top-1 left-1 w-[200px] h-12 border border-blue-500 rounded-xl group-hover:top-[0.313rem] group-hover:left-[0.313rem]"></div>
              <button
                className="relative h-12 text-white font-semibold text-base rounded-xl transition-all duration-150
               focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50
               active:translate-x-0.5 active:translate-y-0.5 shadow-lg w-[200px]
               before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-52"
                style={{
                  background: '#1B69F8'
                }}
                onClick={requestFullScreen}
              >
                Back to Full Screen
              </button>
            </div>
          </div>)}

        </div>
      </div>
    </div>
  );
};

export default FullscreenPrompt;
