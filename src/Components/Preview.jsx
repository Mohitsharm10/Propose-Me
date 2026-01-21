import React from "react";
import { useLocation } from "react-router-dom";

function Preview() {

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const name = params.get("name");
  const reply = params.get("reply");

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* LEFT IMAGE SECTION */}
      

      {/* RIGHT CONTENT SECTION */}
      <div className="md:w-1/2 flex flex-col justify-center px-8 md:px-20">

        <h1 className="text-3xl md:text-4xl font-semibold mb-3">
          Hey <span className="font-bold">{name}</span>
        </h1>

        <p className="text-lg text-gray-600 mb-12">
          I want to tell you something
        </p>

        <button
          onClick={() => window.location.href = "/final?name=" + name + "&reply=" + reply}
          className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg
                     transition-all duration-300 hover:scale-105 shadow-md"
        >
          Continue
        </button>

      </div>
    </div>
  );
}

export default Preview;
