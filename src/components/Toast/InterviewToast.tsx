import React from 'react';
import { motion } from 'framer-motion';
import {CircleCheck , X} from "lucide-react"

type Props = {
  message: string;
  type?: 'success' | 'error' | 'warning';
  toggleToast : (value : boolean) => void
};

const InterviewToast: React.FC<Props> = ({message , type ,toggleToast}) => {
  return (
    <motion.div
      initial={{ x: '-100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '-100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`
        fixed 
        bottom-4 
        left-4 
        z-50 
        px-4 
        py-2 
        rounded-sm
        shadow-lg 
        w-auto
        h-14
         bg-[#E8F0FE]
         flex
         gap-11
         items-center
      `}
    >
     <div className='flex whitespace-nowrap gap-2'>
        <CircleCheck width={24} height={24}/> 
        <span className='w-auto h-6 text-[#152137] text-base'>{message}</span>
     </div>
     <X width={24} height={24} className='cursor-pointer' onClick={() => toggleToast(false)}/>
    </motion.div>
  );
};

export default InterviewToast;