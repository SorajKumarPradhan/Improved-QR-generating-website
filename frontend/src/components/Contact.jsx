import contact from "../img/contact.png";
import location from "../img/location.png";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
//SVGS
import { IoMailOutline } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";

//ANIMATION
import { AnimatePresence, motion } from "framer-motion";
import { glow, textAnimRev } from "../animation";
import { textAnim } from "../../../../Qrzen/frontend/src/animation";
const Contact = () => {
  return (
    <AnimatePresence>
      <div className="min-h-screen  px-10  sm:px-50 py-10">
        <motion.div
          variants={glow}
          initial="hidden"
          animate="show"
          style={{ backgroundImage: `url(${contact})` }}
          className="shadow-xl bg-gray-100 bg-cover bg-center "
        >
          <div className="overflow-hidden shadow-xl">
            <motion.div
              variants={textAnim}
              className="h-[25vh] bg-cover bg-center  flex flex-col justify-center pl-4  backdrop-blur-xs sm:px-50"
            >
              <h1 className="text-3xl sm:text-[2.5rem] font-semibold mb-3">
                Contact Us
              </h1>
              <p className="text-sm sm:text-md sm:flex flex-col text-gray-400">
                We'd love a hear from you! Whether have a question, feedback,or
                <span> a custom request, feel you reach to us.</span>
              </p>
            </motion.div>
          </div>
          <div className="overflow-hidden shadow-xl">
            <motion.div
              variants={textAnim}
              className="min-h-[30vh] grid grid-cols-1 sm:grid-cols-2 bg-cover bg-center sm:px-50  mt-3 backdrop-blur-xs shadow-xl"
            >
              <div className="col-span-1 px-4 sm:px-0  py-8">
                <h2 className="font-semibold text-[1.5rem] mb-4">
                  Get In Touch
                </h2>
                <div className="flex items-center mb-8">
                  <IoMailOutline />
                  <h3 className="ml-3 underline">Email:support@gmail.com</h3>
                </div>
                <div className="flex items-center mb-8">
                  <FaPhone />
                  <h3 className="ml-3">Phone:+91 1234 1525 56</h3>
                </div>
              </div>
              <div className="flex  flex-col justify-center px-4 py-8 col-span-1">
                <h2 className="text-[1.5rem]  font-semibold ">
                  Send us a Message
                </h2>
                <p className="text-sm mt-3 text-gray-400 ">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem
                  ipsum dolor sit.
                </p>
                <input
                  className="w-full py-1 px-1 rounded-sm border-gray-400 border mt-2"
                  type="text"
                  placeholder="Email"
                  name=""
                  id=""
                />
                <input
                  className="w-full py-1 px-1 rounded-sm border-gray-400 border mt-3"
                  type="text"
                  placeholder="Message"
                  name=""
                  id=""
                />
                <button className="w-full py-1 rounded-sm text-white bg-black mt-4 cursor-pointer">
                  Submit
                </button>
              </div>
            </motion.div>
          </div>
          <div className="overflow-hidden shadow-xl">
            <motion.div
              variants={textAnim}
              className="min-h-[25vh] grid grid-cols-1 sm:grid-cols-2 p-3 bg-cover bg-center sm:px-50  mt-3 backdrop-blur-xs shadow-xl "
            >
              <div className="col-span-1 px-4 sm:px-0 py-8">
                <h2 className="text-2xl font-semibold mb-4">Find Us</h2>
                <div className="flex items-center mb-1">
                  <h3 className="text-[1.2rem] font-medium ">Our Location</h3>
                  <FaLocationDot className="ml-2" />
                </div>
                <p className="flex flex-col justify-center text-sm text-gray-400">
                  123 Qr gen Avenue, Suite 100, Coddown,
                  <span>QR 54321, INDIA</span>
                </p>
              </div>
              <div className="col-span-1 py-4">
                <img
                  className="rounded-xl "
                  src={location}
                  alt="location image"
                />
                <p className="text-center text-sm py-2">
                  Follow us on social media to stay updated
                </p>
                <div className="flex justify-evenly text-2xl my-4">
                  <FaFacebookF />
                  <FaXTwitter />
                  <FaLinkedin />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default Contact;
