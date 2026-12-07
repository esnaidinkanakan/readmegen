import { Marked } from 'marked';
import DOMPurify from 'dompurify';
import { slugify } from './utils.js';

const marked = new Marked({ gfm: true, breaks: false });

// GitHub-style heading anchors so the Table of Contents links work in the preview.
marked.use({
  renderer: {
    heading({ tokens, depth }) {
      const html = this.parser.parseInline(tokens);
      return `<h${depth} id="${slugify(html)}">${html}</h${depth}>\n`;
    },
  },
});

DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A' && !node.getAttribute('href')?.startsWith('#')) {
    node.setAttribute('target', '_blank');
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

/** Markdown → sanitized HTML for the live preview. */
export function renderMarkdown(markdown) {
  return DOMPurify.sanitize(marked.parse(markdown), {
    ADD_ATTR: ['align', 'target'],
    SANITIZE_NAMED_PROPS: true,
  });
}
