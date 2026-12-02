import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { sampleProducts, reviewPath } from '../practiceData.js';

function LabIntro({ number, title, question }) {
  return <div className="lab-intro">
    <span className="lab-number">{number}</span>
    <div><h2>{title}</h2><p>{question}</p></div>
  </div>;
}

function CodeSample({ children }) {
  return <pre className="lab-code"><code>{children}</code></pre>;
}

function NavigationExperiment() {
  const [count, setCount] = useState(0);
  const [draft, setDraft] = useState('');
  const { search } = useLocation();
  const via = new URLSearchParams(search).get('via');
  const documentStamp = Math.round(performance.timeOrigin).toString();
  return <section className="panel routing-panel" >
    <LabIntro number="01" title="Navigation cockpit" question="Link or anchor? Compare what happens to the same component." />
    <p id="nav-demo-title">Add a point and write a short practice note, then try each navigation method.</p>
    <div className="lab-console">
      <dl className="lab-metrics">
        <div><dt>State counter</dt><dd>{count}</dd></div>
        <div><dt>Document start (ms)</dt><dd className="lab-small-value" data-testid="document-stamp">{documentStamp}</dd></div>
      </dl>
      <label htmlFor="route-note">Practice note</label>
      <input id="route-note" value={draft} onChange={event => setDraft(event.target.value)} placeholder="Something to remember…" maxLength={100} />
      <button type="button" onClick={() => setCount(previous => previous + 1)}>Count: {count} · +1</button>
    </div>
    <div className="actions lab-controls">
      <Link className="button primary" to="?via=link">Use Link</Link>
      <a className="button" href="?via=anchor">Use anchor</a>
    </div>
    <p className="lab-observation" role="status">{via === 'link'
      ? 'Link changed the URL inside the app. Your note, counter and document start time stay available.'
      : via === 'anchor'
        ? 'Anchor started a fresh document. This component initialized its state again.'
        : 'Try Link first and compare the result with Anchor.'}</p>
    <CodeSample>{'<Link to="?via=link">…</Link>\n<a href="?via=anchor">…</a>'}</CodeSample>
  </section>;
}

function ParameterExperiment() {
  const [productId, setProductId] = useState(sampleProducts[0].id);
  const [reviewId, setReviewId] = useState(sampleProducts[0].reviews[0].id);
  const product = sampleProducts.find(item => item.id === productId);
  const target = reviewPath(product.id, reviewId);
  function changeProduct(event) {
    const next = sampleProducts.find(item => item.id === event.target.value);
    setProductId(next.id);
    setReviewId(next.reviews[0].id);
  }

  return <section className="panel routing-panel">
    <LabIntro number="02" title="Review locator" question="One route, two variable segments. Pick a sample product and review." />
    <div className="lab-console">
      <label htmlFor="route-product">Product</label>
      <select id="route-product" value={productId} onChange={changeProduct}>
        {sampleProducts.map(item => <option key={item.id} value={item.id}>{item.name} · #{item.id}</option>)}
      </select>
      <label htmlFor="route-review">Review</label>
      <select id="route-review" value={reviewId} onChange={event => setReviewId(event.target.value)}>
        {product.reviews.map(review => <option key={review.id} value={review.id}>#{review.id} · {review.title}</option>)}
      </select>
      <div className="route-segments" aria-label="Generated URL">
        <span>/products/</span><strong>{productId}</strong><span>/reviews/</span><strong>{reviewId}</strong>
      </div>
    </div>
    <div className="actions lab-controls">
      <Link className="button primary" to={target}>Open selected review ↗</Link>
      <Link className="button" to={reviewPath(product.id, '999')}>Test a missing review</Link>
    </div>
    <p className="lab-observation">The two route values come from the URL as strings. A component can use them to find the matching record.</p>
    <CodeSample>{'const { productId, reviewId } = useParams()'}</CodeSample>
  </section>;
}

function HistoryExperiment() {
  return <section className="panel routing-panel">
    <LabIntro number="03" title="History test bench" question="Redirect after submitting. See the difference between push and replace." />
    <div className="lab-console">
      <div className="history-track">
        <span>Practice</span><b aria-hidden="true">→</b><span>Form</span><b aria-hidden="true">→</b><span>Success</span>
      </div>
      <p>Push adds Success. Replace takes the Form entry’s place. The browser can prove it.</p>
    </div>
    <div className="actions lab-controls">
      <Link className="button primary" to="/practice/history?mode=replace">Try Replace</Link>
      <Link className="button" to="/practice/history?mode=push">Try Push</Link>
    </div>
    <p className="lab-observation">The successful submission opens a real React Router page. Press Back to compare the two modes.</p>
    <CodeSample>{"navigate('/success', { replace: true })"}</CodeSample>
  </section>;
}

function OutletExperiment() {
  return <section className="panel routing-panel">
    <LabIntro number="04" title="Workspace shell" question="Keep a parent layout mounted while switching between child routes." />
    <div className="lab-console">
      <div className="outlet-model" aria-hidden="true">
        <span>Shared workspace header</span><span className="outlet-slot">Matched child · &lt;Outlet /&gt;</span><span>Shared footer</span>
      </div>
      <p>Change the workspace title, then navigate between its three subpages. The parent title stays because the parent remains mounted.</p>
    </div>
    <div className="actions lab-controls">
      <Link className="button primary" to="/practice/layout">Open workspace ↗</Link>
      <Link className="button" to="/practice/layout/settings">Open Settings directly ↗</Link>
    </div>
    <CodeSample>{'<WorkspaceLayout>\n  <WorkspaceNav />\n  <Outlet />\n</WorkspaceLayout>'}</CodeSample>
  </section>;
}

export function Practice() {
  return <>
    <section className="page-heading practice-heading">
      <p className="eyebrow">Week 13 Friday / React Router</p>
      <h1>Routing lab<span>.</span></h1>
      <p>Four experiments: inspect a live route, decode parameters, compare browser history, and explore a shared layout.</p>
    </section>
    <div className="routing-grid">
      <NavigationExperiment />
      <ParameterExperiment />
      <HistoryExperiment />
      <OutletExperiment />
    </div>
  </>;
}

export function ReviewDetail() {
  const { productId, reviewId } = useParams();
  const product = sampleProducts.find(item => item.id === productId);
  const review = product?.reviews.find(item => item.id === reviewId);
  return <>
    <section className="page-heading practice-heading">
      <p className="eyebrow">Experiment 02 / URL parameters</p>
      <h1>{review ? 'Review found' : 'Review not found'}<span>.</span></h1>
      <p>This is a sample review catalogue for testing dynamic routes.</p>
    </section>
    <div className="case-grid">
      <section className="panel routing-panel">
        <h2>Decoded route</h2>
        <dl className="lab-metrics">
          <div><dt>productId</dt><dd>{productId}</dd></div>
          <div><dt>reviewId</dt><dd>{reviewId}</dd></div>
        </dl>
        <CodeSample>{JSON.stringify({ productId, reviewId }, null, 2)}</CodeSample>
        <p>Both values are strings. Changing the URL changes the lookup.</p>
        <Link className="button" to="/practice">← Back to lab</Link>
      </section>
      <section className="panel routing-panel">
        {review ? <>
          <p className="eyebrow">{product.label} · {product.name}</p>
          <h2>{review.title}</h2>
          <p className="sample-rating" aria-label={review.rating + ' out of 5 sample stars'}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
          <p>{review.body}</p>
          <div className="actions">{product.reviews.filter(item => item.id !== reviewId).map(item =>
            <Link className="button primary" key={item.id} to={reviewPath(productId, item.id)}>Open review {item.id}</Link>)}</div>
        </> : <><h2>No matching record</h2><p>{product ? 'This product has no review with that ID.' : 'There is no sample product with that ID.'}</p>
          <Link className="button primary" to="/products/42/reviews/7">Try a valid URL</Link></>}
      </section>
    </div>
  </>;
}

export function HistoryForm() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const [mode, setMode] = useState(() => new URLSearchParams(search).get('mode') === 'push' ? 'push' : 'replace');
  const [topic, setTopic] = useState('React Router practice');
  function submit(event) {
    event.preventDefault();
    if (!topic.trim()) return;
    navigate('/success', { replace: mode === 'replace', state: { fromHistoryLab: true, mode, topic: topic.trim() } });
  }
  return <section className="page-heading">
    <p className="eyebrow">Experiment 03 / Browser history</p>
    <h1>Practice submission<span>.</span></h1>
    <form className="panel form routing-panel" onSubmit={submit}>
      <label htmlFor="history-topic">Practice request</label>
      <input id="history-topic" value={topic} maxLength={80} onChange={event => setTopic(event.target.value)} required />
      <fieldset className="history-modes">
        <legend>On successful submission</legend>
        <label><input type="radio" name="mode" checked={mode === 'replace'} onChange={() => setMode('replace')} /> Replace the form entry</label>
        <label><input type="radio" name="mode" checked={mode === 'push'} onChange={() => setMode('push')} /> Push a new entry</label>
      </fieldset>
      <div className="history-track">
        <span>Previous page</span><b aria-hidden="true">→</b>
        {mode === 'push' && <><span>Form</span><b aria-hidden="true">→</b></>}
        <span className="history-current">Success</span>
      </div>
      <button className="primary" type="submit" disabled={!topic.trim()}>Submit practice request</button>
    </form>
    <div className="actions lab-controls"><Link to="/practice">← Back to lab</Link></div>
  </section>;
}

export function Success() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const fromLab = state?.fromHistoryLab;
  const pushed = state?.mode === 'push';
  return <section className="page-heading">
    <p className="eyebrow">Experiment 03 / Browser history</p>
    <h1>Practice form complete<span>.</span></h1>
    {fromLab ? <div className="panel routing-panel">
      <p>Request: <strong>{state.topic}</strong></p>
      <div className="history-track">
        <span>Previous page</span><b aria-hidden="true">→</b>
        {pushed && <><span>Form</span><b aria-hidden="true">→</b></>}
        <span className="history-current">Success</span>
      </div>
      <p>{pushed ? 'Push kept the form entry. Go Back to return to it.' : 'Replace removed the form entry from this visit’s history. Go Back to the preceding page.'}</p>
      <div className="actions">
        <button className="primary" type="button" onClick={() => navigate(-1)}>← Test browser Back</button>
        <Link className="button" to="/practice">Return to lab</Link>
      </div>
    </div> : <><p>Start a practice submission to compare push with replace.</p><Link className="button" to="/practice/history">Start history experiment</Link></>}
  </section>;
}

export function WorkspaceLayout() {
  const [title, setTitle] = useState('My coding session');
  const [focus, setFocus] = useState(false);
  const [checklist, setChecklist] = useState(['Review route definitions']);
  function toggleTask(task) {
    setChecklist(previous => previous.includes(task) ? previous.filter(item => item !== task) : [...previous, task]);
  }
  const context = { title, focus, checklist, toggleTask };

  return <>
    <section className="page-heading practice-heading">
      <p className="eyebrow">Experiment 04 / Nested routes</p>
      <h1>Workspace<span>.</span></h1>
      <p>This smaller app has its own parent layout and child routes.</p>
    </section>
    <div className="workspace-demo" data-focus={focus}>
      <header className="workspace-demo-header">
        <div><p className="eyebrow">Parent layout</p><h2>{title || 'Untitled session'}</h2></div>
        <div><label htmlFor="workspace-title">Rename workspace</label>
          <input id="workspace-title" maxLength={48} value={title} onChange={event => setTitle(event.target.value)} />
          <button type="button" aria-pressed={focus} onClick={() => setFocus(previous => !previous)}>{focus ? 'Exit focus mode' : 'Focus mode'}</button></div>
      </header>
      <nav className="workspace-tabs" aria-label="Workspace navigation">
        <NavLink to="/practice/layout" end>Overview</NavLink>
        <NavLink to="/practice/layout/activities">Activities</NavLink>
        <NavLink to="/practice/layout/settings">Settings</NavLink>
      </nav>
      <div className="workspace-child">
        <p className="eyebrow">Child route · Outlet</p>
        <Outlet context={context} />
      </div>
      <footer className="workspace-demo-footer">
        <span>Shared footer · {checklist.length}/3 tasks completed</span>
        <Link to="/practice">← Back to lab</Link>
      </footer>
    </div>
  </>;
}

export function WorkspaceOverview() {
  const { title, checklist } = useOutletContext();
  return <><h3>Overview</h3><p>Working in {title || 'Untitled session'}. Your parent state is shared with this child.</p>
    <progress max={3} value={checklist.length} aria-label="Workspace tasks completed" />
    <p>{checklist.length} of 3 completed</p></>;
}

export function WorkspaceActivities() {
  const { checklist, toggleTask } = useOutletContext();
  const tasks = ['Review route definitions', 'Test the navigation', 'Check dynamic URLs'];
  return <><h3>Activities</h3><p>Mark a task, then switch to Overview.</p>
    <div className="workspace-checklist">{tasks.map(task => <label key={task}>
      <input type="checkbox" checked={checklist.includes(task)} onChange={() => toggleTask(task)} /> {task}
    </label>)}</div></>;
}

export function WorkspaceSettings() {
  const { focus } = useOutletContext();
  return <><h3>Settings</h3><p>Current workspace appearance: {focus ? 'Focus mode' : 'Default'}.</p>
    <p>Use the appearance control in the parent header, then move to Activities and observe the same parent appearance.</p></>;
}


