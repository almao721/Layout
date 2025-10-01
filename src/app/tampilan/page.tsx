import React from "react";
//birukarna alma suka biru yeyy
export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-blue-900 font-sans flex-col">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-extrabold tracking-wide text-center mb-6 text-blue-800">
          LOGIN
        </h1>

        <form className="space-y-4">
          <div>
            <input
              type="text"
              id="username"
              placeholder="username"
              className="w-full bg-white border border-blue-400 rounded-lg px-3 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <input
              type="password"
              id="password"
              placeholder="password"
              className="w-full bg-white border border-blue-400 rounded-lg px-3 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-600"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold tracking-wide"
          >
            LOGIN
          </button>
        </form>

        <p className="text-sm text-center text-blue-900 mt-4 tracking-wide">
          New user?{" "}
          <a
            href="#"
            className="text-blue-600 hover:underline font-medium"
          >
            sign in
          </a>
        </p>
      </div>
      <img
        src="/asset/bluey.png"
        alt="Bluey"
        className="w-23"
      />
    </div>
  );
}
