
"use client"

import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'


export default function page() {

    const router = useRouter();

    const login = () => {
        router.push("/login");
    }

  return (
    <div className='flex p-8 border-4 border-[#FFF] w-[100%]'>
      <div className='w-[50%] relative'>
        <div className='absolute mt-11 ml-14'>
            <Image src="/assets/brandlogo.png" alt='logo' width={319} height={20} className='mb-8' ></Image>
            <Image src="/assets/logo.png" alt='logo' width={78} height={78} ></Image>
        </div>
        <Image src="/assets/bigimg.png" alt='image' width={930} height={50} className='w-[100%]'></Image>
      </div>
      <div className='w-[50%] pt-40 pl-32'>
        <h3 className='text-5xl font-bold text-[#00ADEF] mb-2'>Select Type</h3>
        <p className='text-2xl font-[300] text-[#606060] mb-2'>Select Type & Continue</p>
        <p className='border-[#00ADEF] border-3 border-solid w-[10%] '></p>
        <div className='flex flex-col'>
            <div onClick={login} className='bg-[#FFF] border-1 border-solid border-[#70707030] rounded-[25px] p-8 w-[50%] m-auto text-center shadow-[0px_9px_11px_#00000024] mt-8'>
                <Image src="/assets/sekr.png" alt='seeker' width={150} height={150} className='m-auto' ></Image>
                <h5 className='text-2xl text-[#000000] mt-4 '>Job Seeker</h5>
            </div>
            <div className='bg-[#FFF] border-1 border-solid border-[#70707030] rounded-[25px] p-8 w-[50%] m-auto text-center shadow-[0px_9px_11px_#00000024] mt-8'>
                <Image src="/assets/recrtr.png" alt='seeker' width={150} height={150} className='m-auto' ></Image>
                <h5 className='text-2xl text-[#000000] mt-4 '>Job Recruiter</h5>
            </div>
        </div>
      </div>
    </div>
  )
}
