"use client"

import Image from 'next/image'
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { FaCheck } from "react-icons/fa";
import { BsFillEyeSlashFill } from "react-icons/bs";
import { IoEyeSharp } from "react-icons/io5";




export default function page() {

    const router = useRouter();
    const [showPassword , setShowPassword] = useState();
    const [showConfirmPassword , setShowConfirmPassword] = useState();
    const [password , setPassword] = useState();
    const [confirmPassword , setConfirmPassword] = useState();



    const back = () => {
        router.push("/login");
    }

    const profile = () => {
        router.push("/createProfile/profile");
    }

    const isMatch = password === confirmPassword

    


  return (
    <div className='flex items-center justify-center border-4 border-[#FFF] w-[100%] '>
        <div className='w-[100%] sm:w-[90%] xl:w-[100%] 2xl:pt-30 xl:pt-20 py-10 2xl:px-35 xl:px-10 relative'>
        <Image
        onClick={back}
        src="/assets/leftarrow.png"
        alt="arrow"
        width={30}
        height={30}
        className="relative w-[22px] h-[22px] sm:w-[30px] sm:h-[30px] -top-2 left-0 2xl:-top-10 2xl:-left-20 xl:top-10 xl:-left-12 lg:top-10 lg:-left-12 sm:top-10 sm:-left-12  cursor-pointer"
      ></Image>           
      <h3 className='text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] mb-0 sm:mb-2'>Create Account</h3>
            <p className='text-[18px] sm:text-[20px] 2xl:text-[24px] font-[300] text-[#606060] mb-2'>Register your account</p>
            <p className='border-[#00ADEF] border-3 border-solid w-[10%] '></p>
            <div className='mt-11'>
                <form action={profile}>
                    <div className='relative'>
                        <Image src="/assets/mail.png" alt='mail' width={24} height={18} className="absolute top-5 left-4 sm:top-6 sm:left-5 w-[18px] h-[12px] sm:w-[24px] sm:h-[18px] " ></Image>
                        <input type='email' placeholder='Email Address' className='bg-[#FFF] text-[#8D8D8D] shadow-[0px_4px_6px_#00000024] w-[100%] py-3 sm:py-5 pl-10 sm:pl-14 border-[1px] border-solid border-[#D0D8E3] rounded-[10px] outline-none ' required />
                    </div>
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
                    <div className='mt-10 flex items-center justify-start'>
                        <input type="checkbox" className={` border-[#21458F] border-2 rounded-[5px] mr-2 w-4 h-4 sm:w-5 sm:h-5 bg-[#21458F]`} required />
                        <p className='text-[#21458F] text-[12px] sm:text-[16px] xl:text-[18px] font-light '>Accept all 
                            <span className='font-bold underline'> Terms and Conditions</span> & 
                            <span className='font-bold underline'> Privacy Policy</span>
                        </p>
                    </div>
                    <div>
                        <button type="submit" disabled={!isMatch} className="bg-[#21458F] w-[100%] text-center rounded-[10px] py-2.5 my-5 cursor-pointer text-[18px] text-[#FFF] " >Sign In</button>
                    </div>
                </form>
                
                <div className='flex items-center justify-center cursor-pointer' onClick={back}>
                    <p className='text-[#00ADEF] text-[18px] font-light '>Do have an account?</p>
                    <p className='text-[#00ADEF] text-[18px] font-medium underline'>Sign In Now</p>
                </div>
            </div>
        </div>
    </div>
  )
}
