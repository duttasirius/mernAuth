import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();

  const {
    backendUrl,
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
    getUserData,
  } = useContext(AppContext);

  // logout fucn
  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(backendUrl + "/api/auth/logout");

      if (data.success) {
        setIsLoggedIn(false);
        setUserData(false);

        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      console.log(error);
    }
  };

  // send verification mail func
  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(
        backendUrl + "/api/auth/send-verify-otp",
      );
      if (data.success) {
        toast.success(data.message);
        navigate("/email-verify");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      console.log(error);
    }
  };

  return (
    <nav className="absolute top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-12 py-5">
      {/* Logo */}
      <div onClick={() => navigate("/")} className="cursor-pointer">
        <img
          src={assets.logo}
          alt="logo"
          className="w-32 md:w-40 object-contain"
        />
      </div>

      {/* Right Side */}
      {userData ? (
        <div className="relative group">
          <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-semibold cursor-pointer shadow-lg">
            {userData.name[0].toUpperCase()}
          </div>

          {/* Dropdown */}
          <div className="absolute right-5 mt-3 w-48 bg-white rounded-xl shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
            <ul className="py-2">
              {!userData.isAccountVerified && (
                <li
                  onClick={sendVerificationOtp}
                  className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-700"
                >
                  Verify Email
                </li>
              )}

              <li
                onClick={logout}
                className="px-4 py-3 hover:bg-red-50 hover:text-red-600 cursor-pointer text-gray-700"
              >
                Logout
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-all duration-300 shadow-lg"
        >
          <img src={assets.arrow_icon} alt="arrow" className="w-4 invert" />
          <span className="font-medium">Login</span>
        </button>
      )}
    </nav>
  );
};

export default Navbar;
