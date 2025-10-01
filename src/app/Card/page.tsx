"use client";

import React from "react";

interface Product {
  name: string;
  image: string;
}

interface Blog {
  name: string;
  image: string;
}

export default function Page() {
  const products: Product[] = Array(6).fill({
    name: "Tumbler Snoopy yuppy",
    image: "/Asset/snoopytumbler.png",
  });

  const blog: Blog = {
    name: "Ini BUKYU",
    image: "/Asset/buku.jpg",
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-48 bg-red-900 text-white p-12 flex flex-col space-y-8">
        <h2 className="text-xl font-bold mb-6">Menu</h2>
        <a href="#" className="hover:text-black">Home</a>
        <a href="#" className="hover:text-black">Product</a>
        <a href="#" className="hover:text-black">Blog</a>
      </aside>

      <main className="flex-1 flex items-center justify-center p-8">
        <div className="grid grid-cols-3 gap-6">
          {Array(3).fill(null).map((_, rowIndex) => (
            <React.Fragment key={rowIndex}>
              <div className="bg-white p-4 rounded-2xl shadow w-40 h-48 flex flex-col items-center">
                <h2 className="text-black text-center text-sm mb-3">{products[0].name}</h2>
                <img src={products[0].image} alt={products[0].name} className="rounded-lg object-cover w-20 h-20" />
              </div>

              <div className="bg-white p-4 rounded-2xl shadow w-44 h-52 flex flex-col items-center">
                <h2 className="text-black text-center text-sm mb-3">{blog.name}</h2>
                <img src={blog.image} alt={blog.name} className="rounded-lg object-cover w-24 h-24" />
              </div>

              <div className="bg-white p-4 rounded-2xl shadow w-40 h-48 flex flex-col items-center">
                <h2 className="text-black text-center text-sm mb-3">{products[1].name}</h2>
                <img src={products[1].image} alt={products[1].name} className="rounded-lg object-cover w-20 h-20" />
              </div>
            </React.Fragment>
          ))}
        </div>
      </main>
    </div>
  );
}
