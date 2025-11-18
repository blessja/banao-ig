import React from "react";

const ResultsSection = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center sm:w-[80%] w-full mt-15 sm:mt-0 px-3 mx-auto py-12">
       <div className="w-full text-center block sm:hidden">
        <h2 className="text-[28px] font-bold leading-7 text-[#1A2233] ">
          Proven Results that drive better Hiring
        </h2>
        <p className="mt-4 text-gray-600 text-[14px] leading-5">
          Our platform creates measurable impact by making hiring faster, more
          secure, and more effective across industries helping organizations
          save time, cut costs, and build stronger teams.
        </p>
      </div>
      {/* stats for mobile screens  */}
       <div className="relative sm:w-[35%] w-full sm:hidden flex flex-col sm:flex-row sm:gap-5  mt-5 sm:mt-0">

        {/* glow bg */}
  <div className="absolute  block -inset-20 rounded-full blur-3xl -z-10 mx-auto my-auto"
           style={{ background: "linear-gradient(135deg, #E4D6F8, #E5EAF7)" }}
 />

        {/* Top Row */}
        <div className="flex flex-col gap-4 sm:-translate-y-2 z-1">
          <div className="rounded-xl p-4 shadow-sm bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-left sm:h-[223px] sm:w-[218px] w-full flex sm:flex-col flex-row justify-between">
            <div>
              <h3 className="text-4xl font-bold text-white">80%</h3>
              <p className="text-sm font-medium mt-1 text-white">
                Faster Screening
              </p>
            </div>
            <p className="text-sm mt-2 w-[45%]  text-right  text-[#FAFBFB]">
              Cut down resume reviews and move to interviews sooner.
            </p>
          </div>
            <div className="rounded-xl p-4 shadow-sm  text-left bg-[#F0F5FF] sm:h-[223px] sm:w-[218px] flex sm:flex-col justify-between">
            <div>
              <h3 className="text-4xl font-bold  bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text  ">
                1M+
              </h3>
              <p className="text-sm font-medium mt-1   bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text ">
                Assessments Conducted
              </p>
            </div>
            <p className="text-sm mt-2 w-[45%]  text-right text-[#4283F9]">
              Proven reliability across large-scale hiring campaigns.
            </p>
          </div>
        
        </div>

        {/* Bottom Row */}
        <div className="flex gap-4 flex-col sm:translate-y-2 mt-6 z-1">
        
          <div className="rounded-xl p-4 shadow-sm bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-left sm:h-[223px] sm:w-[218px] flex sm:flex-col justify-between">
            <div>
              <h3 className="text-4xl font-bold text-white">98%</h3>
              <p className="text-sm font-medium mt-1 text-white">
                Cheating detection accuracy
              </p>
            </div>
            <p className="text-sm mt-2 w-[45%]  text-right text-[#FAFBFB]">
              Ensure every assessment is secure and trustworthy.
            </p>
          </div>
            <div className="rounded-xl p-4 shadow-sm  text-left sm:h-[223px] bg-[#F0F5FF] sm:w-[218px] flex sm:flex-col justify-between">
            <div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text ">
                3.5X
              </h3>
              <p className="text-sm font-medium mt-1 bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text  ">
                Faster Time-to-Hire
              </p>
            </div>
            <p className="text-sm mt-2 w-[45%]  text-right text-[#4283F9]">
              Streamline multi-round hiring without losing quality.
            </p>
          </div>
        </div>

      </div>

      {/* Left Stats desktop */}
      <div className="relative sm:w-[35%] w-full hidden  sm:flex flex-col sm:flex-row sm:gap-5  mt-5 sm:mt-0">

        {/* glow bg */}
  <div className="absolute hidden sm:block -inset-20 rounded-full blur-3xl z-0 mx-auto my-auto"
           style={{ background: "linear-gradient(135deg, #E4D6F8, #E5EAF7)" }}
 />

        {/* Top Row */}
        <div className="flex flex-col gap-4 sm:-translate-y-2 z-1">
          <div className="rounded-xl p-4 shadow-sm bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-left sm:h-[223px] sm:w-[218px] w-full flex sm:flex-col flex-row justify-between">
            <div>
              <h3 className="text-4xl font-bold text-white">80%</h3>
              <p className="text-sm font-medium mt-1 text-white">
                Faster Screening
              </p>
            </div>
            <p className="text-sm mt-2 text-[#FAFBFB]">
              Cut down resume reviews and move to interviews sooner.
            </p>
          </div>
          <div className="rounded-xl p-4 shadow-sm  text-left sm:h-[223px] bg-[#F0F5FF] sm:w-[218px] flex sm:flex-col justify-between">
            <div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text ">
                3.5X
              </h3>
              <p className="text-sm font-medium mt-1 bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text  ">
                Faster Time-to-Hire
              </p>
            </div>
            <p className="text-sm mt-2 text-[#4283F9]">
              Streamline multi-round hiring without losing quality.
            </p>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex gap-4 flex-col sm:translate-y-2 mt-6 z-1">
          <div className="rounded-xl p-4 shadow-sm  text-left bg-[#F0F5FF] sm:h-[223px] sm:w-[218px] flex sm:flex-col justify-between">
            <div>
              <h3 className="text-4xl font-bold  bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text  ">
                1M+
              </h3>
              <p className="text-sm font-medium mt-1   bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text ">
                Assessments Conducted
              </p>
            </div>
            <p className="text-sm mt-2 text-[#4283F9]">
              Proven reliability across large-scale hiring campaigns.
            </p>
          </div>
          <div className="rounded-xl p-4 shadow-sm bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-left sm:h-[223px] sm:w-[218px] flex sm:flex-col justify-between">
            <div>
              <h3 className="text-4xl font-bold text-white">98%</h3>
              <p className="text-sm font-medium mt-1 text-white">
                Cheating detection accuracy
              </p>
            </div>
            <p className="text-sm mt-2 text-[#FAFBFB]">
              Ensure every assessment is secure and trustworthy.
            </p>
          </div>
        </div>

      </div>

      

      {/* Right Content */}
      <div className="w-[45%] text-right hidden sm:block">
        <h2 className="text-[44px] font-bold leading-snug text-[#1A2233] ">
          Proven Results that drive better Hiring
        </h2>
        <p className="mt-4 text-gray-600 text-[14px] leading-relaxed">
          Our platform creates measurable impact by making hiring faster, more
          secure, and more effective across industries helping organizations
          save time, cut costs, and build stronger teams.
        </p>
      </div>
    </div>
  );
};

export default ResultsSection;