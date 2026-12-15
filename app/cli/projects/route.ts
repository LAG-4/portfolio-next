import { ansi, link, drawBox, terminalLinesResponse } from '@/lib/ansi';

import { projectsData } from '@/lib/data';

export const dynamic = 'force-static';

export async function GET() {
  const projectLines = projectsData.flatMap((project) => [
    link(project.title, 'https://www.lagaryan.click/projects/' + project.id),
    '  ' + project.techStack.slice(0, 3).join(' / '),
    '  curl -L lagaryan.click/cli/projects/' + project.id,
    '',
  ]);
  const content = [drawBox('PROJECTS', projectLines, 75, ansi.primary)];
  return terminalLinesResponse(content);
}
