"use client";
import { useRouter } from "next/navigation";
import Porto from "./Porto/page";

export default function NotNot() {
  const router = useRouter();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-r from-slate-100 via-pink-300 to-purple-400 animate-gradientMove">
      <h1 className="text-white text-5xl font-bold mb-8 animate-pulse drop-shadow-lg">
        404 Mas Bro | Not Found
      </h1>

      <button
        onClick={() => router.push("/Porto")}
        className="bg-white text-slate-900 font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-110 hover:bg-slate-100 transition-all duration-300"
      >
        Portofolio
      </button>
    </div>
  );
}
