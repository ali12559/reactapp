
"use client"


import ResumeSuccessfull from '@/components/ResumeSuccessfull/page'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { LuArrowLeft } from 'react-icons/lu'

export default function page() {
    const router = useRouter();
    const back = () => {
        router.back();
    }

    const [click , setClick] = useState(1);
   

    const resumepdf = [
        {
            id: 1,
            heading: "AI Resume-2025.pdf",
            create: "Updated Today",
        },{
            id: 2,
            heading: "AI Resume-2025.pdf",
            create: "Updated Today",
        },{
            id: 3,
            heading: "AI Resume-2025.pdf",
            create: "Updated Today",
        },{
            id: 4,
            heading: "AI Resume-2025.pdf",
            create: "Updated Today",
        },{
            id: 5,
            heading: "AI Resume-2025.pdf",
            create: "Updated Today",
        },{
            id: 6,
            heading: "AI Resume-2025.pdf",
            create: "Updated Today",
        },
    ]

  return (
    <div>
      <div className='mx-10 my-5'>
        <div className="flex items-center justify-between my-6  ">
            <div className='flex items-center gap-2'>
                <LuArrowLeft
                    className="text-[#000] text-[36px] cursor-pointer "
                    onClick={back}
                />
                <h3 className="text-[35px] text-[#232323] font-bold ">Select Resume</h3>
            </div>
            <div className=''>
                <ResumeSuccessfull buttonText="Upload Resume" headingText="Applied Successfully" paraText="Your Request has been submitted!" />
            </div>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 2xl:gap-8 '>
            {resumepdf?.map((item , index) => {
                return(
                    <div key={item.id} className='shadow-[0px_3px_6px_#00000012] border border-[#D4DCE8] rounded-[10px] py-8 2xl:py-10 text-center relative' onClick={()=> setClick(item)} >
                        <Image src="/assets/resumepdf.png" alt='pdf' width={80} height={97} className=' w-[50px] h-[67px] sm:w-[80px] sm:h-[97px] m-auto' ></Image>
                        <h5 className=' text-[#000] text-[14px] sm:text-[16px] md:text-[18px] 2xl:text-[20px] font-medium py-1 md:py-2 ' > {item.heading} </h5>
                        <p className=' text-[#ACACAC] text-[12px] sm:text-[14px] md:text-[16px] '>{item.create}</p>
                        <span className= {`absolute border border-[#00ADEF] w-[28px] h-[28px] rounded-full right-4 top-4 ${click.id === item.id ? "bg-[#00ADEF]":"bg-[#FFF]"} `} ></span>
                    </div>
                )
            })}
        </div>
      </div>
    </div>
  )
}
