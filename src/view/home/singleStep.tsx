import React from "react";
import Image from "next/image";

interface Step {
  img: string;
  icon: string;
  title: string;
  desc: string;
  step: string;
  sub: string;
}
interface SingleStepProps {
  even: boolean;
  steps: number;
  index: number;
  item: Step;
}

const SingleStep = ({ item, even, steps, index }: SingleStepProps) => {
  return (
    <div className="w-full flex flex-col justify-center items-center relative select-none">
      <div className=" flex flex-col justify-start items-baseline gap-12">
        <div className="w-[252px] h-[252px] relative">
          <div className="absolute top-0 left-0 w-full h-full border-2 border-primary rounded-tr-[37.87px] rounded-bl-[37.87px] rounded-tl-[37.87px] z-[-14] rotate-12" />
          <Image
            src={item.img}
            alt="step"
            className="w-full h-full object-cover rounded-tr-[37.87px]  rounded-bl-[37.87px] rounded-tl-[37.87px]"
            width={252}
            height={252}
          />
          <div className="absolute bg-primary top-0 left-0 w-[110px] h-[110px] sm:w-[126.25px] sm:h-[126.25px] border-2 border-primary rounded-tr-[63.12px] rounded-bl-[63.12px] rounded-tl-[63.12px] flex justify-center items-center top-[-50px] left-[-20px] sm:left-[-80px]">
            <Image src={item.icon} alt="icon" width={63.12} height={63.63} />
          </div>
        </div>
        <div className="w-full sm:w-[330px] flex flex-col justify-between items-center lg:h-[266px]  sm:h-[200px] border-b-2 border-white">
          <div className="w-full flex flex-col justify-start items-baseline gap-5">
            <h3 className="text-[24px] leading-[24.3px] md:text-[26px] md:leading-[26.3px] lg:text-[28px] lg:leading-[28.3px] xl:text-[30.3px] xl:leading-[30.3px] font-semibold">
              {item.title}
            </h3>
            <p className="text-[16px] leading-[25px] md:text-[18px] md:leading-[30px] lg:text-[20px] lg:leading-[33px] xl:text-[21.46px] xl:leading-[35.35px] font-normal">
              {item.desc}
            </p>
          </div>
          <div className="w-full flex flex-col justify-end items-baseline">
            <div className="flex gap-2 items-center overflow-hidden">
              <h4 className="text-[80px] lg:text-[90.9px] lg:leading-[101px] font-semibold mb-[-50px] lg:mb-[-35px]">
                {item.step}
              </h4>
              <p className="font-semibold text-[20px] leading-[20px] lg:text-[27.77px] lg:leading-[27.77px] text-primary mb-[-40px] lg:mb-[-25px]">
                {item.sub}
              </p>
            </div>
          </div>
        </div>
      </div>
      {even ? (
        <>
          <div
            className={`w-1/2 border-dashed border-white border-[3px] absolute top-[110px] rotate-[20deg] left-[-22px] -z-10 ${
              index == 0 ? "hidden" : "hidden lg:block"
            }`}
          ></div>
          <div
            className={`w-1/2  border-dashed border-white border-[3px] absolute top-[160.25px] rotate-[-20deg] right-0 -z-10  ${
              index == steps ? "hidden" : "hidden lg:block"
            }`}
          ></div>
        </>
      ) : (
        <>
          <div
            className={`w-1/2  border-dashed border-white border-[3px] absolute top-[135px] rotate-[-20deg] left-[-22px] -z-10  ${
              index == 0 ? "hidden" : "hidden lg:block"
            }`}
          ></div>
          <div
            className={`w-1/2  border-dashed border-white border-[3px] absolute top-[85px] rotate-[20deg] right-0 -z-10 ${
              index == steps ? "hidden" : "hidden lg:block"
            }`}
          ></div>
        </>
      )}
    </div>
  );
};

export default SingleStep;
