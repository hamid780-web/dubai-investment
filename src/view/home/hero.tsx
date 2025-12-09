import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { HiOutlineArrowLongLeft } from "react-icons/hi2";

const Hero = () => {
  return (
    <section className="pt-[100px] ">
      <div className="section-cantainer relative ">
        <div className="lg:px-16 xl:px-20 md:px-10 px-5 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 lg:gap-10">
            <div className="w-full lg:order-first order-last flex flex-col justify-start item-baseline gap-4 md:gap-6 xl:gap-8 2xl:gap-12">
              <div className="">
                <h1 className="font-bold text-[32px] leading-[40px] sm:text-[40px] sm:leading-[50px] lg:text-[38px] lg:leading-[48px] xl:text-[50px] xl:leading-[65px] 2xl:text-[60px] 2xl:leading-[75px] tracking-[-1px] ">
                  <span className="text-primary">
                    Invest Successfully in Dubai
                  </span>{" "}
                  Starting from €100,000 Equity
                </h1>
              </div>
              <div className="">
                <p className="text-[14px] leading-[24px] font-normal sm:text-[16px] sm:leading-[26px] md:text-[13px] md:leading-[22px] lg:text-[16px] lg:leading-[26px] xl:text-[18px] xl:leading-[28px]">
                  Invest in verified ready-to-rent properties with immediate
                  rental income — secure, transparent, and fully managed.
                </p>
              </div>
              <div className="space-y-4">
                <Button className="bg-primary hover:text-black   rounded-tr-[80px] rounded-bl-[50px] rounded-tl-[50px]  font-bold text-[15px] sm:text-[16px] md:text-[14px] lg:text-[15px]  px-6 sm:py-5 md:py-6 md:px-8 lg:py-[28px] text-white">
                  Book Free Consultation
                </Button>
                <p className="text-[11px] leading-[20px] font-bold sm:text-[12px] sm:leading-[22px] md:text-[11px] md:leading-[20px] lg:text-[12px] lg:leading-[24px] xl:text-[14px] xl:leading-[28px] uppercase tracking-[2px]">
                  off-plan projects • 100% independent • German advisory support
                </p>
              </div>
            </div>
            <div className="relative w-full h-full flex items-center justify-center z-20">
              <div className="w-full h-full flex  ">
                <div className=" flex flex-col  w-[179px] max-w-full h-full justify-between">
                  <div className="flex rounded-tr-[80px] rounded-bl-[80px] overflow-hidden">
                    <Image
                      className="w-full object-cover object-center"
                      src="/Images/hero-1.png"
                      alt="logo"
                      width={179.58}
                      height={358.39}
                    />
                  </div>{" "}
                  <div className="flex  rounded-full overflow-hidden">
                    <Image
                      className="w-full object-cover object-center"
                      src="/Images/hero-2.png"
                      alt="logo"
                      width={179.58}
                      height={179.58}
                    />
                  </div>{" "}
                  <div className="flex rounded-bl-[80px] overflow-hidden">
                    <Image
                      src="/Images/hero-3.png"
                      alt="logo"
                      width={179}
                      height={180}
                    />
                  </div>
                </div>
                <div className="w-[469px] rounded-tl-[80px] rounded-tr-[80px] rounded-br-[80px] overflow-hidden relative">
                  <video
                    src="/videos/burj-khalifa-video.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full max-w-[1563px] max-h-[721px] object-cover "
                  ></video>
                  <div className="aspect-179/179 bg-primary absolute bottom-0 left-0 w-[38%] h-[25%] rounded-tr-[80px] max-w-full overflow-hidden flex items-center justify-center">
                    <div className="">
                      <HiOutlineArrowLongLeft className="text-[30px] sm:text-[40px] lg:text-[60px] -rotate-45" />
                    </div>
                  </div>
                </div>

                <div className=" flex flex-col w-[179px] h-full max-w-full justify-between">
                  <div className="flex rounded-bl-[80px] rounded-tl-[80px] rounded-tr-[80px] overflow-hidden">
                    <Image
                      src={`/images/hero-4.png`}
                      width={179.58}
                      height={179.58}
                      alt="hero-1"
                      className="w-full object-cover object-center"
                    />
                  </div>{" "}
                  <div className="flex rounded-tl-[80px] rounded-bl-[80px] overflow-hidden">
                    <Image
                      src={`/images/hero-5.png`}
                      width={179.58}
                      height={358.39}
                      alt="hero-1"
                      className="w-full object-cover object-center"
                    />
                  </div>
                  <div className="flex  rounded-full overflow-hidden">
                    <Image
                      src={`/images/hero-6.png`}
                      width={179.58}
                      height={179.58}
                      alt="hero-1"
                      className="w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
            <Image
              className="absolute bottom-0 left-0"
              src="/Images/Vector.png"
              alt="logo"
              width={1989}
              height={533}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
