import { NavLink } from "react-router";
import { profile } from "../content";

const buttonBase =
  "inline-block rounded-xl border-2 border-black bg-black px-5 py-3 text-center font-semibold text-white transition hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

const pages = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Me" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export function Sidebar() {
  return (
    <aside className="relative z-10 w-full shrink-0 border-b-2 border-black bg-black/50 p-6 backdrop-blur-sm md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r-2">
      <div className="mb-6 text-center md:mb-10 md:text-left">
        <p className="text-2xl font-bold text-white">{profile.name}</p>
        <p className="text-sm text-green-200">{profile.title}</p>
      </div>
      <nav aria-label="Main">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-1">
          {pages.map((p) => (
            <li key={p.to}>
              <NavLink
                to={p.to}
                end
                className={({ isActive }) =>
                  `${buttonBase} w-full ${isActive ? "ring-2 ring-white" : ""}`
                }
              >
                {p.label}
              </NavLink>
            </li>
          ))}
          <li className="col-span-2 sm:col-span-1">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`${buttonBase} w-full`}
            >
              LinkedIn ↗
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export const blackButton = buttonBase;
