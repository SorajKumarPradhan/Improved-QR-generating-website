import { AnimatePresence, motion } from "framer-motion";
import { rotate, rotateRev } from "../animation";

const Loading = () => {
  return (
    <AnimatePresence>
      <div className="min-h-screen flex justify-center items-center">
        <motion.div
          variants={rotate}
          initial="hidden"
          animate="show"
          className="border-t-2 border-l-2 border-b-2 h-15 w-15 rounded-full flex justify-center items-center "
        >
          <motion.div
            variants={rotateRev}
            className="border-t-2 border-r-2 border-b-2 h-10 w-10 rounded-full "
          ></motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default Loading;
