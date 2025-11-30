import girl from "/girl_img.png";

export default function Herosection() {
  return (
    <div className="max-w-[1300px] min-h-[500px] mt-9 flex justify-around items-center gap-10 md:gap-auto flex-col md:flex-row  bg-[#0309320A] md:mx-[50px] py-5">
      <div className="w-auto md:w-[70%] lg:w-[60%] px-5">
        <h1 className="font-bold text-[30px] sm:text-[40px] lg:text-[50px] lg:leading-[57px] tracking-[1.2px]">
          Health Desk Clinic: All Natural Supplements
        </h1>
        <p className="text-[14px] sm:text-[17px] leading-6 tracking-[0.44px] mt-3">
          Health Care Desk is the premier choice for those seeking wellness
          through wholesome, superfood-enriched formulas that actually work. Our
          all-natural, organic health supplements are designed to give your body
          what it needs to thrive and optimize your health each day!
        </p>
        <button className="font-bold text-[18px] sm:text-[21px] lg:leading-[35px] tracking-[0.6px] text-white px-10 md:px-16 py-[15px] rounded-[46px] bg-[#1A69BE] mt-3">
          Shop Now
        </button>
      </div>
      <div>
        <img className="w-full" src={girl} alt="" />
      </div>
    </div>
  );
}
