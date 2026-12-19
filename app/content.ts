// ---------------------------------------------------------------
// Edit this file to update the text on your portfolio.
// Everything marked "TODO" is a placeholder for your own details.
// ---------------------------------------------------------------

export const profile = {
  name: "Le'Ona", // TODO: add your last name if you like
  title: "Software Developer", // TODO: your role or field
  tagline:
    "I build clean, thoughtful web experiences and enjoy turning ideas into working products.", // TODO
  location: "New York, NY", // TODO
  email: "leonaguadalupe3@gmail.com",
  phone: "", // optional, e.g. "(555) 123-4567"
  linkedin: "https://www.linkedin.com/in/le-ona-guadalupe-0424a7238/", // TODO: your LinkedIn URL
  github: "", // optional, e.g. "https://github.com/your-username"
};

export const about = {
  paragraphs: [
    "Hi, I'm Le'Ona! I'm a developer who loves building things for the web. I care about writing clean code, designing interfaces that feel effortless, and always learning something new.", // TODO
    "When I'm not coding, you can find me outdoors, exploring new places, or working on a side project.", // TODO
  ],
  skills: [
    "TypeScript",
    "React",
    "React Router",
    "Tailwind CSS",
    "Node.js",
    "Git",
    "Claude",
  ], // TODO
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  link?: string; // live site or repository
};

export const projects: Project[] = [
  {
    title: "Portfolio Website",
    description:
      "This site! A server-rendered portfolio built with React Router, TypeScript and Tailwind CSS.",
    tech: ["React Router", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Project Two", // TODO
    description: "A short description of what this project does and the problem it solves.", // TODO
    tech: ["React", "Node.js"],
    link: "",
  },
  {
    title: "Project Three", // TODO
    description: "A short description of what this project does and the problem it solves.", // TODO
    tech: ["Python"],
    link: "",
  },
];
