import React, { useState } from "react";

function Home() {

  const [openForm, setOpenForm] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const [name, setName] = useState("");
  const [replyUrl, setReplyUrl] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");

  // Generate Link Logic 🔥
  const generateLink = () => {
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/preview?name=${encodeURIComponent(name)}&reply=${encodeURIComponent(replyUrl)}`;
    setGeneratedLink(link);
  };

  // Copy Logic
  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    alert("Link copied 💘");
  };

  return (
    <>
      {/* HERO SECTION */}
      <div className="flex items-center justify-evenly mt-20 px-6
                      text-center md:text-left flex-col md:flex-row">

        <div>
          <h1 className="text-2xl md:text-5xl font-medium">
            Afraid To <span className="text-red-600">Propose</span><br />
            Someone?
          </h1>

          <p className="max-w-xs md:max-w-md text-sm md:text-lg mt-6 leading-relaxed">
            don’t worry I am here to help you. enter your valentines name and generate a propose link.
          </p>

          <button 
            onClick={() => setOpenForm(true)}
            className="bg-red-500 mt-8 px-6 py-3 rounded-md text-white 
                       hover:bg-red-600 transition-all duration-300 hover:scale-105"
          >
            Propose Now
          </button>

          <h4 className="mt-6 text-sm md:text-lg">
            Developed by <span className="text-red-600">@MOHIT</span>
          </h4>
        </div>

        <img 
          src="/hero-BP2PuD7S.svg" 
          alt="love"
          className="w-64 md:w-96 mt-8 md:mt-0"
        />
      </div>

      {/* ================= FORM POPUP ================= */}
      {openForm && (
        <div
          onClick={() => setOpenForm(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-[90%] md:w-96 rounded-xl p-6 relative animate-popup"
          >
            <button
              onClick={() => setOpenForm(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black text-2xl"
            >
              ✕
            </button>

            <label className="block text-sm font-medium mb-1">
              Her / His Name *
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="her/his name"
              className="w-full border rounded-md px-3 py-2 mb-4 
                         outline-none focus:ring-2 focus:ring-red-400"
            />

            <label className="block text-sm font-medium mb-1">
              Reply URL
            </label>
            <input
              value={replyUrl}
              onChange={(e) => setReplyUrl(e.target.value)}
              type="text"
              placeholder="WhatsApp / Messenger link"
              className="w-full border rounded-md px-3 py-2 mb-6 
                         outline-none focus:ring-2 focus:ring-red-400"
            />

            <button
              onClick={() => {
                generateLink();
                setOpenForm(false);
                setShowResult(true);
              }}
              className="bg-red-500 px-6 py-3 rounded-md text-white 
                         hover:bg-red-600 transition-all duration-300 hover:scale-105"
            >
              Propose Now
            </button>
          </div>
        </div>
      )}

      {/* ================= RESULT POPUP ================= */}
      {showResult && (
        <div
          onClick={() => setShowResult(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-[90%] md:w-100 rounded-xl p-6 relative animate-popup"
          >
            <button
              onClick={() => setShowResult(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black text-2xl"
            >
              ✕
            </button>

            <div className="bg-red-100 border border-red-200 rounded-lg p-5 text-red-900">

              <p className="text-lg mb-3">
                Now just copy the link and share it with the person. <br />
                Don't be shy, and best of luck!
              </p>

              {/* Generated Link */}
              <p className="break-all text-sm mb-4 bg-white p-2 rounded">
                {generatedLink}
              </p>

              <div className="flex gap-4 mb-4">
                <button
                  onClick={copyLink}
                  className="bg-red-500 text-white px-5 py-2 rounded-md hover:bg-red-600 transition"
                >
                  Copy Link
                </button>

                <button
                  onClick={() => setShowResult(false)}
                  className="border px-5 py-2 rounded-md hover:bg-gray-100 transition"
                >
                  Reset
                </button>
              </div>

              <p className="text-sm">
                You can preview the link{" "}
                <a
                  href={generatedLink}
                  target="_blank"
                  className="text-red-500 underline"
                >
                  here
                </a>{" "}
                before sharing.
              </p>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Home;
