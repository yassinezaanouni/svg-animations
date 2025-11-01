import React from "react";

const Page = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <svg viewBox="0 0 400 400" className="size-40">
        {/* Horizontal line */}
        <line
          x1="0"
          y1="200"
          x2="400"
          y2="200"
          stroke="black"
          strokeWidth="8"
        />

        {/* Vertical line */}
        <line
          x1="200"
          y1="0"
          x2="200"
          y2="400"
          stroke="black"
          strokeWidth="8"
        />

        {/* Diagonal line (top-left to bottom-right) */}
        <line x1="0" y1="0" x2="400" y2="400" stroke="black" strokeWidth="8" />

        {/* Diagonal line (top-right to bottom-left) */}
        <line x1="400" y1="0" x2="0" y2="400" stroke="black" strokeWidth="8" />
      </svg>
    </div>
  );
};

export default Page;
