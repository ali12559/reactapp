"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { LuArrowLeft } from "react-icons/lu";

export default function page() {
  const router = useRouter();
  const back = () => {
    router.back();
  };

  return (
    <div>
      <div className="mx-5 sm:mx-10 my-0 lg:my-5 ">
        <div className="flex items-center my-3 lg:my-6 gap-2 ">
          <LuArrowLeft
            className="text-[#000] text-[26px] sm:text-[32px] lg:text-[36px] cursor-pointer "
            onClick={back}
          />
          <h3 className="text-[26px] sm:text-[32px] 2xl:text-[36px] text-[#232323] font-bold ">
            Company Profile
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 ">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/assets/companylogo.png"
                alt="Company Logo"
                width={114}
                height={114}
                className="w-[70px] h-[70px] xl:w-[90px] xl:h-[90px] 2xl:w-[114px] 2xl:h-[114px] "
              ></Image>
              <div>
                <h3 className="text-[#131313] text-[16px] sm:text-[18px] 2xl:text-[20px] font-bold " >Company Name</h3>
                <p className="text-[#474747] text-[12px] sm:text-[14px] 2xl:text-[16px]" >Lorem ipsum dolor sit amet consectetur </p>
              </div>
            </div>
            <h5 className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] font-semibold mt-5 " >Description</h5>
            <div className="h-[45vh] overflow-y-auto [scrollbar-width:none] ">
                <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] mt-3">
                Lorem ipsum dolor sit amet consectetur adipiscing elit odio,
                mattis quam tortor taciti aenean luctus nullam enim, dui praesent
                ad dapibus tempus natoque a. Rhoncus praesent massa torquent
                malesuada maecenas arcu curae, porta pulvinar potenti at mus sem,
                vel purus proin eleifend nisi dictum. Egestas tortor blandit
                vestibulum tempus dignissim cras placerat, ligula ridiculus
                sollicitudin interdum quisque facilisis, suscipit tempor justo
                tristique et mattis.
                </p>
                <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] mt-3">
                Nisl imperdiet donec nascetur feugiat massa vehicula elementum
                nullam purus morbi, sagittis et penatibus taciti vitae lobortis
                facilisis maecenas gravida, venenatis sed pellentesque suspendisse
                sociis magna class nibh volutpat. Sodales leo arcu ornare eget
                torquent dictumst, id morbi fringilla ultricies suscipit, nulla
                sapien a aliquet tempor. Tristique non eros a felis quam convallis
                nascetur montes auctor hendrerit, mollis metus sodales ligula
                magnis condimentum et arcu nam.
                </p>
                <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] mt-3">
                Lorem ipsum dolor sit amet consectetur adipiscing elit odio,
                mattis quam tortor taciti aenean luctus nullam enim, dui praesent
                ad dapibus tempus natoque a. Rhoncus praesent massa torquent
                malesuada maecenas arcu curae, porta pulvinar potenti at mus sem,
                vel purus proin eleifend nisi dictum.
                </p>
                <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] mt-3">
                Tristique non eros a felis quam convallis nascetur montes auctor
                hendrerit, mollis metus sodales ligula magnis condimentum et arcu
                nam.
                </p>
                <p className="text-[#474747] text-[14px] sm:text-[16px] font-[300] mt-3">
                Lorem ipsum dolor sit amet consectetur adipiscing elit odio,
                mattis quam tortor taciti aenean luctus nullam enim, dui praesent
                ad dapibus tempus natoque a. Rhoncus praesent massa torquent
                malesuada maecenas arcu curae, porta pulvinar potenti at mus sem,
                vel purus proin eleifend nisi dictum. Egestas tortor blandit
                vestibulum tempus dignissim cras placerat, ligula ridiculus
                sollicitudin interdum quisque facilisis, suscipit tempor justo
                tristique et mattis.
                </p>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between relative mb-6">
              <h5 className="text-[#21458F] text-[16px] sm:text-[18px] 2xl:text-[20px] ">
                Job Location
              </h5>
              <p className="text-[#ACACAC] text-[14px] sm:text-[16px] 2xl:text-[18px]">
                New York (View on Map)
              </p>
            </div>
            <div className="relative">
              <Image
                src="/assets/map.png"
                alt="Map"
                width={700}
                height={580}
                className="m-auto w-[500px] lg:w-[700px] lg:h-[450px] xl:w-[700px] xl:h-[450px] 2xl:w-[700px] 2xl:h-[580px] "
              ></Image>
              <Image
                src="/assets/locationPin.png"
                alt="Pin"
                width={44}
                height={67}
                className="w-[30px] h-[50] sm:w-[44px] sm:h-[67px] absolute right-0 left-0 m-auto top-[50%]"
              ></Image>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
