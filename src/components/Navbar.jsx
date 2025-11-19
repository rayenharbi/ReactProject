import React, { useState } from "react";
import { logo, menu, close } from "../assets";
import { styles } from "../styles";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);

  const navLinks = [
    { id: "/", title: "Home" },
    { id: "subjects", title: "Subjects" },
    { id: "students", title: "Students" },
    { id: "instructors", title: "Instructors" },
    {id:"about",title:"About"},
  ];

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-2 fixed top-0 z-20 bg-secondary`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        {/* LOGO + TITLE */}
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("Home");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="logo" className="w-20 h-20 object-contain" />

          {/* Title closer to logo */}
          <p className="text-white text-[18px] font-bold cursor-pointer rounded-md px-2">
            PFE Manager
          </p>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-white" : "text-gray-300"
              } hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(link.title)}
            >
              <Link to={`/${link.id === "/" ? "" : link.id}`}>
                {link.title}
              </Link>
            </li>
          ))}

          <li>
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Login
            </Link>
          </li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer"
            onClick={() => setToggle(!toggle)}
          />

          {/* MOBILE MENU */}
          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 bg-gradient-to-b from-gray-900 to-gray-700 absolute top-20 right-0 mx-4 my-2 min-w-[160px] z-10 rounded-xl`}
          >
            <ul className="list-none flex flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title ? "text-white" : "text-gray-300"
                  } text-[16px] font-medium cursor-pointer`}
                  onClick={() => {
                    setActive(link.title);
                    setToggle(false);
                  }}
                >
                  <Link to={`/${link.id === "/" ? "" : link.id}`}>
                    {link.title}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-3 py-2 rounded-md block text-center hover:bg-blue-700"
                  onClick={() => setToggle(false)}
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
