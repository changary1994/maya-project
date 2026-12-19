import type { Route } from "./+types/contact";
import { Panel } from "../components/Panel";
import { blackButton } from "../components/Sidebar";
import { profile } from "../content";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Contact | ${profile.name}` },
    { name: "description", content: `Get in touch with ${profile.name}` },
  ];
}

export default function Contact() {
  const rows = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^\d+]/g, "")}` },
    { label: "Location", value: profile.location },
    profile.github && { label: "GitHub", value: profile.github.replace(/^https?:\/\//, ""), href: profile.github },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <Panel>
      <h1 className="text-4xl font-bold text-white">Contact</h1>
      <p className="mt-2 text-lg">I'd love to hear from you. The best way to reach me is by email or LinkedIn.</p>
      <dl className="mt-8 space-y-4">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="w-28 shrink-0 font-semibold text-green-200">{r.label}</dt>
            <dd>
              {r.href ? (
                <a href={r.href} className="underline decoration-green-300/60 underline-offset-4 hover:text-white">
                  {r.value}
                </a>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${profile.email}`} className={`${blackButton}`}>Email me</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${blackButton}`}>
          LinkedIn ↗
        </a>
      </div>
    </Panel>
  );
}
