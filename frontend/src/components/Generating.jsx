import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { glow } from "../animation";
import Loading from "./Loading";

const Generating = () => {
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState(null);
  const inputRef = useRef();
  const loadingTextVariants = {
    initial: { opacity: 0.4 },
    animate: {
      opacity: [0.4, 1, 0.4],
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  const QrgenerateHandler = () => {
    setLoading(true);
    setTimeout(async () => {
      const res = await fetch(
        `http://localhost:3000/generate?name=${inputText}`
      );
      const data = await res.json();
      console.log(data.URL);
      setQrCode(data.URL);
      setLoading(false);
      inputRef.current.value = "";
    }, 2000);
  };
  return (
    <div className="min-h-[90vh] flex justify-center  items-center bg-gray-50  ">
      <motion.div variants={glow} initial="hidden" animate="show">
        <div className="h-90 w-100 border rounded-2xl p-4  flex items-center flex-col justify-end sm:w-130 sm:h-90 ">
          <div className="w-60 h-60 sm:h-70 sm:w-70   flex justify-center items-center rounded-xl">
            {loading ? (
              // <motion.h1
              //   variants={loadingTextVariants}
              //   initial="initial"
              //   animate="animate"
              //   className="font-pixelify text-2xl sm:text-3xl"
              // >
              //   Generating...
              // </motion.h1>
              <Loading />
            ) : (
              qrCode && (
                <img className="w-full h-full" src={qrCode} alt="qrcode" />
              )
            )}
          </div>
          {qrCode && (
            <a
              className="py-1 px-3 bg-black text-white mt-2 rounded-lg"
              href={qrCode}
              download={"qrcode.png"}
            >
              download
            </a>
          )}
        </div>
        <div className="flex justify-center mt-5  ">
          <input
            ref={inputRef}
            onChange={(e) => setInputText(e.target.value)}
            className="py-2 px-2 border w-[80%] rounded-tl-xl rounded-bl-xl text-xl "
            type="text"
            placeholder="type here..."
          />
          <button
            onClick={QrgenerateHandler}
            className=" w-[30%] text-lg font-pixelify rounded-br-xl rounded-tr-xl bg-black text-white hover:bg-gray-300 hover:text-black cursor-pointer "
          >
            Generate
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Generating;
