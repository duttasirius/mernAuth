import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { data, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate("/");

  const {
    backendUrl,
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
    getUserData,
  } = useContext(AppContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      axios.defaults.withCredentials = true;

      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/auth/register", {
          name,
          email,
          password,
        });

        if (data.success) {
          toast.success("Account created successfully!");
          getUserData();
          setIsLoggedIn(true);
          navigate("/");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/auth/login", {
          email,
          password,
        });

        if (data.success) {
          toast.success("Account login successfully!");
          getUserData();
          setIsLoggedIn(true);
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      console.log(error);
    }
  };

  return (
    // <div
    //   className="min-h-screen bg-cover bg-center relative overflow-hidden"
    //   style={{
    //     backgroundImage: `url(${assets.log_back})`,
    //   }}
    // >
    //   {/* Decorative Gradient */}
    //   <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20"></div>

    //   {/* Logo */}
    //   <div className="absolute top-8 left-8 z-20 flex items-center gap-4">
    //     <div className="w-14 h-14 rounded-full border border-yellow-700/50 bg-[#1d140d]/80 flex items-center justify-center shadow-2xl">
    //       <span className="text-yellow-600 text-2xl font-serif">IA</span>
    //     </div>

    //     <div>
    //       <h2 className="text-2xl font-serif text-[#f5e6c8] tracking-wide">
    //         Imperial Auctions
    //       </h2>

    //       <p className="text-xs tracking-[4px] uppercase text-yellow-700">
    //         Colonial Artifacts & Antiques
    //       </p>
    //     </div>
    //   </div>

    //   {/* Main Layout */}
    //   <div className="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-2">
    //     {/* Left Side Content */}
    //     <div className="hidden lg:flex flex-col justify-center px-16 xl:px-28">
    //       <p className="text-yellow-700 tracking-[6px] uppercase text-sm mb-5">
    //         Since 1897
    //       </p>

    //       <h1 className="text-6xl xl:text-7xl font-serif text-[#f5e6c8] leading-tight max-w-2xl">
    //         Preserving the Legacy of an Empire.
    //       </h1>

    //       <div className="w-40 h-[1px] bg-yellow-700 my-8"></div>

    //       <p className="text-lg text-[#cdb89a] leading-relaxed max-w-xl">
    //         Discover rare British India collectibles, royal heirlooms, antique
    //         manuscripts, military relics, and timeless treasures curated for
    //         elite collectors and historians worldwide.
    //       </p>

    //       {/* Stats */}
    //       <div className="flex items-center gap-10 mt-12">
    //         <div>
    //           <h2 className="text-3xl font-serif text-yellow-600">2.5K+</h2>
    //           <p className="text-sm text-[#a48d6f] mt-1">Rare Artifacts</p>
    //         </div>

    //         <div>
    //           <h2 className="text-3xl font-serif text-yellow-600">120+</h2>
    //           <p className="text-sm text-[#a48d6f] mt-1">Global Collectors</p>
    //         </div>

    //         <div>
    //           <h2 className="text-3xl font-serif text-yellow-600">30Y</h2>
    //           <p className="text-sm text-[#a48d6f] mt-1">Auction Legacy</p>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Right Side Login */}
    //     <div className="flex items-center justify-center lg:justify-end px-6 md:px-16">
    //       <div className="w-full max-w-md bg-[#1a120d]/90 border border-yellow-900/40 backdrop-blur-md rounded-2xl shadow-2xl p-8 text-[#f5e6c8]">
    //         {/* Heading */}
    //         <div className="mb-8">
    //           <p className="text-sm tracking-[5px] uppercase text-yellow-700 mb-3">
    //             Collector Access
    //           </p>

    //           <h1 className="text-4xl font-serif font-bold leading-tight">
    //             Welcome Back
    //           </h1>

    //           <div className="w-24 h-[1px] bg-yellow-700 mt-4 mb-5"></div>

    //           <p className="text-sm leading-relaxed text-[#d1bea0]">
    //             Sign in to access private colonial artifact auctions, premium
    //             collections, and exclusive bidding rooms.
    //           </p>
    //         </div>

    //         {/* Form */}
    //         <form className="space-y-5">
    //           {/* Email */}
    //           <div>
    //             <label className="block mb-2 text-sm tracking-wide text-yellow-600">
    //               EMAIL ADDRESS
    //             </label>

    //             <input
    //               type="email"
    //               placeholder="collector@example.com"
    //               className="w-full bg-[#2b2119]/80 border border-yellow-900/40 rounded-lg px-4 py-3 outline-none focus:border-yellow-600 transition text-[#f5e6c8] placeholder:text-[#8f7b61]"
    //             />
    //           </div>

    //           {/* Password */}
    //           <div>
    //             <label className="block mb-2 text-sm tracking-wide text-yellow-600">
    //               PASSWORD
    //             </label>

    //             <input
    //               type="password"
    //               placeholder="••••••••"
    //               className="w-full bg-[#2b2119]/80 border border-yellow-900/40 rounded-lg px-4 py-3 outline-none focus:border-yellow-600 transition text-[#f5e6c8] placeholder:text-[#8f7b61]"
    //             />
    //           </div>

    //           {/* Options */}
    //           <div className="text-end text-sm">
    //             <button
    //               type="button"
    //               className="text-yellow-700 hover:text-yellow-500 transition"
    //             >
    //               Forgot Password?
    //             </button>
    //           </div>

    //           {/* Button */}
    //           <button
    //             type="submit"
    //             className="w-full bg-yellow-800 hover:bg-yellow-700 transition-all py-3 rounded-lg uppercase tracking-[3px] text-white font-semibold shadow-lg"
    //           >
    //             Enter Auction House
    //           </button>
    //         </form>

    //         {/* Footer */}
    //         <p className="text-center text-sm text-[#9e896b] mt-8">
    //           New to the Archive?{" "}
    //           <span className="text-yellow-600 hover:text-yellow-500 cursor-pointer">
    //             Create Account
    //           </span>
    //         </p>
    //       </div>
    //     </div>
    //   </div>
    // </div>

    <div className="min-h-screen bg-[#0f0b08] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#1b140f] border border-yellow-900/40 rounded-2xl shadow-2xl p-8">
        {/* Logo */}
        <div onClick={() => navigate("/")} className="flex justify-center mb-6">
          <img src={assets.logo} alt="" className="w-24 object-contain" />
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-[#f5e6c8]">
            {state === "Sign Up" ? "Create Account" : "Welcome Back"}
          </h2>

          <p className="text-[#b89f7a] mt-2 text-sm">
            {state === "Sign Up"
              ? "Create your collector account"
              : "Login to your collector account"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={onSubmitHandler} className="space-y-5">
          {state === "Sign Up" && (
            <div className="flex items-center gap-3 bg-[#2b2119] border border-yellow-900/30 rounded-lg px-4 py-3">
              <img
                src={assets.person_icon}
                alt=""
                className="w-5 h-5 opacity-70"
              />
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Full Name"
                required
                className="bg-transparent w-full outline-none text-[#f5e6c8] placeholder:text-[#8f7b61]"
              />
            </div>
          )}

          <div className="flex items-center gap-3 bg-[#2b2119] border border-yellow-900/30 rounded-lg px-4 py-3">
            <img src={assets.mail_icon} alt="" className="w-5 h-5 opacity-70" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Enter Your Email"
              required
              className="bg-transparent w-full outline-none text-[#f5e6c8] placeholder:text-[#8f7b61]"
            />
          </div>

          <div className="flex items-center gap-3 bg-[#2b2119] border border-yellow-900/30 rounded-lg px-4 py-3">
            <img src={assets.lock_icon} alt="" className="w-5 h-5 opacity-70" />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Enter Your Password"
              required
              className="bg-transparent w-full outline-none text-[#f5e6c8] placeholder:text-[#8f7b61]"
            />
          </div>

          {state === "Login" && (
            <div className="text-right">
              <p
                onClick={() => navigate("/reset-password")}
                className="text-sm text-yellow-600 cursor-pointer hover:text-yellow-500"
              >
                Forgot Password?
              </p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-yellow-800 hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold tracking-wider transition-all"
          >
            {state}
          </button>

          <p className="text-center text-sm text-[#b89f7a]">
            {state === "Sign Up"
              ? "Already have an account?"
              : "Don't have an account?"}

            <span
              onClick={() =>
                setState(state === "Sign Up" ? "Login" : "Sign Up")
              }
              className="text-yellow-600 ml-2 cursor-pointer hover:text-yellow-500 font-medium"
            >
              {state === "Sign Up" ? "Login Here" : "Create Account"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
