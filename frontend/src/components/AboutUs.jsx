import { AnimatePresence, motion } from "framer-motion";
import scanqrimg from "../img/scanqrimg.png";
import { buttom, glow, left, right, textAnimRev } from "../animation";

const AboutUs = () => {
  return (
    <>
      <AnimatePresence>
        <motion.div
          variants={glow}
          initial="hidden"
          animate="show"
          className="p-4 md:p-8 mx-5 sm:mx-25"
        >
          <motion.div
            variants={left}
            className="bg-black min-h-[10vh] py-6 px-12  rounded-xl"
          >
            <h1 className="text-white font-bold text-3xl md:text-6xl">
              ABOUT US
            </h1>
            <div className="h-0.5  bg-white mt-2 md:mt-4"></div>
          </motion.div>
          <div className="min-h-[80vh] sm:min-h-[60vh] grid sm:grid-cols-10  mt-4 gap-4">
            <motion.div
              variants={buttom}
              className=" col-span-1 sm:col-span-6 border rounded-2xl flex flex-col justify-center  px-20 py-8 sm:py-0  "
            >
              <h2 className="font-semibold text-3xl">OUR MISSION</h2>
              <p className="my-8 text-md">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Perferendis natus ipsum ea amet, ducimus voluptates asperiores
                eum vitae ex dolores blanditiis in beatae eaque culpa dolor ipsa
                exercitationem, laudantium eius iste delectus doloremque porro
                dicta quis perspiciatis? Optio explicabo
              </p>
              <p className="text-md">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Accusamus culpa beatae ea expedita vero aperiam deleniti laborum
                alias et non.
              </p>
            </motion.div>
            <motion.div
              variants={right}
              style={{ backgroundImage: `url(${scanqrimg})` }}
              className="w-auto h-150  bg-green-400 col-span-1 sm:col-span-4   rounded-2xl bg-cover bg-center "
            ></motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default AboutUs;
