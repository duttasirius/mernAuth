import React, { useRef } from "react";
import { assets } from "../assets/assets";

const EmailVerify = () => {
  const inputRefs = useRef([]);

  // Runs whenever user types inside an OTP input box
  const handleInput = (e, index) => {
    // Check:
    // 1. Current input contains exactly 1 character
    // 2. Current input is not the last OTP box
    if (e.target.value.length === 1 && index < inputRefs.current.length - 1) {
      // Move cursor/focus to the next input box
      inputRefs.current[index + 1].focus();
    }
  };

  // Runs whenever a keyboard key is pressed
  const handleKeyDown = (e, index) => {
    // Check:
    // 1. User pressed Backspace
    // 2. Current input is already empty
    // 3. Current input is not the first box
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      // Move cursor/focus to the previous input box
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-gray-900 flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <img src={assets.logo} alt="Logo" className="w-32 mb-8" />

      {/* OTP Card */}
      <form className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Email Verification
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Enter your 6-digit OTP code below
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 mb-8">
          {Array(6)
            .fill(0)
            .map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                required
                ref={(el) => (inputRefs.current[index] = el)}
                // Save current input element so we can control focus programmatically

                onInput={(e) => handleInput(e, index)}
                // After entering a digit, automatically move focus to the next box

                onKeyDown={(e) => handleKeyDown(e, index)}
                // When Backspace is pressed, move focus to the previous box if needed
                className="w-12 h-14 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition"
              />
            ))}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 cursor-pointer"
        >
          Verify Email
        </button>
      </form>
    </div>
  );
};

export default EmailVerify;
