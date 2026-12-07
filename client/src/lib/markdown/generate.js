import { SECTION_META } from '../../data/sections.js';
import { TECH_CATEGORIES, findTech } from '../../data/techCatalog.js';
import { findLicense } from '../../data/licenses.js';
import { buildBadges, badgeHtml, badgeMarkdown, techBadge } from './badges.js';
import { clean, codeBlock, escapeCell, escapeHtml, indent, normalizeRepo, repoUrl, slugify } from './utils.js';

const sectionTitle = (id, options) => {
  const meta = SECTION_META[id];
  return options.emoji ? `${meta.emoji} ${meta.title}` : meta.title;
};

const h2 = (id, options) => `## ${sectionTitle(id, options)}`;

/* ---------- Header ---------- */

function buildHeader(data) {
  const { project, options } = data;
  const name = clean(project.name) || 'Project Name';
  const tagline = clean(project.tagline);
  const logo = clean(project.logo);
  const repo = normalizeRepo(project.repo);
  const badges = buildBadges(data);

  const links = [];
  if (clean(project.demoUrl)) links.push(['Live Demo', clean(project.demoUrl)]);
  if (repo) {
    links.push(['Report Bug', `${repoUrl(repo)}/issues/new?labels=bug`]);
    links.push(['Request Feature', `${repoUrl(repo)}/issues/new?labels=enhancement`]);
  }

  if (options.centerHeader) {
    const out = ['<div align="center">', ''];
    if (logo) out.push(`<img src="${escapeHtml(logo)}" alt="${escapeHtml(name)} logo" width="96" />`, '');
    out.push(`<h1>${escapeHtml(name)}</h1>`, '');
    if (tagline) out.push(`<p><strong>${escapeHtml(tagline)}</strong></p>`, '');
    if (badges.length) out.push(badges.map(badgeHtml).join('\n'), '');
    if (links.length) {
      out.push(`<p>\n  ${links.map(([label, url]) => `<a href="${escapeHtml(url)}">${label}</a>`).join(' &middot;\n  ')}\n</p>`, '');
    }
    out.push('</div>');
    return out.join('\n');
  }

  const out = [];
  if (logo) out.push(`<img src="${escapeHtml(logo)}" alt="${escapeHtml(name)} logo" width="96" />`, '');
  out.push(`# ${name}`);
  if (tagline) out.push('', `> ${tagline}`);
  if (badges.length) out.push('', badges.map(badgeMarkdown).join(' '));
  if (links.length) out.push('', links.map(([label, url]) => `[${label}](${url})`).join(' · '));
  return out.join('\n');
}

/* ---------- Sections ---------- */

const builders = {
  about(data, o) {
    const text = clean(data.project.description);
    return text ? `${h2('about', o)}\n\n${text}` : '';
  },

  features(data, o) {
    const items = data.features.map(clean).filter(Boolean);
    if (!items.length) return '';
    const lines = items.map((item) => {
      // "Title: description" → bold title
      const match = item.match(/^([^:`]{2,40}):\s+(.+)$/);
      return match ? `- **${match[1].trim()}** — ${match[2].trim()}` : `- ${item}`;
    });
    return `${h2('features', o)}\n\n${lines.join('\n')}`;
  },

  techStack(data, o) {
    const stack = data.techStack.map(clean).filter(Boolean);
    if (!stack.length) return '';

    const groups = [...TECH_CATEGORIES, 'Other']
      .map((category) => ({ category, items: stack.filter((n) => findTech(n).category === category) }))
      .filter((g) => g.items.length);

    let body;
    if (o.techStyle === 'list') {
      body = groups.map((g) => `- **${g.category}:** ${g.items.join(', ')}`).join('\n');
    } else if (o.techStyle === 'table') {
      body = ['| Category | Technologies |', '| --- | --- |', ...groups.map((g) => `| ${g.category} | ${g.items.map(escapeCell).join(', ')} |`)].join('\n');
    } else {
      body = stack.map((name) => badgeMarkdown(techBadge(name, 'for-the-badge'))).join(' ');
    }
    return `${h2('techStack', o)}\n\n${body}`;
  },

  screenshots(data, o) {
    const shots = data.screenshots.filter((s) => clean(s.url));
    if (!shots.length) return '';

    if (o.screenshotLayout === 'grid' && shots.length > 1) {
      const rows = [];
      for (let i = 0; i < shots.length; i += 2) {
        const cells = shots.slice(i, i + 2).map(
          (s) =>
            `    <td width="50%" align="center">\n      <img src="${escapeHtml(s.url)}" alt="${escapeHtml(s.caption || 'Screenshot')}" width="100%" />${
              clean(s.caption) ? `\n      <br /><sub>${escapeHtml(s.caption)}</sub>` : ''
            }\n    </td>`
        );
        rows.push(`  <tr>\n${cells.join('\n')}\n  </tr>`);
      }
      return `${h2('screenshots', o)}\n\n<table>\n${rows.join('\n')}\n</table>`;
    }

    const blocks = shots.map((s) => {
      const caption = clean(s.caption);
      return caption ? `### ${caption}\n\n![${caption}](${clean(s.url)})` : `![Screenshot](${clean(s.url)})`;
    });
    return `${h2('screenshots', o)}\n\n${blocks.join('\n\n')}`;
  },

  installation(data, o) {
    const inst = data.installation;
    const repo = normalizeRepo(data.project.repo);
    const prereqs = inst.prerequisites.map(clean).filter(Boolean);
    const steps = inst.steps.filter((s) => clean(s.label) || clean(s.command)).map((s) => ({ label: clean(s.label), command: (s.command || '').trim() }));

    if (inst.includeClone && repo) {
      const folder = repo.split('/')[1];
      steps.unshift({ label: 'Clone the repository', command: `git clone ${repoUrl(repo)}.git\ncd ${folder}` });
    }
    if (!prereqs.length && !steps.length) return '';

    const out = [h2('installation', o)];
    if (prereqs.length) out.push('### Prerequisites', prereqs.map((p) => `- ${p}`).join('\n'));
    if (steps.length) {
      const list = steps.map((s, i) => {
        const head = `${i + 1}. ${s.label || 'Run'}`;
        return s.command ? `${head}\n${indent(codeBlock(s.command, 'bash'))}` : head;
      });
      out.push('### Installation', list.join('\n'));
    }
    return out.join('\n\n');
  },

  usage(data, o) {
    const notes = clean(data.installation.usageNotes);
    const code = (data.installation.usage || '').trim();
    if (!notes && !code) return '';
    const out = [h2('usage', o)];
    if (notes) out.push(notes);
    if (code) out.push(codeBlock(code, data.installation.usageLang || ''));
    return out.join('\n\n');
  },

  envVars(data, o) {
    const vars = data.installation.envVars.filter((v) => clean(v.key));
    if (!vars.length) return '';
    const table = [
      '| Variable | Description | Default |',
      '| --- | --- | --- |',
      ...vars.map((v) => `| \`${escapeCell(v.key)}\` | ${escapeCell(v.description) || '—'} | ${clean(v.value) ? `\`${escapeCell(v.value)}\`` : '—'} |`),
    ].join('\n');
    const example = codeBlock(vars.map((v) => `${clean(v.key)}=${clean(v.value)}`).join('\n'), 'env');
    return `${h2('envVars', o)}\n\nCreate a \`.env\` file in the project root:\n\n${example}\n\n${table}`;
  },

  roadmap(data, o) {
    const items = data.extras.roadmap.filter((r) => clean(r.text));
    if (!items.length) return '';
    return `${h2('roadmap', o)}\n\n${items.map((r) => `- [${r.done ? 'x' : ' '}] ${clean(r.text)}`).join('\n')}`;
  },

  contributing(data, o) {
    const custom = clean(data.extras.contributingText);
    if (custom) return `${h2('contributing', o)}\n\n${custom}`;
    return [
      h2('contributing', o),
      'Contributions are welcome! To get started:',
      [
        '1. Fork the repository',
        '2. Create a feature branch (`git checkout -b feature/amazing-feature`)',
        "3. Commit your changes (`git commit -m 'Add amazing feature'`)",
        '4. Push to the branch (`git push origin feature/amazing-feature`)',
        '5. Open a pull request',
      ].join('\n'),
    ].join('\n\n');
  },

  license(data, o) {
    const id = clean(data.project.license);
    if (!id || id === 'None') return '';
    if (id === 'Proprietary') {
      return `${h2('license', o)}\n\nThis project is proprietary software. All rights reserved.`;
    }
    const name = findLicense(id)?.name || id;
    return `${h2('license', o)}\n\nDistributed under the ${name}. See [\`LICENSE\`](LICENSE) for more information.`;
  },

  contact(data, o) {
    const p = data.project;
    const repo = normalizeRepo(p.repo);
    const lines = [];
    if (clean(p.author)) lines.push(`- **Author:** ${clean(p.authorUrl) ? `[${clean(p.author)}](${clean(p.authorUrl)})` : clean(p.author)}`);
    if (clean(p.email)) lines.push(`- **Email:** <${clean(p.email)}>`);
    if (repo) lines.push(`- **Project link:** [${repoUrl(repo)}](${repoUrl(repo)})`);
    return lines.length ? `${h2('contact', o)}\n\n${lines.join('\n')}` : '';
  },

  acknowledgments(data, o) {
    const items = data.extras.acknowledgments.map(clean).filter(Boolean);
    return items.length ? `${h2('acknowledgments', o)}\n\n${items.map((a) => `- ${a}`).join('\n')}` : '';
  },
};

function buildToc(bodies, options) {
  const title = options.emoji ? '📑 Table of Contents' : 'Table of Contents';
  const items = bodies.map(({ id }) => {
    const text = sectionTitle(id, options);
    return `- [${SECTION_META[id].title}](#${slugify(text)})`;
  });
  return `## ${title}\n\n${items.join('\n')}`;
}

/** Turns the editor state into README Markdown. */
export function generateMarkdown(data) {
  const { options } = data;
  const bodies = data.sections
    .filter((s) => s.enabled && builders[s.id])
    .map((s) => ({ id: s.id, md: builders[s.id](data, options) }))
    .filter((b) => b.md);

  const parts = [buildHeader(data)];
  if (options.toc && bodies.length > 2) parts.push(buildToc(bodies, options));
  bodies.forEach((b) => parts.push(b.md));

  return `${parts.join('\n\n')}\n`;
}

/** Sections that are enabled but have nothing to render yet. */
export function emptySections(data) {
  return data.sections.filter((s) => s.enabled && builders[s.id] && !builders[s.id](data, data.options)).map((s) => s.id);
}
