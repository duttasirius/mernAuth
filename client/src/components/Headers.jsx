import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Headers = () => {
  const { userData } = useContext(AppContext);

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center px-6 py-12">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          {/* Greeting */}
          <div className="flex items-center gap-3">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
              HEY {userData ? userData.name : "DEVELOPER"} !!!
            </h1>

            <img
              src={assets.hand_wave}
              alt="wave"
              className="w-10 md:w-12 animate-bounce"
            />
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight text-black">
            WELCOME TO <span className="text-gray-600">THE APP</span>
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
            Welcome to our platform — a place where timeless craftsmanship, rare
            discoveries, and elegant experiences come together. Explore curated
            collections, connect with history, and discover unique treasures
            from around the world, all within a beautifully designed space
            crafted for passionate collectors and curious minds alike.
          </p>

          {/* Button */}
          <button className="px-7 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all duration-300 shadow-lg hover:scale-105">
            Get Started
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={assets.header_img}
            alt="header"
            className="w-full max-w-md md:max-w-lg object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Headers;
