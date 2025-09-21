'use client'
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
}

const statusStyles: Record<ProjectStatus, string> = {
  Finished: "bg-blue-100 text-blue-800 border-blue-300",
  Ongoing: "bg-yellow-100 text-yellow-800 border-yellow-300",
  Upcoming: "bg-green-100 text-green-800 border-green-300",
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Link href={`/projects/${project.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer group">
        <div className="relative">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-48 object-cover"
          />
          <div
            className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full border ${statusStyles[project.status]}`}
          >
            {project.status}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            {project.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2">{project.shortDescription}</p>
          <div className="mt-4 text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Lihat Detail &rarr;
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
