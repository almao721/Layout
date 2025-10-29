"use client";
import React from "react";
import Header from "../Navbar/page";
import Leftside from "./leftside/page";
import RightSide from "./rightside/page";
import Footer from "./footer/page";
import Banner from "./banner/page";
import LowContent from "./lowcontent/page";
import Porto from "../Porto/page";
import Miso from '../Mesotopia/page'

export default function Page() {
  return (
    <div className="min-h-screen grid grid-cols-[200px_1fr_200px] grid-rows-[auto_100px_1fr_80px_auto] gap-3 bg-slate-200 p-3">
      
      <header className="col-span-3 text-center p-9 font-bold text-lg rounded-md shadow bg-white">
        <Header />
      </header>

      <aside className="row-span-3 bg-white text-white rounded-md shadow">
        <Leftside />
      </aside>

      <div className="text-white text-center font-semibold">
        <Banner />
      </div>

      <aside className="row-span-3 bg-white text-black rounded-md shadow">
        <RightSide />
      </aside>

      <main className="flex items-center justify-center text-black mt-30">
        <div className="">
          <Miso/>
        </div>
      </main>

      <div className="text-white text-center">
       <LowContent/>
      </div>

      <footer className="col-span-3 text-white text-center font-semibold mt-4 rounded-md shadow">
        <Footer />
      </footer>
    </div>
  );
}
