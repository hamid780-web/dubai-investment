import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SingleStep from "./singleStep";
interface Step {
  img: string;
  icon: string;
  title: string;
  desc: string;
  step: string;
  sub: string;
}

const Our7StepSlider = () => {
  const steps: Step[] = [
    {
      img: "/images/Awesome Image.png",
      icon: "/images/i.svg",
      title: "Strategy Call",
      desc: "Analyze your goals and equity",
      step: "01",
      sub: "st step",
    },
    {
      img: "/images/Awesome Image(1).png",
      icon: "/images/i1.svg",
      title: "Financing",
      desc: "Access to local banks & best rates",
      step: "02",
      sub: "nd step",
    },
    {
      img: "/images/Awesome Image(2).png",
      icon: "/images/i2.svg",
      title: "Account Opening",
      desc: "Secure account for rentals",
      step: "03",
      sub: "rd step",
    },
    {
      img: "/images/Awesome Image(3).png",
      icon: "/images/i1.svg",
      title: "Property Selection",
      desc: "Only verified ready units",
      step: "04",
      sub: "nt step",
    },
    {
      img: "/images/Awesome Image.png",
      icon: "/images/i.svg",
      title: "Strategy Call",
      desc: "Analyze your goals and equity",
      step: "05",
      sub: "st step",
    },
    {
      img: "/images/Awesome Image(3).png",
      icon: "/images/i2.svg",
      title: "Property Selection",
      desc: "Only verified ready units",
      step: "06",
      sub: "nt step",
    },
    {
      img: "/images/Awesome Image(2).png",
      icon: "/images/i1.svg",
      title: "Account Opening",
      desc: "Secure account for rentals",
      step: "07",
      sub: "rd step",
    },
  ];
  return (
    <section className="section-cantainer ">
      <div className="lg:px-16 xl:px-20 md:px-10 px-5 w-full">
        <div className="font-poppins flex flex-col items-center justify-center gap-6 lg:gap-10 ">
          <h1 className="text-[30px] leading-[35px] max-w-[992px] text-center sm:text-[35px] sm:leading-[40px] md:text-[30px] md:leading-[35px] lg:text-[47px] lg:leading-[55px] xl:text-[52px] xl:leading-[57px] 2xl:text-[65px] 2xl:leading-[65px] font-bold">
            Our <span className="text-primary">7-Step</span> Process to Secure
            and Profitable Investments
          </h1>
          <div className="w-full flex flex-col justify-center items-center">
            <Carousel
              className="w-full "
              opts={{
                align: "start",
                dragFree: true,
                containScroll: "trimSnaps",
              }}
            >
              <CarouselContent className="flex lg:h-[750px] justify-start items-center w-full pl-5 sm:gap-0">
                {steps.map((item, index) => {
                  const even = index % 2 === 0;
                  return (
                    <CarouselItem
                      key={index}
                      className={`max-w-[470px] h-full flex py-16  ${
                        even ? "lg:items-end" : "lg:items-start "
                      }`}
                    >
                      <SingleStep
                        even={even}
                        item={item}
                        steps={steps.length - 1}
                        index={index}
                      />
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Our7StepSlider;
