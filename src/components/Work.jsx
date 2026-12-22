import { useRef, useState } from "react";
import { featured, studies, collaborations } from "../data/work";
import { profile } from "../data/portfolio";
import ClaimExample from "./ClaimExample";

function Gallery() {
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const modal = useRef(null);
  const label = page ? "Repository import" : "Answer with source citations";
  const src = page ? "./repo-import.png" : "./repo-chat.png";
  return <>
    <button className="preview" onClick={() => {setZoom(false); modal.current.showModal()}}>
      <img src={src} alt={label} />View full screenshot ↗
    </button>
    <div className="gallery-tools">
      <button aria-pressed={!page} onClick={() => setPage(0)}>Citations</button>
      <button aria-pressed={!!page} onClick={() => setPage(1)}>Import</button>
    </div>
    <dialog ref={modal} aria-label={label} data-lenis-prevent="">
      <div className="gallery-tools">
        <button onClick={() => {setPage(1-page);setZoom(false)}}>Show {page ? "citations" : "import"}</button>
        <button onClick={() => setZoom(!zoom)}>{zoom ? "Fit" : "Zoom in"}</button>
        <button onClick={() => modal.current.close()}>Close ×</button>
      </div>
      <div className="gallery-scroll" tabIndex={0}>
        <img src={src} alt={label} data-zoom={zoom} />
      </div>
    </dialog>
  </>;
}

function Pipeline() {
  const [offline, setOffline] = useState(false);
  const [level, setLevel] = useState("error");
  return <>
    <label>Sample event
      <select value={level} onChange={e => setLevel(e.target.value)}>
        <option value="error">Payment error</option><option value="info">User login</option>
      </select>
    </label>
    <code>user=lee@example.org</code>
    <label><input type="checkbox" checked={offline} onChange={e => setOffline(e.target.checked)} /> Destination offline</label>
    <output>user=[redacted]<br/>{offline ? "Queued for retry" : "Routed"} → {level === "error" ? "Alerts" : "Archive"}</output>
  </>;
}

function Farm() {
  const [threshold, setThreshold] = useState(70);
  const cells = [22,63,81,52,78,90,44,56,18,72,94,62,36,86,54,67];
  const selected = cells.filter(n => n >= threshold).length;
  return <>
    <label>Sample stress threshold · {threshold}
      <input type="range" min="40" max="95" step="5" value={threshold} onChange={e => setThreshold(Number(e.target.value))}/>
    </label>
    <div className="farm">{cells.map(n => <span key={n} data-selected={n >= threshold}>{n}</span>)}</div>
    <output>{selected} of 16 simulated plots selected</output>
  </>;
}

function Project({ project }) {
  const [step, setStep] = useState(0);
  return <article className="work-card" id={project.id}>
    <small>Public · {project.role}</small>
    <h3>{project.name}</h3><strong>{project.stack}</strong>
    <p>{project.summary}</p>
    <div className="sample">
      {project.id === "RepoLens" ? <Gallery/> : <>
        <b>Interactive illustration</b>
        {project.id === "streammesh" ? <Pipeline/> : <Farm/>}
        <small>Sample data · Runs only in this page</small>
      </>}
    </div>
    <div className="stages" role="group" aria-label={project.name + " architecture"}>
      {project.stages.map(([name],i) => <button key={name} aria-pressed={i===step} onClick={() => setStep(i)}>{name}</button>)}
    </div>
    <p aria-live="polite">{project.stages[step][1]}</p>
  </article>;
}

export function Projects() {
  return <div className="work-grid">{featured.map(project => <Project project={project} key={project.id}/>)}</div>;
}

export function Studies() {
  return <>
    <p className="sec-lede">I keep validation, retrieval and failure handling outside the language model. These projects show where that decision helps and where it falls short.</p>
    {studies.map(s => <details className="study" key={s.id} id={s.id}>
      <summary><b>{s.name}</b><span>{s.summary}</span></summary>
      <strong>{s.stack}</strong>
      {[["Constraint",s.constraint],["My approach and trade-off",s.decision],["Outcome",s.result],["Limitations",s.limitation]].map(([label,text]) =>
        <p key={label}><b>{label}</b> {text}</p>)}
      {s.id === "ClaimLens" && <ClaimExample/>}
      {s.repo ? <a href={profile.github+s.repo} target="_blank" rel="noreferrer">Project documentation ↗</a> : <small>Private repository</small>}
    </details>)}
    <details className="study" id="collaborations">
      <summary><b>Collaborations</b><span>Repositories hosted by deepuzz11</span></summary>
      {collaborations.map(([name,note]) => <p key={name}><a href={"https://github.com/deepuzz11/"+name} target="_blank" rel="noreferrer">{name} ↗</a> {note}</p>)}
    </details>
  </>;
}
