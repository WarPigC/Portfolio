import { useEffect, useState } from 'react';
import { PROJECTS } from '../data/projects';
import Hero from '../components/Hero';
import ProjectList from '../components/ProjectList';
import ProjectModal from '../components/ProjectModal';
import Skills from '../components/Skills';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import SectionRail from '../components/SectionRail';

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SectionRail />
      <main className="page-shell">
        <Hero />

        <ProjectList
          id="projects"
          indexLabel="01"
          title="Projects"
          projects={PROJECTS}
          onSelectProject={setSelectedProject}
        />

        <Skills />
        <Certifications />
        <Contact />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
