import { createOptimizedPicture, toClassName } from '../../scripts/aem.js';

const META_KEYS = ['client', 'role', 'period'];
const STORY_KEYS = [
  ['problem', 'Problem'],
  ['solution', 'Solution'],
  ['result', 'Result'],
];

/**
 * Reads two-column rows (label | value) into a map of label -> value cell.
 * Value cells keep their rich content (lists, links, pictures).
 */
function readRows(block) {
  const fields = {};
  [...block.children].forEach((row) => {
    const [label, value] = row.children;
    if (!label || !value) return;
    const key = toClassName(label.textContent);
    if (key) fields[key] = value;
  });
  return fields;
}

export default function decorate(block) {
  const fields = readRows(block);
  const out = document.createElement('div');
  out.className = 'case-study-inner';

  const metaParts = META_KEYS
    .map((key) => fields[key]?.textContent.trim())
    .filter(Boolean);
  if (metaParts.length) {
    const meta = document.createElement('p');
    meta.className = 'case-study-meta';
    meta.textContent = metaParts.join(' · ');
    out.append(meta);
  }

  const img = fields.image?.querySelector('img');
  if (img) {
    const wrap = document.createElement('div');
    wrap.className = 'case-study-image';
    wrap.append(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
    out.append(wrap);
  }

  const story = document.createElement('div');
  story.className = 'case-study-story';
  STORY_KEYS.forEach(([key, heading]) => {
    if (!fields[key]) return;
    const panel = document.createElement('div');
    panel.className = `case-study-${key}`;
    const h = document.createElement('h3');
    h.textContent = heading;
    panel.append(h, ...fields[key].childNodes);
    story.append(panel);
  });
  if (story.children.length) out.append(story);

  const tech = fields.tech?.textContent || '';
  const tags = tech.split(/[,·]/).map((t) => t.trim()).filter(Boolean);
  if (tags.length) {
    const ul = document.createElement('ul');
    ul.className = 'case-study-tags';
    tags.forEach((t) => {
      const li = document.createElement('li');
      li.textContent = t;
      ul.append(li);
    });
    out.append(ul);
  }

  block.replaceChildren(out);
}
