import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

export function Practice() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);
  return <>
    <section className="page-heading">
      <p className="eyebrow">Week 13 Friday</p>
      <h1>Routing practice<span>.</span></h1>
      <p>Four short answers and live examples from the study guide.</p>
    </section>
    <div className="case-grid">
      <section className="panel">
        <h2>1. Link vs. anchor</h2>
        <p><code>Link</code> changes the route inside React. A normal <code>&lt;a href&gt;</code> starts a full browser navigation. To see the difference, increment the counter, then change only the query string with either link.</p>
        <div className="actions">
          <button type="button" onClick={() => setCount(previous => previous + 1)}>Count: {count}</button>
          <Link className="button" to="?via=link">Use Link</Link>
          <a className="button" href="?via=anchor">Use anchor</a>
        </div>
      </section>
      <section className="panel">
        <h2>2. Read two URL parameters</h2>
        <p><code>const { '{ productId, reviewId }' } = useParams()</code> reads both values as strings from <code>/products/:productId/reviews/:reviewId</code>.</p>
        <Link to="/products/42/reviews/7">Open product 42, review 7 ↗</Link>
      </section>
      <section className="panel">
        <h2>3. Replace a history entry</h2>
        <p><code>navigate('/success', {'{ replace: true }'})</code> replaces the form’s history entry, so Back skips that entry.</p>
        <form onSubmit={event => { event.preventDefault(); navigate('/success', { replace: true }); }}>
          <button type="submit">Simulate successful submission</button>
        </form>
      </section>
      <section className="panel">
        <h2>4. How Outlet works</h2>
        <p>Put <code>&lt;Outlet /&gt;</code> in a parent layout where its child route should appear. This portfolio uses it between the shared header and footer.</p>
        <Link to="/about">Try another child route ↗</Link>
      </section>
    </div>
  </>;
}

export function ReviewDetail() {
  const { productId, reviewId } = useParams();
  return <section className="page-heading">
    <p className="eyebrow">URL parameters</p>
    <h1>Review {reviewId}</h1>
    <p><code>productId = {JSON.stringify(productId)}</code></p>
    <p><code>reviewId = {JSON.stringify(reviewId)}</code></p>
    <Link to="/practice">Back to practice</Link>
  </section>;
}

export function Success() {
  return <section className="page-heading">
    <p className="eyebrow">History replacement</p>
    <h1>Practice form complete<span>.</span></h1>
    <p>Try your browser’s Back button to see which entry React Router kept.</p>
    <Link className="button" to="/practice">Open practice again</Link>
  </section>;
}

