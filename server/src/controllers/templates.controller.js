import { templates } from '../data/templates.js';
import { HttpError } from '../utils/httpError.js';

export function listTemplates(req, res) {
  res.json(templates.map(({ id, name, description }) => ({ id, name, description })));
}

export function getTemplate(req, res) {
  const template = templates.find((t) => t.id === req.params.id);
  if (!template) throw new HttpError(404, 'Template not found.');
  res.json(template);
}
