import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/projects';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <article className="group flex flex-col overflow-hidden bg-cinemaBlack border border-ivory/10 hover:border-gold/60 transition-colors duration-300">
    <div className="relative aspect-video overflow-hidden bg-graphite">
      <img
        src={project.image}
        alt={`${project.title} website screenshot`}
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <div className="flex flex-1 flex-col p-6">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="font-display text-sm tracking-widest text-silver">{project.year}</span>
        <span
          className={`px-2.5 py-1 border font-body text-[10px] font-semibold uppercase tracking-[0.2em] ${
            project.status === 'Live' ? 'border-teal/40 bg-teal/10 text-teal' : 'border-gold/40 bg-gold/10 text-gold'
          }`}
        >
          {project.status}
        </span>
      </div>

      <h2 className="font-display text-3xl text-ivory tracking-tight leading-none mb-3">{project.title}</h2>
      <p className="body-text flex-1 text-sm leading-relaxed">{project.desc}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <li key={tech} className="px-2.5 py-1 bg-charcoal border border-ivory/10 font-body text-[11px] font-semibold text-ivory/90">
            {tech}
          </li>
        ))}
      </ul>

      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="VISIT"
          className="mt-5 pt-4 border-t border-ivory/10 inline-flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-crimson hover:text-gold transition-colors"
        >
          Visit Live Website<span className="sr-only">: {project.title}</span>
          <ArrowUpRight size={14} />
        </a>
      )}
    </div>
  </article>
);

const Projects: React.FC = () => {
  const liveCount = projects.filter((p) => p.status === 'Live').length;

  return (
    <>
      <section className="bg-cinemaBlack pt-36 pb-14">
        <div className="container-wide">
          <p className="eyebrow text-gold mb-6">Youpeak Tech Portfolio</p>
          <h1 className="font-display text-[64px] sm:text-[90px] md:text-[130px] leading-[0.88] text-ivory tracking-tight mb-8">
            OUR{' '}
            <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(173,118,30,0.85)' }}>
              PROJECTS.
            </span>
          </h1>
          <p className="body-text text-lg text-ivory/90 leading-relaxed max-w-2xl border-t border-ivory/10 pt-8">
            {projects.length} websites and platforms from{' '}
            <a
              href="https://www.youpeaktech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline underline-offset-2 hover:text-ivory"
            >
              Youpeak Tech
            </a>
            , where S Vijay Krishnan is CEO: {liveCount} live and {projects.length - liveCount} coming soon.
          </p>
        </div>
      </section>

      <section className="section-padding bg-charcoal" aria-label="Project list">
        <div className="container-wide grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="section-padding bg-cinemaBlack border-t border-ivory/10">
        <div className="container-wide text-center max-w-2xl">
          <h2 className="font-display text-5xl md:text-7xl text-ivory leading-none mb-8">HAVE A PROJECT IN MIND?</h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Get in Touch
              <ArrowRight size={16} />
            </Link>
            <Link to="/brands" className="btn-secondary">
              View Brand Profiles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
