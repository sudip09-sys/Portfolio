import React from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data.js';
import { NotFound } from '../App.jsx';

export default function ProjectDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const project = projects.find(item => item.id === id);
  if (!project) return <NotFound project />;

  return <article className="case-study">
    {state?.fromProjects
      ? <button type="button" onClick={() => navigate(-1)}>← Back to projects</button>
      : <Link className="button" to="/projects">← Back to projects</Link>}
    <header className="page-heading">
      <p className="eyebrow">{project.type}</p>
      <h1>{project.name}<span>.</span></h1>
      <p>{project.summary}</p>
    </header>
    <div className="case-grid">
      <section className="panel"><h2>My role</h2><p>{project.role}</p></section>
      <section className="panel"><h2>What I learned</h2><p>{project.lesson}</p></section>
    </div>
    <ul className="tags">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
    <div className="actions">
      {project.demo && <a className="button primary" href={project.demo}>Open live project ↗</a>}
      <a className="button" href={project.source}>View source ↗</a>
    </div>
  </article>;
}

