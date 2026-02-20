"use client"

import Image from 'next/image'
import React , { useState } from 'react'
import { IoChevronDown , IoChevronUp } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import LogoutPopup from "@/components/LogoutPopup/page"


export default function Navbar() {
    
    const [profileDown , setProfileDown] = useState();
    const [notificationDown , setNotificationDown] = useState();
    
  return (
    <div>
      <div className="flex items-center justify-between bg-linear-[96deg,#00ADEF_0%,#21458F_100%] w-[100%] py-5 sm:py-8 px-2 2xl:px-7 xl:px-5 lg:px-3">
          <div>
            <h3 className="text-[20px] 2xl:text-[35px] xl:text-[32px] lg:text-[30px] md:text-[28px] sm:text-[26px] font-bold text-[#FFF] " >Hello,John</h3>
            <p className="text-[14px] 2xl:text-[22px] xl:text-[18px] lg:text-[16px] md:text-[14px] sm:text-[14px] font-normal text-[#FFF] ">How are you doing today?</p>
          </div>
          <div className="flex items-center justify-center gap-3 ">
            <div className="bg-[#FFF] xl:p-5 lg:p-3 rounded-[10px] hidden lg:flex  items-center justify-between " >
              <input type="search" placeholder="Search" className="outline-none w-[100px] 2xl:w-[350px] xl:w-[250px] lg:w-[300px] md:w-[200px] " />
              <CiSearch />
            </div>
            <div className="bg-[#FFF] xl:p-5 lg:p-3 rounded-[10px] hidden lg:block">
              <Image src="/assets/filter.png" alt="filter" width={24} height={22} ></Image>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="relative">
              <Image src="/assets/bellicon.png" alt="Bell Icon" width={55} height={55} onClick={()=> setNotificationDown(!notificationDown)} className='cursor-pointer hidden sm:block lg:w-[55px] sm:w-[40px]  ' ></Image>
              {notificationDown &&
              <div className="absolute bg-[#FFF] p-5 w-[350px] md:w-[450px] -right-0 rounded-[10px] z-10 mt-5 ">
                <div className="flex gap-3 mb-8 md:mb-15 relative before:bg-[#BAC7DC] before:absolute before:h-[1px] before:w-[100%] before:bottom-[-20px]">
                  <div>
                    <Image src="/assets/pic.png" alt="profile" width={40} height={40} ></Image>
                  </div>
                  <div className="w-[70%]">
                    <h5 className="text-[#141414] text-[14px] md:text-[16px] font-medium ">Lorem ipsum, dolor sit amet </h5>
                    <p className="text-[#D1D1D1] text-[12px] md:text-[14px] font-normal "> Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                  </div>
                  <span className="absolute right-0 text-[#474747] text-[12px] md:text-[13px] ">Today</span>
                </div>

                <div className="flex gap-3 mb-8 md:mb-15 relative before:bg-[#BAC7DC] before:absolute before:h-[1px] before:w-[100%] before:bottom-[-20px] ">
                  <div>
                    <Image src="/assets/pic.png" alt="profile" width={40} height={40} ></Image>
                  </div>
                  <div className="w-[70%]">
                    <h5 className="text-[#141414] text-[14px] md:text-[16px] font-medium ">Lorem ipsum, dolor sit amet </h5>
                    <p className="text-[#D1D1D1] text-[12px] md:text-[14px] font-normal "> Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                  </div>
                  <span className="absolute right-0 text-[#474747] text-[12px] md:text-[13px] " >Today</span>
                </div>

                <div className="flex gap-3 mb-8 md:mb-15 relative before:bg-[#BAC7DC] before:absolute before:h-[1px] before:w-[100%] before:bottom-[-20px] ">
                  <div>
                    <Image src="/assets/pic.png" alt="profile" width={40} height={40} ></Image>
                  </div>
                  <div className="w-[70%]">
                    <h5 className="text-[#141414] text-[14px] md:text-[16px] font-medium ">Lorem ipsum, dolor sit amet </h5>
                    <p className="text-[#D1D1D1] text-[12px] md:text-[14px] font-normal "> Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                  </div>
                  <span className="absolute right-0 text-[#474747] text-[12px] md:text-[13px] " >Today</span>
                </div>
              </div>}
            </div>
            
            <div className=" relative cursor-pointer" >
              <div onClick={() => setProfileDown(!profileDown)} className='flex items-center justify-center gap-3'>
                <Image  src="/assets/pic.png" alt="Profile Icon" width={72} height={72} className='lg:w-[72px] w-[55px]' ></Image>
                <h5  className="text-[#FFF] hidden sm:block " >Mark William<span className=" block ">mark@domain.com</span></h5>
              
                {profileDown?
                (<IoChevronUp  className="text-[#FFF] " />) : 
                (<IoChevronDown  className="text-[#FFF] " />)
                }
              </div>
                
              
              {profileDown && <div className="bg-[#FFF] p-3 sm:p-5 w-[170px] sm:w-[70%] rounded-[10px] border border-[#D4DCE8] shadow-[0px_3px_6px_#00000012] absolute -bottom-[130px] sm:-bottom-[140px] right-[0] sm:right-[30px] z-10 ">
                <button className="flex items-center gap-3 cursor-pointer text-[16px] text-[#21458F] font-medium "><Image src="/assets/myProfile.png" alt="Profile" width={26} height={24} ></Image> My Profile</button>
                <p className="border border-[#61728D] my-5" ></p>
                <LogoutPopup buttonStyle="text-[16px] text-[#21458F] hover:bg-[#FFF] p-0 shadow-none" imageSrc="/assets/logout2.png" />
                {/* <button className="text-[16px] text-[#21458F] flex items-center gap-3 cursor-pointer font-medium "><Image src="/assets/logout2.png" alt="Logout" width={20} height={20}  ></Image> Logout</button> */}
              </div>}
            </div>
            
          </div>
        </div>
    </div>
  )
}
