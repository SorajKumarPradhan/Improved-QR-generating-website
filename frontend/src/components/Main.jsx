import { useNavigate } from "react-router";
import qrCode from "../img/qr_code.png";
import AboutUs from "./AboutUs";
import { motion, AnimatePresence } from "framer-motion";
import { bounce, glow, textAnim, textAnimRev } from "../animation";

const Main = () => {
  const navigate = useNavigate();
  return (
    <>
      <AnimatePresence>
        <motion.div
          variants={glow}
          initial="hidden"
          animate="show"
          className=" min-h-[90vh] flex justify-center flex-col  px-10 sm:flex-row  sm:justify-between sm:px-30"
        >
          <div className="flex-2 flex justify-center  items-start flex-col sm:flex-1  font-pixelify  ">
            <div className="text-4xl py-4 md:text-7xl sm:mb-5 font-semibold overflow-hidden    ">
              <motion.h1 variants={textAnim} className="">
                Smart. Simple.
              </motion.h1>
            </div>
            <div className="text-4xl py-3 md:text-6xl sm:mb-3 overflow-hidden ">
              <motion.h1 variants={textAnim}>Scannable. </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.button
                variants={textAnim}
                onClick={() => navigate("/generating")}
                className="mt-4 sm:mt-6  bg-black text-white py-1 px-6 rounded-lg cursor-pointer hover:bg-gray-300 hover:text-black sm:text-xl"
              >
                Generate
              </motion.button>
            </div>
          </div>
          <div className="hidden sm:flex flex-1 justify-center  items-center   ">
            <motion.img
              variants={bounce}
              className="w-50 h-50 object-cover"
              src={qrCode}
              alt="image of qr code"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default Main;
