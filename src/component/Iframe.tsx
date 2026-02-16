import { div, h1 } from "motion/react-client";
import React from "react";

function Ie() {
  return (
    
    <div className="w-full max-w-4xl aspect-video mx-auto">
    <h1>About </h1>
      <iframe
        className="w-full h-full rounded-xl"
        src="https://www.youtube.com/embed/WqsI8wY42sM?si=b-40rVYeY5E1fQuk"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="YouTube video"
      ></iframe>
    </div>
  );
}

export default Ie;
