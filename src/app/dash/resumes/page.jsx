
"use client"


import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
import { LuArrowLeft } from 'react-icons/lu'

export default function page() {
    const router = useRouter();
    const back = () => {
        router.push("/dash")
    }
    const createResume = () => {
        router.push("/dash/createResume")
    }

    const resumepdf = [
        {
            id: 1,
            heading: "AI Resume-01.pdf",
            create: "Create 5 days ago",
        },{
            id: 2,
            heading: "AI Resume-01.pdf",
            create: "Create 5 days ago",
        },{
            id: 3,
            heading: "AI Resume-01.pdf",
            create: "Create 5 days ago",
        },{
            id: 4,
            heading: "AI Resume-01.pdf",
            create: "Create 5 days ago",
        },{
            id: 5,
            heading: "AI Resume-01.pdf",
            create: "Create 5 days ago",
        },{
            id: 6,
            heading: "AI Resume-01.pdf",
            create: "Create 5 days ago",
        },
    ]

  return (
    <div>
      <div className='mx-4 sm:mx-10 my-5'>
        <div className="flex items-center justify-between my-6  ">
            <div className='flex items-center gap-2'>
                <LuArrowLeft
                    className="text-[#000] text-[24px] sm:text-[30px] md:text-[36px] cursor-pointer "
                    onClick={back}
                />
                <h3 className="text-[22px] sm:text-[30px] md:text-[35px] text-[#232323] font-bold ">Resumes</h3>
            </div>
            <div onClick={createResume} className='bg-[#21458F] py-2 sm:py-3 2xl:py-5 text-center rounded-[10px] cursor-pointer w-[35%] sm:w-[25%] lg:w-[17%] '>
                <button className='text-[#FFF] font-medium cursor-pointer text-[12px] sm:text-[14px] md:text-[16px]'>Create AI Resume</button>
            </div>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 2xl:gap-8 '>
            {resumepdf?.map((item , index) => {
                return(
                    <div key={item.id} className='shadow-[0px_3px_6px_#00000012] border border-[#D4DCE8] rounded-[10px] py-8 2xl:py-10 text-center ' >
                        <Image src="/assets/resumepdf.png" alt='pdf' width={80} height={97} className=' w-[50px] h-[67px] sm:w-[80px] sm:h-[97px] m-auto' ></Image>
                        <h5 className='text-[#000] text-[14px] sm:text-[16px] md:text-[18px] 2xl:text-[20px] font-medium py-1 md:py-2 ' >{item.heading} </h5>
                        <p className='text-[#ACACAC] text-[12px] sm:text-[14px] md:text-[16px] '>{item.create}</p>
                    </div>
                )
            })}
        </div>
      </div>
    </div>
  )
}
