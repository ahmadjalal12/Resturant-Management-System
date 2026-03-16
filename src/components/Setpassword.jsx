import React, { useState } from 'react';
// import { Eye, EyeOff } from 'lucide-react'; // 'lucide-react' install kar lein icons ke liye
import { FiEye } from "react-icons/fi";
import { GoEyeClosed } from "react-icons/go";
import Image from '../../src/components/img/secure.png'

export default function SetPassword() {
  const [showPass, setShowPass] = useState(false);

  return (
    <>
    <div className="min-h-screen bg-[#0a120b] flex items-center justify-center p-4 font-sans">
      {/* Main Card Container */}
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-[#14261a] rounded-3xl overflow-hidden shadow-2xl border border-white/5">
        
        {/* Left Side: Form Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="text-center md:text-left mb-8">
            <h2 className="text-white text-3xl font-bold mb-3">Set a password</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your previous password has been reseted. Please set a new password for your account.
            </p>
          </div>

          <form className="space-y-6">
            {/* Create Password Field */}
            <div>
              <label className="text-gray-300 text-xs font-medium mb-2 block">Create Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="asdfghj@123"
                  className="w-full bg-[#1c2e22] border border-gray-600 rounded-xl py-3 px-4 text-white text-sm focus:border-[#00ff73] focus:outline-none transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPass ? <FiEye size={18} /> : <GoEyeClosed size={18} />}
                </button>
              </div>
            </div>

            {/* Re-Enter Password Field */}
            <div>
              <label className="text-gray-300 text-xs font-medium mb-2 block">Re-Enter Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="asdfghj@123"
                  className="w-full bg-[#1c2e22] border border-gray-600 rounded-xl py-3 px-4 text-white text-sm focus:border-[#00ff73] focus:outline-none transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPass ? <FiEye size={18} /> : <GoEyeClosed size={18} />}
                </button>
              </div>
            </div>

            {/* Set Password Button */}
            <button className="w-full bg-[#00ff73] hover:bg-[#00e667] text-[#0a120b] font-bold py-3.5 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-green-500/20">
              Set Password
            </button>
          </form>
        </div>

        <div className="w-full md:w-1/2 bg-[#f4f7f5] flex items-center justify-center p-12">
          <div className="relative flex flex-col items-center">
             <img 
             src={Image}
               alt="Password Security Illustration" 
               className="w-full h-auto max-w-full drop-shadow-2xl"
             />
             <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <p className="text-gray-400 text-xs italic">Place your 3D Hand Illustration here</p>
             </div>
          </div>
        </div>

      </div>
    </div>
    </>
  );
};
