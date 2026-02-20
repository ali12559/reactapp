
"use client"

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function page() {
    const router = useRouter();
    const back = () => {
        router.push("/login");
    }
    const otp = () => {
        router.push("/otp");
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
      <h3 className=" text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] mb-0 sm:mb-2">Forgot Password</h3>
      <p className="border-[#00ADEF] border-3 border-solid w-[10%] "></p>
      <div className=" mt-6 sm:mt-11">
        <form action={otp}>
            <div className="relative">
                <Image
                    src="/assets/mail.png"
                    alt="mail"
                    width={24}
                    height={18}
                    className="absolute top-5 left-4 sm:top-6 sm:left-5 w-[18px] h-[12px] sm:w-[24px] sm:h-[18px] "
                ></Image>
                <input
                    type="email"
                    placeholder="Email Address"
                    className="bg-[#FFF] text-[#8D8D8D] shadow-[0px_4px_6px_#00000024] w-[100%] py-3 sm:py-5 pl-10 sm:pl-14 border-[1px] border-solid border-[#D0D8E3] rounded-[10px] outline-none " required
                />
            </div>
            <div>
                <button type="submit" className="bg-[#21458F] w-[100%] text-center rounded-[10px] py-3 mt-11 cursor-pointer text-[18px] text-[#FFF] " >Continue</button>
            </div>
        </form>
      </div>
    </div>
  )
}
