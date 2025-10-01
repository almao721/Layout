import React from "react";
//almasukablueyymakanyatemanyabiru
export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-blue-900 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-extrabold tracking-wide text-center mb-6 text-blue-800">
          LOGIN
        </h1>

        <form className="space-y-4">
              <div>
            <input
              type="text"
              id="username"
              placeholder="Username"
              className="w-full bg-white border border-blue-400 rounded-lg px-3 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <input
              type="password"
              id="password"
              placeholder="Password"
              className="w-full bg-white border border-blue-400 rounded-lg px-3 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-600"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold tracking-wide"
          >
            Login
          </button>
        </form>
        <p className="text-sm text-center text-blue-900 mt-4 tracking-wide">
          New Unser?{" "}
          <a href="#" className="text-blue-600 hover:underline font-medium">
            sign in
          </a>
        </p>
      </div>
    </div>
  );
}
