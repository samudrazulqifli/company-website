const AboutPage: React.FC = () => (
    <div className="bg-white">
        <div className="container mx-auto px-6 py-16">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-800">Tentang CiptaProgres</h1>
                <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                    Partner handal Anda dalam setiap tahap realisasi proyek, dari pengadaan hingga penyelesaian.
                </p>
            </div>
            
            <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <img src="https://placehold.co/800x600/dbeafe/1e40af?text=Tim+Kami" alt="Our Team" className="rounded-lg shadow-xl" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Misi & Visi Kami</h2>
                    <p className="text-gray-600 mb-4">
                        <strong>Visi:</strong> Menjadi perusahaan pengadaan dan konstruksi terdepan di Indonesia yang dikenal karena kualitas, inovasi, dan integritas.
                    </p>
                    <p className="text-gray-600">
                        <strong>Misi:</strong> Menyediakan solusi proyek yang komprehensif, efisien, dan berkelanjutan. Kami berkomitmen untuk memberikan nilai tambah bagi klien, membangun hubungan jangka panjang, dan berkontribusi pada pembangunan bangsa.
                    </p>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Nilai-Nilai Inti</h2>
                    <ul className="space-y-3">
                        <li className="flex items-start">
                            {/* <CheckCircleIcon className="text-blue-600 w-6 h-6 mr-3 flex-shrink-0 mt-1" /> */}
                            <span className="text-gray-600"><strong>Integritas:</strong> Berbisnis dengan jujur dan transparan dalam setiap tindakan.</span>
                        </li>
                        <li className="flex items-start">
                            {/* <CheckCircleIcon className="text-blue-600 w-6 h-6 mr-3 flex-shrink-0 mt-1" /> */}
                             <span className="text-gray-600"><strong>Kualitas:</strong> Menghadirkan hasil yang melebihi ekspektasi melalui standar kerja tertinggi.</span>
                        </li>
                        <li className="flex items-start">
                            {/* <CheckCircleIcon className="text-blue-600 w-6 h-6 mr-3 flex-shrink-0 mt-1" /> */}
                             <span className="text-gray-600"><strong>Profesionalisme:</strong> Didukung oleh tim ahli yang berpengalaman dan berdedikasi.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
);

export default AboutPage