"use client";

import Drawer from "@/components/SideBar/page";
import Navbar from "@/components/Navbar/page";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import SideBar from "@/components/SideBar/page";
import ResumePopup from "@/components/ResumePopup/page";
import { DialogTrigger } from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";

export default function page() {
  const router = useRouter();

  const viewall = () => {
    router.push("/dash/viewAll");
  };
  const jobdetails = () => {
    router.push("/dash/jobDetails");
  };

  const handleClickFromHome = () => {
    router.push("/dash/jobDetails?from=home");
  };

  const pages = [
    {
      id: 1,
      name: "demo1",
      query: "query",
    },
    {
      id: 2,
      name: "demo2",
      query: "query",
    },
    {
      id: 3,
      name: "demo3",
      query: "query",
    },
  ];

  const jobs = [
    {
      title: "Featured Jobs",
      number: "(3)",
      items: [
        {
          id: 1,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
        {
          id: 2,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
        {
          id: 3,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
      ],
    },
    {
      title: "Available Jobs",
      number: "(3)",
      items: [
        {
          id: 1,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
        {
          id: 2,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
        {
          id: 3,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
        {
          id: 4,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
        {
          id: 5,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
        {
          id: 6,
          imagesrc: "/assets/pic.png",
          title: "William Roy",
          subtitle: "Lorem ipsum dolor sit amet",
          days: "1 days ago",
          heading: "Lorem ipsum dolor sit amet consectetur",
          para: "Lorem ipsum dolor sit amet consectetur adipiscing elit odio, mattis quam tortor taciti aenean luctus nullam enim, dui praesent ad dapibus tempus natoque a. Rhoncus praesent massa torquent malesuada maecena.",
        },
      ],
    },
  ];

  return (
    <div className=" w-[100%]">
      <div className="mx-5 my-5 xl:mx-10 ">
        {jobs?.map((item, index) => {
          return (
            <div key={item.title}>
              <div className="flex items-center justify-between mt-5 ">
                <h3 className="text-[#232323] font-bold text-[26px] sm:text-[35px] ">
                  {item.title}{" "}
                  <span className="font-light text-[22px] sm:text-[28px] ">
                    {item.number}
                  </span>
                </h3>
                <span
                  className="underline text-[16px] sm:text-[20px] text-[#232323] cursor-pointer "
                  onClick={viewall}
                >
                  View All
                </span>
              </div>
              <div className=" grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 items-center justify-center xl:gap-5 gap-3 mt-5 ">
                {item.items?.map((i) => {
                  return (
                    <div
                      key={i.id}
                      className="rounded-[10px] border border-[#D4DCE8] shadow-[0px_3px_6px_#00000012] bg-[#FFF] 2xl:p-7 xl:p-5 p-3"
                    >
                      <div onClick={handleClickFromHome}>
                        <div className="flex items-center justify-start 2xl:gap-5 xl:gap-3 gap-2 relative ">
                          <div>
                            <Image
                              src={i.imagesrc}
                              alt="Image"
                              width={60}
                              height={60}
                            ></Image>
                          </div>
                          <div>
                            <h5 className="text-[#131313] text-[18px] font-bold ">
                              {i.title}
                            </h5>
                            <p className="text-[#474747] text-[16px] font-normal ">
                              {i.subtitle}
                            </p>
                          </div>
                          <span className="text-[#474747] font-normal text-[14px] absolute right-0 top-1 ">
                            {i.days}
                          </span>
                          <p className="border border-[#BAC4D4] w-[100%] absolute bottom-[-20px]"></p>
                        </div>
                        <div className="my-5">
                          <h3 className="text-[#000000] text-[18px] font-medium mt-8 mb-5 ">
                            {i.heading}
                          </h3>
                          <p className="text-[#474747] text-[16px] font-normal ">
                            {i.para}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between ">
                        <ResumePopup buttonText="Apply" />
                        <Image
                          src="/assets/job.png"
                          alt="Saved Job"
                          width={40}
                          height={40}
                        ></Image>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
