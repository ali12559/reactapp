
"use client"

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function page() {
    const router = useRouter();
    const back = () => {
        router.push("/forgotPassword")
    }

    const resetNow = () => {
        router.push("/resetNow")
    }

  return (
    <div className=" w-[100%] sm:w-[90%] 2xl:w-[80%] pt-10 2xl:pt-15 sm:pt-0 mx-auto  ">
      <Image
        onClick={back}
        src="/assets/leftarrow.png"
        alt="arrow"
        width={30}
        height={30}
        className="relative w-[22px] h-[22px] sm:w-[30px] sm:h-[30px] -top-2 left-0 2xl:-top-10 2xl:-left-20 xl:top-10 xl:-left-12 lg:top-10 lg:-left-12 sm:top-10 sm:-left-12  cursor-pointer"
      ></Image>
      <h3 className=" text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] mb-0 sm:mb-2 ">OTP Verification</h3>
      <p className="text-[#606060] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] 2xl:text-[24px] ">We have sent you an message containing 6 digits verification code. Please enter the code to verify your identity</p>
      <div className="mt-6 sm:mt-11">
        <div className='flex items-center justify-center gap-3 sm:gap-5'>
            <div className='py-1 sm:py-3 xl:py-5 bg-[#ABE8FF] rounded-[10px] w-[12%] '>
                <p className='text-[#21458F] font-bold text-center text-[20px] sm:text-[24px] '>3</p>
            </div>
            <div className='py-1 sm:py-3 xl:py-5 bg-[#ABE8FF] rounded-[10px] w-[12%] '>
                <p className='text-[#21458F] font-bold text-center text-[20px] sm:text-[24px] '>5</p>
            </div>
            <div className='py-1 sm:py-3 xl:py-5 bg-[#ABE8FF] rounded-[10px] w-[12%] '>
                <p className='text-[#21458F] font-bold text-center text-[20px] sm:text-[24px] '>0</p>
            </div>
            <div className='py-1 sm:py-3 xl:py-5 bg-[#ABE8FF] rounded-[10px] w-[12%] '>
                <p className='text-[#21458F] font-bold text-center text-[20px] sm:text-[24px] '>1</p>
            </div>
            <div className='py-1 sm:py-3 xl:py-5 bg-[#ABE8FF] rounded-[10px] w-[12%] '>
                <p className='text-[#21458F] font-bold text-center text-[20px] sm:text-[24px] '>8</p>
            </div>
            <div className='py-1 sm:py-3 xl:py-5 bg-[#ABE8FF] rounded-[10px] w-[12%] '>
                <p className='text-[#21458F] font-bold text-center text-[20px] sm:text-[24px] '>4</p>
            </div>
        </div>
        <div className='mt-5 sm:mt-10 lg:mt-20'>
            <Image onClick={resetNow} className='m-auto cursor-pointer' src="/assets/timer.png" alt='Timer' width={192} height={192} ></Image>
        </div>
      </div>
    </div>
  )
}
