import { useNavigate } from "react-router";
import qricon from "../img/qr.ico";
import { motion } from "framer-motion";
//SVGS
import { GiHamburgerMenu } from "react-icons/gi";
import { FaHome } from "react-icons/fa";
import { TbIcons } from "react-icons/tb";
import { MdPermContactCalendar } from "react-icons/md";
import { IoIosContact } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
//HOOKS
import { useState } from "react";
import { textAnimRev } from "../animation";
const Nav = () => {
  const navigate = useNavigate();
  const [sideBar, setSideBar] = useState(false);
  return (
    <div className=" min-h-[10vh]     flex justify-between items-center px-10 border-b sm:px-30 ">
      <motion.div
        onClick={() => navigate("/")}
        className="flex justify-center items-center cursor-pointer overflow-hidden "
      >
        <motion.img
          variants={textAnimRev}
          initial="hidden"
          animate="show"
          className="w-8 h-8 sm:w-10 sm:h-10"
          src={qricon}
          alt="logo"
        />
        <h1 className="text-2xl sm:text-3xl font-pixelify">Qrzen</h1>
      </motion.div>
      <div className=" sm:flex justify-between items-center hidden  text-xl">
        <div
          onClick={() => navigate("/")}
          className="px-8 cursor-pointer group"
        >
          <h1>Home</h1>
          <div className="bg-black h-0.5 w-0 group-hover:w-full transition-all duration-300 "></div>
        </div>
        <div
          onClick={() => navigate("/about")}
          className="px-8 cursor-pointer group"
        >
          <h1>About</h1>
          <div className="bg-black h-0.5 w-0 group-hover:w-full transition-all duration-300 "></div>
        </div>
        <div
          className="px-8 cursor-pointer group"
          onClick={() => navigate("/contact")}
        >
          <h1>Contact</h1>
          <div className="bg-black h-0.5 w-0 group-hover:w-full transition-all duration-300 "></div>
        </div>
        <div className="pl-8 group">
          <button>Sign up</button>
          <div className="bg-black h-0.5 w-0 group-hover:w-full transition-all duration-300 "></div>
        </div>
      </div>
      <div
        className={`fixed top-19.5 z-30 right-0 h-90 w-60 border bg-center bg-cover backdrop-blur-md shadow-xl flex flex-col justify-between items-start p-4 rounded-md text-xl transition-all duration-300   ${
          sideBar ? "translate-x-0" : "translate-x-100"
        } `}
      >
        <div
          onClick={() => navigate("/")}
          className="flex items-center cursor-pointer "
        >
          <FaHome />
          <h1 className="ml-2">Home</h1>
        </div>
        <div
          onClick={() => navigate("/about")}
          className="flex items-center cursor-pointer"
        >
          <TbIcons />
          <h1 className="ml-2">About</h1>
        </div>
        <div
          onClick={() => navigate("/contact")}
          className="flex items-center cursor-pointer"
        >
          <MdPermContactCalendar />
          <h1 className="ml-2">Contact</h1>
        </div>
        <div className="flex items-center">
          <IoIosContact />
          <button className="ml-2">Sign up</button>
        </div>
      </div>
      {sideBar ? (
        <RxCross2
          onClick={() => setSideBar(!sideBar)}
          className="text-2xl font-extrabold cursor-pointer sm:text-3xl hover:text-gray-400 sm:hidden"
        />
      ) : (
        <GiHamburgerMenu
          onClick={() => setSideBar(!sideBar)}
          className="text-2xl cursor-pointer sm:text-3xl hover:text-gray-400 sm:hidden"
        />
      )}
    </div>
  );
};

export default Nav;
