import React from "react";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ContectSection = () => {
  return (
    <section className="section-cantainer ">
      <div className="lg:px-16 xl:px-20 md:px-10 px-5 w-full relative">
        <div className="absolute top-0 left-0 h-[300px] w-[300px] -z-10   flex justify-center items-center bg-primary "></div>
        <div className="font-poppins flex flex-col items-center justify-center  gap-5 md:gap-10  ">
          <h1 className="  font-bold text-[32px] leading-[40px] sm:text-[40px] sm:leading-[50px]  lg:text-[38px] lg:leading-[48px] xl:text-[48px] xl:leading-16 2xl:text-[57px] 2xl:leading-20 tracking-[-1.8px]">
            Contact Us
          </h1>
          <div className="bg-secondary grid grid-cols-1 md:grid-cols-2 rounded-tl-[30px] rounded-bl-[30px] rounded-tr-[30px] p-5 sm:p-10 gap-5">
            <div className="flex flex-col justify-center gap-6 w-full">
              <div className="space-y-5">
                <div className="relative pt-[60px] flex flex-col gap-3 max-w-[600px]">
                  <h1 className="text-[20px] font-semibold sm:text-[30px] md:text-[25px] lg:text-[30px] lg:leading-[45px] xl:text-[45px] xl:leading-[50px] 2xl:text-[54px] 2xl:leading-[65px]">
                    Secure Investing Starts with a Conversation
                  </h1>
                  <p className="max-w-[537px] text-[14px] leading-[24px] sm:text-[16px] sm:leading-[28px] md:text-[14px] md:leading-[24px] lg:text-[16px] lg:leading-[28px] xl:text-[18px] xl:leading-[30px] 2xl:text-[20.19px] 2xl:leading-[32.81px]">
                    Schedule your free strategy session — we’ll show you which
                    Dubai properties truly deliver results.
                  </p>
                  <div className="flex items-center gap-4 mt-[20px] text-2xl">
                    <Link href="#">
                      <FaFacebookF />
                    </Link>
                    .
                    <Link href="#">
                      <FaTwitter />
                    </Link>
                    .
                    <Link href="#">
                      <FaLinkedinIn />
                    </Link>
                  </div>
                  <div className="absolute top-0 left-0 w-0 h-0 rotate-45 border-t-[25px] border-t-transparent border-b-[30px] border-b-transparent border-r-[25px] border-white opacity-[10%] "></div>
                </div>
              </div>
            </div>
            <div className="w-full max-w-[720px]">
              {" "}
              <form className="bg-white w-full text-black p-6 md:p-8 space-y-5 rounded-tl-[30px] rounded-bl-[30px] rounded-tr-[30px]">
                <div>
                  <Input type="text" name="name" placeholder="Name *" />
                </div>
                <div>
                  <Input type="email" name="email" placeholder="Email *" />
                </div>
                <div className="">
                  <Input
                    type="tel"
                    name="amount"
                    placeholder="Investment Amount *"
                  />
                </div>{" "}
                <div className="w-full flex items-center justify-center text-white">
                  <Button className="bg-primary  rounded-tr-[44px] rounded-bl-[44px] rounded-tl-[44px] cursor-pointer hover:text-secondary  w-full sm:w-fit  sm:px-10 py-4 sm:py-6 xl:py-7 font-semibold text-[14px] sm:text-[16px] md:text-[14px] lg:text-[18px] xl:text-[20px] 2xl:text-[22px] font-urbanist">
                    Book Your Free Consultation
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContectSection;
