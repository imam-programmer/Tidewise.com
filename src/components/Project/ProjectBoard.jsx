"use client";

import { useState } from "react";
import { INITIAL_PROJECTS, STAGES } from "@/lib/projects";

const TAG_STYLES = {
  Design: "bg-[#fde3de] text-[#c2452f]",
  App: "bg-[#fdebc4] text-[#a2610a]",
  Web: "bg-[#d2eee8] text-[#0f766e]",
};

function Card({ project, stageIndex, onMove, onDragStart, onDragEnd, dragging }) {
  const prev = STAGES[stageIndex - 1];
  const next = STAGES[stageIndex + 1];

  return (
    <li
      draggable
      onDragStart={(e) => onDragStart(e, project.id)}
      onDragEnd={onDragEnd}
      className={[
        "group relative cursor-grab rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-slate-200/70 transition active:cursor-grabbing",
        dragging ? "opacity-40" : "hover:shadow-md",
      ].join(" ")}
    >
      <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${TAG_STYLES[project.tag]}`}>
        {project.tag}
      </span>
      <p className="mt-2.5 text-sm font-medium text-slate-800">{project.title}</p>

      {project.progress != null && project.status !== "done" && (
        <div
          role="progressbar"
          aria-label={`${project.title} progress`}
          aria-valuenow={project.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200"
        >
          <div className="h-full rounded-full bg-teal-700" style={{ width: `${project.progress}%` }} />
        </div>
      )}

      {/* Keyboard / touch alternative to drag and drop */}
      <div className="absolute right-2.5 top-2.5 flex gap-1 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100">
        {prev && (
          <button
            type="button"
            aria-label={`Move to ${prev.label}`}
            title={`Move to ${prev.label}`}
            onClick={() => onMove(project.id, prev.id)}
            className="grid h-6 w-6 place-items-center rounded-md bg-teal-50 text-sm font-bold text-teal-700 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            ←
          </button>
        )}
        {next && (
          <button
            type="button"
            aria-label={`Move to ${next.label}`}
            title={`Move to ${next.label}`}
            onClick={() => onMove(project.id, next.id)}
            className="grid h-6 w-6 place-items-center rounded-md bg-teal-50 text-sm font-bold text-teal-700 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            →
          </button>
        )}
      </div>
    </li>
  );
}

export default function ProjectBoard() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [dragId, setDragId] = useState(null);
  const [overStage, setOverStage] = useState(null);

  const move = (id, status) =>
    setProjects((list) => list.map((p) => (p.id === id ? { ...p, status } : p)));

  const handleDragStart = (e, id) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
    setDragId(id);
  };
  const handleDragEnd = () => {
    setDragId(null);
    setOverStage(null);
  };

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {STAGES.map((stage, stageIndex) => {
        const items = projects.filter((p) => p.status === stage.id);
        return (
          <section
            key={stage.id}
            aria-label={stage.label}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = "move";
              if (overStage !== stage.id) setOverStage(stage.id);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setOverStage(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain") || dragId;
              if (id) move(id, stage.id);
              handleDragEnd();
            }}
            className={[
              "min-h-[220px] rounded-2xl bg-teal-50 p-3 transition",
              overStage === stage.id ? "ring-2 ring-teal-600/60" : "ring-0",
            ].join(" ")}
          >
            <header className="flex items-center justify-between px-1.5 pb-3 pt-1">
              <h2 className="text-sm font-bold text-tide-900">{stage.label}</h2>
              <span className="text-sm font-semibold text-slate-500">{items.length}</span>
            </header>
            <ul className="flex flex-col gap-2.5">
              {items.map((p) => (
                <Card
                  key={p.id}
                  project={p}
                  stageIndex={stageIndex}
                  onMove={move}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  dragging={dragId === p.id}
                />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}