import { HttpError } from '../utils/httpError.js';

const MAX_SIZE = 500 * 1024; // 500 KB

function safeFilename(name) {
  const base = String(name || 'README.md')
    .replace(/[/\\?%*:|"<>]/g, '')
    .replace(/^\.+/, '')
    .trim()
    .slice(0, 80);
  if (!base) return 'README.md';
  return base.toLowerCase().endsWith('.md') ? base : `${base}.md`;
}

export function exportReadme(req, res) {
  const { markdown, filename } = req.body ?? {};

  if (typeof markdown !== 'string' || !markdown.trim()) {
    throw new HttpError(400, 'There is no Markdown to export.');
  }
  if (Buffer.byteLength(markdown, 'utf8') > MAX_SIZE) {
    throw new HttpError(413, 'README is larger than 500 KB.');
  }

  const name = safeFilename(filename);
  const body = markdown.endsWith('\n') ? markdown : `${markdown}\n`;

  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${name}"`);
  res.send(body);
}
