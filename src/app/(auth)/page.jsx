"use client"

import React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function page() {
  const router = useRouter()

  const login = () => {
    router.push("/login")
  }

  return (
    <div className="flex items-center justify-center p-0 sm:p-8 border-4 border-[#FFF] w-[100%] h-[100vh] overflow-y-auto [scrollbar-width:none] ">
      <div className="w-[100%] pt-0  pl-0 xl:pl-15">
        <h3 className="text-[36px] sm:text-[48px] font-bold text-[#00ADEF] mb-2">Select Type</h3>
        <p className="text-[18px] sm:text-[24px] font-[300] text-[#606060] mb-2">
          Select Type & Continue
        </p>
        <p className="border-[#00ADEF] border-3 border-solid w-[10%] "></p>
        <div className="flex flex-col">
          <div
            onClick={login}
            className="bg-[#FFF] border-1 border-solid border-[#70707030] rounded-[25px] p-4 xl:p-8 w-[100%] lg:w-[75%] m-auto text-center shadow-[0px_9px_11px_#00000024] mt-8 cursor-pointer"
          >
            <Image
              src="/assets/sekr.png"
              alt="seeker"
              width={150}
              height={150}
              className="m-auto 2xl:w-[150px] 2xl:h-[150px] xl:w-[40%] xl:h-[40%] lg:w-[30%] lg:h-[30%] w-[20%] h-[20%] "
            ></Image>
            <h5 className="text-[16px] xl:text-[22px] text-[#000000] mt-4">Job Seeker</h5>
          </div>
          <div className="bg-[#FFF] border-1 border-solid border-[#70707030] rounded-[25px] p-4 xl:p-8 w-[100%] lg:w-[75%] m-auto text-center shadow-[0px_9px_11px_#00000024] mt-8 cursor-pointer">
            <Image
              src="/assets/recrtr.png"
              alt="seeker"
              width={150}
              height={150}
              className="m-auto 2xl:w-[150px] 2xl-h-[150px] xl:w-[40%] xl:h-[40%] lg:w-[30%] lg:h-[30%] w-[20%] h-[20%] "
            ></Image>
            <h5 className="text-[16px] xl:text-[22px] text-[#000000] mt-4 ">Job Recruiter</h5>
          </div>
        </div>
      </div>
    </div>
  )
}
