import { parsePackageJson } from '../services/packageParser.js';
import { fetchGithubRepo, normalizeRepo } from '../services/githubService.js';
import { HttpError } from '../utils/httpError.js';

export function importPackageJson(req, res) {
  const { content } = req.body ?? {};
  if (typeof content !== 'string' || !content.trim()) {
    throw new HttpError(400, 'Paste the contents of a package.json file.');
  }
  res.json(parsePackageJson(content));
}

export async function importGithubRepo(req, res) {
  const repo = normalizeRepo(req.query.repo);
  if (!repo) throw new HttpError(400, 'Use the format owner/repo or a full GitHub URL.');
  res.json(await fetchGithubRepo(repo));
}
