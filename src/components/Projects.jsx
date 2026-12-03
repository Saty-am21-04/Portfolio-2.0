import React, { useState } from 'react';
import { projectsModel } from '../models/projectsModel';
import ProjectCard from './ProjectCard';
import ProjectCaseStudyModal from './ProjectCaseStudyModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const flagshipProjects = projectsModel.filter((p) => p.featured);
  const additionalProjects = projectsModel.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 relative">
      <div className="flex items-center gap-4 mb-6">
        <span className="text-neon-cyan font-mono text-xl">03.</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white font-mono">
          Featured_Projects
        </h2>
        <div className="h-[1px] bg-gray-800 flex-grow max-w-xs" />
      </div>

      <p className="text-gray-400 max-w-2xl mb-16 font-sans text-sm sm:text-base">
        Highlighted team builds where I led backend development alongside full-stack
        and frontend projects. Switch preview tabs to inspect screens, live embeds,
        or system architecture.
      </p>

      <div className="flex flex-col gap-24">
        {flagshipProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpenCaseStudy={setSelectedProject}
          />
        ))}
      </div>

      {additionalProjects.length > 0 && (
        <div className="mt-28">
          <div className="flex items-center gap-3 mb-12">
            <h3 className="text-xl sm:text-2xl font-mono font-bold text-white">
              Additional_Builds
            </h3>
            <div className="h-[1px] bg-gray-800 flex-grow max-w-xs" />
          </div>

          <div className="flex flex-col gap-24">
            {additionalProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index + flagshipProjects.length}
                onOpenCaseStudy={setSelectedProject}
              />
            ))}
          </div>
        </div>
      )}

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
