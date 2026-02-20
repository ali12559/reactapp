
"use client"

import ResumeSuccessfull from '@/components/ResumeSuccessfull/page'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
import { LuArrowLeft } from 'react-icons/lu'

export default function page() {
    const router =  useRouter();
    const back = () => {
        router.push("/dash");
    }
  return (
    <div>
      <div className='mx-4 sm:mx-10 my-5 '>
        
        <div className='flex items-center gap-2'>
            <LuArrowLeft
                className="text-[#000] text-[22px] sm:text-[26px] md:text-[36px] cursor-pointer "
                onClick={back}
            />
            <h3 className="text-[22px] sm:text-[26px] md:text-[35px] text-[#232323] font-bold ">Help & Feedback</h3>
        </div>

        <div className='w-[100%] sm:w-[50%] mt-10 m-auto sm:mx-0 ' >
            <input type='text' placeholder='Subject' className='w-[100%] outline-0 text-[#8D8D8D] text-[16px] pl-6 py-3 lg:py-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] ' ></input>
            <textarea placeholder='Add Description' className='w-[100%] resize-none outline-0 text-[#8D8D8D] text-[16px] pl-6 py-5 h-[200px] shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] my-5 ' ></textarea>
            <div className='grid grid-cols-3 gap-4 md:gap-8'>
                <Image src="/assets/feedbackimg1.png" alt='Image1' width={211} height={204} ></Image>
                <Image src="/assets/feedbackimg2.png" alt='Image2' width={211} height={204} ></Image>
                <div className=' shadow-[0px_3px_6px_#00000012] border-2 border-dashed border-[#21458F] rounded-[10px] flex items-center justify-center flex-col '>
                    <Image src="/assets/upload.png" alt='Image3' width={30} height={28} className='w-[20px] h-[20px] lg:w-[30px] lg:h-[28px] ' ></Image>
                    <p className='text-[#21458F] text-[14px] md:text-[16px] lg:text-[20px] ' >Add More</p>
                </div>
            </div>
            <ResumeSuccessfull buttonText="Submit Now" buttonStyle=" w-[100%] mt-5 py-5 lg:py-7 hover:bg-[#21458F] hover:text-[#FFF] " headingText="Feedback Submitted" paraText="Your Feedback has been sumbitted!"  />
            {/* <button className='bg-[#21458F] text-[#FFF] w-[100%] py-3 lg:py-5 text-[18px] rounded-[10px] mt-5 cursor-pointer' >Submit Now</button> */}
        </div>
        
      </div>
    </div>
  )
}
