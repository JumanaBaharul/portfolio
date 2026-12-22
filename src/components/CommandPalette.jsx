import { useEffect, useMemo, useRef, useState } from "react";
import { featured, studies } from "../data/work";
import { play } from "../lib/sfx";

// ─────────────────────────────────────────────────────────────
// CommandPalette — ⌘K / Ctrl-K opens a warp menu. Filter the
// worlds and every record by title, question, tool or metric;
// ↑↓ browse, Enter warps.
// ─────────────────────────────────────────────────────────────

const WORLDS = [
  { type: "world", id: "practice", code: "1-1", label: "Selected projects", hint: "project examples and case studies" },
  ...featured.map(({ id, stack, summary }) => ({
    type: "world", id, code: "1-1", label: id, hint: stack, haystack: summary,
  })),
  { type: "world", id: "method", code: "1-2", label: "Case studies", hint: "constraints, trade-offs and results" },
  { type: "world", id: "courses", code: "1-3", label: "Experience and education", hint: "every role, and what it taught" },
  { type: "world", id: "inventory", code: "1-4", label: "Technical skills", hint: "tools grouped by purpose" },
  { type: "world", id: "clear", code: "★", label: "Contact", hint: "bottom of the dive — get in touch" },
];

const RECORDS = studies.map(s => ({type:"record", id:s.id, code:"1-2", label:s.name, hint:s.summary, haystack:s.stack+" "+s.decision}));
const ALL = [...WORLDS, ...RECORDS];

export default function CommandPalette({ onClose, goTo }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const dismiss = () => {
    play("close");
    onClose();
  };

  useEffect(() => {
    play("open");
    inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      play("close");
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const items = useMemo(() => {
    if (!q.trim()) return ALL;
    const needle = q.toLowerCase();
    return ALL.filter((i) =>
      `${i.label} ${i.hint} ${i.code} ${i.haystack || ""}`.toLowerCase().includes(needle)
    );
  }, [q]);

  const choose = (item) => {
    if (!item) return;
    onClose();
    if (item.type === "record") document.getElementById(item.id).open = true;
    goTo(item.id);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(items.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(items[active]);
    }
  };

  // keep the highlighted row in view
  useEffect(() => {
    const row = listRef.current?.querySelector(".warp-item.is-active");
    row?.scrollIntoView({ block: "nearest" });
  }, [active, items]);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Warp menu">
      <button className="overlay-bg" onClick={dismiss} aria-label="Close warp menu" />
      <div className="warp">
        <div className="warp-bar">
          <span className="warp-tag">WARP</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="try “rag”, “pricing”, “Go”, “policy”…"
            aria-label="Search checkpoints and worlds"
          />
          <span className="warp-count">{items.length}</span>
        </div>

        <div className="warp-list" ref={listRef}>
          {items.length === 0 && <div className="warp-empty">Nothing matches that.</div>}
          {items.map((item, i) => (
            <button
              key={item.type + item.id}
              className={`warp-item ${i === active ? "is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(item)}
            >
              <span className="warp-code">{item.code}</span>
              <span className="warp-main">
                <b>{item.label}</b>
                <i>{item.hint}</i>
              </span>
              <span className="warp-go" aria-hidden="true">↵</span>
            </button>
          ))}
        </div>

        <div className="warp-foot">
          <span>↑↓ browse</span>
          <span>↵ warp</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
