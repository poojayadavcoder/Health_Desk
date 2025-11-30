import bg from "/bg.jpg";
import icon_a from "/icon_a.png";
import icon_b from "/icon_b.png";
import icon_c from "/icon_c.png";
import icon_d from "/icon_d.png";
import icon_e from "/icon_e.png";

export default function Brand() {
  const features = [
    { icon: icon_a, label: "All Natural" },
    { icon: icon_b, label: "Cruelty-Free" },
    { icon: icon_c, label: "Money Back Guarantee" },
    { icon: icon_d, label: "Giving back" },
    { icon: icon_e, label: "DNA Verified" },
  ];
  return (
    <section
      className="max-w-[1290px] min-h-[414px] bg-cover bg-center bg-no-repeat rounded-2xl flex justify-center items-center flex-col mx-3 md:mx-5 xl:mx-[70px] my-20 py-5"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <h1 className="font-bold text-[30px] lg:text-[35px] leading-[43px] tracking-[0.6px] text-center">
        A Brand That You Can Trust
      </h1>
      <p className="text-[18px] lg:text-[21px] leading-8 tracking-[0.6px] mt-2 text-center">
        Our results-driven supplements are made with premium & safe ingredients
      </p>
      <div className="flex items-center justify-center flex-wrap md:flex-nowrap gap-5 xl:gap-16 mt-[60px]">
        {features.map((item, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img
              src={item.icon}
              alt={item.label}
              className="w-[55px] h-[55px] object-contain"
            />
            <p className="mt-2 text-[#1A69BE] lg:text-[21px] lg:leading-[50px] tracking-[0%] font-medium">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
