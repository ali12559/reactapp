"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { LuArrowLeft } from "react-icons/lu";
import { FaCheck } from "react-icons/fa";
import ResumePopup from "@/components/ResumePopup/page";
import { FaChevronRight } from "react-icons/fa";
import { TbXboxXFilled } from "react-icons/tb";

function Details() {
  const router = useRouter();
  const back = () => {
    router.back();
  };

  const savedJobs = () => {
    router.push("/dash/savedjobs");
  };

  const recruiterProfile = () => {
    router.push("/dash/recruiterProfile");
  }

  const resumePdf = () => {
    router.push("/dash/resumePdf")
  }

  const searchParams = useSearchParams();
  
  const from = searchParams.get('from');

  const status = searchParams.get('status') || "Job Open"; 


  

  return (
    <div>
      <div className="mx-5 sm:mx-10 my-0 lg:my-5 ">
        <div className="flex items-center my-3 lg:my-6 gap-2 ">
          <LuArrowLeft
            className="text-[#000] text-[26px] sm:text-[32px] lg:text-[36px] cursor-pointer "
            onClick={back}
          />
          <h3 className="text-[26px] sm:text-[32px] 2xl:text-[36px] text-[#232323] font-bold ">Job Details</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 ">
          <div>
            {
              from === "jobs" && (
                <div onClick={resumePdf} className="relative flex items-center gap-8 shadow-[0px_3px_6px_#00000012] rounded-[10px] border-1 border-[#D4DCE8] p-6 mb-5 cursor-pointer " >
                  <Image src="/assets/resumepdf.png" alt="pdf" width={80} height={97} ></Image>
                  <div>
                    <h5 className="text-[#000] text-[20px] sm:text-[22px] 2xl:text-[26px] " >Resume-2021.pdf</h5>
                    <p className="text-[#ACACAC] text-[20px] mt-1 ">Viewed</p>
                  </div>
                  <div className="absolute right-6 ">
                    <FaChevronRight className="text-[#00ADEF] text-[15px] sm:text-[25px] 2xl:text-[40px] " />
                  </div>
                </div>
              )
            }
            <div className="h-[45vh] 2xl:h-[60vh] overflow-y-auto [scrollbar-width:none]">
              <div className="flex items-center justify-between relative ">
                <h5 className="text-[#21458F] text-[20px] sm:text-[22px] 2xl:text-[26px] font-medium ">
                  Job Details
                </h5>
                <p className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] font-bold flex items-center gap-2 ">
                  Status:{" "}
                  <span className="text-[#ACACAC] text-[14px] sm:text-[16px] 2xl:text-[18px] font-normal flex items-center gap-2 ">
                    {status === "Closed" ? (
                      <TbXboxXFilled className="text-[#FF0000] text-[20px]" />
                    ) : (
                      <FaCheck className="bg-[#13BB61] text-[#FFF] text-[16px] sm:text-[18px] 2xl:text-[20px] rounded-full p-1" />
                    )}
                    {status}
                  </span>
                </p>
                <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[10px]"></p>
              </div>
              <div className="flex items-center my-5 gap-2 relative ">
                <div onClick={recruiterProfile} className="flex items-center gap-2 cursor-pointer ">
                  <div>
                    <Image
                      src="/assets/pic.png"
                      alt="pic"
                      width={76}
                      height={76}
                      className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] 2xl:w-[76px] 2xl:h-[76px]"
                    ></Image>
                  </div>
                  <div>
                    <h5 className="text-[#131313] text-[16px] sm:text-[18px] 2xl:text-[20px] font-bold ">
                      William Roy
                    </h5>
                    <p className="text-[#474747] text-[12px] sm:text-[14px] 2xl:text-[16px] ">
                      Lorem ipsum dolor sit amet
                    </p>
                  </div>
                </div>
                <div className="absolute right-0 text-right ">
                  <p className="text-[#21458F] text-[14px] sm:text-[16px] 2xl:text-[18px] font-medium " >
                    Job Posted <span className="text-[#ACACAC] text-[14px] sm:text-[16px] block " >2 days ago</span>
                  </p>
                </div>
                <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[10px]"></p>
              </div>
              <div className="flex flex-col relative my-5">
                <h5 className="text-[#000000] text-[18px] sm:text-[20px] 2xl:text-[22px] font-bold ">
                  Lorem ipsum dolor sit amet
                </h5>
                <p className="text-[#474747] text-[12px] sm:text-[14px] 2xl:text-[16px]">
                  Lorem ipsum dolor sit amet consectetur adipiscing elit odio,
                  mattis quam tortor taciti aenean luctus nullam enim, dui
                  praesent ad dapibus tempus natoque a. Rhoncus praesent massa
                  torquent malesuada maecenas arcu curae, porta pulvinar potenti
                  at mus sem, vel purus proin eleifend nisi dictum.<br></br><br></br> Egestas tortor
                  blandit vestibulum tempus dignissim cras placerat, ligula
                  ridiculus sollicitudin interdum quisque facilisis, suscipit
                  tempor justo tristique et mattis. Nisl imperdiet donec nascetur
                  feugiat massa vehicula elementum nullam purus morbi,
                </p>
                <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[10px]"></p>
              </div>
              <div className="flex items-center justify-between relative my-5">
                <h5 className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] ">Job Type</h5>
                <p className="text-[#ACACAC] text-[14px] sm:text-[16px] 2xl:text-[18px]">Full Time</p>
                <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[10px]"></p>
              </div>
              <div className="flex items-center justify-between relative my-5">
                <h5 className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] ">
                  Required Qualification
                </h5>
                <p className="text-[#ACACAC] text-[14px] sm:text-[16px] 2xl:text-[18px]">
                  Lorem ipsum dolor sit amet
                </p>
                <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[10px]"></p>
              </div>
              <div className="relative my-5">
                <h5 className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] font-medium ">
                  Skills Requirements
                </h5>
                <div>
                  <ul className="flex-col items-center ">
                    <li className="relative mt-3">
                      <p className="border border-[#00ADEF] bg-[#00ADEF] w-[12px] h-[12px] 2xl:w-[15px] 2xl:h-[15px] rounded-full text-[16px] absolute top-1 ">
                        {" "}
                      </p>
                      <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] pl-6 w-[100%] 2xl:w-[90%]">
                        Lorem ipsum dolor sit amet consectetur adipiscing elit
                        odio, mattis quam tortor taciti aenean luctus nullam enim,
                        dui praesent ad dapibus tempus natoque a. Rhoncus
                      </p>
                      <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[20px]"></p>
                    </li>
                    <li className="relative mt-10">
                      <p className="border border-[#00ADEF] bg-[#00ADEF] w-[12px] h-[12px] 2xl:w-[15px] 2xl:h-[15px] rounded-full text-[16px] absolute top-1 ">
                        {" "}
                      </p>
                      <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] pl-6 w-[100%] 2xl:w-[90%]">
                        Lorem ipsum dolor sit amet consectetur adipiscing elit
                        odio, mattis quam tortor taciti aenean luctus nullam enim,
                        dui praesent ad dapibus tempus natoque a. Rhoncus
                      </p>
                      <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[20px]"></p>
                    </li>
                    <li className="relative mt-10">
                      <p className="border border-[#00ADEF] bg-[#00ADEF] w-[12px] h-[12px] 2xl:w-[15px] 2xl:h-[15px] rounded-full text-[16px] absolute top-1 ">
                        {" "}
                      </p>
                      <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] pl-6 w-[100%] 2xl:w-[90%]">
                        Lorem ipsum dolor sit amet consectetur adipiscing elit
                        odio, mattis quam tortor taciti aenean luctus nullam enim,
                        dui praesent ad dapibus tempus natoque a. Rhoncus
                      </p>
                      <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[20px]"></p>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex items-center justify-between relative my-6">
                <h5 className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] ">Salary Range</h5>
                <p className="text-[#ACACAC] text-[14px] sm:text-[16px] 2xl:text-[18px]">$10 - $20</p>
                <p className="border border-[#21458F]/30 w-[100%] absolute -bottom-[10px]"></p>
              </div>
            </div>
          </div>
          <div>
             <div className="flex items-center justify-between relative mb-6">
                <h5 className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] ">Job Location</h5>
                <p className="text-[#ACACAC] text-[14px] sm:text-[16px] 2xl:text-[18px]">New York (View on Map)</p>
             </div>
             <div className="relative">
              <Image src="/assets/map.png" alt="Map" width={700} height={579} className="m-auto w-[500px] lg:w-[700px] lg:h-[450px] xl:w-[700px] xl:h-[450px] 2xl:w-[700px] 2xl:h-[580px] " ></Image>
              <Image src="/assets/locationPin.png" alt="Pin" width={44} height={67} className="w-[30px] h-[50] sm:w-[44px] sm:h-[67px] absolute right-0 left-0 m-auto top-[50%]"></Image>
             </div>
             <div className="flex items-center justify-center gap-5 mt-5 ">
              <button onClick={savedJobs} className="bg-[#FFF] rounded-[10px] py-2 sm:py-3 2xl:py-5 border-2 border-[#21458F] text-[#21458F] text-[18px] w-[50%] sm:w-[35%] lg:w-[50%] text-center cursor-pointer " >Save Job</button>
              {/* <button className="bg-[#21458F] text-[#FFF] rounded-[10px] py-5 w-[100%] text-center " >Apply Job</button> */}
              <div className="w-[50%] sm:w-[35%] lg:w-[50%] bg-[#21458F] text-[#FFF] rounded-[10px] text-center">
                <ResumePopup buttonText="Apply Jobs" buttonClass="border-none text-[18px] py-6 sm:py-7 2xl:py-9 w-[100%] " />
              </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function page() {
  return (
      <Suspense fallback={<div>Loading Messages...</div>}>
        <Details />
      </Suspense>
    )
}
