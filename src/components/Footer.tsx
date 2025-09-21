'use client'

import Image from "next/image";

const Footer: React.FC = () => (
    <footer className="bg-gray-800 text-white mt-auto">
        <div className="container mx-auto px-6 py-8 text-center">
          <div>
            {/* <Image src="/logo.jpeg" alt="log" className="object-none mr-2" width={50} height={50} /> */}
            <p className="text-lg font-bold">CV AGP</p>

          </div>
            <p className="mt-2 text-gray-400">Mewujudkan Visi Anda Melalui Pengadaan dan Pengerjaan Proyek Berkualitas.</p>
            <p className="mt-4 text-sm text-gray-500">&copy; {new Date().getFullYear()} CV ANINDYA GEMILANG PERKASA. All Rights Reserved.</p>
        </div>
    </footer>
);

export default Footer