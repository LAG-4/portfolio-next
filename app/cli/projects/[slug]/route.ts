import { ansi, link } from '@/lib/ansi';

import { projectsData } from '@/lib/data';

const legacy: Record<string, { name: string; desc: string; url: string }> = {
  'mental-health-app': {
    name: 'Mental Health & Welfare App',
    desc: 'Campus-wide mental health platform with real-time monitoring; 5,000+ users; AI models for early distress detection.',
    url: 'https://www.lagaryan.click#projects',
  },
  'company-insights-agent': {
    name: 'Company Insights AI Agent',
    desc: 'Multi-agent system aggregating web news and stock data (DuckDuckGo + yfinance) into actionable intelligence.',
    url: 'https://www.lagaryan.click#projects',
  },
};

export function generateStaticParams() {
  return [...projectsData.map(p => p.id), ...Object.keys(legacy)].map(slug => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { bold, reset, dim, cyan } = ansi;
  const { slug } = await params;
  const project = projectsData.find(p => p.id === slug);
  if (project) {
    const lines = [
      bold + project.title + reset,
      project.impactFocus ?? project.tagline,
      project.description,
      ...project.metrics.map(metric => '- ' + metric),
      project.techStack.join(' / '),
    ];
    if (project.appStore) lines.push(link('App Store', project.appStore));
    if (project.liveLink && project.liveLink !== '#') lines.push(link(project.liveLabel ?? 'Website', project.liveLink));
    if (project.githubLink && project.githubLink !== '#') lines.push(link('Source', project.githubLink));
    return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const p = Object.hasOwn(legacy, slug) ? legacy[slug] : undefined;
  if (!p) {
    const lines = [
      `${bold}${cyan}Project not found${reset}`,
      '',
      `Try: /cli/projects or visit ${link('Projects', 'https://lagaryan.click/projects')}`,
    ];
    return new Response(lines.join('\n') + '\n', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  const lines = [
    `${bold}${p.name}${reset}`,
    '',
    p.desc,
    '',
    `More: ${link(p.url, p.url)}`,
    `${dim}Tip: use a modern terminal for clickable links.${reset}`,
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
