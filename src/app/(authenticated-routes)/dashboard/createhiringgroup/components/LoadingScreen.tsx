import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';
import loadScreen1 from '@/assets/dashboard/icons/loadScreen1.svg';
import loadScreen2 from '@/assets/dashboard/icons/loadScreen2.svg';
import loadScreen3 from '@/assets/dashboard/icons/loadScreen3.svg';
import loadScreen4 from '@/assets/dashboard/icons/loadScreen4.svg';
import loadScreen5 from '@/assets/dashboard/icons/loadScreen5.svg';
import { useRouter } from 'next/navigation';

const ICON_SIZE = 20;
const CIRCLE_SIZE = 96; // px
const RADIUS = 44; // px
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const LoaderWithIcons = ({ progress }: { progress: number }) => (
  <div className="relative w-24 h-24 flex items-center justify-center">
    {/* Static circular border */}
    <svg className="absolute inset-0" width={CIRCLE_SIZE} height={CIRCLE_SIZE}>
      <circle
        cx={CIRCLE_SIZE / 2}
        cy={CIRCLE_SIZE / 2}
        r={RADIUS}
        fill="none"
        stroke="#E6EAF0"
        strokeWidth="1"
      />
      {/* Progress arc */}
      <circle
        cx={CIRCLE_SIZE / 2}
        cy={CIRCLE_SIZE / 2}
        r={RADIUS}
        fill="none"
        stroke="#2563eb"
        strokeWidth="4"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE - progress * CIRCUMFERENCE}
        strokeLinecap="round"
        style={{
          transition: 'stroke-dashoffset 0.3s ease-out',
        }}
        transform="rotate(-90 48 48)"
      />
    </svg>
    {/* Center icon */}
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <Image src={loadScreen5} alt="center" width={24} height={24} />
    </div>
    {/* Top icon */}
    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
      <Image src={loadScreen4} alt="top" width={ICON_SIZE} height={ICON_SIZE} />
    </div>
    {/* Right icon */}
    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2">
      <Image src={loadScreen1} alt="right" width={ICON_SIZE} height={ICON_SIZE} />
    </div>
    {/* Bottom icon */}
    <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2">
      <Image src={loadScreen2} alt="bottom" width={ICON_SIZE} height={ICON_SIZE} />
    </div>
    {/* Left icon */}
    <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2">
      <Image src={loadScreen3} alt="left" width={ICON_SIZE} height={ICON_SIZE} />
    </div>
  </div>
);

const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const router = useRouter()
  useEffect(() => {
    const duration = 10000; // 10 seconds
    const interval = 50; // Update every 50ms for smooth animation
    const increment = interval / duration;

    const timer = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + increment;
        if (newProgress >= 1) {
          clearInterval(timer);
          return 1;
        }
        return newProgress;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-3xl h-auto md:h-[750px] font-inter mx-auto p-6 bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <X className="w-5 h-5 text-gray-400 cursor-pointer" onClick={() =>{
          router.push("/dashboard")
        }}/>
        <h1 className="text-[20px] md:text-[28px] font-semibold text-gray-900">Create Hiring Group</h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center items-center bg-white p-0 pt-10 md:pt-0 md:p-10 pb-0 border border-[#ECEDEF] rounded-[8px]">
        <div className="p-4 md:p-16 flex flex-col items-center">
          {/* Custom Loader */}
          <div className="mb-8">
            <LoaderWithIcons progress={progress} />
          </div>
          {/* Title and Description */}
          <h2 className="text-[18px] font-bold text-black text-center mb-2">
            Analyzing Job Description
          </h2>
          <p className="text-center text-[#9DA2AB] font-medium mb-10">
            Fetching skills from the job description, please wait....
          </p>
        </div>
        <hr className="w-full border-[#ECEDEF] border-1" />
        {/* Footer Note */}
        <div className="text-center text-[#8F949F] text-sm my-4">
          This process typically takes 5 seconds
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;