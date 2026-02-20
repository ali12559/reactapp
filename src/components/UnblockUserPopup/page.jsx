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

export default function UnblockUserPopup({buttonStyle , imageSrc}) {
    const router = useRouter();
    const login  = ()  => {
        router.push("/login")
    }
   
  return (
    <div>
      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button variant="outline" className={`cursor-pointer border-none font-medium  ${buttonStyle} `} >
              Unblock</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[30px] p-0 [&>button:last-child]:hidden ">
            {/* Close Button in Top-Right */}
            <DialogClose asChild>
              <span className="absolute top-2 right-2 text-[#FFF] hover::text-gray-200 hover:bg-[#0099cc] rounded-full p-2 transition ">
                <X className="w-5 h-5" />
              </span>
            </DialogClose>
           
            <DialogHeader className="text-center bg-[#00ADEF] rounded-t-[30px] py-4 " >
              <DialogTitle className="text-center text-[#FFF]" >Unblock User</DialogTitle>
            </DialogHeader>

              <div className="">
                  <Image src="/assets/blockuser.png" alt="Block User " width={135} height={120} className="m-auto" />
                  <p className="text-[#8D8D8D] text-[16px] text-center w-[50%] m-auto mt-5 " >Are you sure you want to unblock this user? </p>
              </div>
            
            <DialogFooter className="flex items-center justify-center gap-5 m-auto bg-[#FFF] rounded-[10px] py-2 mb-5 " >

              <DialogClose asChild>
                <Button aria-label="Close" type="submit" className="w-[250px] sm:w-[400px] py-6 cursor-pointer bg-[#21458F] text-[18px] font-medium m-auto hover:bg-[#21458F] " >Unblock Now</Button>
              </DialogClose>
              
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
}
