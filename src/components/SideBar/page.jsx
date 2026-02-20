
"use client"

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaCircleChevronRight , FaCircleChevronLeft } from "react-icons/fa6";


// import component 👇
import Drawer from "react-modern-drawer";

//import styles 👇
import "react-modern-drawer/dist/index.css";
import LogoutPopup from "../LogoutPopup/page";

export default function SideBar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };
    const router = useRouter()
    const [activeTab, setActiveTab] = useState(1)
    const handleClick = (route, id) => {
    router.push(route)
    setActiveTab(id)
  }

  const items = [
    {
      id: 1,
      title: "Home",
      route: "/dash",
      icon: "/assets/home.png",
      iconwidth: "21",
      iconheight: "20",
    },
    {
      id: 2,
      title: "Schedules",
      route: "/dash/schedules",
      icon: "/assets/schedules.png",
      iconwidth: "22",
      iconheight: "22",
    },
    {
      id: 3,
      title: "Jobs",
      route: "/dash/jobs",
      icon: "/assets/jobs.png",
      iconwidth: "23",
      iconheight: "23",
    },
    {
      id: 4,
      title: "Messages",
      route: "/dash/messages?from=messages",
      icon: "/assets/messages.png",
      iconwidth: "23",
      iconheight: "23",
    },
    {
      id: 5,
      title: "Saved Jobs",
      route: "/dash/savedjobs",
      icon: "/assets/savedJobs.png",
      iconwidth: "20",
      iconheight: "20",
    },
    {
      id: 6,
      title: "Resumes",
      route: "/dash/resumes",
      icon: "/assets/resumes.png",
      iconwidth: "20",
      iconheight: "20",
    },
    {
      id: 7,
      title: "Help & Feedback",
      route: "/dash/help&feedback",
      icon: "/assets/help&feedback.png",
      iconwidth: "20",
      iconheight: "20",
    },
    {
      id: 8,
      title: "Settings",
      route: "/dash/settings",
      icon: "/assets/settings.png",
      iconwidth: "24",
      iconheight: "24",
    },
  ]

  return (
    <div className=" xl:hidden relative h-0 ">
      <button onClick={toggleDrawer}><FaCircleChevronRight className=" fixed top-[50%] left-1 text-[#21458F] text-[30px] " /></button>
      <Drawer
        open={isOpen}
        onClose={toggleDrawer}
        direction="left"
        className="bla bla bla "
      >
        <div className="bg-linear-[168deg,#00ADEF_0%,#21458F_100%] pb-10 h-[100vh] overflow-y-auto ">
         <button onClick={toggleDrawer}><FaCircleChevronLeft className=" fixed top-[50%] -right-3 text-[#FFF] text-[30px] " /></button>
          <div className=" py-1">
            <Image
              src="/assets/brandlogo.png"
              alt="Logo"
              width={263}
              height={23}
              className="m-auto mb-5 xl:w-[100%] w-[70%] "
            ></Image>
            <p className="border border-[#FFF] "></p>
          </div>
          <div>
            {items?.map((i) => {
              return (
                <div
                  key={i.id}
                  onClick={() => handleClick(i.route, i.id)}
                  className={`flex items-center justify-start gap-2 py-3 pl-5 2xl:pl-15 xl:pl-10 text-[#FFF] text-[14px] font-medium my-3 w-[80%] cursor-pointer ${
                    activeTab === i.id && " bg-[#21458F] rounded-r-[30px]  " 
                  } `}
                >
                  <Image src={i.icon} alt="icon" width={i.iconwidth} height={i.iconheight} ></Image>
                  <span className="" >{i.title}</span>
                </div>
              )
            })}
            <div>
            <LogoutPopup buttonStyle="py-8 2xl:pl-15 xl:pl-10 text-[20px] text-[#FFF] w-[75%] mt-10 rounded-tl-[0px] rounded-tr-[40px] rounded-br-[40px] rounded-bl-[0px] hover:text-[#FFF] bg-[#21458F] hover:bg-[#21458F]" imageSrc="/assets/logout.png" />
          </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
