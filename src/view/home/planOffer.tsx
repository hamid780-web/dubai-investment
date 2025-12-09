import React from "react";
import { Button } from "@/components/ui/button";

const PlanOffer = () => {
  interface OffPlan {
    id: number;
    title: string;
  }
  interface OReadyProperty {
    id: number;
    title: string;
  }
  const OffPlan: OffPlan[] = [
    { id: 1, title: "Completion: 2–5 years" },
    { id: 2, title: "Rental Income: None" },
    { id: 3, title: "Control: Low" },
    { id: 4, title: "Risk: High" },
    { id: 5, title: "Financing: Rare" },
  ];
  const OReadyProperty: OReadyProperty[] = [
    { id: 1, title: "Immediate" },
    { id: 2, title: "From Day 1" },
    { id: 3, title: "Full" },
    { id: 4, title: "Low" },
    { id: 5, title: "Up to 65%" },
  ];

  return (
    <section className="section-cantainer md:bg-[linear-gradient(to_bottom,#C6A25A_50%,black_50%)] bg-black">
      <div className="font-poppins flex flex-col items-center justify-center w-full ">
        <div className="w-full text-center rounded-bl-[30px] gap-6 lg:gap-10 flex flex-col justify-center items-center">
          <h1 className="  font-bold text-[32px] leading-[40px] sm:text-[40px] sm:leading-[50px]  lg:text-[38px] lg:leading-[48px] xl:text-[48px] xl:leading-12 2xl:text-[56px] 2xl:leading-14 tracking-[-1.8px]">
            Why We{" "}
            <span className="md:text-black text-primary">Don’t Offer</span>{" "}
            Off-Plan Projects
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center w-full ">
            <div className="w-full flex flex-col justify-center items-center">
              <h3 className="text-[25px] md:text-[28px] lg:text-[30px] 2xl:text-[35px] font-semibold mb-4 md:text-black text-primary text-center">
                Off-Plan
              </h3>
              <div className=" px-7 sm:pl-14 md:px-7 lg:pl-14 w-full bg-gradient-to-r from-[#1c1c1c] to-[#c6a25a] py-7 rounded-tl-[30px] rounded-bl-[30px] ">
                <ul className="space-y-3">
                  {OffPlan.map((item) => (
                    <li
                      key={item.id}
                      className="bg-white text-black  py-3 px-5 rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[30px] text-start"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Ready Property */}
            <div className="w-full flex flex-col justify-center items-center">
              <h3 className="text-[25px] md:text-[28px] lg:text-[30px] 2xl:text-[35px] font-semibold mb-4 md:text-black text-center">
                Ready Property
              </h3>
              <div className=" w-full px-7 sm:pr-14 md:px-7 lg:pr-14 bg-gradient-to-r from-[#c6a25a] to-[#1c1c1c] py-7 rounded-tr-[30px]">
                <ul className="space-y-3">
                  {OReadyProperty.map((item) => (
                    <li
                      key={item.id}
                      className="bg-white text-black  py-3 px-5 rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[30px] text-start "
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div>
            <Button className="bg-primary hover:text-black   rounded-tr-[80px] rounded-bl-[50px] rounded-tl-[50px]  font-bold text-[15px] sm:text-[16px] md:text-[14px] lg:text-[15px]  px-6 sm:py-5 md:py-6 md:px-8 lg:py-[28px] text-white">
              I Want Immediate ROI
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanOffer;
