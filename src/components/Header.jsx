import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "/logo.png";
import icon_img from "/icon_img.png";
import { FiMenu, FiX } from "react-icons/fi";
export default function Header() {
  const [open, setOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `font-normal text-[19px] tracking-[0.6px] ${
      isActive ? "text-blue-600" : "text-[#000000]"
    }`;

  const linkArray = [
    {
      link: "Home",
      href: "/",
    },
    {
      link: "Shop",
      href: "/shop",
    },
    {
      link: "About Us",
      href: "/about",
    },
    {
      link: "FAQ",
      href: "/faq",
    },
    {
      link: "Blog",
      href: "/blog",
    },
    {
      link: "Contact Us",
      href: "/contact",
    },
  ];

  return (
    <header
      className="h-[83px] flex justify-between items-center px-[3px] lg:pl-[60px] lg:pr-20 shadow-[0_4px_10px_rgba(0,0,0,0.15)]
"
    >
      <div className="overflow-hidden">
        <img className="w-[100px] h-[78px] object-contain" src={logo} alt="" />
      </div>
      <nav className="hidden md:flex justify-center items-center gap-7 lg:gap-[45px]">
        {linkArray.map((item, index) => (
          <NavLink to={item.href} key={index} className={linkClasses}>
            {item.link}
          </NavLink>
        ))}

        <img className="w-5 h-5 object-contain" src={icon_img} alt="" />
      </nav>

      <button
        className="md:hidden text-3xl cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>

      <div
        className={`absolute top-[83px] left-0 w-full bg-white shadow-lg md:hidden transition-all duration-300 ${
          open ? "max-h-[400px] py-4" : "max-h-0 overflow-hidden"
        }`}
      >
        <nav className="flex flex-col gap-4 px-6">
          {linkArray.map((item, index) => (
            <NavLink
              to={item.href}
              key={index}
              className={linkClasses}
              onClick={() => setOpen(false)}
            >
              {item.link}
            </NavLink>
          ))}
          <img className="w-6 h-6 object-contain mt-2" src={icon_img} alt="" />
        </nav>
      </div>
    </header>
  );
}
