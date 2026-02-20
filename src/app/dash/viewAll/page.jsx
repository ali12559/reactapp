
"use client"

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import { LuArrowLeft } from "react-icons/lu";


export default function page() {
  const router = useRouter();
  const back = () => {
    router.push("/dash");
  }

  const jobdetail = () => {
    router.push("/dash/jobDetails");
  }

  const jobs = [
    {
      title: "Available Jobs",
      items: [
        {
          id: 1,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        
        },{
          id: 2,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        
        },{
          id: 3,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        
        },{
          id: 4,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        
        },{
          id: 5,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        
        },
      ]
    },
    
  ];


  return (
    <div>

      <div className='mx-5 xl:mx-10 h-[100vh] overflow-y-auto [scrollbar-width:none] '>
        {jobs?.map((item , index) => {
          return(
            <div key={item.title}>
              <div className='flex items-center my-6 gap-2 '>
                <LuArrowLeft className='text-[#000] text-[36px] cursor-pointer ' onClick={back}/>
                <h3 className='text-[35px] text-[#232323] font-bold '>{item.title}</h3>
              </div>
              <div className='grid grid-cols-1 2xl:grid-cols-3 xl:grid-cols-2 md:grid-cols-2 xl:gap-5 gap-3'>
                {item.items?.map((i) => {
                  return(
                    <div key={i.id} onClick={jobdetail} className="rounded-[10px] border border-[#D4DCE8] shadow-[0px_3px_6px_#00000012] bg-[#FFF] 2xl:p-7 xl:p-5 p-3">
                      <div className="flex items-center justify-start xl:gap-5 gap-3 relative ">
                        <div>
                          <Image
                            src={i.imagesrc}
                            alt="Image"
                            width={60}
                            height={60}
                          ></Image>
                        </div>
                        <div>
                          <h5 className="text-[#131313] text-[18px] font-bold ">{i.title}</h5>
                          <p className="text-[#474747] text-[16px] font-normal ">{i.subtitle}</p>
                        </div>
                        <span className="text-[#474747] font-normal text-[14px] absolute right-0 ">{i.days}</span>
                        <p className="border border-[#BAC4D4] w-[100%] absolute bottom-[-20px] " ></p>
                      </div>
                      <div className="my-5">
                        <h3 className="text-[#000000] text-[18px] font-medium mt-8 mb-5 ">{i.heading}</h3>
                        <p className="text-[#474747] text-[16px] font-normal ">{i.para}</p>
                      </div>
                    
                      <div className="flex items-center justify-between ">
                        <button className="bg-[#21458F] rounded-[10px] py-3 w-[30%] text-[#FFF] ">Apply</button>
                        <Image src="/assets/job.png" alt="Saved Job" width={40} height={40} ></Image>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            
          )
        })}
      </div>
    </div>
  )
}
