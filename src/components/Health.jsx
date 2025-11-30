import img1 from "/image_1.jpg";
import img2 from "/image_2.jpg";
import img3 from "/image_3.jpg";

export default function Health() {
  const data = [
    {
      img: img1,
      title: "100% Natural Components",
      subtitle: "Nature-Powered Wellness You Can Trust",
      desc: "We harness the goodness of nature to create supplements enriched with premium, research-backed superfood extracts. Each formula is carefully crafted to promote overall vitality and deliver proven health benefits. At Health Desk Care, we uphold the highest standards of quality, safety, and regulatory compliance, ensuring every product you choose is both effective and trustworthy.",
    },
    {
      img: img2,
      title: "Research-Backed Formulations",
      subtitle: "Formulated with Clinically Tested Ingredients",
      desc: "We combine the expertise of our physicians with the latest health data and medical research, ensuring every supplement is thoughtfully formulated for maximum benefit.",
    },
    {
      img: img3,
      title: "Eco-Conscious Manufacturing",
      subtitle: "Sustainable from Source to Shelf",
      desc: "Our supplements are crafted in certified facilities that meet and exceed industry standards — ensuring exceptional quality while minimizing environmental impact. Through eco-friendly processes and a commitment to reducing our carbon footprint, we create wellness solutions that are as good for the planet as they are for you.",
    },
  ];
  return (
    <section className="px-5">
      <h1 className="font-bold text-[33px] lg:text-[43px] leading-[53px] tracking-[0.6px] w-full md:w-[70%] lg:w-[60%] text-center mx-auto">
        Health Care Desk The Future Of Smart Health
      </h1>
      <p className="max-w-[1100px] mx-auto font-light text-[18px] lg:text-[21px] leading-[31px] tracking-[0.6px] mt-10">
        At Health Care Desk, we are committed to producing supplements that
        harness the power of all-natural superfoods. Our products help support
        the body's natural processes, improving our customers' quality of life.
      </p>
      <div className="mt-12 flex justify-center items-center gap-[100px] flex-col">
        {data.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-start gap-10 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-[300px] md:w-[40%] h-auto rounded-xl object-cover mx-auto"
            />
            <div className="md:w-[55%]">
              <h2 className="text-[28px] md:text-[33px] leading-[45px] tracking-[0%] md:text-3xl font-bold text-[#000000]">
                {item.title}
              </h2>

              <p className="text-[18px] md:text-[21px] font-medium mt-1 leading-[31px] tracking-[0.6px]">
                {item.subtitle}
              </p>

              <p className=" mt-3 lg:mt-[50px] font-light text-[17px] lg:text-[19px] leading-[31px] tracking-[0.6px]">
                {item.desc}
              </p>

              <button
                className="mt-6 border border-[#1A69BE] text-[#1A69BE] 
            px-6 rounded-lg hover:bg-blue-50 transition-all font-normal leading-10 tracking-[0%]"
              >
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
