import React from 'react'

import { LogoIcon } from '@/svg'
const Navbar = () => {
  return (
    <>
    

<nav className="  sticky z-[100] left-0 top-0 bg-white  border-gray-200 dark:bg-gray-900">
  <div className="max-w-screen-xl  flex flex-wrap items-center justify-between mx-auto py-4  ps-4">
    <a href="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse">
        <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white"><LogoIcon/></span>
    </a>
   
   
  </div>
</nav>
</>
  )
}

export default Navbar