"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import React, { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { SiApple } from "react-icons/si"
import { BsFillEyeSlashFill } from "react-icons/bs"
import { IoEyeSharp } from "react-icons/io5"

export default function page() {
  const router = useRouter();
  const [showPassword , setShowPassword] = useState();
  const [remember , setRemember] = useState();

  const togglePassword = () => {
    setShowPassword((value) => !value)
  }

  const toggleRemember = () => {
    setRemember((value) => !value)
  }

  const back = () => {
    router.back()
  }

  const regiter = () => {
    router.push("/register")
  }

  const dash = () => {
    router.push("/dash")
  }

 const forgotPassword = () => {
    router.push("/forgotPassword")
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
      <h3 className=" text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] mb-0 sm:mb-2">Welcome Back</h3>
      <p className=" text-[18px] sm:text-[20px] 2xl:text-[24px] font-[300] text-[#606060] mb-2"> Login to Continue!</p>
      <p className="border-[#00ADEF] border-3 border-solid w-[10%] "></p>
      <div className=" mt-6 sm:mt-11">
        <form action={dash}>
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
          <div className="mt-5 relative flex">
            <Image
              src="/assets/lock.png"
              alt="lock"
              width={16}
              height={21}
              className="absolute top-4 left-4 sm:top-6 sm:left-5 w-[12px] h-[17px] sm:w-[16px] sm:h-[21px] "
            ></Image>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className=" bg-[#FFF] text-[#8D8D8D] shadow-[0px_4px_6px_#00000024] w-[100%] py-3 sm:py-5 pl-10 sm:pl-14 border-[1px] border-solid border-[#D0D8E3] rounded-[10px] outline-none " required
            ></input>
            {showPassword ? (
              <IoEyeSharp
                onClick={togglePassword}
                className="absolute top-4 right-4 sm:top-6 sm:right-5 cursor-pointer w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] text-gray-400 "
              />
            ) : (
              <BsFillEyeSlashFill
                onClick={togglePassword}
                className="absolute top-4 right-4 sm:top-6 sm:right-5 cursor-pointer w-[20px] h-[20px] sm:w-[26px] sm:h-[26px] text-gray-400"
              />
            )}
          </div>
          <div className="flex items-center justify-between mt-5">
            <div className="text-[#373737] text-[16px] sm:text-[18px] flex items-center justify-center">
              <div
                className={`w-10 h-5 sm:h-6  rounded-full p-1 flex items-center mr-2 sm:mr-3 ${
                  remember ? "bg-gray-600" : "bg-[#00ADEF]"
                }`}
                onClick={toggleRemember}
              >
                <div
                  className={` w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all  ${
                    remember
                      ? "translate-x-0 bg-[#00ADEF]"
                      : "translate-x-4 bg-white"
                  }`}
                ></div>
              </div>
              <p>Remember Me</p>
            </div>
            <p onClick={forgotPassword} className="text-[#00ADEF] text-[16px] sm:text-[18px] underline cursor-pointer">
              Forgot Password?
            </p>
          </div>
          <div>
            <button type="submit" className="bg-[#21458F] w-[100%] text-center rounded-[10px] py-2.5 mt-11 cursor-pointer text-[18px] text-[#FFF] " >Sign In</button>
            {/* <input type="submit" placeholder="Sign In" className="bg-[#21458F] w-[100%] text-center rounded-[10px] py-2.5 my-11 cursor-pointer text-[18px] text-[#FFF] " /> */}
          </div>
        </form>
        
        
        
        <div className="flex items-center justify-center mt-10 2xl:mt-10 lg:mt-5 lg:mb-5 mb-10 ">
          <span className="border-[1px] border-solid border-[#66CCF3] w-[32%] "></span>
          <p className="text-[#21458F] text-xl font-bold mx-5 ">or</p>
          <span className="border-[1px] border-solid border-[#66CCF3] w-[32%] "></span>
        </div>
        <div onClick={regiter} className="bg-[#BEE8F8] w-[100%] text-center rounded-[10px] py-3 cursor-pointer flex items-center justify-center">
          <FcGoogle className="mr-2 w-[24px] h-[24px]" />
          <button className="text-[18px] text-[#323E51] cursor-pointer ">
            {" "}
            Sign-In with Google
          </button>
        </div>
        <div onClick={regiter} className="bg-[#000000] w-[100%] text-center rounded-[10px] py-3 my-5 cursor-pointer flex items-center justify-center">
          <SiApple className="text-[#FFF] mr-2 w-[24px] h-[24px]" />
          <button className="text-[18px] text-[#FFF] cursor-pointer ">
            {" "}
            Sign-In with Apple
          </button>
        </div>
        <div
          className="flex items-center justify-center cursor-pointer "
          onClick={regiter}
        >
          <p className="text-[#00ADEF] text-[16px] sm:text-[18px] font-light ">
            Don't have an account?
          </p>
          <p className="text-[#00ADEF] text-[16px] sm:text-[18px] font-medium underline">
            Sign Up Now
          </p>
        </div>
      </div>
    </div>
  )
}
