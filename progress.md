# Progress

Owner's portfolio site on AEM Edge Delivery Services (learning project, plan in
`../eds-learning/ROADMAP.md`). Content in da.live `xuanuy/aem-eds`;
preview https://main--aem-eds--xuanuy.aem.page/ , live https://main--aem-eds--xuanuy.aem.live/

## Conventions
- English for code, comments, commits, docs; chat with owner in Vietnamese.
- Commit locally only; push only when the owner says "push". No AI attribution in commits.
- Site is public: only facts from `../job/career-ops/cv.md`; no phone/email on the site.

## Done
- 2026-12-05: blocks `case-study` (label|value rows) and `cert-badges` (name|issuer|validity),
  local test page `drafts/blocks-test.plain.html` (ignored by .hlxignore); commit bee60bc (not pushed).
  Local test: `aem up --html-folder drafts --html-mount /drafts --prefer-plain-html`.
- 2026-12-05: DA library works: config tab `library` (`Blocks` | `/library/blocks.json`),
  sheet /library/blocks published (only Case Study so far).
- 2026-12-06: paste-ready content for nav, footer, index, 3 case-study pages and library rows:
  `../eds-learning/content/site-content.html`.

## Next
- Connect DA MCP (project scope, this folder):
  `claude mcp add --transport http da https://mcp.adobeaemcloud.com/adobe/mcp/da --scope project`, then `/mcp` login.
- With DA MCP: write /nav, /footer, /index, /case-studies/*, /library/blocks/{cert-badges,cards},
  update sheet /library/blocks. MCP has no preview/publish tool: owner previews/publishes.
- Push bee60bc when owner asks.

## Open questions
- blocks/case-study/case-study.css shows as modified: CRLF line endings only (edited on Windows?).
  Ask owner before normalising.
