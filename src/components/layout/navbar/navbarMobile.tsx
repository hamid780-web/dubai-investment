import React from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { VscThreeBars } from "react-icons/vsc";
import { MdHome } from "react-icons/md";
import { HiUsers, HiInformationCircle } from "react-icons/hi";
import { HiEnvelope } from "react-icons/hi2";

export default function NavbarMobile() {
  return (
    <nav className="p-4 w-full flex items-center justify-between lg:hidden fixed bg-black z-50">
      <div className="container">
        <div className="flex items-center justify-between">
          <div className=" flex w-[60px] h-[60px] items-center">
            <Image
              src="/Images/navlogo-2.png"
              alt="logo"
              width={60}
              height={60}
            />
          </div>
        </div>
      </div>
      <Sheet>
        <SheetTrigger className="p-2.5 rounded-lg bg-primary hover:text-white">
          <VscThreeBars size={25} />
        </SheetTrigger>
        <SheetContent side="left" className="w-[320px] bg-black">
          <SheetHeader>
            <SheetTitle>
              <div className="pt-6 pb-4 px-6 border-b border-primary/20">
                <Image
                  src="/Images/nav-logo.png"
                  alt="logo"
                  width={200}
                  height={40}
                />
              </div>
            </SheetTitle>
          </SheetHeader>

          <nav className="p-4 font-dmsans flex flex-col gap-2">
            <Link
              href="home"
              className="flex gap-3 px-4 py-3 items-center rounded-lg  hover:text-primary hover:bg-primary/10 transition-all duration-200 group  "
            >
              <MdHome
                size={25}
                className="text-primary group-hover:scale-[1.1]  "
              />
              <p className="text-base font-medium">Home</p>
            </Link>
            <Link
              href="home"
              className="flex gap-3 px-4 py-3 items-center rounded-lg  hover:text-primary hover:bg-primary/10 transition-all duration-200 group  "
            >
              <HiUsers
                size={25}
                className="text-primary group-hover:scale-[1.1]"
              />
              <p className="text-base font-medium">Why Investors</p>
            </Link>
            <Link
              href="home"
              className="flex gap-3 px-4 py-3 items-center rounded-lg  hover:text-primary hover:bg-primary/10 transition-all duration-200 group  "
            >
              <HiInformationCircle
                size={25}
                className="text-primary group-hover:scale-[1.1] "
              />
              <p className="text-base font-medium">About Us</p>
            </Link>{" "}
            <Link
              href="home"
              className="flex gap-3 px-4 py-3 items-center rounded-lg  hover:text-primary hover:bg-primary/10 transition-all duration-200 group "
            >
              <HiEnvelope
                size={25}
                className="text-primary group-hover:scale-[1.1] "
              />
              <p className="text-base font-medium">Contact Us</p>
            </Link>
          </nav>
          <div className="mt-auto pt-6 pb-6 px-4">
            <p className="text-xs text-gray-500 text-center">
              © 2024 Dubai Property Investment
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
