import React from 'react';

export default function About() {
  return <section className="about">
    <div className="page-heading">
      <p className="eyebrow">About Sudip</p>
      <h1>Two ways to tell a story<span>.</span></h1>
      <p>I’m from Nepal and study Computer Engineering at Gachon University in South Korea. I edit videos and work on color grading at LumaCreatives. Editing taught me how much timing matters, and I bring that same attention to the way people use the sites I build.</p>
      <h2>Education and work</h2>
      <ul className="timeline">
        <li><strong>Gachon University</strong> · Computer Engineering, 2026–present</li>
        <li><strong>Coding</strong> · 2022–present</li>
        <li><strong>LumaCreatives</strong> · Video editing and color grading, 2022–present</li>
      </ul>
      <h2>Tools I use</h2>
      <ul className="tags">{['HTML & CSS', 'JavaScript', 'React', 'Python', 'Git', 'Premiere Pro', 'DaVinci Resolve'].map(skill => <li key={skill}>{skill}</li>)}</ul>
    </div>
    <figure className="portrait">
      <img src="/Portfolio/assets/portrait.jpg" alt="Sudip Sah in a navy suit" width="1086" height="1448" />
    </figure>
  </section>;
}

