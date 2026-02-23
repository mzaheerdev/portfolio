"use client";

import React, { useEffect, useState } from "react";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import { images, links } from "../../constants";

// Navbar (TailwindCSS-only)
const Navbar: React.FC = () => {
  const [toggle, setToggle] = useState(false);
  const [activeLink, setActiveLink] = useState<string>(links.navbar_links[0]);

  const setLink = () => {
    const currentLink = window.location.hash;
    if (currentLink.length > 0) setActiveLink(currentLink.substring(1));
  };

  useEffect(() => {
    setLink();
    window.addEventListener("hashchange", setLink);
    return () => window.removeEventListener("hashchange", setLink);
  }, []);

  // Tailwind equivalents for your CSS variables
  // --secondary-color -> sky-500
  // --gray-color -> gray-700
  // --white-color -> white
  const secondaryText = "text-primary";
  const secondaryBg = "bg-primary";

  return (
    <nav className="fixed z-[2] w-full border border-white/20 bg-white/25 px-8 py-4 backdrop-blur-[4px]">
      <div className="mx-auto flex w-full items-center justify-between">
        {/* Logo */}
        <div className="flex items-center justify-start">
          <a href={`#${links.navbar_links[0]}`} title="ZAHEER">
            <svg
              className="h-10 w-auto  2xl:w-[180px]"
              viewBox="0 0 176 36"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g transform="translate(6 6)">
                <circle
                  cx="12"
                  cy="12"
                  r="11"
                  fill="none"
                  stroke="#5a3def"
                  strokeWidth="1.5"
                />
                <path
                  d="M7 7h10L7 17h10"
                  fill="none"
                  stroke="#5a3def"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              <g transform="translate(36 6)">
                <text
                  x="0"
                  y="18"
                  fill="#5a3def"
                  fontFamily="system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
                  fontSize="17"
                  fontWeight="700"
                  letterSpacing="1"
                >
                  ZAHEER
                </text>
              </g>
            </svg>
          </a>
        </div>

        {/* Desktop Links */}
        <ul className="hidden flex-1 list-none items-center justify-center md:flex">
          {links.navbar_links.map((item: string) => {
            const isActive = activeLink === item;

            return (
              <li
                key={`link-${item}`}
                className="group mx-4 flex cursor-pointer flex-col items-center"
              >
                <div
                  className={[
                    "mb-[5px] h-[5px] w-[5px] rounded-full transition-colors",
                    isActive ? "bg-primary" : "bg-transparent",
                    "group-hover:bg-primary",
                  ].join(" ")}
                />
                <a
                  href={`#${item}`}
                  title={item.charAt(0).toUpperCase() + item.slice(1)}
                  className={[
                    "text-sm font-medium uppercase text-gray-700 transition-colors",
                    "hover:text-primary",
                    isActive ? secondaryText : "",
                  ].join(" ")}
                >
                  {item}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Button */}
        {/* <button
          type="button"
          title="View Source Code on Github"
          onClick={() => window.open(links.source_code, "_blank", "noopener")}
          className={`hidden cursor-pointer rounded-[10px] px-6 py-3 font-medium text-white outline-none md:block ${secondaryBg}`}
        >
          Source Code
        </button> */}

        {/* Mobile Menu Button */}
        <div className="relative flex h-[35px] w-[35px] items-center justify-center rounded-full md:hidden">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setToggle(true)}
            className={`flex h-[35px] w-[35px] items-center justify-center rounded-full ${secondaryBg}`}
          >
            <HiMenuAlt4 className="h-[70%] w-[70%] text-white" />
          </button>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {toggle && (
              <motion.div
                key="mobile-drawer"
                initial={{ x: 300 }}
                animate={{ x: 0 }}
                exit={{ x: 300 }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                className="fixed inset-y-0 right-0 z-[5] flex h-screen w-4/5 flex-col items-end justify-end bg-white p-4 shadow-[0_0_20px_rgba(168,168,168,0.15)]"
              >
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setToggle(false)}
                  className="mr-4 mt-2 self-end"
                >
                  <HiX className="h-[35px] w-[35px] text-primary" />
                </button>

                <ul className="flex h-full w-full list-none flex-col items-start justify-start p-0">
                  {links.navbar_links.map((item: string) => {
                    const isActive = activeLink === item;

                    return (
                      <li key={item} className="m-4">
                        <a
                          href={`#${item}`}
                          onClick={() => setToggle(false)}
                          title={item.charAt(0).toUpperCase() + item.slice(1)}
                          className={[
                            "text-base font-medium uppercase text-gray-700 transition-colors",
                            "hover:text-primary",
                            isActive ? secondaryText : "",
                          ].join(" ")}
                        >
                          {item}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
