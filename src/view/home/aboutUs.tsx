import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const AboutUs = () => {
  return (
    <section className="section-cantainer bg-primary">
      <div className="lg:px-16 xl:px-20 md:px-10 px-5 w-full">
        <div className="font-poppins flex flex-col items-center justify-center  gap-5 md:gap-10  ">
          <h1 className=" text-secondary font-bold text-[32px] leading-[40px] sm:text-[40px] sm:leading-[50px]  lg:text-[38px] lg:leading-[48px] xl:text-[48px] xl:leading-16 2xl:text-[57px] 2xl:leading-20 tracking-[-1.8px] ">
            About Us
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 w-full  gap-6 lg:gap-10 items-center justify-center">
            <div className="w-full flex flex-col justify-center items-center ">
              <div className="w-full flex flex-col justify-center items-center">
                <div className="w-full  flex items-end  gap-5 lg:gap-0 pb-[100px]">
                  <div className="w-full">
                    <Image
                      src="/images/aboutus-1.png"
                      alt="Team"
                      width={357}
                      height={482}
                      className="rounded-tl-[21.87px] rounded-tr-[21.87px] rounded-bl-[21.87px]"
                    />
                  </div>
                  <div className="w-full">
                    <Image
                      src="/images/aboutus-2.png"
                      alt="Team"
                      width={394}
                      height={400}
                      className="rounded-tl-[21.87px] rounded-tr-[21.87px] rounded-bl-[21.87px] z-10 ml-[-80px] mb-[-80px] w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full gap-4 flex flex-col ">
              <div className="text-[30px] leading-[35px] sm:text-[35px] sm:leading-[40px] md:text-[30px] md:leading-[35px] lg:text-[47px] lg:leading-[55px] xl:text-[52px] xl:leading-[57px] 2xl:text-[65px] 2xl:leading-[65px] font-bold">
                <h1>
                  <span className="text-secondary">
                    Real Experience. <br />
                  </span>{" "}
                  Real Expertise. <br />
                  <span className="text-secondary"> Real Independence.</span>
                </h1>
              </div>
              <div className="space-y-4">
                <p className="text-[14px] text-black leading-[24px] font-normal sm:text-[16px] sm:leading-[26px] md:text-[13px] md:leading-[22px] lg:text-[16px] lg:leading-[26px] xl:text-[18px] xl:leading-[28px]">
                  Experienced team from Germany & Dubai. They personally bought,
                  rented & managed properties in Dubai — so they know the market
                  first-hand. No off-plan projects, no commissions, no pressure.
                </p>
                <p className="leading-[28px]  text-[15px]">
                  “I treat every investment as if it were my own.” — Martin
                  Krygier, Founder
                </p>
                <Button className="bg-black hover:text-white   rounded-tr-[80px] rounded-bl-[50px] rounded-tl-[50px]  font-bold text-[15px] sm:text-[16px] md:text-[14px] lg:text-[15px]  px-6 sm:py-5 md:py-6 md:px-8 lg:py-[28px] text-primary   ">
                  About Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
