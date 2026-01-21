import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function Final() {

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const name = params.get("name");
  const reply = params.get("reply");

  // Steps data 🔥
  const steps = [
    {
      image: "\image-01.webp",
      text: "You have been a source of strength and support for me. I'm glad that you're a part of my life."
    },
    {
      image: "\image-02.webp",
      text: "Every moment with you feels special, and I cherish all the memories we share together."
    },
    {
      image: "\image-04.webp",
      text: "And today, I just want to ask you something from my heart..."
    },
    {
      image: "\image-07.webp",
      text: "Will you be my Valentine? 💖"
    }
  ];

  const [step, setStep] = useState(0);

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden">

      {/* LEFT IMAGE SECTION */}
      <div className="md:w-1/2 h-64 md:h-screen overflow-hidden">
        <img
          key={step}
          src={steps[step].image}
          alt="couple"
          className="w-full h-full object-cover animate-imageFade"
        />
      </div>

      {/* RIGHT CONTENT SECTION */}
      <div className="md:w-1/2 flex flex-col justify-center px-8 md:px-20">

        <h1 className="text-3xl md:text-4xl font-semibold mb-4">
          <span className="font-bold">{name}</span>
        </h1>

        {/* Animated Text */}
        <div 
          key={step}
          className="bg-white border rounded-xl p-6 text-lg text-gray-700 mb-12 
                     animate-textFade shadow-sm"
        >
          {steps[step].text}
        </div>

        {/* Button */}
        {step < steps.length - 1 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg
                       transition-all duration-300 hover:scale-105 shadow-md"
          >
            Next
          </button>
        ) : (
          <a
            href={reply}
            className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg
                       transition-all duration-300 hover:scale-105 shadow-md text-center"
          >
            Reply Now 💌
          </a>
        )}

      </div>
    </div>
  );
}

export default Final;
