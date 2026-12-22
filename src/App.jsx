import { useSyncExternalStore, useEffect, useState } from "react";
import Lenis from "lenis";
import World from "./components/World";
import Walker from "./components/Walker";
import Levels from "./components/Levels";
import Inventory from "./components/Inventory";
import CourseClear from "./components/CourseClear";
import CommandPalette from "./components/CommandPalette";
import DepthBackdrop from "./components/DepthBackdrop";
import DeepLife from "./components/DeepLife";
import ZoneBanner from "./components/ZoneBanner";
import { SectionHead } from "./components/ui";
import { profile, footer } from "./data/portfolio";
import { Projects, Studies } from "./components/Work";
import "./work.css";
import { goTo } from "./lib/scroll";
import { updateDepth, subscribeDepth, getDepthState } from "./lib/zone";
import { startDrone, setDroneDepth, isEnabled, subscribe, toggle } from "./lib/sfx";

function DepthMeter() {
  const depth = useSyncExternalStore(subscribeDepth, () => getDepthState().depth);
  return <div className="meter" aria-hidden="true">Depth {depth} m</div>;
}

const NAV = [
  { id: "practice", label: "Projects" },
  { id: "method", label: "Case studies" },
  { id: "courses", label: "Experience" },
  { id: "inventory", label: "Skills" },
];

const MENU = [
  { id: "top", label: "Introduction" },
  NAV[0], NAV[1],
  { id: "collaborations", label: "Collaborations" },
  NAV[2],
  { id: "education", label: "Education" },
  NAV[3],
  { id: "archive", label: "Other work" },
  { id: "clear", label: "Contact" },
];

function Nav({ onSearch, quiet, setQuiet, reduced, setReduced, hud, setHud }) {
  const sound = useSyncExternalStore(subscribe, isEnabled);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const close = e => {
      if (e.key === "Escape" || (e.type === "pointerdown" && !e.target.closest(".preferences, .nav-search"))) setMenu(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menu]);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = [...NAV.map(link => link.id), "clear"].map(id => document.getElementById(id));
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      setActive(sections.findLast(section => section.getBoundingClientRect().top <= 180)?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <button className="nav-brand" onClick={() => goTo("top")}>
        <span className="nb-mark" aria-hidden="true">DL</span>
        <span className="nb-text">
          <b>{profile.name}</b>
          <i>{profile.role}</i>
        </span>
      </button>

      <div className="nav-links">
        {NAV.map((l) => (
          <button key={l.id} aria-current={active === l.id ? "location" : undefined} onClick={() => goTo(l.id)}>{l.label}</button>
        ))}
      </div>

      <div className="nav-right">
        <button className="nav-search" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        <button className="nav-cta" aria-current={active === "clear" ? "location" : undefined} onClick={() => goTo("clear")}>Contact</button>
      </div>
      {menu && <div className="preferences" data-lenis-prevent="">
        {MENU.map(l => <button key={l.id} onClick={() => {setMenu(false); goTo(l.id)}}>{l.label}</button>)}
        <button onClick={() => {setMenu(false);onSearch()}}>Search (Ctrl+K)</button>
        <button aria-pressed={quiet} onClick={() => {
          const url = new URL(location.href);
          if (quiet) url.searchParams.delete("reader");
          else url.searchParams.set("reader", "1");
          history.replaceState(null, "", url);
          setQuiet(!quiet);
        }}>Recruiter mode {quiet ? "on" : "off"}</button>
        <button disabled={quiet} aria-pressed={quiet || reduced} onClick={() => setReduced(!reduced)}>Reduce motion {quiet || reduced ? "on" : "off"}</button>
        <button disabled={quiet} aria-pressed={!quiet && hud} onClick={() => setHud(!hud)}>Depth HUD {!quiet && hud ? "on" : "off"}</button>
        <button disabled={quiet} aria-pressed={sound} onClick={toggle}>Sound {sound ? "on" : "off"}</button>
      </div>}
    </nav>
  );
}

export default function App() {
  const [quiet, setQuiet] = useState(() => new URLSearchParams(location.search).has("reader"));
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hud, setHud] = useState(false);
  const still = quiet || reduced;
  const [search, setSearch] = useState(false);


  // smooth scroll
  useEffect(() => {
    if (still) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, [still]);

  // the depth engine: one scroll handler feeds the whole ocean
  useEffect(() => {
    if (quiet) { document.documentElement.removeAttribute("data-zone"); return; }
    updateDepth();
    const onScroll = () => updateDepth();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const off = subscribeDepth((s) => setDroneDepth(s.dark));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      off();
    };
  }, [quiet]);

  // returning visitors with sound remembered get their drone too —
  // AudioContext needs a gesture, so arm it on the first interaction
  useEffect(() => {
    if (quiet && isEnabled()) toggle();
    if (quiet || !isEnabled()) return undefined;
    const arm = () => startDrone();
    window.addEventListener("pointerdown", arm, { once: true });
    window.addEventListener("keydown", arm, { once: true });
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    };
  }, [quiet]);

  // ⌘K / Ctrl-K
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={"app" + (quiet ? " reader" : "") + (still ? " still" : "") + (hud && !quiet ? " depth-on" : "")}>
      {!quiet && <DepthBackdrop />}
      <Nav {...{quiet,setQuiet,reduced,setReduced,hud,setHud}} onSearch={() => setSearch(true)} />
      {!still && <Walker />}
      {hud && !quiet && <DepthMeter/>}
      <World quiet={quiet} onStart={(id) => goTo(id || "practice")} />
      {!still && <DeepLife />}
      {!still && <ZoneBanner />}

      <main>
        {/* ── WORLD 1-1 ── */}
        <section id="practice" className="section">
          <SectionHead
            code="1-1"
            title="Selected projects"
            em=""
          />
          <Projects />
        </section>
        <section id="method" className="section">
          <SectionHead code="1-2" title="Case studies" />
          <Studies />
        </section>
        <section id="courses" className="section">
          <SectionHead code="1-3" title="Experience" em=" & education" side="Work history" />
          <Levels />
        </section>

        {/* ── WORLD 1-4 ── */}
        <section id="inventory" className="section">
          <SectionHead code="1-4" title="Technical skills" em="" side="Tools by purpose" />
          <Inventory />
        </section>

        {/* ── HABITAT ── */}
        <section id="clear" className="section">
          <SectionHead code="★" title="Contact" em="" side="Get in touch" />
          <CourseClear />
        </section>
      </main>

      <footer className="footer">
        <span className="foot-note">{footer.note}</span>
        <div className="foot-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </footer>


      {search && (
        <CommandPalette
          onClose={() => setSearch(false)}
          goTo={goTo}
        />
      )}
    </div>
  );
}
