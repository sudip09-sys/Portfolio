import React from 'react';
import { Link } from 'react-router-dom';
import { projects, technologies } from '../data.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Computer Engineering × Video Editing</p>
          <h1>CODE.<br />CUT.<br /><em>CREATE.</em></h1>
          <p className="intro">I’m Sudip Sah. I build things for the web and edit video at LumaCreatives. Both start with the same question: what should the person on the other side feel?</p>
          <div className="actions">
            <Link className="button primary" to="/projects">Explore my work <span aria-hidden="true">↗</span></Link>
            <Link className="button" to="/about">About me</Link>
          </div>
        </div>
        <figure className="portrait">
          <img src="/Portfolio/assets/portrait.jpg" alt="Sudip Sah in a navy suit" width="1086" height="1448" />
          <figcaption>Sudip Sah · Based in South Korea</figcaption>
        </figure>
      </section>
      <dl className="stats">
        <div><dt>Featured projects</dt><dd>{projects.length}</dd></div>
        <div><dt>Technologies used</dt><dd>{technologies.length}</dd></div>
        <div><dt>University coding</dt><dd>Since 2026</dd></div>
      </dl>
    </>
  );
}

