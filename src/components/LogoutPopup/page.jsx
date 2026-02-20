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

export default function LogoutPopup({buttonStyle , imageSrc}) {
    const router = useRouter();
    const login  = ()  => {
        router.push("/login")
    }    
   
  return (
    <div>
      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button variant="outline" className={`cursor-pointer  border-none font-medium  ${buttonStyle} `} >
              <Image src={imageSrc} alt="logout" width={20} height={20} ></Image>
              Logout</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[30px] p-0 [&>button:last-child]:hidden ">
            {/* Close Button in Top-Right */}
           
            <DialogHeader className="text-center bg-[#00ADEF] rounded-t-[30px] py-4 " >
              <DialogTitle className="text-center text-[#FFF]" >Logout</DialogTitle>
            </DialogHeader>

              <div className="">
                  <Image src="/assets/logoutpopupimg.png" alt="Logout Image" width={135} height={120} className="m-auto" />
                  <p className="text-[#8D8D8D] text-[16px] text-center w-[50%] m-auto mt-5 " >Are you sure you want to Logout? </p>
              </div>
            
            <DialogFooter className="flex items-center justify-center gap-5 m-auto bg-[#FFF] rounded-[10px] py-2 mb-5 " >
              <Button onClick={login} type="submit" className="w-[170px] cursor-pointer bg-[#FFF] text-[#21458F] border-[#21458F] border-1 text-[18px] font-medium m-auto hover:bg-[#FFF] " >Yes,Logout</Button>
              <DialogClose>
                <Button aria-label="Close" type="submit" className="w-[170px] cursor-pointer bg-[#21458F] text-[18px] font-medium m-auto hover:bg-[#21458F] " >No</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
}
