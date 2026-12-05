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

- 2026-12-06: DA MCP added at project scope (`.mcp.json` in this repo, untracked). Owner wants MCP
  loaded only when working here (not user scope). Session moved to this folder.

## Next
- Owner: `/mcp` → `da` → Adobe login; then says "da ok".
- With DA MCP: write /nav, /footer, /index, /case-studies/*, /library/blocks/{cert-badges,cards},
  update sheet /library/blocks. MCP has no preview/publish tool: owner previews/publishes.
- Push bee60bc when owner asks.

## Open questions (ask owner)
- blocks/case-study/case-study.css shows as modified: CRLF line endings only. Normalise to LF?
- `.mcp.json`: commit or add to .gitignore?
- Site names real clients (NGS, EDB, EMA, CAG): owner to confirm no NDA issue before publishing.

## Reference
- DA MCP tools: da_list_sources, da_get_source, da_create_source, da_update_source, da_delete_source,
  da_copy_content, da_move_content, da_get_versions, da_lookup_media, da_lookup_fragment
  (https://www.aem.live/docs/ew/authoring/mcp). No preview/publish tool.
- DA library gotcha: config tab `library` needs headers on ROW 1 (horizontal); sheets must be Published
  (relative paths resolve to main--aem-eds--xuanuy.aem.live). Source: adobe/da-live
  blocks/edit/da-library/helpers/helpers.js.
- Paste-ready content (source of truth for the site text): ../eds-learning/content/site-content.html
- Library setup guide: ../eds-learning/library/library-setup.html
