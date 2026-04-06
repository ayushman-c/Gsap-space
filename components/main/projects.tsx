import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-24"
    >
      <h1 className="text-[40px] font-semibold section-title py-16 heading-font">
        My Projects
      </h1>
      <div className="h-full w-full flex flex-col md:flex-row gap-10 px-6 md:px-10 fade-up">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
};
