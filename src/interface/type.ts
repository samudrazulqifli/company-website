// --- Type Definitions ---
type ProjectStatus = "Finished" | "Ongoing" | "Upcoming";

interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  imageUrl: string;
  shortDescription: string;
  longDescription: string;
  startDate: string;
  endDate: string;
  client: string;
  services: string[];
}

// --- Component Prop Types ---
interface HeaderProps {
  activePage: string;
  setActivePage: React.Dispatch<React.SetStateAction<string>>;
  setSelectedProject: React.Dispatch<React.SetStateAction<string | null>>;
}

interface ProjectCardProps {
  project: Project;
  onViewDetail: (id: string) => void;
}

interface CvPageProps {
  setActivePage: React.Dispatch<React.SetStateAction<string>>;
  setSelectedProject: React.Dispatch<React.SetStateAction<string | null>>;
}

interface ProjectDetailPageProps {
  projectId: string;
  setActivePage: React.Dispatch<React.SetStateAction<string>>;
}
