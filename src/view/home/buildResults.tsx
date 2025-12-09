import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const BuildResults = () => {
  interface card {
    id: number;
    title: string;
    dec: string;
    img: string;
  }

  const cards: card[] = [
    {
      id: 1,
      title: "Entrepreneur — Munich",
      dec: "8% ROI • Financing in 3 weeks",
      img: "/images/Frame.svg",
    },
    {
      id: 2,
      title: "Engineer — Hamburg",
      dec: "Apartment with long-term tenant",
      img: "/images/Icon.svg",
    },
    {
      id: 3,
      title: "Family — Cologne",
      dec: "65% financing • Rented immediately",
      img: "/images/Frame(1).svg",
    },
  ];
  return (
    <section className="section-cantainer ">
      <div className=" w-full">
        <div className="font-poppins flex flex-col items-center justify-center  w-full  ">
          <div className="gap-5 md:gap-10 w-full flex flex-col items-center">
            <h1 className="text-[30px] leading-[35px] sm:text-[35px] sm:leading-[40px] md:text-[30px] md:leading-[35px] lg:text-[47px] lg:leading-[55px] xl:text-[52px] xl:leading-[57px] 2xl:text-[65px] 2xl:leading-[65px] font-bold">
              Proven Results That Build Trust
            </h1>
            <p className="text-[14px]  leading-[24px] font-normal sm:text-[16px] tracking-[0px] sm:leading-[26px] md:text-[13px] md:leading-[22px] lg:text-[16px] lg:leading-[26px] xl:text-[18px] xl:leading-[28px]">
              Without Dubai Investment Guide, I would never have invested
              abroad.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 w-full lg:rounded-tl-[37.8px]  bg-white">
              {cards.map((item, index) => {
                const newIndex = index % 2 === 0;
                return (
                  <div
                    key={item.id}
                    className={`${
                      newIndex
                        ? "bg-primary lg:rounded-tl-[37.8px]"
                        : "bg-white"
                    } flex p-5 xl:p-10 2xl:p-15 items-center justify-start w-full gap-5 `}
                  >
                    <div
                      className={`${
                        newIndex ? "bg-white" : "bg-[#F4F1FA]  "
                      }   h-[75px] w-[75px] md:h-[88px] md:w-[88px] lg:h-[75px] lg:w-[75px] 2xl:h-[88px] 2xl:w-[88px]  rounded-tl-full rounded-bl-full rounded-tr-full flex justify-center items-center`}
                    >
                      <Image src={item.img} alt="logo" width={46} height={46} />
                    </div>
                    <div className="w-full flex flex-col justify-center items-baseline">
                      <p
                        className={`${
                          newIndex ? "text-white" : "text-black"
                        } text-[16px] sm:text-[18px] md:text-[20px] lg:text-[18px] xl:text-[22px] 2xl:text-[25px] font-semibold text-start`}
                      >
                        {item.title}
                      </p>
                      <p
                        className={`${
                          newIndex ? "text-white" : "text-[#75727B]"
                        } text-[12px] sm:text-[14px] md:text-[16px] lg:text-[14px] xl:text-[18px] 2xl:text-[21.42px] text-start`}
                      >
                        {item.dec}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mx-auto relative aspect-1619/700 md:aspect-1619/605 w-full md:w-[84.32%] max-w-full flex md:rounded-bl-[60px] md:rounded-tr-[60px] overflow-hidden">
            <video
              src="/videos/dubai.mp4"
              muted
              className="w-full h-full relative  object-cover "
            ></video>
            <button className="absolute inset-0 flex items-center justify-center cursor-pointer">
              <div className="bg-white text-primary rounded-full text-[20px] md:text-3xl  w-[50px] h-[50px] md:w-[70px] md:h-[70px] xl:w-[100px] xl:h-[100px] flex items-center justify-center">
                ▶
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildResults;
