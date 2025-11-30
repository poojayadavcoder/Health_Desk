import icon_1 from "/icon_1.png";
import icon_2 from "/icon_2.png";
import icon_3 from "/icon_3.png";
import icon_4 from "/icon_4.png";
import icon_5 from "/icon_5.png";

export default function CategorySection() {
  const categories = [
    {
      icon: icon_1,
      title: "Weight Loss",
      desc: "Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you.",
    },
    {
      icon: icon_2,
      title: "Nerve Pain",
      desc: "Find relief with nerve pain products formulated to soothe discomfort and support healthy nerve function.",
    },
    {
      icon: icon_3,
      title: "Skin Care",
      desc: "Explore premium skincare products that nourish, protect, and enhance your natural glow.",
    },
    {
      icon: icon_4,
      title: "Men’s Health",
      desc: "Discover men's health products designed to boost energy, strength, and overall well-being.",
    },
    {
      icon: icon_5,
      title: "Women's Health",
      desc: "Explore women's health products that support hormonal balance and overall wellness.",
    },
  ];
  return (
    <section className="mt-[73px] ">
      <h1 className="font-bold text-[35px] md:text-[43px]  leading-[53px] tracking-[0.6px] text-center w-full md:w-[70%] lg:w-[60%] mx-auto px-2 ">
        Nutrition Solutions for Your Complete Well-Being
      </h1>
      <div className="w-full overflow-x-auto scrollbar-hide my-[55px]">
        <div className="flex gap-6 px-6 py-4 snap-x snap-mandatory">
          {categories.map((item, index) => (
            <div
              key={index}
              className="min-w-[260px] max-w-[260px] bg-[#EDF9F6] rounded-2xl p-6 flex flex-col gap-4 snap-start shadow-sm hover:shadow-md transition-all"
            >
              <div
                className={`w-[62px] h-[62px] ${
                  index == 0 && "bg-purple-400/10"
                } ${
                  index == 1 ? "bg-purple-400/10" : "bg-blue-400/10"
                }  rounded-full flex items-center justify-center shadow`}
              >
                <img
                  className="w-[31px] h-[31px] object-contain opacity-100"
                  src={item.icon}
                  alt=""
                />
              </div>

              <h3 className="text-lg font-medium text-gray-900 leading-4 tracking-[0px] poppins">
                {item.title}
              </h3>

              <p className="text-[10px] leading-[15px] tracking-0 text-[#6C87AE] sora">
                {item.desc}
              </p>

              <button className="mt-auto w-full bg-linear-to-r from-[#3A8EF6] to-[#6F3AFA] text-white py-2 rounded-[77px] font-medium hover:opacity-90 transition-all">
                Buy now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
