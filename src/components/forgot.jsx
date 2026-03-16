import React from "react";
import { FcGoogle } from "react-icons/fc";
import { IoLogoApple } from "react-icons/io5";


export default function Forgot() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#02140c] to-[#031e12]">

            <div className="bg-[#0f2b1d]/90 backdrop-blur-md p-8 rounded-2xl w-[380px] shadow-2xl">

                <h2 className="text-white text-xl font-semibold text-left mb-6">
                    Forgot Password? <br />
                    Reset your access here
                </h2>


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
                {/* Button */}
                <button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-2 rounded-md mt-2">
                    Submit
                </button>

                {/* Signup */}
                <p className="text-center text-gray-300 text-sm mt-4">
                    Don't Have An Account ?{" "}
                    <span className="text-blue-400 cursor-pointer">Sign Up</span>
                </p>

                <div className="flex items-center text-gray-400 text-sm my-4">
                    <div className="flex-grow border-t border-gray-600"></div>
                    <span className="mx-4">or login with</span>
                    <div className="flex-grow border-t border-gray-600"></div>
                </div>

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

            </div>
        </div>
    );
}