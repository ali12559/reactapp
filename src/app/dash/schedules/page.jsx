
"use client"

import { useRouter } from "next/navigation";
import React from "react";

export default function page() {

  const router = useRouter();

  const message = () => {
    router.push("/dash/messages/")
  }

  const handleClickFromSchedules = () => {
    router.push("/dash/messages?from=schedules");
  }

  const schedule = [
    {
      id: 1,
      title: "Lorem ipsum dolor",
      date: "Jan, 05 2025",
      time: "03:09 PM",
      link: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam",
    },{
      id: 2,
      title: "Lorem ipsum dolor",
      date: "Jan, 05 2025",
      time: "03:09 PM",
      link: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam",
    },{
      id: 3,
      title: "Lorem ipsum dolor",
      date: "Jan, 05 2025",
      time: "03:09 PM",
      link: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam",
    },{
      id: 4 ,
      title: "Lorem ipsum dolor",
      date: "Jan, 05 2025",
      time: "03:09 PM",
      link: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam",
    },
  ];




  return (
    <div>
      <div className="mx-5 sm:mx-10 sm:mt-5 mt-0 ">
        <div>
          <h3 className="text-[#232323] text-[26px] sm:text-[35px] font-bold ">
            Interview Schedules
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 mt-5 gap-5 w-[100%] xl:w-[80%] h-[70vh] overflow-y-auto [scrollbar-width:none]  ">
          {schedule.map((item, index) => {
            return (
              <div key={item.id} onClick={handleClickFromSchedules} >
                <div className="shadow-[0px_3px_6px_#00000012] border border-[#D4DCE8] rounded-[10px] px-3 sm:px-5 w-[100%]">
                  <div className="flex items-center justify-between relative mt-5 my-5 sm:my-10 ">
                    <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Job Title: </h5>
                    <p className="text-[#474747] text-[16px] sm:text-[18px] ">{item.title}</p>
                    <p className="absolute border border-[#21458F]/30 -bottom-[10px] -sm:bottom-[5px] w-[100%] "></p>
                  </div>
                  <div className="flex items-center justify-between relative my-5 sm:my-10 ">
                    <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Date: </h5>
                    <p className="text-[#474747] text-[16px] sm:text-[18px] ">{item.date}</p>
                    <p className="absolute border border-[#21458F]/30 -bottom-[10px] -sm:bottom-[5px] w-[100%] "></p>
                  </div>
                  <div className="flex items-center justify-between relative my-5 sm:my-10 ">
                    <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Time: </h5>
                    <p className="text-[#474747] text-[16px] sm:text-[18px] ">{item.time}</p>
                    <p className="absolute border border-[#21458F]/30 -bottom-[10px] -sm:bottom-[5px] w-[100%] "></p>
                  </div>
                  <div className="relative mb-5 my-5 sm:my-10 ">
                    <h5 className="text-[#21458F] text-[18px] sm:text-[20px] " >Interview Link: </h5>
                    <p className="text-[#474747] text-[16px] sm:text-[18px] underline mt-2 ">
                      {item.link}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
