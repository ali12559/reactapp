import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import UnblockUserPopup from "../UnblockUserPopup/page";

export default function BlockUserPopup() {
    const router = useRouter();
    const home  = ()  => {
        router.push("/dash")
    }

    const blockUser = [
    {
      id: 1,
      image:"/assets/blockuser1.png",
      name:"John Smith",
    },
    {
      id: 2,
      image:"/assets/blockuser2.png",
      name:"Alex Walker",
    },
    {
      id: 3,
      image:"/assets/blockuser3.png",
      name:"Karyn Ferrell",
    },
    {
      id: 4,
      image:"/assets/blockuser4.png",
      name:"Darrel Cherry",
    },
    {
      id: 5,
      image:"/assets/blockuser5.png",
      name:"Joshua Wilkerson",
    },
    {
      id: 6,
      image:"/assets/blockuser6.png",
      name:"Lane Butler",
    },
    
  ]


  return (
    <div>
      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button variant="outline" className="bg-transparent hover:bg-transparent shadow-none border-none py-3 pl-5 2xl:pl-15 xl:pl-10 text-center cursor-pointer text-[20px] text-[#FFF] hover:text-[#FFF] font-medium my-3 w-[70%] " > 
              <Image src="/assets/blockedUsers.png" alt="image" width={20} height={20} ></Image> Blocked Users</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[30px] p-0 [&>button:last-child]:hidden ">
            {/* Close Button in Top-Right */}
            <DialogClose asChild>
              <span
                  className="absolute top-2 right-2 text-white hover:text-gray-200 hover:bg-[#0099cc] rounded-full p-2 transition "
                  aria-label="Close"
              >
                <X className="w-5 h-5" />
              </span>
            </DialogClose>
           
            <DialogHeader className="text-center bg-[#00ADEF] rounded-t-[30px] py-4 " >
              <DialogTitle className="text-center text-[#FFF]" >Block User</DialogTitle>
            </DialogHeader>
            <div className="h-[500px] overflow-y-auto [scrollbar-width:none] mb-3 ">
              {blockUser?.map((item , index) => {
              return(
                <div className="relative flex items-center justify-between mx-5 mb-10">
                    
                  <div className="flex items-center justify-start gap-4 ">
                    <Image src={item.image} alt="Block User" width={60} height={60} className="" />
                    <p className="text-[#8D8D8D] text-[16px] text-center " >{item.name}</p>
                  </div>

                  <div>
                    <UnblockUserPopup buttonStyle="px-6 py-6 rounded-[10px] bg-[#21458F] text-[#FFF] hover:text-[#FFF] text-[18px] m-auto hover:bg-[#21458F]" />
                  </div>
                  <p className="absolute bg-[#CBCBCB] w-[100%] h-[1px] -bottom-5 "></p>
                </div>
              )
              })}
            </div>
            
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
}
