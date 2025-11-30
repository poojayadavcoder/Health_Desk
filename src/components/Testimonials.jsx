import img_1 from "/testi_img_1.png";
import img_2 from "/testi_img_2.png";
import img_3 from "/testi_img_3.png";
import bg from "/bg_3.png";
import health_img from "/health_img.png";
import {
  FaFacebookF,
  FaTwitter,
  FaTelegramPlane,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Testimonials() {
  const data = [
    {
      img: img_1,
      title: "TestoBites",
      rating: 5,
      text: "TestoBites has been a game changer when it comes to my stamina and energy levels. I can truly feel a difference in my sex drive and virility as well. Highly recommended.",
      name: "Ryan R.",
    },
    {
      img: img_2,
      title: "Vita Renew",
      rating: 5,
      text: "My pain therapist recommended this product to me and I was surprised by how well it worked. I can see a marked improvement in my Skin Care.",
      name: "Jamie Fields",
    },
    {
      img: img_3,
      title: "Nerve Freedom",
      rating: 5,
      text: "I have been an RN for 20 years and love helping people find solutions to their health issues.NF Product is the best natural product for neuropathy pain hands down.",
      name: "Anonymous",
    },
  ];
  return (
    <section className="my-20">
      <h1 className="text-center font-bold text-[30px] lg:text-[43px] leading-[53px] tracking-[0.6px]">
        Verified Customer Testimonials
      </h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[50px] md:gap-8 place-items-center mt-[100px] mx-2">
        {data.map((item, index) => (
          <div
            key={index}
            className="w-full bg-[#E9F7FA] rounded-xl shadow-md px-2 lg:px-6 py-4 relative bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bg})` }}
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-24 absolute -top-8 left-0"
            />

            <div className="lg:ml-20 mt-[50px] lg:mt-0">
              <h3 className="text-[21px] leading-[31px] font-bold ">
                {item.title}
              </h3>

              <div className="flex mt-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>

              <p className="mt-4 font-light text-[16px] lg:text-[18px] leading-[31px]">
                {item.text}
              </p>
            </div>
            <p className="mt-5 text-[16px] lg:text-[18px] leading-[31px]">
              - {item.name}
            </p>
          </div>
        ))}
      </div>
      <div className="flex justify-center flex-col items-center ">
        <img
          className="w-[200px] md:w-[238px] mx-auto"
          src={health_img}
          alt=""
        />
        <button className="w-[200px]  h-[43px] text-[21px] leading-[41px] text-[#1A69BE] border-[1.2px] border-[#1A69BE]">
          Follow Us
        </button>
        <div className="flex items-center gap-4 mt-5">
          {[
            <FaFacebookF size={20} />,
            <FaTwitter size={20} />,
            <FaTelegramPlane size={20} />,
            <FaLinkedinIn size={20} />,
          ].map((icon, index) => (
            <Link
              className="w-10 h-10 bg-[#2AABED] text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition"
              to=""
              key={index}
            >
              {icon}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
