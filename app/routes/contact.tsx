import { useState } from "react";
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

// Copies text to the clipboard, with a fallback for browsers that block the Clipboard API.
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const box = document.createElement("textarea");
    box.value = text;
    box.style.position = "fixed";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    document.execCommand("copy");
    box.remove();
  }
}

export default function Contact() {
  // Shows "Email copied!" on the button for a couple of seconds after a click.
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await copyText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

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
        <button type="button" onClick={copyEmail} className={`${blackButton}`}>
          <span aria-live="polite">{copied ? "Email copied!" : "Email me"}</span>
        </button>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${blackButton}`}>
          LinkedIn ↗
        </a>
      </div>
    </Panel>
  );
}
