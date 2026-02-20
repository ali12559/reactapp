

"use client";

import React , {useState} from "react";
import Image from 'next/image'
import { useRouter } from "next/navigation";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "react-datepicker/dist/react-datepicker.css";
import { RxCross2 } from "react-icons/rx";
import { MdOutlineMyLocation } from "react-icons/md";
import AccountPopup from "@/components/AccountPopup/page"



export default function page() {
    const [up , setUp] = useState();
  const router = useRouter();

  const back = () => {
    router.push("/createProfile/skills");
  };


  return (
  <div className='flex w-[100%] '>

    <div className='w-[100%] relative'>
        <div className='relative flex items-center justify-between mt-5 2xl:mt-2'>
            <div>
                <Image onClick={back} src="/assets/leftarrow.png" alt='arrow' width={30} height={30} className='absolute w-[22px] h-[22px] sm:w-[30px] sm:h-[30px] top-1 left-0 xl:left-10 cursor-pointer'></Image>
            </div>
            <p className='text-[#21458F] text-[22px] font-medium'>6/6</p>
        </div>
        <div className='mt-5 sm:mt-10 2xl:mt-18 ml-0 xl:ml-10 2xl:ml-25'>
            <h3 className='text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] '>Create Profile</h3>
            <p className='text-[18px] sm:text-[20px] 2xl:text-[24px] font-[300] text-[#606060] mb-2'>Job Preference</p>
            <p className='border-[#00ADEF] border-3 border-solid w-[10%] '></p>
            <div className='xl:mr-10 mt-5'>
                <form action="">
                    <div className=''>
                        <input type="text" placeholder='Select Role' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none mb-5' />
                    </div>
                    <div className="flex items-center justify-right gap-5 flex-wrap">
                        <div className="flex items-center justify-center gap-2 py-3 sm:py-5 w-[45%] sm:w-[35%] lg:w-[45%] xl:w-[35%] bg-[#00ADEF] border border-[#D0D8E3] rounded-[10px] text-[#FFF]">
                            <p className="text-[12px] sm:text-[16px] ">Lorem Ipsum</p>
                            <RxCross2 />
                        </div>
                        <div className="flex items-center justify-center gap-2 py-3 sm:py-5 w-[45%] sm:w-[35%] lg:w-[45%] xl:w-[35%] bg-[#00ADEF] border border-[#D0D8E3] rounded-[10px] text-[#FFF]">
                            <p className="text-[12px] sm:text-[16px] ">Lorem Ipsum Dummy</p>
                            <RxCross2 />
                        </div>
                    </div>
                    <div className='relative flex flex-row items-center justify-center gap-5 mt-5'>
                        <input type="location" placeholder='Location' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none ' />
                        <MdOutlineMyLocation className=' absolute right-5  text-[#00ADEF]  ' />
                    </div>
                    <div className=' relative flex flex-row items-center justify-center gap-5 my-5'>
                        <select onClick={()=>setUp(!up)} name="location" id="location" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none appearance-none'>
                            <option value=""  >Choose the Job Type</option>
                            <option value="Adobe Photoshop" >Adobe Photoshop</option>
                            <option value="Adobe Illustrator" >Adobe Illustrator</option>
                            <option value="Adobe XD" >Adobe XD</option> 
                            <option value="Figma (Software)" >Figma (Software)</option>
                            <option value="In Design" >In Design</option>
                        </select>
                        {up?(
                            <FaChevronUp className='pointer-events-none absolute right-5 text-[#00ADEF] w-5 h-5 ' />
                        ): (
                            <FaChevronDown className='pointer-events-none absolute right-5 text-[#00ADEF] w-5 h-5 ' />
                        )}
                    </div>
                    <div className="flex items-center justify-right gap-5 flex-wrap">
                        <div className="flex items-center justify-center gap-2 py-3 sm:py-5 w-[45%] sm:w-[35%] lg:w-[45%] xl:w-[35%] bg-[#00ADEF] border border-[#D0D8E3] rounded-[10px] text-[#FFF]">
                            <p className="text-[12px] sm:text-[16px]  ">Lorem Ipsum</p>
                            <RxCross2  />
                        </div>
                        <div className="flex items-center justify-center gap-2 py-3 sm:py-5 w-[45%] sm:w-[35%] lg:w-[45%] xl:w-[35%] bg-[#00ADEF] border border-[#D0D8E3] rounded-[10px] text-[#FFF]">
                            <p className="text-[12px] sm:text-[16px]  ">Lorem Ipsum Dummy</p>
                            <RxCross2  />
                        </div>
                    </div>
                    <div className='mt-5 flex items-center justify-center gap-5'>
                        {/* <button type='submit' className='items-center text-[#21458F] text-[18px] py-3 sm:py-5 bg-[#FFF] border-2 bodrer-[#21458F] font-bold rounded-[10px] w-[50%] cursor-pointer' >Skip</button>
                        <button type='submit' className='items-center text-[#FFF] text-[18px] py-3 sm:py-5 bg-[#21458F] rounded-[10px] w-[50%] cursor-pointer' >Continue</button> */}
                        
                            <AccountPopup buttonText="Skip" buttonStyle="text-[#21458F] bg-[#FFF] hover:text-[#21458F] hover:bg-[#FFF]" popupTitle="Thank You!"/>
                            <AccountPopup buttonText="Continue" buttonStyle="text-[#FFF] bg-[#21458F] hover:text-[#FFF] hover:bg-[#21458F]" popupTitle="Thank You!"/>
                        
                    </div>
                </form>
            </div>
        </div>
    </div>
  </div>
  )
}
