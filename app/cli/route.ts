import { ansi, link, drawBox, terminalLinesResponse } from '@/lib/ansi';

export const dynamic = 'force-static';

function banner() {
  const { bold, primary, secondary, reset, white, dim } = ansi;
  const line = `${secondary}${'═'.repeat(77)}${reset}`;
  const titleLine = `${' '.repeat(33)}${bold}${primary}ARYAN GUPTA${reset}${' '.repeat(33)}`;
  const subtitleLine = `${' '.repeat(14)}${bold}${white}Software Engineer | AI tools and mobile apps${reset}${' '.repeat(19)}`;
  const sessionLine = `${' '.repeat(20)}${dim}Active Session // lagaryan.click/cli${reset}${' '.repeat(21)}`;
  return [line, titleLine, subtitleLine, sessionLine, line].join('\n');
}


export async function GET() {
  const { bold, reset, dim, primary, secondary, highlight, white, gray } = ansi;
  const site = 'https://www.lagaryan.click';

  const timeString = 'IST (UTC+05:30)';

  // Telemetry details inside a clean standard card to guarantee exact alignment
  const telemetryLines = [
    `${bold}${primary}HOST:${reset} lagaryan.click    ${bold}${secondary}FOCUS:${reset} AI & apps       ${bold}${highlight}UPTIME:${reset} Active 2026`,
    `${bold}${primary}PORT:${reset} 80 (HTTP)         ${bold}${secondary}TIME:${reset} ${timeString}       ${bold}${highlight}LOC:${reset} Hyderabad, IN`
  ];
  const telemetryBox = drawBox('SYSTEM TELEMETRY', telemetryLines, 75, white);

  // Box 1: Core profile info
  const aboutLines = [
    "I build AI tools and mobile apps in Hyderabad. Open to remote work.",
    "Doer is my fork of T3 Code for people who don’t use Git.",
    "LearnAI and Littlewish are on the App Store. LiftMaxx is in beta.",
    "OpenCode contributor with two merged PRs. Smart India Hackathon",
    "2023 national winner with SheSafe.",
    "B.Tech in Computer Science, Vellore Institute of Technology, 2025.",
    link("Download résumé", site + "/resume.pdf"),
  ];
  const aboutBox = drawBox('ABOUT ME', aboutLines, 75, secondary);

  const expLines = [
    "Systems Engineer at Infosys (Feb 2026 - present)",
    "  Mainframe training, then IKEA from August 2026. I monitor web,",
    "  app and store systems, check batch jobs and escalate incidents.",
    "",
    "Flutter Developer Intern at Persist Ventures (May - Jul 2024)",
    "  Built NeighborGood screens and integrated Django REST APIs.",
  ];
  const expBox = drawBox('EXPERIENCE', expLines, 75, primary);

  const skillLines = [
    "AI tools    OpenCode, Claude Code, Codex, Ardia, Rex, Gemini",
    "Web         TypeScript, React, Next.js, Node.js, Convex",
    "Mobile      Flutter, Dart, Riverpod, Firebase",
    "Systems     Python, SQL, Linux, Docker, GitHub Actions",
    "Operations  Grafana, Splunk, Control-M, ServiceNow",
  ];
  const skillBox = drawBox('TOOLKIT', skillLines, 75, highlight);

  const legendLines = [
    `${bold}${white}curl -L lagaryan.click/cli/projects${reset}    ${dim}Explore projects${reset}`,
    `${bold}${white}curl -L lagaryan.click/cli/skills${reset}      ${dim}View skills & certifications${reset}`,
    `${bold}${white}curl -L lagaryan.click/cli/experience${reset}  ${dim}Work experience${reset}`,
    `${bold}${white}curl -L lagaryan.click/cli/homelab${reset}     ${dim}Review self-hosted RPi setup${reset}`,
    `${bold}${white}curl -L lagaryan.click/cli/awards${reset}      ${dim}National hackathon records${reset}`,
    `${bold}${white}curl -L lagaryan.click/cli/contact${reset}     ${dim}Get email & social links${reset}`
  ];
  const legendBox = drawBox('AVAILABLE COMMANDS INDEX', legendLines, 75, gray);

  const bannerLines = banner().split('\n');
  const bodyText = [
    telemetryBox,
    '',
    aboutBox,
    '',
    expBox,
    '',
    skillBox,
    '',
    legendBox,
    '',
    `${dim}Visit my responsive portfolio ${link('lagaryan.click', site)} in your browser for a better view.${reset}`
  ].join('\n').split('\n');

  const allLines = [...bannerLines, ...bodyText];

  return terminalLinesResponse(allLines);
}
