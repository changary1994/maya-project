import { Link } from "react-router";
import type { Route } from "./+types/home";
import { Panel } from "../components/Panel";
import { blackButton } from "../components/Sidebar";
import { profile, projects } from "../content";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${profile.name} | Portfolio` },
    { name: "description", content: `${profile.name}, ${profile.title}. ${profile.tagline}` },
  ];
}

export default function Home() {
  return (
    <>
      <Panel className="md:mt-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-200">
          Welcome
        </p>
        <h1 className="mt-2 text-4xl font-bold text-white md:text-5xl">
          Hi, I'm {profile.name}.
        </h1>
        <p className="mt-2 text-xl text-green-100">{profile.title}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/projects" className={`${blackButton}`}>View my projects</Link>
          <Link to="/about" className={`${blackButton}`}>More about me</Link>
        </div>
      </Panel>

      <Panel order={1}>
        <h2 className="text-2xl font-bold text-white">Featured work</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {projects.slice(0, 2).map((p) => (
            <li key={p.title} className="rounded-xl border-2 border-black bg-black/30 p-4">
              <h3 className="font-semibold text-white">{p.title}</h3>
              <p className="mt-1 text-sm">{p.description}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
