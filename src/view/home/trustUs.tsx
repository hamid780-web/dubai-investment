import React from "react";
import Image from "next/image";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import { Button } from "@/components/ui/button";

const TrustUs = () => {
  interface card {
    id: number;
    title: string;
    dec: string;
    img: string;
  }
  const cards: card[] = [
    {
      id: 1,
      title: "Local bank financing",
      dec: "up to 65%",
      img: "/Images/card-icon-1.svg",
    },
    {
      id: 2,
      title: " Full contract review & negotiation",
      dec: "",
      img: "/Images/card-icon-2.svg",
    },
    {
      id: 3,
      title: "Bank account setup in Dubai",
      dec: "",
      img: "/Images/card-icon-3.svg",
    },
    {
      id: 4,
      title: "No off-plan risks",
      dec: "",
      img: "/Images/card-icon-4.svg",
    },
  ];

  return (
    <section className="section-cantainer bg-primary">
      <div className="lg:px-16 xl:px-20 md:px-10 px-5 w-full">
        <div className="font-poppins flex flex-col items-center justify-center ">
          <div className="max-w-[620px] flex flex-col items-center justify-center text-center gap-6">
            <h1 className=" font-bold text-[32px] leading-[40px] sm:text-[40px] sm:leading-[50px]  lg:text-[38px] lg:leading-[48px] xl:text-[48px] xl:leading-12 2xl:text-[56px] 2xl:leading-14 tracking-[-1.8px] ">
              Why Investors Trust Us
            </h1>

            <p className="text-[14px] leading-[24px] font-normal sm:text-[16px] sm:leading-[26px] md:text-[13px] md:leading-[22px] lg:text-[16px] lg:leading-[26px] xl:text-[18px] xl:leading-[28px]">
              We are not brokers — we’re independent investment advisors. Our
              goal: make your Dubai investment safe, transparent, and
              profitable. We represent your interests, not a developer’s.
            </p>
          </div>
          <div className=" pt-9 w-full text-center ">
            <p className=" uppercase leading-[18px] font-bold tracking-[1.8px] pb-6 ">
              Benefits
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
              {cards.map((item, index) => (
                <div
                  key={item.id}
                  className="flex flex-col items-center text-center justify-center gap-4 bg-black w-full lg:max-w-[300px] min-h-[281px] rounded-tl-[30px] rounded-bl-[30px] rounded-tr-[30px] px-2"
                >
                  <div className="flex max-w-[61px] min-w-[61px] h-[100px] justify-center items-center">
                    <Image
                      src={item.img}
                      alt="logo"
                      width={61.41}
                      height={52.24}
                    />
                  </div>
                  <h1 className="text-[24px] leading-[24.3px]   lg:text-[20px] lg:leading-[25.3px] xl:text-[22.3px] xl:leading-[27.3px] font-semibold">
                    {item.title}
                  </h1>
                  <p className="text-[14px] leading-[24px] md:text-[15px] md:leading-[25px] xl:text-[17px] xl:leading-[27px] font-normal">
                    {item.dec}
                  </p>
                  <PiDotsThreeOutlineFill
                    size={28}
                    className="text-[#FFFFFF7A] ;
"
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center pt-14 w-full">
              <Button className="bg-black hover:text-white   rounded-tr-[80px] rounded-bl-[50px] rounded-tl-[50px]  font-bold text-[15px] sm:text-[16px] md:text-[14px] lg:text-[15px]  px-6 sm:py-5 md:py-6 md:px-8 lg:py-[28px] text-primary   ">
                Start Free Analysis
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustUs;
