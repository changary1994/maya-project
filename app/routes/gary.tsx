import { Welcome } from "../welcome/welcome";

export function meta() {
  return [
    { title: "Hello Gary" },
    { name: "description", content: "Welcome Gary!" },
  ];
}

export default function Gary() {
  return <Welcome name="Gary" buttonTo="/" theme="gary" />;
}
