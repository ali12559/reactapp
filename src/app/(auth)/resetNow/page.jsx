
"use client"

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react';
import { BsFillEyeSlashFill } from 'react-icons/bs';
import { IoEyeSharp } from 'react-icons/io5';

export default function page() {
  const [showPassword , setShowPassword] = useState();
  const [showConfirmPassword , setShowConfirmPassword] = useState();
  
  const [password , setPassword] = useState()
  const [confirmPassword , setConfirmPassword] = useState();

    const router = useRouter();
    const back = () => {
        router.push("/otp");
    }
    const login = () => {
        router.push("/login");
    }

    const isMatch = password === confirmPassword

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
      <h3 className=" text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] mb-0 sm:mb-2">Reset Password</h3>
      <p className=" text-[18px] sm:text-[20px] 2xl:text-[24px] font-[300] text-[#606060] mb-2">Enter Your Password</p>
      <p className="border-[#00ADEF] border-3 border-solid w-[10%] "></p>
      <div className=" mt-6 sm:mt-11">
        <form action={login}>
            <div className='mt-5 relative flex'>
                <Image src="/assets/lock.png" alt='lock' width={16} height={21} className="absolute top-4 left-4 sm:top-6 sm:left-5 w-[14px] h-[19px] sm:w-[16px] sm:h-[21px] " ></Image>
                <input type={showPassword ? "text" : "password" } placeholder='Password' onChange={(e) => setPassword(e.target.value)} className=' bg-[#FFF] text-[#8D8D8D] shadow-[0px_4px_6px_#00000024] w-[100%] py-3 sm:py-5 pl-10 sm:pl-14 border-[1px] border-solid border-[#D0D8E3] rounded-[10px] outline-none ' required />
                {showPassword ? (<IoEyeSharp onClick={()=> setShowPassword(!showPassword)} className='absolute top-4 right-4 sm:top-6 cursor-pointer w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] text-gray-400' />) : 
                (<BsFillEyeSlashFill onClick={()=> setShowPassword(!showPassword)} className='absolute top-4 right-4 sm:top-6 cursor-pointer w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] text-gray-400'/>)
                }
            </div>
            <div className='mt-5 relative flex'>
                <Image src="/assets/lock.png" alt='lock' width={16} height={21} className="absolute top-4 left-4 sm:top-6 sm:left-5 w-[14px] h-[19px] sm:w-[16px] sm:h-[21px] " ></Image>
                <input type={showConfirmPassword ? "text" : "password" } placeholder='Confirm Password' onChange={(e) => setConfirmPassword(e.target.value)} className=' bg-[#FFF] text-[#8D8D8D] shadow-[0px_4px_6px_#00000024] w-[100%] py-3 sm:py-5 pl-10 sm:pl-14 border-[1px] border-solid border-[#D0D8E3] rounded-[10px] outline-none ' required />
                {showConfirmPassword ? (<IoEyeSharp onClick={() => setShowConfirmPassword(!showConfirmPassword)} className='absolute top-4 right-4 sm:top-6 cursor-pointer w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] text-gray-400' />) : 
                (<BsFillEyeSlashFill onClick={() => setShowConfirmPassword(!showConfirmPassword)} className='absolute top-4 right-4 sm:top-6 cursor-pointer w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] text-gray-400'/>)
                }
            </div>
            {!isMatch && <div className='text-red-500'>Password do not Match</div> }
            
            <div>
                <button type="submit" disabled={!isMatch} className="bg-[#21458F] w-[100%] text-center rounded-[10px] py-2.5 my-5 cursor-pointer text-[18px] text-[#FFF] " >Reset Now</button>
            </div>
        </form>
      </div>
    </div>
  )
}
