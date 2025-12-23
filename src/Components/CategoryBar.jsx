import React from 'react'
import Sidebar from './Sidebar'
import { useState } from 'react'

export default function CategoryBar() {
    const [open,setOpen] = useState(false)
    function close(){
        setOpen(false)
    }
  return (
    <div className='flex bg-[#232F3E] text-white gap-6 text-lg font-normal p-1 overflow-auto  '>
           <Sidebar close={close} open = {open}/>
         <div  onClick={() => setOpen(true)}
         className='flex justify-center items-center p-1 gap-1 hover:border-white border border-transparent '>
         <img
          className="w-4 h-5  "
          src="https://img.icons8.com/FFFFFF/ios-filled/100/menu--v1.png"
          alt="menu--v1"
        />
        All
         </div>
    
            {
                data.map((item)=>(
                    <div className='hover:border-white border border-transparent'>
                     {item}</div>
                ))
            }
        

    </div>
  )
}

const data = [
    "Fresh",
  "MX Player",
  "Sell",
  "Bestsellers",
  "Today's Deals",
  "Mobiles",
  "Prime",
  "Fashion",
  "Customer Service",
  "New Releases",
  "Electronics",
  "Amazon Pay",
  "Home & Kitchen",
]
