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

export default function AccountPopup({buttonText , buttonStyle}) {
    const router = useRouter();
    const home  = ()  => {
        router.push("/dash")
    }
  return (
    <div className="w-[50%]">
      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button variant="outline" className={`items-center text-[18px] py-5 sm:py-8 w-[100%] border-2 bodrer-[#21458F] font-bold rounded-[10px] cursor-pointer ${buttonStyle} ` }  >{buttonText}</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[30px] p-0 [&>button:last-child]:hidden ">
            {/* Close Button in Top-Right */}
           
            <DialogHeader className="text-center bg-[#00ADEF] rounded-t-[30px] py-4 " > 
              <DialogTitle className="text-center text-[#FFF]" >Thank You!</DialogTitle>
            </DialogHeader>
            <div className=" " >
                <div className="">
                    <Image src="/assets/popupimg.png" alt="Successfull" width={135} height={120} className="m-auto" />
                    <p className="text-[#8D8D8D] text-[16px] text-center w-[70%] m-auto mt-5 " >Your account has been created successfully!  </p>
                </div>
            </div>
            <DialogFooter className="m-auto w-[90%] bg-[#21458F] rounded-[10px] py-2 mb-5 cursor-pointer" onClick={home} >
              <Button type="submit" className=" bg-[#21458F] text-[18px] font-medium m-auto hover:bg-[#21458F] cursor-pointer" >Continue</Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
}
