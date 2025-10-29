"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 py-20 text-center">
      <h1 className="text-2xl font-bold text-white mb-6">LASNOOPINO.com</h1>

      <ul className="flex justify-center space-x-8 text-sm mb-2">
        <li>
          <a href="#">
            CONTACT ME
          </a>
        </li>
      </ul>

      <div className="flex justify-center space-x-2 mb-8">
        <a
          href="https://github.com/almao721"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 hover:bg-pink-400 hover:text-black transition"
        >
          <img src="/Asset/github.png" alt="Twitter" className="w-5 h-5" />
        </a>
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 hover:bg-pink-400 hover:text-black transition"
        >
          <img src="/Asset/email.png" alt="Facebook" className="w-5 h-5" />
        </a>
        <a
          href="https://www.instagram.com/amth08/"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 hover:bg-pink-400 hover:text-black transition"
        >
          <img src="/Asset/ig.png" alt="Instagram" className="w-5 h-5" />
        </a>
      </div>

      <p className="text-sm text-gray-500">
        Copyright ©2025 All rights reserved | This template is made with 🤍 by
        <span className="text-pink-400"> LASNOOPINO</span>
      </p>
    </footer>
  );
}
