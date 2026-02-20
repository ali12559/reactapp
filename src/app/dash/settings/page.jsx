
import Image from 'next/image'
import React from 'react'
import { LuArrowLeft } from 'react-icons/lu'

export default function page() {

    const settings = [
        {
            id: 1,
            image: "/assets/settingimg1.png",
            content: "Push Notification",
            width: "52",
            height: "29",
            className: " w-[40px] h-[23px] md:w-[52px] md:h-[29px]  ",

        },{
            id: 2,
            image: "/assets/settingimg2.png",
            content: "Change Password",
            width: "24",
            height: "34",
            className: " w-[20px] h-[25px] md:w-[24px] md:h-[34px]  ",

        },{
            id: 3,
            image: "/assets/settingimg3.png",
            content: "Terms & Condition",
            width: "34",    
            height: "35",
            className: " w-[25px] h-[24px] md:w-[34px] md:h-[35px]  ",

        },{
            id: 4,
            image: "/assets/settingimg4.png",
            content: "Privacy Policy",
            width: "30",
            height: "35",
            className: " w-[20px] h-[24px] md:w-[30px] md:h-[35px]  ",

        },{
            id: 5,
            image: "/assets/settingimg5.png",
            content: "About App",
            width: "22",
            height: "35",
            className: " w-[20px] h-[30px] md:w-[22px] md:h-[35px]  ",

        },{
            id: 6,
            image: "/assets/settingimg6.png",
            content: "Delete Account",
            width: "29",
            height: "35",
            className: " w-[20px] h-[24px] md:w-[29px] md:h-[35px]  ",
        },
        
    ]

  return (
    <div>
      <div className='mx-4 sm:mx-10 my-5 '>
        <div className="flex items-center my-6 gap-2 ">
          <LuArrowLeft className="text-[#000] text-[36px] cursor-pointer " />
          <h3 className="text-[22px] sm:text-[30px] md:text-[35px] text-[#232323] font-bold ">Settings</h3>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5 lg:gap-9 w-[100%] 2xl:w-[70%]'>
            {settings?.map((item , index) => {
            return(
                <div key={item.id} className='shadow-[0px_3px_6px_#00000012] border border-[#D4DCE8] rounded-[10px] p-5 md:p-10 lg:p-14 flex flex-col items-center justify-center '>
                    <Image src={item.image} alt='img' width={item.width} height={item.height} className={item.className} ></Image>
                    <h5 className='text-[#191919] text-[14px] sm:text-[16px] lg:text-[18px] font-medium mt-5 md:mt-7 text-center ' >{item.content}</h5>
                </div>
            )
            })}
        </div>
          </div>
    </div>
  )
}
