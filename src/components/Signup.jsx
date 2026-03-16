import React from "react";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-900 to-green-700 text-white">
      
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-6xl">
        
        {/* Left Section */}
        <div className="flex items-center px-10 bg-[#0f3f32]/40">
          <h1 className="text-4xl md:text-5xl font-light leading-relaxed text-gray-200">
            Welcome.<br />
            Start your journey<br />
            now with our<br />
            management<br />
            system!
          </h1>
        </div>

        {/* Right Section */}
        <div className="flex justify-center items-center">
          <div className="bg-[#0f2f28] backdrop-blur-md border border-green-400 rounded-xl p-8 w-[360px]">
            
            <h2 className="text-xl font-semibold mb-6 text-white">
              Create an account
            </h2>

            {/* Email */}
            <div className="mb-4">
              <label className="text-sm text-gray-300">Email</label>
              <input
                type="email"
                placeholder="example@gmail.com"
                className="w-full mt-1 p-2 rounded-md bg-transparent border border-green-400 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="text-sm text-gray-300">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full mt-1 p-2 rounded-md bg-transparent border border-green-400 focus:outline-none"
              />
            </div>

            {/* Create Account */}
            <button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-2 rounded-md mb-4">
              Create account
            </button>

            {/* Google */}
            <button className="w-full bg-white text-black py-2 rounded-md mb-3 flex items-center justify-center gap-2">
              Continue with Google
            </button>

            {/* iOS */}
            <button className="w-full bg-white text-black py-2 rounded-md mb-4 flex items-center justify-center gap-2">
              Continue with iOS
            </button>

            <p className="text-sm text-gray-300 text-center">
              Already Have An Account?{" "}
              <span className="text-green-400 cursor-pointer">Log In</span>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}