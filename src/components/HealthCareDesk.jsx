import logo_a from "/logo_a.png";
import logo_b from "/logo_b.png";
import logo_c from "/logo_c.png";
import logo_d from "/logo_d.png";
import bg from "/bg_2.jpg";

export default function HealthCareDesk() {
  const images = [logo_a, logo_b, logo_c, logo_d];
  return (
    <section
      className="max-w-[1290px] min-h-[414px] bg-cover bg-center bg-no-repeat rounded-2xl flex justify-center items-center flex-col mx-5 md:mx-10 lg:mx-[70px] my-[50px] p-4"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <h1 className="font-bold text-[30px] lg:text-[43px] leading-[53px] text-white text-center">
        Our Charitable Initiatives <br></br> Health Care Desk Gives Back
      </h1>
      <p className="text-white text-[18px] lg:text-[21px] leading-8 w-[90%] text-center mt-[20px]">
        At Health Care Desk, a portion of our profits are committed to
        supporting charities and global health research initiatives.
      </p>
      <div className="flex justify-center items-center flex-wrap md:flex-nowrap gap-[30px] lg:gap-[60px] mt-15">
        {images.map((img, index) => (
          <div key={index}>
            <img className="h-[50px] object-contain" src={img} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}
