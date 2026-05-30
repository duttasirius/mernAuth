import React, { useContext, useEffect, useRef, useState } from "react";
import { data, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const { backendUrl } = useContext(AppContext);

  useEffect(() => {
    axios.defaults.withCredentials = true;
  }, []);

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

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isEmailSent, setIsEmailSent] = useState("");
  const [otp, setOtp] = useState(0);
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

  // sending otp to email function
  const onSubmitEmail = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/auth/send-reset-otp`,
        { email },
      );

      if (data.success) {
        toast.success(data.message);
        setIsEmailSent(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong",
      );
    }
  };

  // OTP SUBMISSION
  const onSubmitOtp = async (e) => {
    e.preventDefault();

    // this line  from input stored otp ** otp coming from  ref={(el) => (inputRefs.current[index] = el)}
    const otpArray = inputRefs.current.map((e) => e.value);

    // join() combines array items into one string - because of map "1" "2" ,joined turned it into "123456"
    setOtp(otpArray.join(""));
    setIsOtpSubmitted(true);
  };

  // new password set
  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + "/api/auth/reset-pass", {
        email,
        otp,
        newPassword,
      });

      if (data.success) {
        toast.success(data.message);
        navigate("/login");
      }
    } catch (error) {
      toast.error(data.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-200 flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <img src={assets.logo} alt="Logo" className="w-32 mb-8" />

      {/*----------------------------------------------Form Card  ENTER EMAIL ID*/}

      {!isEmailSent && (
        <form
          onSubmit={onSubmitEmail}
          className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-100"
        >
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Reset Password
          </h1>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Enter your email address to receive a password reset link.
          </p>

          {/* Email Input */}
          <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200 transition">
            <img src={assets.mail_icon} alt="" className="w-5 h-5 opacity-70" />

            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email Address"
              required
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 cursor-pointer"
          >
            Submit
          </button>

          {/* Back to Login */}
          <p
            onClick={() => navigate("/login")}
            className="text-center text-sm text-blue-600 mt-5 cursor-pointer hover:underline"
          >
            Back to Login
          </p>
        </form>
      )}

      {/* ************************************************* OTP INPUT FORM  */}
      {!isOtpSubmitted && isEmailSent && (
        <form
          onSubmit={onSubmitOtp}
          className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-100"
        >
          <h1 className="text-3xl font-bold text-center text-gray-800">
            RESET PASSWORD OTP
          </h1>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Enter your 6-digit OTP code below
          </p>

          {/* OTP Inputs 2ns step */}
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
            Submit
          </button>
        </form>
      )}

      {/* *************************************ENTER NEW PASSWORD  */}

      {isOtpSubmitted && isEmailSent && (
        <form
          onSubmit={onSubmitNewPassword}
          className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-100"
        >
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Enter New Password
          </h1>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Enter your new password
          </p>

          {/* Email Input */}
          <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200 transition">
            <img src={assets.lock_icon} alt="" className="w-5 h-5 opacity-70" />

            <input
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              type="password"
              placeholder="Enter New Password"
              required
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 cursor-pointer"
          >
            Submit
          </button>

          {/* Back to Login */}
          <p
            onClick={() => navigate("/login")}
            className="text-center text-sm text-blue-600 mt-5 cursor-pointer hover:underline"
          >
            Back to Login
          </p>
        </form>
      )}
    </div>
  );
};

export default ResetPassword;
