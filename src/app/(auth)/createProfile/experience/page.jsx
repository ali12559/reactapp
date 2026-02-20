

"use client";

import React , {useState} from "react";
import Image from 'next/image'
import { useRouter } from "next/navigation";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { MdOutlineMyLocation } from "react-icons/md";
import { IoCalendar } from "react-icons/io5";
import DatePicker from "react-datepicker";
import { FaPlusCircle } from "react-icons/fa";
import "react-datepicker/dist/react-datepicker.css";





export default function page() {
    const [up , setUp] = useState();
    const [startDate, setStartDate] = useState();
    const [endDate, setEndDate] = useState();

  const router = useRouter();

  const back = () => {
    router.push("/createProfile/profile");
  };

  const education = () => {
    router.push("/createProfile/education")
  }

  return (
  <div className='flex w-[100%] '>

    <div className='w-[100%] relative'>
        <div className='relative flex items-center justify-between mt-2  '>
            <div>
                <Image onClick={back} src="/assets/leftarrow.png" alt='arrow' width={30} height={30} className='absolute w-[22px] h-[22px] sm:w-[30px] sm:h-[30px] top-1 left-0 xl:left-10 cursor-pointer'></Image>
            </div>
            <p className='text-[#21458F] text-[22px] font-medium'>2/6</p>
        </div>
        <div className='mt-5 2xl:mt-18 xl:ml-10 2xl:ml-25'>
            <h3 className='text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] mb-2'>Create Profile</h3>
            <p className='text-[18px] sm:text-[20px] 2xl:text-[24px] font-[300] text-[#606060] mb-2'>Add Experience</p>
            <p className='border-[#00ADEF] border-3 border-solid w-[10%] '></p>
            <div className='xl:mr-10 mt-5 '>
                <form action={education}>
                    <div className=''>
                        <input type="text" placeholder='Job Title' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none mb-5' required />
                        <input type="text" placeholder='Job Type' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none mb-5' required />
                        <input type="text" placeholder='Company Name' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none mb-5' required />
                    </div>
                    <div className="flex items-center justify-center gap-5">
                        <div className="relative flex items-center justify-between w-[50%]">
                            <DatePicker placeholderText="Start Date" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' selected={startDate} onChange={(date) => setStartDate(date)} />
                            <IoCalendar className="pointer-events-none absolute right-5 text-[#00ADEF]" />
                        </div>
                        <div className="relative flex items-center justify-between w-[50%]">
                            <DatePicker placeholderText="End Date" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' selected={endDate} onChange={(date) => setEndDate(date)} />
                            <IoCalendar className="pointer-events-none absolute right-5 text-[#00ADEF] " />
                        </div>
                    </div>
                    <div className='relative flex flex-row items-center justify-center gap-5 mt-5'>
                        <input type="location" placeholder='Location' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' />
                        <MdOutlineMyLocation className=' absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                    </div>
                    <div className='relative flex flex-row items-center justify-center gap-5 mt-5'>
                        <select onClick={()=> setUp(!up)} name="location" id="location" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none appearance-none'>
                            <option value="" >Location Type</option>
                            <option value="" >Remote</option>
                            <option value="" >Hybrid</option>
                            <option value="" >On site</option>
                        </select>
                        {up?(
                            <FaChevronUp className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                        ): (
                            <FaChevronDown className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                        )}
                    </div>
                    <div className=" mt-5 flex items-center justify-end ">
                        <span className="text-[#21458F] text-[16px] flex items-center justify-center gap-2 cursor-pointer"><FaPlusCircle /> Add More</span>    
                    </div>
                    <div className='mt-5 flex items-center justify-center gap-5'>
                        <button onClick={education} type='submit' className='items-center text-[#21458F] text-[18px] py-3 sm:py-5 bg-[#FFF] border-2 bodrer-[#21458F] font-bold rounded-[10px] w-[50%] cursor-pointer' >Skip</button>
                        <button type='submit' className='items-center text-[#FFF] text-[18px] py-3 sm:py-5 bg-[#21458F] rounded-[10px] w-[50%] cursor-pointer' >Continue</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  </div>
  )
}
