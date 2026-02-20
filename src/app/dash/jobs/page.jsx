"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { LuArrowLeft } from "react-icons/lu";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { TbXboxXFilled } from "react-icons/tb";

export default function page() {
  const router = useRouter();

  const back = () => {
    router.back();
  };
  const jobdetails = () => {
    router.push("/dash/jobDetails");
  };

  const handleClickFromJobs = (status) => {
    router.push(`/dash/jobDetails?from=jobs&status=${status}`);
  };

  const tab = [
    {
      id: 1,
      status: "Applied",
    },
    {
      id: 2,
      status: "In Progress",
    },
    {
      id: 3,
      status: "Closed",
    },
  ];
  const [tabClick, setTabClick] = useState(tab[0]);

  const appliedJobs = [
    {
      id: 1,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Applied",
    },
    {
      id: 2,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Applied",
    },
    {
      id: 3,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Applied",
    },
    {
      id: 4,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Applied",
    },
    {
      id: 5,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Applied",
    },
  ];
  const progressJobs = [
    {
      id: 1,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "In Progress",
    },
    {
      id: 2,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "In Progress",
    },
    {
      id: 3,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "In Progress",
    },
    {
      id: 4,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "In Progress",
    },
    {
      id: 5,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "In Progress",
    },
  ];
  const closedJobs = [
    {
      id: 1,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Closed",
    },
    {
      id: 2,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Closed",
    },
    {
      id: 3,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Closed",
    },
    {
      id: 4,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Closed",
    },
    {
      id: 5,
      imagesrc: "/assets/pic.png",
      title: "William Roy",
      subtitle: "Lorem ipsum dolor sit amet",
      days: "1 days ago",
      heading: "Lorem ipsum dolor sit amet consectetur",
      para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
      status: "Closed",
    },
  ];

  const jobShow = tabClick.status === "Applied" ? appliedJobs : tabClick.status === "In Progress" ? progressJobs : closedJobs;

  return (
    <div>
      <div className="mx-3 xl:mx-10">
        <div className="flex items-center my-2 md:my-6 gap-2 ">
          <LuArrowLeft
            className="text-[#000] text-[26px] sm:text-[32px] lg:text-[36px] cursor-pointer "
            onClick={back}
          />
          <h3 className="text-[26px] sm:text-[32px] 2xl:text-[36px] text-[#232323] font-bold ">
            Job Details
          </h3>
        </div>

        <div className="grid grid-cols-3 2xl:w-[35%] lg:w-[50%] w-[100%] shadow-[inset_0px_3px_6px_#34343429] border border-[#D1D1D1] rounded-[12px] text-center">
          {tab?.map((item, index) => {
            return (
              <div key={item.id}>
                <div>
                  <h5
                    onClick={() => setTabClick(item)}
                    className={`text-[#21458F] text-[14px] sm:text-[18px] font-medium py-3 lg:py-5 cursor-pointer ${
                      tabClick.id === item.id ? "bg-linear-[139deg,#00ADEF_0%,#21458F_100%] rounded-[12px] text-[#FFF] " : "" } `}
                  >
                    {item.status}
                  </h5>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-[62vh] overflow-y-auto [scrollbar-width:none] mt-5 ">
          <div className="grid grid-cols-1 2xl:grid-cols-3 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 items-center justify-center gap-3 xl:gap-5 ">
            {jobShow?.map((item, index) => {
              return (
                <div
                  key={item.id}
                  onClick={() => handleClickFromJobs(item.status)}
                  className="rounded-[10px] border border-[#D4DCE8] shadow-[0px_3px_6px_#00000012] bg-[#FFF] p-3 xl:p-7"
                >
                  <div className="flex items-center justify-start gap-2 lg:gap-5 relative ">
                    <div>
                      <Image
                        src={item.imagesrc}
                        alt="Image"
                        width={60}
                        height={60}
                      ></Image>
                    </div>
                    <div>
                      <h5 className="text-[#131313] text-[18px] font-bold ">
                        {item.title}
                      </h5>
                      <p className="text-[#474747] text-[16px] font-normal ">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="text-[#474747] font-normal text-[14px] absolute right-0 top-2 ">
                      {item.days}
                    </span>
                    <p className="border border-[#BAC4D4] w-[100%] absolute -bottom-[20px] "></p>
                  </div>

                  <div className="my-5">
                    <h3 className="text-[#000000] text-[18px] font-medium mt-8 mb-5 ">
                      {item.heading}
                    </h3>
                    <p className="text-[#474747] text-[16px] font-normal ">
                      {item.para}
                    </p>
                  </div>

                  <div className="flex items-center justify-between ">
                    <button className="bg-[#21458F] rounded-[10px] py-3 w-[30%] text-[#FFF] ">
                      View Job
                    </button>
                    <div className="flex items-center justify-center gap-2">
                      <p className="text-[#21458F] text-[18px] font-medium ">
                        Status:
                      </p>
                      {tabClick.status === "Closed" ? (
                        <TbXboxXFilled className="text-[#FF0000] text-[20px] " />
                      ) : (
                        <IoIosCheckmarkCircle className="text-[#13BB61] text-[20px] " />
                      )}
                      <span className=" text-[#ACACAC] text-[16px] ">
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
