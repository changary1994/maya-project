import type { Route } from "./+types/projects";
import { Panel } from "../components/Panel";
import { blackButton } from "../components/Sidebar";
import { profile, projects } from "../content";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Projects | ${profile.name}` },
    { name: "description", content: `Projects by ${profile.name}` },
  ];
}

export default function Projects() {
  return (
    <>
      <Panel>
        <h1 className="text-4xl font-bold text-white">Projects</h1>
        <p className="mt-2 text-lg">A selection of things I've built.</p>
      </Panel>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Panel key={p.title} order={i + 1} className="flex flex-col">
            <h2 className="text-2xl font-bold text-white">{p.title}</h2>
            <p className="mt-3 flex-1 leading-relaxed">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-green-300/40 px-3 py-0.5 text-xs text-green-100">
                  {t}
                </li>
              ))}
            </ul>
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer" className={`${blackButton} mt-5 self-start`}>
                View project ↗
              </a>
            )}
          </Panel>
        ))}
      </div>
    </>
  );
}
