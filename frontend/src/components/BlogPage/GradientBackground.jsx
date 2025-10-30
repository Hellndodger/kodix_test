import React from "react";

/**
 * GradientBackground
 *
 * Decorative background gradient used across blog pages. Purely presentational.
 */
export default function GradientBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute w-[735px] h-[772px] left-[-300px] top-[238px]"
        style={{
          background: "radial-gradient(circle, #1FFF1A 50%, #1FFF1A 100%, transparent 90%)",
          filter: "blur(100px)",
        }}
      ></div>
      <div
        className="absolute w-[545px] h-[573px] left-[1200px] top-[92px]"
        style={{
          background: "radial-gradient(circle, #04ff00ff 50%, #1FFF1A 100%, transparent 90%)",
          filter: "blur(100px)",
        }}
      ></div>
    </div>
  );
}
