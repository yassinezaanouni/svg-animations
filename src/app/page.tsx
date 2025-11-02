"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

const Page = () => {
  const [shape, setShape] = useState<
    "cross" | "arrow" | "plus" | "x" | "hashtag" | "parallel"
  >("cross");
  const [isCycling, setIsCycling] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const shapeOrder: Array<typeof shape> = [
    "cross",
    "x",
    "arrow",
    "hashtag",
    "parallel",
    "plus",
  ];

  const getShapeColor = () => {
    switch (shape) {
      case "cross":
        return "#E072DE";
      case "arrow":
        return "#04A58E";
      case "hashtag":
        return "#4E71F6";
      case "parallel":
        return "#F68200";
      case "plus":
        return "#3E4647";
      case "x":
        return "#F62C00";
      default:
        return "#F62C00";
    }
  };

  const cycleToNext = useCallback(() => {
    setShape((currentShape) => {
      const currentIndex = shapeOrder.indexOf(currentShape);
      const nextIndex = (currentIndex + 1) % shapeOrder.length;
      return shapeOrder[nextIndex];
    });
  }, []);

  const toggleCycle = () => {
    setIsCycling(!isCycling);
  };

  useEffect(() => {
    if (isCycling) {
      intervalRef.current = setInterval(() => {
        cycleToNext();
      }, 1200);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isCycling]);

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
  const color = getShapeColor();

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
          animate={{ ...coords.horizontal, stroke: color }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          strokeWidth="16"
        />

        {/* Vertical line */}
        <motion.line
          animate={{ ...coords.vertical, stroke: color }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          strokeWidth="16"
        />

        {/* Diagonal line (top-left to bottom-right) */}
        <motion.line
          animate={{ ...coords.diagonal1, stroke: color }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          strokeWidth="16"
        />

        {/* Diagonal line (top-right to bottom-left) */}
        <motion.line
          animate={{ ...coords.diagonal2, stroke: color }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          strokeWidth="16"
        />
      </motion.svg>

      <div className="flex flex-col items-center gap-4">
        <Button
          onClick={toggleCycle}
          variant={isCycling ? "destructive" : "default"}
          size="lg"
        >
          {isCycling ? "Stop Cycle" : "Start Cycle"}
        </Button>
        <div className="flex gap-4 flex-wrap justify-center">
          <Button
            onClick={() => {
              setIsCycling(false);
              setShape("cross");
            }}
            variant={shape === "cross" ? "default" : "outline"}
            size="lg"
          >
            Cross
          </Button>
          <Button
            onClick={() => {
              setIsCycling(false);
              setShape("x");
            }}
            variant={shape === "x" ? "default" : "outline"}
            size="lg"
          >
            X
          </Button>
          <Button
            onClick={() => {
              setIsCycling(false);
              setShape("arrow");
            }}
            variant={shape === "arrow" ? "default" : "outline"}
            size="lg"
          >
            Arrow
          </Button>
          <Button
            onClick={() => {
              setIsCycling(false);
              setShape("hashtag");
            }}
            variant={shape === "hashtag" ? "default" : "outline"}
            size="lg"
          >
            #
          </Button>
          <Button
            onClick={() => {
              setIsCycling(false);
              setShape("parallel");
            }}
            variant={shape === "parallel" ? "default" : "outline"}
            size="lg"
          >
            Parallel
          </Button>
          <Button
            onClick={() => {
              setIsCycling(false);
              setShape("plus");
            }}
            variant={shape === "plus" ? "default" : "outline"}
            size="lg"
          >
            Plus
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Page;
