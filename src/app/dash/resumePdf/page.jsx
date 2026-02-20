
"use client"

import { useRouter } from 'next/navigation';
import React from 'react';
import { FaCheck } from 'react-icons/fa';
import { LuArrowLeft } from 'react-icons/lu';

export default function page() {

    const router = useRouter();

    const back = () => {
        router.back();
    }

  return (
    <div>
      <div className="mx-5 sm:mx-10 my-0 lg:my-5 ">
        <div className="flex items-center my-3 lg:my-6 gap-2 ">
          <LuArrowLeft
            className="text-[#000] text-[26px] sm:text-[32px] lg:text-[36px] cursor-pointer "
            onClick={back}
          />
          <h3 className=" text-[26px] sm:text-[32px] 2xl:text-[36px] text-[#232323] font-bold ">Resume-2021.Pdf</h3>
        </div>
        <div>
          <div className="p-5 lg:p-8 bg-[#F5F9FB] shadow=[0px_0px_12px_#00000017] border border-[#00ADEF] rounded-[20px] h-[55vh] overflow-y-auto [scrollbar-width:none] ">
            <div className='relative mb-10 '>
                <p className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] font-bold flex items-center gap-2 ">
                    Status:
                    <span className="text-[#ACACAC] text-[14px] sm:text-[16px] 2xl:text-[18px] font-normal flex items-center gap-2 ">
                    <FaCheck className="bg-[#13BB61] text-[#FFF] text-[16px] sm:text-[18px] 2xl:text-[20px] rounded-full p-1 " />
                    Submited
                    </span>
                </p>
                <p className="border border-[#BAC4D4] w-[100%] absolute -bottom-[20px] " ></p>
            </div>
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
  )
}
