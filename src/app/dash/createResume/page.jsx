"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { LuArrowLeft } from "react-icons/lu";

export default function page() {
  const router = useRouter();
  
  const resumes = () => {
    router.push("/dash/resumes");
  };

  return (
    <div>
      
      <div className="mx-4 sm:mx-10 my-5 ">
        <div className="flex items-center justify-between my-6  ">
          <div className="flex items-center gap-2">
            <LuArrowLeft
              className="text-[#000] text-[24px] sm:text-[30px] md:text-[36px] cursor-pointer "
              onClick={resumes}
            />
            <h3 className="text-[18px] sm:text-[30px] md:text-[35px] text-[#232323] font-bold ">
              Create AI Resume
            </h3>
          </div>
          <div onClick={resumes} className="bg-[#21458F] py-2 sm:py-3 2xl:py-5 text-center rounded-[10px] cursor-pointer w-[35%] sm:w-[25%] lg:w-[17%] ">
            <button className="text-[#FFF] font-medium cursor-pointer text-[12px] sm:text-[14px] md:text-[16px]">
              Create AI Resume
            </button>
          </div>
        </div>
        <div>
          <h5 className="text-[#21458F] text-[20px] font-bold mb-8 ">
            Key Details
          </h5>
          <div className="p-5 lg:p-8 bg-[#F5F9FB] shadow-[0px_0px_12px_#00000017] border border-[#00ADEF] rounded-[20px] h-[55vh] overflow-y-auto [scrollbar-width:none] ">
            <p className="text-[#474747] text-[14px] sm:text-[16px] lg:text-[18px]  ">
              Lorem ipsum dolor sit amet consectetur adipiscing elit odio,
              mattis quam tortor taciti aenean luctus nullam enim, dui praesent
              ad dapibus tempus natoque a. Rhoncus praesent massa torquent
              malesuada maecenas arcu curae, porta pulvinar potenti at mus sem,
              vel purus proin eleifend nisi dictum. Egestas tortor blandit
              vestibulum tempus dignissim cras placerat, ligula ridiculus
              sollicitudin interdum quisque facilisis, suscipit tempor justo
              tristique et mattis.<br></br>
              <br></br>
              Nisl imperdiet donec nascetur feugiat massa vehicula elementum
              nullam purus morbi, sagittis et penatibus taciti vitae lobortis
              facilisis maecenas gravida, venenatis sed pellentesque suspendisse
              sociis magna class nibh volutpat. Sodales leo arcu ornare eget
              torquent dictumst, id morbi fringilla ultricies suscipit, nulla
              sapien a aliquet tempor. Tristique non eros a felis quam convallis
              nascetur montes auctor hendrerit, mollis metus sodales ligula
              magnis condimentum et arcu nam.<br></br>
              <br></br> Lorem ipsum dolor sit amet consectetur adipiscing elit
              odio, mattis quam tortor taciti aenean luctus nullam enim, dui
              praesent ad dapibus tempus natoque a. Rhoncus praesent massa
              torquent malesuada maecenas arcu curae, porta pulvinar potenti at
              mus sem, vel purus proin eleifend nisi dictum.<br></br>
              <br></br> Tristique non eros a felis quam convallis nascetur
              montes auctor hendrerit, mollis metus sodales ligula magnis
              condimentum et arcu nam.<br></br>
              <br></br> Lorem ipsum dolor sit amet consectetur adipiscing elit
              odio, mattis quam tortor taciti aenean luctus nullam enim, dui
              praesent ad dapibus tempus natoque a. Rhoncus praesent massa
              torquent malesuada maecenas arcu curae, porta pulvinar potenti at
              mus sem, vel purus proin eleifend nisi dictum. Egestas tortor
              blandit vestibulum tempus dignissim cras placerat, ligula
              ridiculus sollicitudin interdum quisque facilisis, suscipit tempor
              justo tristique et mattis.<br></br>
              <br></br>
              Nisl imperdiet donec nascetur feugiat massa vehicula elementum
              nullam purus morbi, sagittis et penatibus taciti vitae lobortis
              facilisis maecenas gravida, venenatis sed pellentesque suspendisse
              sociis magna class nibh volutpat. Sodales leo arcu ornare eget
              torquent dictumst, id morbi fringilla ultricies suscipit, nulla
              sapien a aliquet tempor. Tristique non eros a felis quam convallis
              nascetur montes auctor hendrerit, mollis metus sodales ligula
              magnis condimentum et arcu nam.<br></br>
              <br></br> Lorem ipsum dolor sit amet consectetur adipiscing elit
              odio, mattis quam tortor taciti aenean luctus nullam enim, dui
              praesent ad dapibus tempus natoque a. Rhoncus praesent massa
              torquent malesuada maecenas arcu curae, porta pulvinar potenti at
              mus sem, vel purus proin eleifend nisi dictum.<br></br>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
