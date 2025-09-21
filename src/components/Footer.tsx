'use client'
const Footer: React.FC = () => (
    <footer className="bg-gray-800 text-white mt-auto">
        <div className="container mx-auto px-6 py-8 text-center">
            <p className="text-lg font-bold"><span className="text-blue-400">Cipta</span>Progres</p>
            <p className="mt-2 text-gray-400">Mewujudkan Visi Anda Melalui Pengadaan dan Pengerjaan Proyek Berkualitas.</p>
            <p className="mt-4 text-sm text-gray-500">&copy; {new Date().getFullYear()} PT. Cipta Progres Mandiri. All Rights Reserved.</p>
        </div>
    </footer>
);

export default Footer