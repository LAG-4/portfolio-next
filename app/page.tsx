import { Suspense } from "react";
import { Portrait } from "@/components/portrait";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading, selectedProjects } from "@/components/portfolio-content";
import { CopyCommand } from "@/components/copy-command";
import { GitHubActivity } from "@/components/github-activity";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="intro" aria-labelledby="intro-title">
        <div className="profile-heading">
          <Portrait preload />
          <div>
            <h1 id="intro-title">
              Hey, I’m Aryan<span className="accent">.</span>
            </h1>
            <p className="profile-subtitle">Software engineer · AI tools & mobile apps</p>
            <span className="location">
              <span />
              Hyderabad, India
            </span>
          </div>
        </div>
        <div className="intro-copy">
          <p>
            I build AI tools and ship mobile apps. I’m working on{" "}
            <Link href="/projects/doer">Doer</Link>, a version of T3 Code for
            people who don’t use Git. I’ve also published LearnAI and Littlewish
            on the App Store and contributed to{" "}
            <Link href="/about#open-source">OpenCode</Link>.
          </p>
          <p>
            I’m at Infosys and open to software engineering roles at startups
            in Hyderabad or remote.
          </p>
        </div>
        <div className="intro-links">
          <a href="mailto:aryangupta4feb@gmail.com">
            Say hello
            <ArrowUpRight size={14} />
          </a>
          <a href="/resume.pdf?v=20261216b" download="Aryan_Gupta_Resume.pdf">
            Résumé
            <ArrowUpRight size={14} />
          </a>
          <Link href="/about">
            More about me
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
      <Suspense
        fallback={
          <section
            className="github-activity activity-loading"
            aria-label="Loading GitHub activity"
          >
            <h2>On GitHub</h2>
            <p>Loading contributions…</p>
          </section>
        }
      >
        <GitHubActivity />
      </Suspense>
      <section className="compact-projects" id="projects">
        <SectionHeading
          title="Selected projects"
          href="/projects"
          link="View all"
        />
        <div>
          {selectedProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="compact-project"
            >
              <h3>{project.title}</h3>
              <p>{project.tagline}</p>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <section
        className="home-cli"
        id="terminal-cli"
        aria-labelledby="home-cli-title"
      >
        <div className="section-heading">
          <h2 id="home-cli-title">Prefer the terminal?</h2>
          <Link className="quiet-link" href="/cli" prefetch={false}>
            View CLI <ArrowUpRight size={13} />
          </Link>
        </div>
        <CopyCommand />
      </section>
      <Link className="now-teaser" href="/now">
        <span>In my corner of the internet</span>
        <span>
          Models, favourites & a few goals <ArrowUpRight size={13} />
        </span>
      </Link>
    </div>
  );
}
