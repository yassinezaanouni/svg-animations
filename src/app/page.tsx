"use client";

import { useState } from "react";
import { motion } from "motion/react";

const Page = () => {
  const [shape, setShape] = useState<
    "cross" | "arrow" | "plus" | "x" | "hashtag" | "parallel"
  >("cross");

  const getLineCoords = () => {
    if (shape === "arrow") {
      return {
        horizontal: { x1: 50, y1: 200, x2: 300, y2: 200 },
        vertical: { x1: 200, y1: 200, x2: 200, y2: 200 },
        diagonal1: { x1: 300, y1: 200, x2: 250, y2: 150 },
        diagonal2: { x1: 300, y1: 200, x2: 250, y2: 250 },
      };
    } else if (shape === "plus") {
      return {
        horizontal: { x1: 0, y1: 200, x2: 400, y2: 200 },
        vertical: { x1: 200, y1: 0, x2: 200, y2: 400 },
        diagonal1: { x1: 200, y1: 200, x2: 200, y2: 200 },
        diagonal2: { x1: 200, y1: 200, x2: 200, y2: 200 },
      };
    } else if (shape === "x") {
      return {
        // Horizontal line rotates to become top-left to bottom-right diagonal
        horizontal: { x1: 0, y1: 0, x2: 400, y2: 400 },
        // Vertical line rotates to become top-right to bottom-left diagonal
        vertical: { x1: 400, y1: 0, x2: 0, y2: 400 },

        diagonal1: { x1: 0, y1: 0, x2: 400, y2: 400 },
        diagonal2: { x1: 400, y1: 0, x2: 0, y2: 400 },
      };
    } else if (shape === "hashtag") {
      return {
        // Upper horizontal line
        horizontal: { x1: 100, y1: 140, x2: 300, y2: 160 },
        // Left vertical line (tilted to the left)
        vertical: { x1: 160, y1: 80, x2: 160, y2: 300 },
        // Lower horizontal line
        diagonal1: { x1: 100, y1: 220, x2: 300, y2: 240 },
        // Right vertical line (tilted to the left)
        diagonal2: { x1: 240, y1: 90, x2: 240, y2: 300 },
      };
    } else if (shape === "parallel") {
      return {
        // Top horizontal connector (exactly horizontal)
        horizontal: { x1: 50, y1: 100, x2: 250, y2: 100 },
        // Left diagonal (more diagonal angle)
        vertical: { x1: 50, y1: 100, x2: 150, y2: 300 },
        // Bottom horizontal connector (exactly horizontal)
        diagonal1: { x1: 100, y1: 200, x2: 300, y2: 200 },
        // Right diagonal (parallel to left, offset up by 50% of length)
        diagonal2: { x1: 200, y1: 0, x2: 300, y2: 200 },
      };
    } else {
      // cross
      return {
        horizontal: { x1: 0, y1: 200, x2: 400, y2: 200 },
        vertical: { x1: 200, y1: 0, x2: 200, y2: 400 },
        diagonal1: { x1: 0, y1: 0, x2: 400, y2: 400 },
        diagonal2: { x1: 400, y1: 0, x2: 0, y2: 400 },
      };
    }
  };

  const coords = getLineCoords();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-8">
      <motion.svg
        viewBox="0 0 400 400"
        className="size-40"
        animate={{
          rotate:
            shape === "x" || shape === "hashtag" || shape === "plus" ? 90 : 0,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Horizontal line */}
        <motion.line
          animate={coords.horizontal}
          transition={{ duration: 0.5, ease: "easeOut" }}
          stroke="black"
          strokeWidth="8"
        />

        {/* Vertical line */}
        <motion.line
          animate={coords.vertical}
          transition={{ duration: 0.5, ease: "easeOut" }}
          stroke="black"
          strokeWidth="8"
        />

        {/* Diagonal line (top-left to bottom-right) */}
        <motion.line
          animate={coords.diagonal1}
          transition={{ duration: 0.5, ease: "easeOut" }}
          stroke="black"
          strokeWidth="8"
        />

        {/* Diagonal line (top-right to bottom-left) */}
        <motion.line
          animate={coords.diagonal2}
          transition={{ duration: 0.5, ease: "easeOut" }}
          stroke="black"
          strokeWidth="8"
        />
      </motion.svg>

      <div className="flex gap-4">
        <button
          onClick={() => setShape("cross")}
          className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          disabled={shape === "cross"}
        >
          Cross
        </button>
        <button
          onClick={() => setShape("arrow")}
          className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          disabled={shape === "arrow"}
        >
          Arrow
        </button>
        <button
          onClick={() => setShape("plus")}
          className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          disabled={shape === "plus"}
        >
          Plus
        </button>
        <button
          onClick={() => setShape("x")}
          className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          disabled={shape === "x"}
        >
          X
        </button>
        <button
          onClick={() => setShape("hashtag")}
          className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          disabled={shape === "hashtag"}
        >
          #
        </button>
        <button
          onClick={() => setShape("parallel")}
          className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          disabled={shape === "parallel"}
        >
          Parallel
        </button>
      </div>
    </div>
  );
};

export default Page;
