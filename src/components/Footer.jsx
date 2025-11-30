import footer_logo from "/footer_logo.png";
import footer_bottom from "/footer_bottom.png";
export default function Footer() {
  return (
    <footer className="w-full bg-[#F2F3F5] text-gray-800 mt-[100px]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 py-18 px-6 ">
        <div>
          <h2 className="font-medium text-[22px] leading-[30px]">
            Have a Question?
          </h2>
          <p className="mt-2 text-[18px] leading-[31px] font-light opacity-80">
            Check out our FAQs where we answer the most commonly asked questions
          </p>
          <button className="w-[203px] h-10 mt-4 border-[1.2px] border-[#1A69BE] text-[#1A69BE] text-[19px] leading-10  rounded-md">
            Read FAQs
          </button>
        </div>

        <div>
          <h2 className="font-medium text-[23px] leading-[30px]">
            Connect With Us
          </h2>
          <p className="mt-2 text-[18px] leading-[31px] font-light opacity-80">
            Enjoy free shipping for all orders.
          </p>
          <p className="text-xl font-bold mt-3">1-800-822-7777</p>
        </div>

        <div>
          <h2 className="font-medium text-[23px] leading-[30px]">
            We're Social
          </h2>
          <p className="mt-2 text-[18px] leading-[31px] font-light opacity-80">
            Like us, love us, follow us!
          </p>
        </div>
      </div>

      <div className="bg-[#1A69BE] py-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div>
            <h3 className="text-white text-[25px] lg:text-[34px] font-medium">
              Let's Grow Together
            </h3>
            <p className="text-blue-100 text-[17px]">
              We'll keep it simple. Only the news and updates you need.
            </p>
          </div>

          <div className="flex w-full md:w-auto border border-white">
            <input
              type="text"
              placeholder="Please Enter Your Email"
              className="w-full md:w-[350px] px-4 py-2 rounded-l-md outline-none"
            />
            <button className="bg-white px-5 py-2 font-semibold ">
              Submit
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 px-6 ">
        <div className="py-10">
          <div className="w-[203px] h-[40px] flex justify-center items-center overflow-hidden">
            <img src={footer_logo} alt="logo" className="w-15 mb-3" />
          </div>
          <p className="text-[17px] leading-[170%] mt-3">
            Address: 7823 Red Oak Trail, Austin, TX, 78745, United States
          </p>
          <p className="text-[17px] leading-[170%] mt-2">
            Phone: (512) 555-2376
          </p>
          <p className="text-[17px] leading-[170%]">
            Email: Ereforce@outlook.com
          </p>
        </div>

        <div className="md:border-l md:border-black border-r-0 border-y-0 md:px-5 pt-3 md:pt-20">
          <h3 className="font-semibold text-lg mb-3 text-[#1A69BE] leading-[23px]">
            Our Products
          </h3>
          <ul className="space-y-1 text-[#5C5C5C]">
            <li>Vita Renew</li>
            <li>Testobites</li>
            <li>Audizen</li>
            <li>Nerve Flow</li>
            <li>Uro flow</li>
          </ul>
        </div>

        <div className="md:pt-20">
          <h3 className="font-semibold text-lg mb-3 invisible md:visible">.</h3>
          <ul className="space-y-1 text-[#5C5C5C]">
            <li>Vita Renew</li>
            <li>Testobites</li>
            <li>Audizen</li>
            <li>Nerve Flow</li>
            <li>Memof</li>
          </ul>
        </div>

        <div className=" md:pt-20">
          <h3 className="font-semibold text-lg mb-3 invisible md:visible">.</h3>
          <ul className="space-y-1 text-[#5C5C5C]">
            <li>Vita Renew</li>
            <li>Testobites</li>
            <li>Audizen</li>
            <li>Nerve Flow</li>
            <li>Derma care</li>
          </ul>
        </div>
      </div>

      <div className="text-center px-6 py-6 bg-[#E7E6E6] mt-5">
        <p className="text-gray-600 text-sm w-[90%] lg:w-[50%] mx-auto">
          These statements have not been evaluated by the Food and Drug
          Administration. These products are not intended to diagnose, treat,
          cure or prevent any disease.
        </p>

        <div className="flex justify-center items-center gap-4 my-4">
          <img src={footer_bottom} alt="" />
        </div>

        <div className="flex justify-between items-center gap-3 flex-col md:flex-row max-w-6xl mx-auto text-sm text-gray-600 mt-6 pt-4">
          <p>© 2025, Health Desk Clinic. All Rights Reserved.</p>

          <div className="flex gap-4">
            <a href="#">Terms And Conditions</a>
            <span className="text-gray-400">|</span>
            <a href="#">Privacy Policy</a>
            <span className="text-gray-400">|</span>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
