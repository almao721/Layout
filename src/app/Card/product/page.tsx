"use client";
import { useEffect } from "react";

export default function Blog() {
  useEffect(() => {
    window.alert("Halo ini halaman Product");
  });

  console.log("ini tumbler");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-center mb-2">ini halaman product</h1>
      <h1 className="text-center mb-4">dan ini tumbler snoopy</h1>
      <img src="/Asset/snoopytumbler.png" alt="snoopy" height={300} width={300} className="rounded-2xl"/>
    </div>
  );
}
