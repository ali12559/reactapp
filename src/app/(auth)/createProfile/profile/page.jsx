"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { MdOutlineMyLocation } from "react-icons/md";
import { IoIosCheckmarkCircle } from "react-icons/io";
import countriesData from 'country-codes-list/dist/countriesData';



export default function page() {
    const [countryUp , setCountryUp] = useState(false);
    const [cityUp , setCityUp] = useState(false);
    const [stateUp , setStateUp] = useState(false);
    const [numberUp , setNumberUp] = useState(false);
    const router = useRouter();


    const back = () => {
        router.push("/register")
    }
    const experience = () => {
        router.push("/createProfile/experience")
    }
    

  return (
    <div className='flex w-[100%] '>

        <div className='w-[100%] relative'>
            <div className='relative flex items-center justify-between mt-5 2xl:mt-2'>
                <div>
                    <Image onClick={back} src="/assets/leftarrow.png" alt='arrow' width={30} height={30} className='absolute top-1 w-[22px] h-[22px] sm:w-[30px] sm:h-[30px] left-0 xl:left-10 cursor-pointer'></Image>
                </div>
                <p className='text-[#21458F] text-[22px] font-medium'>1/6</p>
            </div>
            <div className='mt-5 sm:mt-10 2xl:mt-18 ml-0 xl:ml-10 2xl:ml-25'>
                <h3 className='text-[30px] sm:text-[36px] 2xl:text-[45px] font-bold text-[#00ADEF] mb-2'>Create Profile</h3>
                <p className='text-[18px] sm:text-[20px] 2xl:text-[24px] font-[300] text-[#606060] mb-2'>Set Your Profile</p>
                <p className='border-[#00ADEF] border-3 border-solid w-[10%] '></p>
            </div>
      
                
            <div className=''>
                <form action={experience}>
                    <div className='xl:mx-10 2xl:mx-20 lg:h-[62vh] xl:h-[62vh] 2xl:h-[70vh] overflow-auto [scrollbar-width:none] '>
                        <div>
                            <Image src="/assets/profile.png" alt='Profile Image' width={193} height={193} className='my-8 m-auto w-[100px] h-[100px] sm:w-[150px] sm:h-[150px] 2xl:w-[193px] 2xl:h-[193px] ' ></Image>
                        </div>
                        <div className='flex flex-row items-center justify-center gap-5 mb-5'>
                            <input type="text" placeholder='Full Name' className='w-[50%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' required />
                            <input type="text" placeholder='Last Name' className='w-[50%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' required />
                        </div>
                        <div className=' relative flex flex-row items-center justify-center gap-5'>
                            <select onClick={()=> setCountryUp(!countryUp)} name="country" id="country" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none appearance-none' required>
                                <option value="" >country</option>
                                <option value="" >pakistan</option>
                                <option value="">USA</option>
                                <option value="">UAE</option>
                            </select>
                            {countryUp?(
                                <FaChevronUp className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                            ): (
                                <FaChevronDown className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                            )}
                        </div>
                        <div className='relative flex flex-row items-center justify-center gap-5 mt-5'>
                            <input type="location" placeholder='Location' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' required />
                            <MdOutlineMyLocation className=' absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                        </div>
                        <div className='flex flex-row items-center justify-center gap-5 mt-5'>
                            <div className='relative flex flex-row items-center justify-center gap-5 mb-5 w-[50%]'>
                                <select onClick={() => setCityUp(!cityUp)} name="City" id="City" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none appearance-none' required >
                                    <option value="" >City</option>
                                    <option value="">Karachi</option>
                                    <option value="">lahore</option>
                                    <option value="">Multan</option>
                                </select>
                                {cityUp?(
                                    <FaChevronUp className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                                ): (
                                    <FaChevronDown className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                                )}
                                
                            </div>
                            <div className='relative flex flex-row items-center justify-center gap-5 mb-5 w-[50%]'>
                                <select onClick={() => setStateUp(!stateUp)} name="State" id="State" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none appearance-none' required >
                                    <option value="" >State</option>
                                    <option value="">Karachi</option>
                                    <option value="">lahore</option>
                                    <option value="">Multan</option>
                                </select> 
                                {stateUp?(
                                    <FaChevronUp className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                                ): (
                                    <FaChevronDown className='pointer-events-none absolute right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                                )}
                            </div>
                        </div>
                        <div className='relative flex items-center justify-between'>                        
                            <input type="email" placeholder='john.smith@domain.com' className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' required />
                            <div className='absolute right-5 flex items-center justify-center gap-1'>
                                <IoIosCheckmarkCircle className='text-green-400' />
                                <p>verified</p>
                            </div>
                        </div>
                        <div className='flex flex-row items-center justify-center gap-5 mt-5'>
                            <div className='relative flex flex-row items-center justify-center gap-5 w-[50%] sm:w-[30%] 2xl:w-[20%]'>
                                <select onClick={()=> setNumberUp(!numberUp)} name="ph" id="ph" className='w-[100%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none appearance-none' required >
                    
                                    {countriesData.map((country) => (
                                        <option value={country.flag} >{country.flag} +{country.countryCallingCode}</option>
                                    ))}
                                    
                                </select> 
                                {numberUp?(
                                    <FaChevronUp className='pointer-events-none absolute right-3 sm:right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                                ): (
                                    <FaChevronDown className='pointer-events-none absolute right-3 sm:right-5 text-[#00ADEF] w-4 h-4 sm:w-5 sm:h-5 ' />
                                )}
                            </div>
                            <input type="number" placeholder='Phone Number' className='w-[80%] text-[#8D8D8D] text-[16px] font-light py-3 sm:py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none' required />
                        </div>
                        <div className='mt-5'>
                            <textarea name="" id="" placeholder='About' className='w-[100%] xl:h-[150px] 2xl:h-[200px] resize-none text-[#8D8D8D] text-[16px] font-light py-5 pl-5 shadow-[0px_4px_6px_#00000024] border border-[#D0D8E3] rounded-[10px] outline-none'></textarea>
                        </div>
                    </div>
                    
                    
                    <div className='mt-5 xl:mx-10 2xl:mx-20 '>
                        <button className='items-center text-[#FFF] text-[18px] py-3 lg:py-3 bg-[#21458F] rounded-[10px] w-[100%] cursor-pointer' >Continue</button>
                    </div>
                </form>
            </div>
           

            
        </div>
    </div>  
  )
}
