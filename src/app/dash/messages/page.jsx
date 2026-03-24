
"use client";

import { Suspense } from 'react';
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import React from 'react'
import { LuArrowLeft } from 'react-icons/lu'

function MessagesContent() {
    const router = useRouter()
    const searchParams = useSearchParams();
    const from = searchParams.get("from");
    
    // ... all your existing logic and return (...)
        
    const back = () => {
        router.back()
    }



    const msgnotification = [
        {
            id: 1,
            image: "/assets/msgpic1.png",
            heading: "David Abraham",
            msg: "Thanks a lot Brate!",
            number: "1",
        },{
            id: 2,
            image: "/assets/msgpic2.png",
            heading: "Monalisa",
            msg: "Nullam quis ante.",
            number: "7",
        },{
            id: 3,
            image: "/assets/msgpic3.png",
            heading: "David Abraham",
            msg: "Thanks a lot Brate!",
            number: "9",
        },{
            id: 4,
            image: "/assets/msgpic4.png",
            heading: "Monalisa",
            msg: "Nullam quis ante.",
            number: "6",
        },{
            id: 5,
            image: "/assets/msgpic5.png",
            heading: "David Abraham",
            msg: "Thanks a lot Brate!",
            number: "5",
        },{
            id: 6,
            image: "/assets/msgpic6.png",
            heading: "Monalisa",
            msg: "Nullam quis ante.",
            number: "5",
        },{
            id: 7,
            image: "/assets/msgpic1.png",
            heading: "David Abraham",
            msg: "Thanks a lot Brate!",
            number: "1",
        },{
            id: 8,
            image: "/assets/msgpic2.png",
            heading: "Monalisa",
            msg: "Nullam quis ante.",
            number: "7",
        },{
            id: 9,
            image: "/assets/msgpic3.png",
            heading: "David Abraham",
            msg: "Thanks a lot Brate!",
            number: "9",
        },{
            id: 10,
            image: "/assets/msgpic4.png",
            heading: "Monalisa",
            msg: "Nullam quis ante.",
            number: "6",
        },{
            id: 11,
            image: "/assets/msgpic5.png",
            heading: "David Abraham",
            msg: "Thanks a lot Brate!",
            number: "5",
        },{
            id: 12,
            image: "/assets/msgpic6.png",
            heading: "Monalisa",
            msg: "Nullam quis ante.",
            number: "5",
        },
    ]



  return (
    <div>
      <div className='mx-2 md:mx-10 my-5'>
        <div className='flex items-center gap-2 my-4 lg:my-6 ' >
            <LuArrowLeft className="text-[#000] text-[36px] cursor-pointer "
              onClick={back} />
            <h3 className='text-[#232323] text-[30px] lg:text-[35px] font-bold' >Messages</h3>
        </div>
        <div className='grid grid-cols-3 2xl:grid-cols-4 gap-3 lg:gap-5'>
            <div className='shadow-[0px_1px_7px_#00000029] border border-[#C8C8C8] rounded-[20px] h-[70vh] lg:h-[65vh] 2xl:h-[85vh] overflow-y-scroll [scrollbar-width:none] p-2 lg:p-3 2xl:p-5 ' >
                <div className='p-2 relative flex items-center gap-1 lg:gap-4 shadow-[0px_3px_6px_#00000012] rounded-[15px] bg-linear-[116deg,#00ADEF_0%,#21458F_100%] ' >
                    <div>
                        <Image src="/assets/msgpic.png" alt='Profile' width={52} height={52} className=' w-[30px] h-[30px] md:w-[40px] md:h-[40px] lg:w-[52px] lg:h-[52px] ' ></Image>
                    </div>
                    <div>
                        <h5 className='text-[#FFFFFF] text-[12px] lg:text-[14px]' >Brandon Rogers</h5>
                        <p className='text-[#FFFFFF]/50 text-[12px] lg:text-[14px]' >That's exactly how I felt</p>
                    </div>
                    <div className='absolute right-2 top-2 md:top-4'>
                        <p className='text-[#B5EBFF] text-[10px] lg:text-[12px] font-normal' >Just Now</p>
                    </div>
                </div>
                {msgnotification?.map((item , index) => {
                    return(
                        <div key={item.id} className='p-2 relative flex items-center gap-1 lg:gap-4 border border-[#D4DCE8] shadow-[0px_3px_6px_#00000012] rounded-[15px] my-2 lg:my-4 ' >
                            <div>
                                <Image src={item.image} alt='Profile' width={52} height={52} className=' w-[30px] h-[30px] md:w-[40px] md:h-[40px] lg:w-[52px] lg:h-[52px] ' ></Image>
                            </div>
                            <div>
                                <h5 className='text-[#030303] text-[12px] lg:text-[14px]' >{item.heading}</h5>
                                <p className='text-[#030303]/50 text-[12px] lg:text-[14px]' >{item.msg}</p>
                            </div>
                            <div className='absolute right-2'>
                                <p className='bg-[#07FF22] py-1 px-2 text-[#21458F] text-[10px] font-normal rounded-full ' >{item.number}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className='col-span-2 2xl:col-span-3'>
                <div className='bg-[#FFF] shadow-[0px_1px_7px_#00000029] border border-[#C8C8C8] rounded-[20px] px-3 py-3 md:px-5 md:py-5 2xl:px-9 2xl:py-7 relative  h-[70vh] lg:h-[65vh] 2xl:h-[85vh] '>
                    <div className='flex items-center gap-3 relative'>
                        <Image src="/assets/piconline.png" alt='Pic' width={60} height={60} className='w-[50px] h-[50px] lg:w-[60px] lg:h-[60px] ' ></Image>
                        <p>Brandon Rogers <span className='block' >Online</span> </p>
                        <Image src="/assets/dots.png" alt='dots' width={6} height={24} className='absolute right-0' ></Image>
                    </div>
                    <p className='absolute border border-[#989898] top-[80px] md:top-[95px] 2xl:top-[110px] w-[100%] left-0 ' ></p>
                    <div>
                        {from === "schedules" && (
                            <div className='mt-10 2xl:mt-20 h-[48vh] lg:h-[40vh] 2xl:h-[55vh] overflow-y-auto [scrollbar-width:none] ' >      
                                <div className='relative w-[60%] lg:w-[40%] bg-[#FFF] shadow-[0px_3px_6px_#00000012] border border-[#D4DCE8] rounded-[10px] mb-2 py-3 2xl:py-4 px-3 ' >
                                    <h5 className='text-[#21458F] text-[20px] font-medium mb-1 ' >Job Details</h5>
                                    <p className='text-[#474747] font-normal text-[14px] ' >Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda sequi cumque odio enim,</p>
                                    <span className='absolute text-[#474747] text-[14px] right-4 top-4 ' >Dec 20</span>
                                </div>
                                <div className='w-[50%] lg:w-[45%] 2xl:w-[25%] '>
                                    <p className='text-[#FFFFFF] text-[12px] md:text-[14px] bg-[#21458F] shadow-[0px_3px_6px_#00000014] border border-[#DDE2E8] rounded-r-[15px] rounded-tl-[15px] py-3 2xl:py-5 px-3 '>Hello! How are you  </p>
                                    <span className='block text-[#B2B2B2] text-[12px] mt-1 '>15:20</span>
                                </div>
                                
                                <div className='relative '>
                                    <div className='w-[80%] lg:w-[70%] 2xl:w-[45%] absolute right-0  '>
                                        <p className='text-[#FFFFFF] text-[12px] md:text-[14px] bg-[#00ADEF] shadow-[0px_3px_6px_#00000014] border border-[#DDE2E8] rounded-l-[15px] rounded-tr-[15px] py-3 2xl:py-5 px-3 '>Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui </p>
                                        <span className='block text-[#B2B2B2] text-[12px] mt-1 text-right '>15:20</span>
                                    </div>
                                    <div className="shadow-[0px_3px_6px_#00000012] border border-[#D4DCE8] rounded-[10px] px-3 sm:px-5 absolute w-[75%] lg:w-[60%] 2xl:w-[50%] top-[110px] md:top-[125px] lg:top-[100px] right-0  ">
                                        <div className="flex items-center justify-between relative mt-5 my-5 sm:my-10 ">
                                            <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Job Title: </h5>
                                            <p className="text-[#474747] text-[16px] sm:text-[18px] ">Lorem ipsum dolor </p>
                                            <p className="absolute border border-[#21458F]/30 -bottom-[10px] -sm:bottom-[5px] w-[100%] "></p>
                                        </div>
                                        <div className="flex items-center justify-between relative my-5 sm:my-10 ">
                                            <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Date: </h5>
                                            <p className="text-[#474747] text-[16px] sm:text-[18px] ">Jan, 05 2025</p>
                                            <p className="absolute border border-[#21458F]/30 -bottom-[10px] -sm:bottom-[5px] w-[100%] "></p>
                                        </div>
                                        <div className="flex items-center justify-between relative  my-5 sm:my-10 ">
                                            <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Time: </h5>
                                            <p className="text-[#474747] text-[16px] sm:text-[18px] ">03:09 PM</p>
                                            <p className="absolute border border-[#21458F]/30 -bottom-[10px] -sm:bottom-[5px] w-[100%] "></p>
                                        </div>
                                        <div className="relative mb-5 my-5 sm:my-10 ">
                                            <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Interview Link: </h5>
                                            <p className="text-[#474747] text-[16px] sm:text-[18px] underline mt-2 ">Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {from === "messages" && (  
                            <div className=' mt-10 2xl:mt-20 h-[48vh] lg:h-[40vh] 2xl:h-[60vh] overflow-y-auto [scrollbar-width:none] ' >      
                                <div className='w-[50%] lg:w-[45%] 2xl:w-[25%] '>
                                    <p className='text-[#FFFFFF] text-[12px] md:text-[14px] bg-[#21458F] shadow-[0px_3px_6px_#00000014] border border-[#DDE2E8] rounded-r-[15px] rounded-tl-[15px] py-3 2xl:py-5 px-3 '>Hello! How are you  </p>
                                    <span className='block text-[#B2B2B2] text-[12px] mt-1 '>15:20</span>
                                </div>
                                <div className='w-[80%] lg:w-[70%] 2xl:w-[55%]'>
                                    <p className='text-[#FFFFFF] text-[12px] md:text-[14px] bg-[#21458F] shadow-[0px_3px_6px_#00000014] border border-[#DDE2E8] rounded-r-[15px] rounded-tl-[15px] py-3 2xl:py-5 px-3 '>Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecenas arcu curae, porta pulvinar potenti at mus sem, vel purus proin eleifend nisi dictum. </p>
                                    <span className='block text-[#B2B2B2] text-[12px] mt-1 '>15:20</span>
                                </div>
                                <div className='relative '>
                                    <div className='w-[80%] lg:w-[70%] 2xl:w-[45%] absolute right-0 '>
                                        <p className='text-[#FFFFFF] text-[12px] md:text-[14px] bg-[#00ADEF] shadow-[0px_3px_6px_#00000014] border border-[#DDE2E8] rounded-l-[15px] rounded-tr-[15px] py-3 2xl:py-5 px-3 '>Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecenas arcu curae, porta</p>
                                        <span className='block text-[#B2B2B2] text-[12px] mt-1 text-right '>15:20</span>
                                    </div>
                                    <div className='w-[70%] lg:w-[55%] 2xl:w-[35%] absolute top-[140px] md:top-[175px] lg:top-[150px] right-0 '>
                                        <p className='text-[#FFFFFF] text-[12px] md:text-[14px] bg-[#00ADEF] shadow-[0px_3px_6px_#00000014] border border-[#DDE2E8] rounded-l-[15px] rounded-tr-[15px] py-3 2xl:py-5 px-3 '>Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent</p>
                                        <span className='block text-[#B2B2B2] text-[12px] mt-1 text-right'>15:20</span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className='flex items-center absolute w-[95%] left-0 right-0 m-auto bottom-5  '>
                            <input type='text' placeholder='Type here...' className='text-[#21458F] text-[16px] w-[100%] outline-0 shadow-[inset_0px_3px_6px_#34343429,0px_6px_12px_#3434341A] border border-[#D1D1D1] rounded-[28px] p-3 lg:p-5 ' ></input>
                            <div className='absolute right-5 flex items-center gap-2'>
                                <Image src="/assets/attachment.png" alt='Attachment' width={23} height={26} ></Image>
                                <Image src="/assets/send.png" alt='send' width={27} height={27} className='bg-[#21458F] rounded-[28px] border border-[#FFF] p-1 w-[50%]' ></Image>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default function page() {
return (
    <Suspense fallback={<div>Loading Messages...</div>}>
      <MessagesContent />
    </Suspense>
  )

    
}
