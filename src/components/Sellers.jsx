import { FaStar } from "react-icons/fa";
import box_a from "/box_a.png";
import box_b from "/box_b.png";
import box_c from "/box_c.png";
import box_d from "/box_d.png";
import box_e from "/box_e.png";

export default function Sellers() {
  const products = [
    {
      name: "Dent Pure",
      img: box_a,
    },
    {
      name: "True Fem",
      img: box_b,
    },
    {
      name: "Vita Renew",
      img: box_c,
    },
    {
      name: "ProstaZen",
      img: box_d,
    },
    {
      name: "Nerve Freedom",
      img: box_e,
    },
  ];

  return (
    <section className="mb-5 px-7">
      <h1 className="font-bold text-[30px] lg:text-[43px] leading-[53px] tracking-[0.6px] pb-5">
        Our Best Sellers
      </h1>
      <p className="text-[18px] lg:text-[22px] leading-7 tracking-[0%] pb-5">
        Formulated with science-backed all-natural ingredients, our unique
        supplements support holistic health, healing & wellness.
      </p>
      <div className="font-bold md:text-[21px] md:leading-[23px] tracking-[0.6px] flex flex-wrap sm:flex-nowrap gap-1 sm:gap-3">
        <span>Results-Driven</span>
        <span>
          <span className="font-light">|</span>All-Natural
        </span>
        <span>
          <span className="font-light">|</span>Non-GMO
        </span>
        <span>
          <span className="font-light">|</span>Cruelty-Free
        </span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-5 mt-12">
        {products.map((item, index) => (
          <div key={index} className="w-auto flex flex-col items-center">
            <div className="w-full min-h-[200px] bg-[#F4F6FA] rounded-xl shadow hover:shadow-md transition-all flex items-center justify-center">
              <img
                src={item.img}
                alt={item.name}
                className="w-[234px] h-[310px] object-contain"
              />
            </div>

            <h3 className="mt-4 text-[22px] leading-[31px] tracking-0 font-bold text-[#000000] text-center">
              {item.name}
            </h3>

            <div className="flex gap-1 mt-1 text-yellow-500">
              <FaStar size={16} />
              <FaStar size={16} />
              <FaStar size={16} />
              <FaStar size={16} />
              <FaStar size={16} />
            </div>

            <button
              className="mt-4 border border-blue-500 font-normal 
            px-5 py-1  text-[21px] leading-[30px] tracking-[0%]
             hover:bg-blue-50 transition-all text-[#1A69BE]"
            >
              Shop Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
