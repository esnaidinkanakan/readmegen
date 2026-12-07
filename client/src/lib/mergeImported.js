const hasValue = (v) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);

function fill(target, source = {}) {
  Object.entries(source).forEach(([key, value]) => {
    if (hasValue(value) && key in target) target[key] = value;
  });
}

/**
 * Merges data from an import (package.json / GitHub) into the current state.
 * Only non-empty imported values overwrite; the tech stack is unioned.
 */
export function mergeImported(current, incoming = {}) {
  const next = structuredClone(current);

  fill(next.project, incoming.project);
  fill(next.installation, incoming.installation);

  if (incoming.techStack?.length) {
    const seen = new Set(next.techStack.map((t) => t.toLowerCase()));
    incoming.techStack.forEach((tech) => {
      if (!seen.has(tech.toLowerCase())) {
        next.techStack.push(tech);
        seen.add(tech.toLowerCase());
      }
    });
  }

  if (incoming.features?.length) next.features = incoming.features;
  return next;
}
