import React from "react";
import { FcGoogle } from "react-icons/fc";
import { IoLogoApple } from "react-icons/io5";


export default function Createaccount() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#02140c] to-[#031e12]">

      <div className="bg-[#0f2b1d]/90 backdrop-blur-md p-8 rounded-2xl w-[380px] shadow-2xl">

        <h2 className="text-white text-xl font-semibold text-left mb-6">
          Create an account
        </h2>

        <div className="text-white flex items-center justify-center gap-3">

          <button className="bg-white text-black rounded-[5px] p-[8px] font-bold w-[170px] flex items-center justify-center gap-2">
            <FcGoogle size={20} />
            Google
          </button>

          <button className="bg-white text-black rounded-[5px] p-[8px] font-bold w-[170px] flex items-center justify-center gap-2">
            <IoLogoApple size={20} />
            iOS
          </button>

        </div>
        <p className="text-center text-[#545a5e] mt-2">Or</p>

        {/* Email */}
        <div className="mb-4">
          <label className="text-gray-300 text-sm">Email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full mt-1 p-2 rounded-md bg-transparent border border-green-500 focus:outline-none text-white"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-300">
            <label>Password</label>
            <span className="cursor-pointer hover:text-green-400">
              Forgot ?
            </span>
          </div>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mt-1 p-2 rounded-md bg-transparent border border-gray-500 focus:outline-none text-white"
          />
        </div>

        {/* Button */}
        <button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-2 rounded-md mt-2">
          Login now
        </button>

        {/* Signup */}
        <p className="text-center text-gray-300 text-sm mt-4">
          Don't Have An Account ?{" "}
          <span className="text-blue-400 cursor-pointer">Sign Up</span>
        </p>

      </div>
    </div>
  );
}