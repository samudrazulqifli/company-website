import { projectData } from '@/lib/data';
import ProjectCard from '../../components/ProjectCard';

const ProjectsPage: React.FC = () => {
    const ongoingProjects = projectData.filter(p => p.status === 'Ongoing');
    const upcomingProjects = projectData.filter(p => p.status === 'Upcoming');
    const finishedProjects = projectData.filter(p => p.status === 'Finished');

    interface ProjectSectionProps {
        title: string;
        projects: Project[];
    }

    const ProjectSection: React.FC<ProjectSectionProps> = ({ title, projects }) => (
        <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 pb-2 border-b-2 border-blue-500 inline-block">{title}</h2>
            {projects.length > 0 ? (
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 italic">Belum ada proyek dalam kategori ini.</p>
            )}
        </div>
    );

    return (
        <div className="container mx-auto px-6 py-16">
            <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12">Portofolio Proyek Kami</h1>
            <ProjectSection title="Sedang Berjalan" projects={ongoingProjects} />
            <ProjectSection title="Akan Datang" projects={upcomingProjects} />
            <ProjectSection title="Telah Selesai" projects={finishedProjects} />
        </div>
    );
};

export default ProjectsPage