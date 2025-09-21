import Link from "next/link";
import Image from "next/image";
import { projectData } from "@/lib/data";

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const projectId = params.id;
  const project = projectData.find((p: typeof projectData[number]) => p.id === projectId);

  if (!project) {
    return <div className="text-center py-20">Proyek tidak ditemukan.</div>;
  }

  const statusStyles: Record<ProjectStatus, string> = {
    Finished: "bg-blue-100 text-blue-800",
    Ongoing: "bg-yellow-100 text-yellow-800",
    Upcoming: "bg-green-100 text-green-800",
  };

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-6 py-16">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold"
        >
          &larr; Kembali ke Daftar Proyek
        </Link>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <Image
            src={project.imageUrl.replace("600x400", "1200x500")}
            alt={project.title}
            width={1200}
            height={500}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2 md:mb-0">
                {project.title}
              </h1>
              <div
                className={`text-sm font-semibold px-4 py-2 rounded-full ${statusStyles[project.status]}`}
              >
                Status: {project.status}
              </div>
            </div>

            <p className="text-lg text-gray-600 mb-8">
              {project.longDescription}
            </p>

            <div className="grid md:grid-cols-3 gap-8 border-t pt-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  Klien
                </h3>
                <p className="text-lg font-bold text-gray-800 mt-1">
                  {project.client}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  Periode Proyek
                </h3>
                <p className="text-lg font-bold text-gray-800 mt-1">
                  {project.startDate} - {project.endDate}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  Layanan Kami
                </h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.services.map((service: string) => (
                    <span
                      key={service}
                      className="bg-gray-200 text-gray-700 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
}
