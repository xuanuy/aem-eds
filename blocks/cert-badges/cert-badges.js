/**
 * Rows: certification | issuer | validity (e.g. "2020 – present").
 * Rows whose validity does not say "present" are marked as past.
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const [name, issuer, validity] = [...row.children].map((c) => c.textContent.trim());
    if (!name) return;
    const li = document.createElement('li');
    const active = /present/i.test(validity || '');
    li.className = active ? 'cert-badges-active' : 'cert-badges-past';

    const title = document.createElement('strong');
    title.textContent = name;
    li.append(title);

    const detail = [issuer, validity].filter(Boolean).join(' · ');
    if (detail) {
      const span = document.createElement('span');
      span.textContent = detail;
      li.append(span);
    }
    ul.append(li);
  });
  block.replaceChildren(ul);
}
