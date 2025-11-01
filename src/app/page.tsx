"use client";

import React, { useState } from "react";
import { motion } from "motion/react";

const Page = () => {
  const [isArrow, setIsArrow] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-8">
      <svg viewBox="0 0 400 400" className="size-40">
        {/* Horizontal line -> Arrow shaft */}
        <motion.line
          animate={{
            x1: isArrow ? 50 : 0,
            y1: 200,
            x2: isArrow ? 300 : 400,
            y2: 200,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          stroke="black"
          strokeWidth="8"
        />

        {/* Vertical line -> Shrinks to center point */}
        <motion.line
          animate={{
            x1: 200,
            y1: isArrow ? 200 : 0,
            x2: 200,
            y2: isArrow ? 200 : 400,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          stroke="black"
          strokeWidth="8"
        />

        {/* Diagonal line (top-left to bottom-right) -> Top arrow head */}
        <motion.line
          animate={{
            x1: isArrow ? 300 : 0,
            y1: isArrow ? 200 : 0,
            x2: isArrow ? 250 : 400,
            y2: isArrow ? 150 : 400,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          stroke="black"
          strokeWidth="8"
        />

        {/* Diagonal line (top-right to bottom-left) -> Bottom arrow head */}
        <motion.line
          animate={{
            x1: isArrow ? 300 : 400,
            y1: isArrow ? 200 : 0,
            x2: isArrow ? 250 : 0,
            y2: isArrow ? 250 : 400,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          stroke="black"
          strokeWidth="8"
        />
      </svg>

      <button
        onClick={() => setIsArrow(!isArrow)}
        className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
      >
        {isArrow ? "Show Cross" : "Show Arrow"}
      </button>
    </div>
  );
};

export default Page;
