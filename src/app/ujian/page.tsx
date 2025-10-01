"use client";
import React, { useState } from "react";
import Ujian from "./Ujian/ujian_544241081";
import TextBox from "./textbox/page";

export default function Page() {
  const [textBoxValue, setTextBoxValue] = useState("");

  return (
    <div className="flex min-h-screen bg-slate-900">
      <Ujian />
      <TextBox onChangeText={setTextBoxValue} />

      <main className="flex-1 flex items-center justify-center p-8">
        <div className="flex flex-col gap-6">
          <div className="flex justify-center">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-lg shadow-gray-500/50 w-40 h-32 flex flex-col items-center justify-center">
                <h2 className="text-black text-center text-sm">
                  {textBoxValue || "Kotak 1"}
                </h2>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-lg shadow-gray-500/50 w-40 h-32 flex flex-col items-center justify-center">
                <h2 className="text-black text-center text-sm">{textBoxValue || "Kotak 2"}</h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-2xl shadow-lg shadow-gray-500/50 w-40 h-32 flex flex-col items-center justify-center">
              <h2 className="text-black text-center text-sm">{textBoxValue || "Kotak 3"}</h2>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-lg shadow-gray-500/50 w-40 h-32 flex flex-col items-center justify-center">
              <h2 className="text-black text-center text-sm">{textBoxValue || "Kotak 4"}</h2>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-lg shadow-gray-500/50 w-40 h-32 flex flex-col items-center justify-center">
              <h2 className="text-black text-center text-sm">{textBoxValue || "Kotak 5"}</h2>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
