import React from 'react'

export default function Page({ params }: { params: { id: string } }) {
  const { demoid } = params;
  return (
    <div className="h-screen bg-slate-900 p-10 text-white">
      <h1 className="font-bold text-3xl">Dasbor Monitoring Jaringan</h1>
      <p className="text-gray-400">
        Status Koneksi Internet dan perangkat lokal secara real-time.
      </p>

      <br />

    <div className="grid grid-cols-4 gap-5">
      <div className="bg-green-950 rounded-lg h-24 flex items-center px-4">
        <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
        <div className="flex flex-col text-center flex-1">
          <h1 className="text-gray-300 text-sm">Situs Online</h1>
          <h1 className="font-bold text-green-400 text-xl">Online</h1>
        </div>
      </div>

      <div className="bg-indigo-950 rounded-lg h-24 flex items-center px-4">
        <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
        <div className="flex flex-col text-center flex-1">
          <h1 className="text-gray-300 text-sm">Latensi Internet</h1>
          <h1 className="font-bold text-white text-xl">0 ms</h1>
        </div>
      </div>

      <div className="bg-indigo-950 rounded-lg h-24 flex items-center px-4">
        <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
        <div className="flex flex-col text-center flex-1">
          <h1 className="text-gray-300 text-sm">Packet Loss</h1>
          <h1 className="font-bold text-white text-xl">0.43 %</h1>
        </div>
      </div>

      <div className="bg-indigo-950 rounded-lg h-24 flex items-center px-4">
        <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
        <div className="flex flex-col text-center flex-1">
          <h1 className="text-gray-300 text-sm">Perangkat Lokal Aktif</h1>
          <h1 className="font-bold text-white text-xl">0/0</h1>
        </div>
      </div>
    </div>
  
     {/* <div className="grid grid-cols-4 gap-5">
        <div className="bg-green-950 rounded h-24 flex flex-col justify-center items-center">
          <h1 className="text-gray-300 text-sm">Situs Online</h1>
          <h1 className="font-bold text-green-400 text-xl">Online</h1>
        </div>

        <div className="bg-indigo-950 rounded h-24 flex flex-col justify-center items-center">
          <h1 className="text-gray-300 text-sm">Latensi Internet</h1>
          <h1 className="font-bold text-white text-xl">24 ms</h1>
        </div>

        <div className="bg-indigo-950 rounded h-24 flex flex-col justify-center items-center">
          <h1 className="text-gray-300 text-sm">Packet Loss</h1>
          <h1 className="font-bold text-white text-xl">0.03 %</h1>
        </div>

        <div className="bg-indigo-950 rounded h-24 flex flex-col justify-center items-center">
          <h1 className="text-gray-300 text-sm">Perangkat Lokal Aktif</h1>
          <h1 className="font-bold text-white text-xl">0/0</h1>
        </div>
      </div> */}

      <br/>

      {/* <div>
      <div className='w-200 h-90 not-last-of-type:pl-4 bg-indigo-950 rounded-xl'>
       <h1 className='p-6 font-semibold'>Penggunaan Bandwidth Internet (Mbps)</h1>
       <img src='Asset/poel2WB.jpg' alt='POELL' height={200} width={250} className='justify-center'/>
      </div> */}
      {/* </div> */}
      <div className='flex gap-5'>
                <div className='bg-white/10 h-100 w-220 rounded-1'>
                    <img src='/Asset/poel2WB.jpg' alt='snoopy' width={900} height={900} className='w-full h-full object-cover overflow-hidden rounded-1'/>
                </div>
                <div className='bg-white/10 h-100 w-150 px-5 rounded p-5 '>
                <div className='space-y-5'>
                    <h3 className='font-semibold text-white text-xl'>Routter Terdeteksi </h3>
                    <h3 className='font-light text-white text-center'>Routter 1 = {demoid}</h3>
                </div>
                    <h3 className='font-light text-white text-center'>Routter 2 = {demoid}</h3>
                </div>
            </div>
            <br/>
            <div className='flex gap-5'>
              <div className='bg-slate-800 h-50 w-400 rounded-1'>
                <div className='bg-white/10 h-20 w-360'></div>
              </div>
            </div>
    </div>
  );
}


// ADA VIDEO SNOOPYNYA
// import React from "react";

// export default function Page() {
//   return (
//     <div className="h-screen bg-slate-900 p-10 text-white">
//       <h1 className="font-bold text-3xl">Dasbor Monitoring Jaringan</h1>
//       <p className="text-gray-400">
//         Status Koneksi Internet dan perangkat lokal secara real-time.
//       </p>

//       <br />

//       <div className="grid grid-cols-4 gap-5">
//         <div className="bg-green-950 rounded-lg h-24 flex items-center px-4">
//           <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
//           <div className="flex flex-col text-center flex-1">
//             <h1 className="text-gray-300 text-sm">Situs Online</h1>
//             <h1 className="font-bold text-green-400 text-xl">Online</h1>
//           </div>
//         </div>

//         <div className="bg-indigo-950 rounded-lg h-24 flex items-center px-4">
//           <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
//           <div className="flex flex-col text-center flex-1">
//             <h1 className="text-gray-300 text-sm">Latensi Internet</h1>
//             <h1 className="font-bold text-white text-xl">0 ms</h1>
//           </div>
//         </div>

//         <div className="bg-indigo-950 rounded-lg h-24 flex items-center px-4">
//           <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
//           <div className="flex flex-col text-center flex-1">
//             <h1 className="text-gray-300 text-sm">Packet Loss</h1>
//             <h1 className="font-bold text-white text-xl">0.43 %</h1>
//           </div>
//         </div>

//         <div className="bg-indigo-950 rounded-lg h-24 flex items-center px-4">
//           <div className="bg-gray-200 rounded-full w-12 h-12 mr-3"></div>
//           <div className="flex flex-col text-center flex-1">
//             <h1 className="text-gray-300 text-sm">Perangkat Lokal Aktif</h1>
//             <h1 className="font-bold text-white text-xl">0/0</h1>
//           </div>
//         </div>
//       </div>

//       <br />

//       <div className="flex gap-5">
//         <div className="bg-white/10 h-100 w-220 rounded-1 flex justify-center items-center">
//           <video
//             width="600"
//             height="400"
//             controls
//             autoPlay
//             loop
//             muted
//             className="rounded-lg shadow-lg"
//           >
//             <source src="/Asset/snoopyvideo.mp4" type="video/mp4" />
//             Browser Anda tidak mendukung video.
//           </video>
//         </div>

//         <div className="bg-white/10 h-100 w-150 px-5 rounded p-5 space-y-15">
//           <h3 className="font-semibold text-white text-xl">
//             Routter Terdeteksi
//           </h3>
//           <h3 className="font-light text-white text-m text-center text-xs">
//             Tidak ada yang terdeteksi
//           </h3>
//         </div>
//       </div>

//       <br />

//       <div className="flex gap-5">
//         <div className="bg-slate-800 h-50 w-400 rounded-1">
//           <div className="bg-white/10 h-20 w-360"></div>
//         </div>
//       </div>
//     </div>
//   );
// }
