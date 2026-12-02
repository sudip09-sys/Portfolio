import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { projects, technologies } from '../data.js';

function ProjectCard({ project, returnTo }) {
  return <article className="project-card">
    <div className="project-art" data-color={project.color} aria-hidden="true">{project.mark}</div>
    <div className="project-body">
      <p className="eyebrow">{project.type}</p>
      <h2><Link to={'/projects/' + project.id} state={{ fromProjects: returnTo }}>{project.name}</Link></h2>
      <p>{project.summary}</p>
      <ul className="tags">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
    </div>
  </article>;
}

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState(() => technologies.includes(params.get('tech')) ? params.get('tech') : '');
  const visible = projects.filter(project => !filter || project.technologies.includes(filter));

  function changeFilter(tech) {
    setFilter(tech);
    setParams(tech ? { tech } : {}, { replace: true });
  }

  return <>
    <section className="page-heading">
      <p className="eyebrow">Selected work · Coding since 2022</p>
      <h1>Behind the build<span>.</span></h1>
      <p>Open a project to see what I built, what I learned, and where to try it.</p>
    </section>
    <div className="filters" role="group" aria-label="Filter by technology">
      {['', ...technologies].map(tech => <button key={tech} type="button" aria-pressed={filter === tech}
        onClick={() => changeFilter(tech)}>{tech || 'All work'}</button>)}
    </div>
    <p className="result-count" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
    <div className="project-grid">
      {visible.map(project => <ProjectCard key={project.id} project={project} returnTo={true} />)}
    </div>
  </>;
}

