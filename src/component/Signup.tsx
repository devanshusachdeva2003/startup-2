import React from "react";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-200 px-4">
      <div className="w-full max-w-md bg-blue-200 rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Create Account
        </h2>
       
        <form className="mt-8 space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="mt-2 w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 text-black"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="mt-2 w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 text-black"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Create password"
              className="mt-2 w-full px-4 py-3 border rounded-xl focus:outline-none text-black"
            />
          </div>

          <button
            type="button"
            className="w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition"
          >
            Signup
          </button>

          
        </form>
      </div>
    </div>
  );
}
