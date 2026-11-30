import React, { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

const navigation = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/contact', 'Contact'],
  ['/practice', 'Practice'],
];

export default function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  useEffect(() => {
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#page-content">Skip to content</a>
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link className="wordmark" to="/">Sudip Sah<span>.</span></Link>
          <nav aria-label="Main navigation">
            {navigation.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
          </nav>
        </div>
      </header>
      <main className="shell main" id="page-content" tabIndex={-1} ref={main}>
        <Outlet />
      </main>
      <footer className="shell footer">
        <span>Sudip Sah · Computer Engineering & Video Editing</span>
        <a href="https://sudip09-sys.github.io/WebProgramming/">Coursework ↗</a>
      </footer>
    </>
  );
}

