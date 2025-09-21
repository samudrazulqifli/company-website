import ProjectCard from "@/components/ProjectCard";
import { projectData } from "@/lib/data";
import Link from "next/link";

const HomePage: React.FC = () => (
  <div>
    {/* Hero Section */}
    <section className="bg-gray-50">
      <div className="container mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">Mewujudkan Visi Anda</h1>
        <h2 className="text-4xl md:text-6xl font-extrabold text-blue-600 leading-tight mt-2">Melalui Proyek Berkualitas</h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 mb-3">
          Kami adalah mitra terpercaya Anda dalam pengadaan barang dan pengerjaan proyek, memberikan hasil terbaik dengan integritas dan profesionalisme.
        </p>
        <Link href={"projects"} className="mt-8 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300">
          Lihat Proyek Kami
        </Link>
      </div>
    </section>

    {/* Featured Projects Section */}
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Proyek Unggulan</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectData.slice(0, 3).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  </div>
);

export default HomePage;
