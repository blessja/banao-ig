"use client";
import React, { useEffect } from "react";
import Navbar from "@/app/components/navbar";
import HeroImage from "@/assets/industries/hero.svg";
import PlaceholderImage from "@/assets/industries/group.svg";
import FotterCard from "../../solutions/components/FotterCard";
import { useParams, useSearchParams } from "next/navigation";
import { IndustryData, IndustryInfo, IndustryKey } from "../industries_data";
import Footer from "@/app/components/footer";


const GradientText: React.FC<{
  children?: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => (
  <span
    className={`bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-500 ${className}`}
  >
    {children}
  </span>
);

const Button: React.FC<{
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}> = ({ children, onClick, className = "" }) => (
  <div className="relative inline-block group">
    <button
      onClick={onClick}
      className={`relative px-6 sm:px-8 md:px-10 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-300 bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-white gap-2 border border-purple-700 ${className}`}
      style={{ minWidth: "140px", height: "36px" }}
    >
      {children}
    </button>
    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-700 to-cyan-500 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] opacity-[0.2]" />
  </div>
);

const Arrow: React.FC<{ isDown?: boolean }> = ({ isDown = false }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth="2"
    style={{ width: "96.85px", height: "48px" }}
  >
    <defs>
      <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#6F0CD3" />
        <stop offset="100%" stopColor="#39B4BF" />
      </linearGradient>
    </defs>
    <path
      d={isDown ? "M12 5v14M19 12l-7 7-7-7" : "M12 19V5M5 12l7-7 7 7"}
      stroke="url(#arrowGradient)"
    />
  </svg>
);

const MetricCard: React.FC<{
  title: string;
  value: string;
  isDown?: boolean;
}> = ({ title, value, isDown = false }) => (
  <div className="flex flex-col items-start justify-center py-4 sm:py-6 md:py-8 px-3 sm:px-4 md:px-6 w-full h-full min-w-[280px] sm:min-w-[300px]">
    <h2 className="text-sm sm:text-base font-normal text-gray-600 mb-2 sm:mb-3 md:mb-4">
      {title}
    </h2>
    <div className="flex items-center justify-start -space-x-3 sm:-space-x-5">
      <GradientText className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-none">
        {value}
      </GradientText>
      <div className="scale-75 sm:scale-90 md:scale-100">
        <Arrow isDown={isDown} />
      </div>
    </div>
  </div>
);

const ContentBlock: React.FC<{
  title: React.ReactNode;
  items:readonly string[];
  isReversed?: boolean;
  showLogo?: boolean;
}> = ({ title, items, isReversed = false, showLogo = false }) => {
  const content = (
    <div className="flex flex-col justify-center w-full lg:max-w-[524px] px-4 sm:px-6 lg:px-0">
      <h2 className="font-bold text-gray-900 mb-4 sm:mb-6 min-h-[60px] sm:min-h-[80px] lg:min-h-[104px] flex items-center text-[24px] sm:text-[28px] md:text-[32px] lg:text-[40px] leading-[32px] sm:leading-[38px] md:leading-[44px] lg:leading-[52px] tracking-[-0.02em]">
        {title}
      </h2>
      <ul className="space-y-3 sm:space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-start text-gray-700">
            <span
              className="flex-shrink-0 relative mr-3 mt-1"
              style={{ width: "24px", height: "24px" }}
            >
              <span
                className="absolute rounded-full"
                style={{
                  width: "24px",
                  height: "24px",
                  background: "rgba(232, 240, 254, 1)",
                }}
              />
              <span
                className="absolute rounded-full"
                style={{
                  width: "12px",
                  height: "12px",
                  top: "6px",
                  left: "6px",
                  background:
                    "linear-gradient(90deg, #6F0CD3 0%, #39B4BF 100%)",
                }}
              />
            </span>
            <p className="text-sm sm:text-base leading-relaxed">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );

  const visual = showLogo ? (
    <div className="flex items-center justify-center w-full lg:max-w-[714px] h-[200px] sm:h-[280px] md:h-[350px] lg:h-[410px] rounded-xl bg-[rgba(232,240,254,1)] mx-auto">
      <svg
        width="100%"
        height="auto"
        viewBox="0 0 213 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="max-w-[200px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[487px] px-4"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8.11587 28.9571C7.87642 28.9337 7.63907 28.9009 7.40486 28.859C7.0528 28.796 6.7612 28.5497 6.64011 28.2132C6.51902 27.8767 6.58688 27.5011 6.81809 27.2282C7.35583 26.5935 7.73673 25.8246 7.90429 24.9798C7.93476 24.8262 7.87428 24.5576 7.56494 24.2565C5.36613 22.1162 4 19.2114 4 16C4 9.29246 9.90398 4 17 4C24.096 4 30 9.29246 30 16C30 16.7001 29.9357 17.3849 29.8124 18.0497C23.9823 18.5401 19.1789 22.6043 18.1876 27.9503C17.7961 27.9832 17.3999 28 17 28C15.8891 28 14.8092 27.8712 13.7776 27.6284C12.3926 28.4974 10.7537 29 9 29C8.70196 29 8.40689 28.9855 8.11587 28.9571ZM10.5 16C10.5 15.1716 11.1716 14.5 12 14.5C12.8284 14.5 13.5 15.1716 13.5 16C13.5 16.8284 12.8284 17.5 12 17.5C11.1716 17.5 10.5 16.8284 10.5 16ZM17 14.5C16.1716 14.5 15.5 15.1716 15.5 16C15.5 16.8284 16.1716 17.5 17 17.5C17.8284 17.5 18.5 16.8284 18.5 16C18.5 15.1716 17.8284 14.5 17 14.5ZM20.5 16C20.5 15.1716 21.1716 14.5 22 14.5C22.8284 14.5 23.5 15.1716 23.5 16C23.5 16.8284 22.8284 17.5 22 17.5C21.1716 17.5 20.5 16.8284 20.5 16Z"
          fill="#1B69F8"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M41.5951 43.859C41.3609 43.9009 41.1236 43.9337 40.8841 43.9571C40.5931 43.9855 40.298 44 40 44C38.2463 44 36.6074 43.4974 35.2224 42.6284C34.1908 42.8712 33.1109 43 32 43C24.904 43 19 37.7075 19 31C19 24.2925 24.904 19 32 19C39.096 19 45 24.2925 45 31C45 34.2114 43.6339 37.1162 41.4351 39.2565C41.1257 39.5576 41.0652 39.8262 41.0957 39.9798C41.2633 40.8246 41.6442 41.5935 42.1819 42.2282C42.4131 42.5011 42.481 42.8767 42.3599 43.2132C42.2388 43.5497 41.9472 43.796 41.5951 43.859ZM37 29.5C37.8284 29.5 38.5 30.1716 38.5 31C38.5 31.8284 37.8284 32.5 37 32.5C36.1716 32.5 35.5 31.8284 35.5 31C35.5 30.1716 36.1716 29.5 37 29.5ZM33.5 31C33.5 30.1716 32.8284 29.5 32 29.5C31.1716 29.5 30.5 30.1716 30.5 31C30.5 31.8284 31.1716 32.5 32 32.5C32.8284 32.5 33.5 31.8284 33.5 31ZM27 29.5C27.8284 29.5 28.5 30.1716 28.5 31C28.5 31.8284 27.8284 32.5 27 32.5C26.1716 32.5 25.5 31.8284 25.5 31C25.5 30.1716 26.1716 29.5 27 29.5Z"
          fill="#74B1FD"
          stroke="white"
          strokeLinejoin="round"
        />
        <path
          d="M56.312 16.92H53.932V14.008H56.312V16.92ZM53.932 19.524H56.312V34H53.932V19.524ZM59.999 19.524H62.239V21.82H62.295C63.2844 20.0653 64.8524 19.188 66.999 19.188C67.951 19.188 68.7444 19.3187 69.379 19.58C70.0137 19.8413 70.527 20.2053 70.919 20.672C71.311 21.1387 71.5817 21.6987 71.731 22.352C71.899 22.9867 71.983 23.696 71.983 24.48V34H69.603V24.2C69.603 23.304 69.3417 22.5947 68.819 22.072C68.2964 21.5493 67.5777 21.288 66.663 21.288C65.935 21.288 65.3004 21.4 64.759 21.624C64.2364 21.848 63.7977 22.1653 63.443 22.576C63.0884 22.9867 62.8177 23.472 62.631 24.032C62.463 24.5733 62.379 25.1707 62.379 25.824V34H59.999V19.524ZM78.8616 19.524H81.7456V21.624H78.8616V30.612C78.8616 30.892 78.8803 31.116 78.9176 31.284C78.9736 31.452 79.067 31.5827 79.1976 31.676C79.3283 31.7693 79.5056 31.8347 79.7296 31.872C79.9723 31.8907 80.2803 31.9 80.6536 31.9H81.7456V34H79.9256C79.3096 34 78.7776 33.9627 78.3296 33.888C77.9003 33.7947 77.5456 33.636 77.2656 33.412C77.0043 33.188 76.8083 32.8707 76.6776 32.46C76.547 32.0493 76.4816 31.508 76.4816 30.836V21.624H74.0176V19.524H76.4816V15.184H78.8616V19.524ZM94.4417 25.376C94.4043 24.816 94.2737 24.284 94.0497 23.78C93.8443 23.276 93.555 22.8467 93.1817 22.492C92.827 22.1187 92.3977 21.8293 91.8937 21.624C91.4083 21.4 90.867 21.288 90.2697 21.288C89.6537 21.288 89.0937 21.4 88.5897 21.624C88.1043 21.8293 87.6843 22.1187 87.3297 22.492C86.975 22.8653 86.695 23.304 86.4897 23.808C86.2843 24.2933 86.163 24.816 86.1257 25.376H94.4417ZM96.7377 29.408C96.4203 31.032 95.7203 32.2547 94.6377 33.076C93.555 33.8973 92.1923 34.308 90.5497 34.308C89.3923 34.308 88.3843 34.1213 87.5257 33.748C86.6857 33.3747 85.9763 32.852 85.3977 32.18C84.819 31.508 84.3803 30.7053 84.0817 29.772C83.8017 28.8387 83.643 27.8213 83.6057 26.72C83.6057 25.6187 83.7737 24.6107 84.1097 23.696C84.4457 22.7813 84.9123 21.988 85.5097 21.316C86.1257 20.644 86.8443 20.1213 87.6657 19.748C88.5057 19.3747 89.4203 19.188 90.4097 19.188C91.6977 19.188 92.7617 19.4587 93.6017 20C94.4603 20.5227 95.1417 21.1947 95.6457 22.016C96.1683 22.8373 96.523 23.7333 96.7097 24.704C96.915 25.6747 96.999 26.5987 96.9617 27.476H86.1257C86.107 28.1107 86.1817 28.7173 86.3497 29.296C86.5177 29.856 86.7883 30.36 87.1617 30.808C87.535 31.2373 88.011 31.5827 88.5897 31.844C89.1683 32.1053 89.8497 32.236 90.6337 32.236C91.6417 32.236 92.463 32.0027 93.0977 31.536C93.751 31.0693 94.1803 30.36 94.3857 29.408H96.7377ZM99.3447 19.524H101.585V22.576H101.641C102.219 21.4 102.929 20.532 103.769 19.972C104.609 19.412 105.673 19.1507 106.961 19.188V21.708C106.009 21.708 105.197 21.8387 104.525 22.1C103.853 22.3613 103.311 22.744 102.901 23.248C102.49 23.752 102.191 24.368 102.005 25.096C101.818 25.8053 101.725 26.6267 101.725 27.56V34H99.3447V19.524ZM115.277 34H112.729L107.353 19.524H110.013L114.073 31.592H114.129L118.077 19.524H120.569L115.277 34ZM125.273 16.92H122.893V14.008H125.273V16.92ZM122.893 19.524H125.273V34H122.893V19.524ZM139.012 25.376C138.975 24.816 138.844 24.284 138.62 23.78C138.415 23.276 138.125 22.8467 137.752 22.492C137.397 22.1187 136.968 21.8293 136.464 21.624C135.979 21.4 135.437 21.288 134.84 21.288C134.224 21.288 133.664 21.4 133.16 21.624C132.675 21.8293 132.255 22.1187 131.9 22.492C131.545 22.8653 131.265 23.304 131.06 23.808C130.855 24.2933 130.733 24.816 130.696 25.376H139.012ZM141.308 29.408C140.991 31.032 140.291 32.2547 139.208 33.076C138.125 33.8973 136.763 34.308 135.12 34.308C133.963 34.308 132.955 34.1213 132.096 33.748C131.256 33.3747 130.547 32.852 129.968 32.18C129.389 31.508 128.951 30.7053 128.652 29.772C128.372 28.8387 128.213 27.8213 128.176 26.72C128.176 25.6187 128.344 24.6107 128.68 23.696C129.016 22.7813 129.483 21.988 130.08 21.316C130.696 20.644 131.415 20.1213 132.236 19.748C133.076 19.3747 133.991 19.188 134.98 19.188C136.268 19.188 137.332 19.4587 138.172 20C139.031 20.5227 139.712 21.1947 140.216 22.016C140.739 22.8373 141.093 23.7333 141.28 24.704C141.485 25.6747 141.569 26.5987 141.532 27.476H130.696C130.677 28.1107 130.752 28.7173 130.92 29.296C131.088 29.856 131.359 30.36 131.732 30.808C132.105 31.2373 132.581 31.5827 133.16 31.844C133.739 32.1053 134.42 32.236 135.204 32.236C136.212 32.236 137.033 32.0027 137.668 31.536C138.321 31.0693 138.751 30.36 138.956 29.408H141.308ZM158.335 34H155.815L152.875 22.492H152.819L149.907 34H147.331L142.683 19.524H145.315L148.591 31.368H148.647L151.559 19.524H154.163L157.187 31.368H157.243L160.491 19.524H162.955L158.335 34ZM177.706 32.768C177.706 35.1387 177.164 36.912 176.082 38.088C174.999 39.264 173.3 39.852 170.986 39.852C170.314 39.852 169.623 39.7773 168.914 39.628C168.223 39.4787 167.588 39.236 167.01 38.9C166.45 38.564 165.983 38.1253 165.61 37.584C165.236 37.0427 165.031 36.38 164.994 35.596H167.374C167.392 36.0253 167.523 36.3893 167.766 36.688C168.027 36.9867 168.335 37.2293 168.69 37.416C169.063 37.6027 169.464 37.7333 169.894 37.808C170.323 37.9013 170.734 37.948 171.126 37.948C171.91 37.948 172.572 37.808 173.114 37.528C173.655 37.2667 174.103 36.8933 174.458 36.408C174.812 35.9413 175.064 35.372 175.214 34.7C175.382 34.028 175.466 33.2907 175.466 32.488V31.536H175.41C174.999 32.432 174.374 33.0947 173.534 33.524C172.712 33.9347 171.835 34.14 170.902 34.14C169.819 34.14 168.876 33.944 168.074 33.552C167.271 33.16 166.599 32.6373 166.058 31.984C165.516 31.312 165.106 30.5373 164.826 29.66C164.564 28.764 164.434 27.8213 164.434 26.832C164.434 25.9733 164.546 25.096 164.77 24.2C164.994 23.2853 165.367 22.464 165.89 21.736C166.412 20.9893 167.103 20.3827 167.962 19.916C168.82 19.4307 169.875 19.188 171.126 19.188C172.04 19.188 172.88 19.3933 173.646 19.804C174.411 20.196 175.008 20.7933 175.438 21.596H175.466V19.524H177.706V32.768ZM171.042 32.068C171.826 32.068 172.488 31.9093 173.03 31.592C173.59 31.256 174.038 30.8267 174.374 30.304C174.71 29.7627 174.952 29.156 175.102 28.484C175.27 27.812 175.354 27.14 175.354 26.468C175.354 25.8333 175.279 25.208 175.13 24.592C174.98 23.976 174.738 23.4253 174.402 22.94C174.084 22.436 173.664 22.0347 173.142 21.736C172.619 21.4373 171.984 21.288 171.238 21.288C170.472 21.288 169.819 21.4373 169.278 21.736C168.736 22.016 168.288 22.3987 167.934 22.884C167.598 23.3693 167.346 23.9293 167.178 24.564C167.028 25.1987 166.954 25.8613 166.954 26.552C166.954 27.2053 167.019 27.8587 167.15 28.512C167.28 29.1653 167.504 29.7627 167.822 30.304C168.139 30.8267 168.559 31.256 169.082 31.592C169.604 31.9093 170.258 32.068 171.042 32.068ZM183.032 26.776C183.032 27.6533 183.144 28.4373 183.368 29.128C183.611 29.8 183.937 30.3693 184.348 30.836C184.759 31.284 185.235 31.6293 185.776 31.872C186.336 32.1147 186.924 32.236 187.54 32.236C188.156 32.236 188.735 32.1147 189.276 31.872C189.836 31.6293 190.321 31.284 190.732 30.836C191.143 30.3693 191.46 29.8 191.684 29.128C191.927 28.4373 192.048 27.6533 192.048 26.776C192.048 25.8987 191.927 25.124 191.684 24.452C191.46 23.7613 191.143 23.1827 190.732 22.716C190.321 22.2493 189.836 21.8947 189.276 21.652C188.735 21.4093 188.156 21.288 187.54 21.288C186.924 21.288 186.336 21.4093 185.776 21.652C185.235 21.8947 184.759 22.2493 184.348 22.716C183.937 23.1827 183.611 23.7613 183.368 24.452C183.144 25.124 183.032 25.8987 183.032 26.776ZM180.512 26.776C180.512 25.712 180.661 24.7227 180.96 23.808C181.259 22.8747 181.707 22.072 182.304 21.4C182.901 20.7093 183.639 20.168 184.516 19.776C185.393 19.384 186.401 19.188 187.54 19.188C188.697 19.188 189.705 19.384 190.564 19.776C191.441 20.168 192.179 20.7093 192.776 21.4C193.373 22.072 193.821 22.8747 194.12 23.808C194.419 24.7227 194.568 25.712 194.568 26.776C194.568 27.84 194.419 28.8293 194.12 29.744C193.821 30.6587 193.373 31.4613 192.776 32.152C192.179 32.824 191.441 33.356 190.564 33.748C189.705 34.1213 188.697 34.308 187.54 34.308C186.401 34.308 185.393 34.1213 184.516 33.748C183.639 33.356 182.901 32.824 182.304 32.152C181.707 31.4613 181.259 30.6587 180.96 29.744C180.661 28.8293 180.512 27.84 180.512 26.776ZM199.11 26.888C199.11 27.56 199.194 28.2227 199.362 28.876C199.549 29.5107 199.819 30.08 200.174 30.584C200.547 31.088 201.014 31.4893 201.574 31.788C202.153 32.0867 202.825 32.236 203.59 32.236C204.393 32.236 205.074 32.0773 205.634 31.76C206.194 31.4427 206.651 31.032 207.006 30.528C207.361 30.0053 207.613 29.4173 207.762 28.764C207.93 28.1107 208.014 27.448 208.014 26.776C208.014 26.0667 207.93 25.3853 207.762 24.732C207.594 24.06 207.323 23.472 206.95 22.968C206.595 22.464 206.129 22.0627 205.55 21.764C204.971 21.4467 204.271 21.288 203.45 21.288C202.647 21.288 201.966 21.4467 201.406 21.764C200.846 22.0813 200.398 22.5013 200.062 23.024C199.726 23.5467 199.483 24.144 199.334 24.816C199.185 25.488 199.11 26.1787 199.11 26.888ZM210.31 34H207.93V32.04H207.874C207.482 32.8427 206.866 33.4213 206.026 33.776C205.186 34.1307 204.262 34.308 203.254 34.308C202.134 34.308 201.154 34.1027 200.314 33.692C199.493 33.2813 198.802 32.7307 198.242 32.04C197.701 31.3493 197.29 30.5467 197.01 29.632C196.73 28.7173 196.59 27.7467 196.59 26.72C196.59 25.6933 196.721 24.7227 196.982 23.808C197.262 22.8933 197.673 22.1 198.214 21.428C198.774 20.7373 199.465 20.196 200.286 19.804C201.126 19.3933 202.097 19.188 203.198 19.188C203.571 19.188 203.973 19.2253 204.402 19.3C204.831 19.3747 205.261 19.5053 205.69 19.692C206.119 19.86 206.521 20.0933 206.894 20.392C207.286 20.672 207.613 21.0267 207.874 21.456H207.93V14.008H210.31V34Z"
          fill="url(#paint0_linear_454_2003)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_454_2003"
            x1="52"
            y1="24"
            x2="213"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#74B1FD" />
            <stop offset="1" stopColor="#1B69F8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  ) : (
    <div className="relative overflow-hidden rounded-lg h-48 sm:h-64 md:h-72 lg:h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={PlaceholderImage.src}
        alt=""
        className="w-full h-full object-cover"
        onError={(e) => {
          e.currentTarget.src = PlaceholderImage.src;
        }}
      />
    </div>
  );

  return (
    <section className="pb-8 pt-4 md:pb-12 lg:pb-16 md:pt-6">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 flex justify-center">
        <div className="w-full max-w-[1329px] min-h-[auto] lg:min-h-[410px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 lg:gap-0 h-full justify-between">
            <div className={isReversed ? "lg:order-2" : "lg:order-1"}>
              {visual}
            </div>
            <div
              className={`${isReversed ? "lg:order-1" : "lg:order-2"} flex ${
                isReversed ? "lg:justify-start" : "lg:justify-end"
              } justify-center`}
            >
              {content}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default function Page(){

  const {industry } = useParams() as {industry:string};
//   const industry = searchParams.get("industry") as IndustryKey | null;
  console.log(industry);
  
  const industryData: IndustryInfo =IndustryData[industry || "manufacturing"];
  const metrics =industryData?.kpis

  const problems =industryData?.challenges

  const solutions =industryData?.solutions

  // SEO Metadata
  useEffect(() => {
    const industryName = industryData?.heroHeading || "Industry";
    const pageMetadata = {
      title: `${industryName} - AI Hiring Solutions | InterviewGod`,
      description: `${industryData?.body || 'Transform your hiring process with InterviewGod\'s AI-powered interview and assessment platform tailored for the industry. Streamline recruitment, reduce time-to-hire, and improve candidate quality.'}`,
      keywords: `${industry} hiring, AI recruitment ${industry}, tech hiring solutions, automated interviews ${industry}, candidate assessment, recruitment automation, hiring platform ${industry}, InterviewGod ${industry}`,
      url: `https://interviewgod.ai/industries/${industry}`
    };

    // Set document title
    document.title = pageMetadata.title;

    // Set or update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', pageMetadata.description);

    // Set or update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', pageMetadata.keywords);

    // Set Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', pageMetadata.title);

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', pageMetadata.description);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', pageMetadata.url);

    let ogType = document.querySelector('meta[property="og:type"]');
    if (!ogType) {
      ogType = document.createElement('meta');
      ogType.setAttribute('property', 'og:type');
      document.head.appendChild(ogType);
    }
    ogType.setAttribute('content', 'website');

    // Set canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', pageMetadata.url);

    // Set Twitter Card tags
    let twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCard) {
      twitterCard = document.createElement('meta');
      twitterCard.setAttribute('name', 'twitter:card');
      document.head.appendChild(twitterCard);
    }
    twitterCard.setAttribute('content', 'summary_large_image');

    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      twitterTitle = document.createElement('meta');
      twitterTitle.setAttribute('name', 'twitter:title');
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.setAttribute('content', pageMetadata.title);

    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescription) {
      twitterDescription = document.createElement('meta');
      twitterDescription.setAttribute('name', 'twitter:description');
      document.head.appendChild(twitterDescription);
    }
    twitterDescription.setAttribute('content', pageMetadata.description);
  }, [industry, industryData]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header>
        <Navbar />
      </header>

      <main className="pt-16 sm:pt-20">
        <section className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] flex items-center justify-start overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HeroImage.src}
              alt="Digital code streams"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(255, 255, 255, 1) 0%, rgba(228, 228, 228, 0.89) 50%, rgba(0, 0, 0, 0) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 text-left w-full max-w-[90%] sm:max-w-[460px] px-4 sm:px-6 md:px-8 lg:px-0 flex flex-col justify-center mx-4 sm:mx-8 md:mx-12 lg:ml-[157px]">
            <h1
              className="font-bold text-gray-900 mb-2 sm:mb-3 text-[24px] sm:text-[28px] md:text-[32px] lg:text-[40px] leading-[30px] sm:leading-[36px] md:leading-[42px] lg:leading-[52px] tracking-[-0.02em]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >{
                industryData.heroHeading
            }
            </h1>
            <p
              className="mb-4 sm:mb-5 max-w-full sm:max-w-[420px] text-xs sm:text-sm md:text-base leading-[18px] sm:leading-[20px] md:leading-[24px] tracking-[-0.01em] text-black"
              style={{ fontFamily: "Inter, sans-serif" }}
            >{
                industryData.body
            }
              <span className="hidden sm:inline">
                <br />
              </span>
              many more.
            </p>
            <div>
              <Button
                onClick={
                  // () =>
                  // window.open(
                  //   "https://meetings.hubspot.com/hello-interviewgodai",
                  //   "_blank"
                  // )
                                    () =>
                  window.open(
                    `${window.origin}/book-a-demo`,
                    "_blank"
                  )
                }
              >
                Book a Demo
              </Button>
            </div>
          </div>
        </section>

        <section className="py-6 sm:py-8 md:py-12 lg:py-16">
          <div className="w-full px-4 sm:px-6 md:px-8 lg:px-[59px] flex justify-center">
            <div className="w-full max-w-[1283px]">
<div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch gap-4 sm:gap-6 lg:gap-10 mx-auto">
  {metrics.map((metric, index) => (
    <div key={index} className="relative flex items-center justify-center w-full sm:w-auto sm:flex-1 sm:min-w-[280px] lg:min-w-0">
      <MetricCard {...metric} />
      {index < metrics.length - 1 && (
        <div
          className="hidden lg:block absolute right-[-40px] top-1/2 -translate-y-1/2"
          style={{
            width: "80px",
            height: "0px",
            transform: "translate(0, -50%) rotate(-90deg)",
            border: "1px solid rgba(0, 0, 0, 1)",
            opacity: 1,
          }}
        />
      )}
    </div>
  ))}
</div>

            </div>
          </div>
        </section>

        <ContentBlock
          title={
            <>
              What&apos;s Holding Your Tech
              <br />
              Hiring Back
            </>
          }
          items={problems}
        />
        <ContentBlock
          title={
            <>
              How InterviewGod
              <br />
              Transforms IT Hiring
            </>
          }
          items={solutions}
          isReversed
          showLogo
        />
        <Footer />
      </main>
    </div>
  );
}