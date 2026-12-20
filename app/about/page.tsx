import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Experience, SectionHeading } from "@/components/portfolio-content";
import { CopyCommand } from "@/components/copy-command";
export const metadata = { title: "About" };
export default function AboutPage() {
  return (
    <>
      <header className="page-heading">
        <span className="eyebrow">A little more about me</span>
        <h1>Hi again.</h1>
        <p>
          I’m Aryan, a software engineer in Hyderabad. I build mobile apps
          with a friend and work on tools that make AI agents easier to use.
          I’m open to joining a startup in Hyderabad or working remotely.
        </p>
      </header>
      <section className="home-section" id="open-source">
        <SectionHeading title="Open source" />
        <div className="prose">
          <p>
            I maintain <Link href="/projects/doer">Doer</Link>, a fork of T3 Code.
            I also contributed two merged changes to OpenCode. I fixed the{" "}
            <a href="https://github.com/anomalyco/opencode/pull/10078">theme settings link</a>
            {" "}and corrected the{" "}
            <a href="https://github.com/anomalyco/opencode/pull/8703">documentation</a>.
          </p>
        </div>
      </section>
      <section className="home-section" id="experience">
        <SectionHeading title="Where I’ve worked" />
        <Experience />
      </section>
      <section className="home-section" id="skills">
        <SectionHeading title="Tools I reach for" />
        <p className="tools-copy">
          I use TypeScript, React, Next.js and Node.js for web apps, Flutter
          and Dart for mobile, and Python, SQL and LangChain for AI projects.
          I use Firebase and Convex for app data, GitHub Actions for tests
          and Docker on my Linux homelab.
        </p>
        <p className="tools-copy">
          For coding agents I mostly work in Claude Code, Codex and OpenCode,
          orchestrated from T3 Code. I use Ardia to let agents drive a real
          browser and Rex for long-running terminal sessions.
        </p>
      </section>
      <section className="home-section" id="education">
        <SectionHeading title="Education & a highlight" />
        <div className="prose">
          <p>
            B.Tech in Computer Science from Vellore Institute of Technology,
            2021–2025.
          </p>
          <p>
            Our team won <strong>Smart India Hackathon 2023</strong> with{" "}
            <Link href="/projects/shesafe">SheSafe</Link>, a campus safety
            system connecting a mobile app, IoT wearables, and real-time alerts.
          </p>
        </div>
      </section>
      <section className="home-section">
        <SectionHeading title="Away from work" />
        <p className="tools-copy">
          I experiment with AI, self-host services on my Linux homelab, and{" "}
          <Link className="quiet-link" href="/editing">
            edit videos ↗
          </Link>
          . You can find more of what I’m doing on{" "}
          <Link className="quiet-link" href="/linktree">
            my other corners of the internet ↗
          </Link>
          .
        </p>
      </section>
      <section className="home-section terminal-note" id="terminal-cli">
        <SectionHeading title="More of a terminal person?" />
        <p>There’s a version of this portfolio for that, too.</p>
        <CopyCommand />
        <Link className="quiet-link" href="/cli" prefetch={false}>
          View the CLI output
          <ArrowUpRight size={13} />
        </Link>
      </section>
    </>
  );
}
