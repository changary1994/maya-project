// ---------------------------------------------------------------
// Edit this file to update the text on your portfolio.
// Everything marked "TODO" is a placeholder for your own details.
// ---------------------------------------------------------------

export const profile = {
  name: "Le'Ona", // TODO: add your last name if you like
  title: "Software Developer", // TODO: your role or field
  tagline:
    "Welcome to my little corner of the digital world! Whether you're here to explore my work, discover my capabilities, or simply get to know me, I'm happy you're here. Feel free to explore and see what I've been creating, one line of code at a time!",
  location: "New York, NY", // TODO
  email: "leonaguadalupe3@gmail.com",
  phone: "", // optional, e.g. "(555) 123-4567"
  linkedin: "https://www.linkedin.com/in/le-ona-guadalupe-0424a7238/", // TODO: your LinkedIn URL
  github: "", // optional, e.g. "https://github.com/your-username"
};

export const about = {
  paragraphs: [
    "I'm a passionate software developer with a background in Information Technology and a strong interest in creating innovative, secure, and user-friendly digital solutions. My skills include programming, web development, application design, and problem-solving. This portfolio showcases my technical abilities, personal and academic projects, creativity, and professional growth. Through my work, I strive to transform ideas into practical solutions while continuously expanding my knowledge of emerging technologies. I invite you to explore my projects, discover my capabilities, and learn more about my journey as a software developer.",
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
