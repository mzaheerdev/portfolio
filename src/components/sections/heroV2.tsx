"use client";

import React from "react";
import { motion } from "framer-motion";

import { images } from "@/constants";
import Image from "next/image";

// scale variant
const scaleVariants = {
  whileInView: {
    scale: [0, 1],
    opacity: [0, 1],
    transition: { duration: 1, ease: "easeInOut" },
  },
};

const Header: React.FC = () => {
  return (
    <section
      id="home"
      style={{ backgroundImage: `url(${images.bgIMG})` }}
      className="relative  bg-center bg-repeat bg-cover"
    >
      <div
        className="
          flex w-full flex-1 flex-row
          px-8 pt-24 pb-0
          min-[2000px]:pt-32
          max-[1200px]:flex-col
          max-[400px]:px-4 max-[400px]:pt-24 max-[400px]:pb-8
        "
      >
        {/* About Me */}
        <motion.div
          whileInView={{ x: [-100, 0], opacity: [0, 1] }}
          transition={{ duration: 0.5 }}
          className="
            flex h-full flex-[0.65] flex-col items-start justify-start
            max-[2000px]:w-full max-[2000px]:mr-0
          "
        >
          <div
            className="
              flex w-full flex-col items-end justify-end
              max-[1200px]:items-start max-[1200px]:justify-start
            "
          >
            {/* Badge */}
            <div className="flex w-auto flex-row items-center rounded-[50px] border border-white bg-white px-8 py-4 shadow-[0_0_20px_rgba(0,0,0,0.1)]">
              <span className="text-[2.5rem] min-[2000px]:text-[5rem]">👋</span>
              <div className="ml-5">
                <p className="text-sm text-gray-700">Hello, I am</p>
                <h1 className="text-4xl font-extrabold leading-tight text-gray-900">
                  Ramzan
                </h1>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-12 flex w-auto flex-col items-center rounded-[50px] border border-white bg-white px-8 py-4 shadow-[0_0_20px_rgba(0,0,0,0.1)]">
              <p className="w-full text-right text-sm font-medium uppercase text-gray-700">
                {" "}
                Senior Flutter Developer{" "}
              </p>
              {/* <p className="w-full text-right text-sm font-medium uppercase text-gray-700">
                Freelancer
              </p> */}
            </div>
          </div>
        </motion.div>

        {/* My Profile */}
        <motion.div
          whileInView={{ opacity: [0, 1] }}
          transition={{ duration: 0.5, delayChildren: 0.5 }}
          className="relative flex h-full flex-1 items-end justify-end"
        >
          <Image
            src={images.profile1}
            alt="profile"
            className="z-[1] w-full  object-cover"
          />

          <motion.img
            whileInView={{ scale: [0, 1] }}
            transition={{ duration: 1, ease: "easeInOut" }}
            src={images.circle.src}
            //alt="profile circle"
            className="
              absolute inset-x-0 bottom-0 z-0 h-[90%] w-full
              max-[1200px]:my-8
            "
          />
        </motion.div>

        {/* My Skills */}
        <motion.div
          className="
            ml-4 flex h-full flex-[0.75] flex-col items-start justify-evenly
            max-[1200px]:ml-0 max-[1200px]:w-full max-[1200px]:flex-row max-[1200px]:flex-wrap
          "
        >
          {[images.flutter, images.mobile, images.git].map((circle, index) => {
            // Match your nth-child sizing behavior
            const sizeClass =
              index === 0
                ? "h-[100px] w-[100px] min-[2000px]:h-[400px] min-[2000px]:w-[400px]"
                : index === 1
                  ? "h-[150px] w-[150px] m-7 min-[2000px]:h-[170px] min-[2000px]:w-[170px]"
                  : "h-[70px] w-[70px] min-[2000px]:h-[200px] min-[2000px]:w-[200px]";

            return (
              <div
                key={`circle-${index}`}
                className={[
                  "flex items-center justify-center rounded-full bg-white shadow-[0_0_20px_rgba(0,0,0,0.1)]",
                  sizeClass,
                  "max-[1200px]:m-4",
                ].join(" ")}
              >
                <Image src={circle} alt="Circle" className="h-[60%] w-[60%] " />
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Header;
