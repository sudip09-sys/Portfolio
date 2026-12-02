import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Contact from './pages/Contact.jsx';
import { Practice, ReviewDetail, HistoryForm, Success, WorkspaceLayout, WorkspaceOverview, WorkspaceActivities, WorkspaceSettings } from './pages/Practice.jsx';

export function NotFound({ project = false }) {
  return <section className="page-heading"><p className="eyebrow">404</p>
    <h1>{project ? 'Project not found' : 'Page not found'}</h1>
    <p>Try the project index to find what you were looking for.</p>
    <Link className="button primary" to="/projects">Browse projects</Link>
  </section>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="practice" element={<Practice />} />
        <Route path="practice/history" element={<HistoryForm />} />
        <Route path="practice/layout" element={<WorkspaceLayout />}>
          <Route index element={<WorkspaceOverview />} />
          <Route path="activities" element={<WorkspaceActivities />} />
          <Route path="settings" element={<WorkspaceSettings />} />
        </Route>
        <Route path="products/:productId/reviews/:reviewId" element={<ReviewDetail />} />
        <Route path="success" element={<Success />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

