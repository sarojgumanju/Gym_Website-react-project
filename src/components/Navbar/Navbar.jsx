import { useState } from "react";
import { logo } from "../../images";
import { BsFillTelephoneFill } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { IoMenu } from "react-icons/io5";
import { Navlnks } from "../../constants/Navlinks";
import { DarkMode, ResponsiveMenu } from "../index";

const Navbar = () => {
  // let a = false;
  // b = a;
  // onclick
  // b = !a;
  // a = b;

  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  return (
    <div className="shadow-md relative bg-white dark:bg-black  dark:text-white ">
      <div className="container">
        <div className=" flex item-center justify-between">
          <div className="hidden sm:flex items-center gap-4 font-semibold text-gray-black cursor-pointer">
            <BsFillTelephoneFill className="text-2xl" />
            <span className="hover:text-primary">9861250274</span>
          </div>

          <div>
            <img
              src={logo}
              alt="logo"
              className="w-16 absolute top-0 sm:left-1/2 z-10"
            />
          </div>

          <ul className="hidden sm:flex gap-7 items-center">
            {Navlnks.map((data) => (
              <li key={data.id} className="py-4">
                <a
                  href={data.link}
                  className="hover:text-primary 
                             font-display capitalize
                             duration-500 cursor-pointer"
                >
                  {data.name}
                </a>
              </li>
            ))}
            <DarkMode />
          </ul>
          <div className=" flex sm:hidden gap-4 py-6">
            <DarkMode />
            {showMenu ? (
              <IoClose
                className="text-2xl cursor-pointer"
                onClick={toggleMenu}
              />
            ) : (
              <IoMenu
                className="text-2xl cursor-pointer"
                onClick={toggleMenu}
              />
            )}
          </div>
        </div>
      </div>
      <ResponsiveMenu data={showMenu}  />
    </div>
  );
};

export default Navbar;
