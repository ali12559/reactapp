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

export default function ResumePopup({buttonText , buttonClass}) {
    const router = useRouter();
    const selectResume  = ()  => {
        router.push("/dash/selectResume")
    }
  return (
    <div>
      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button variant="outline" className= {`bg-[#21458F] hover:bg-[#21458F] rounded-[10px] py-3 w-[144px] text-[#FFF] hover:text-[#FFF] cursor-pointer ${buttonClass} `} >{buttonText}</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[30px] p-0 [&>button:last-child]:hidden ">
            {/* Close Button in Top-Right */}
            <DialogClose asChild>
            <span
                className="absolute top-2 right-2 text-[#FFF] hover:text-gray-200 hover:bg-[#0099cc] rounded-full p-2 transition "
                aria-label="Close"
            >
              <X className="w-5 h-5" />
            </span>
            </DialogClose>
            <DialogHeader className="text-center bg-[#00ADEF] rounded-t-[30px] py-4 " >
              <DialogTitle className="text-center text-[#FFF]" >Add a Resume To Job</DialogTitle>
            </DialogHeader>
            <div className="bg-[#BCC9CE3D] border border-[#00ADEF] border-dashed rounded-[15px] py-20 w-[90%] m-auto ">
                <div className="">
                    <Image src="/assets/uploadresume.png" alt="upload" width={42} height={30} className="m-auto" />
                    <p className="text-[#21458F] text-[16px] text-center " >Upload New Resume</p>
                </div>
            </div>
            <DialogFooter className="m-auto w-[90%] bg-[#21458F] rounded-[10px] py-2 mb-5" onClick={selectResume}>
              <Button type="submit" className=" bg-[#21458F] text-[18px] font-medium m-auto hover:bg-[#21458F] cursor-pointer ">Select Save Resume</Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
}
