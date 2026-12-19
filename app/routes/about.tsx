import type { Route } from "./+types/about";
import { Panel } from "../components/Panel";
import { about, profile } from "../content";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `About | ${profile.name}` },
    { name: "description", content: `About ${profile.name}` },
  ];
}

export default function About() {
  return (
    <>
      <Panel>
        <h1 className="text-4xl font-bold text-white">About Me</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">
          {about.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      </Panel>
      <Panel order={1}>
        <h2 className="text-2xl font-bold text-white">Skills</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {about.skills.map((skill) => (
            <li key={skill} className="rounded-full border-2 border-black bg-black px-4 py-1 text-sm font-medium text-white">
              {skill}
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
