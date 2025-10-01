"use client";
import React, { useState } from "react";

interface TextBoxProps {
  onChangeText: (value: string) => void;
}

export default function TextBox({ onChangeText }: TextBoxProps) {
  return (
    <div>
      <h2 className="text-white">Ini Text Box</h2>
      <form className="space-y-4">
        <div>
          <input
            type="text"
            id="terserah"
            placeholder="terserah"
            className="w-full bg-white border px-3 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-600"
            onChange={(e) => onChangeText(e.target.value)}
          />
        </div>
      </form>
    </div>
  );
}
