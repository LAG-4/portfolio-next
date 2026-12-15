import { ProjectList } from "@/components/portfolio-content";
export const metadata = { title: "Projects" };
export default function ProjectsPage() {
  return (
    <>
      <header className="page-heading">
        <span className="eyebrow">Selected work & experiments</span>
        <h1>Things I’ve built.</h1>
        <p>
          AI tools, independent apps, client websites and hardware experiments.
          I’ve included the code, store listings and demos where they’re public.
        </p>
      </header>
      <ProjectList />
    </>
  );
}
