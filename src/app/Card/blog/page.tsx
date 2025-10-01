"use client";
import { useEffect } from "react";

export default function Blog() {
  useEffect(() => {
    window.alert("Halo ini blog");
  }, []);

  console.log("ini tumbler");

  return (
    <div>
      <h1 className="text-center">ini BLOG</h1>
      <h1 className="text-center">dan ini buku</h1>

      <img src="/Asset/buku.jpg" alt="buku" height={300} width={300} className="rounded-2xl mx-auto"/>
    </div>
  );
}
