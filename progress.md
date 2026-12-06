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
- 2026-12-06: via DA MCP wrote sources (NOT previewed/published yet): /nav, /footer, /index,
  /case-studies/{national-gallery-singapore,government-portals,document-management},
  /library/blocks/{cert-badges,cards}; sheet /library/blocks now has 3 rows.

- 2026-12-06: own "consultant" theme (no official EDS theme gallery exists): tokens in
  styles/styles.css (navy ink, blue accent, radius/shadow), intro styling for first section with h1,
  accent bar on h2, link-list rows; restyled header (sticky blur, LinkedIn pill), cards, case-study,
  cert-badges, footer (dark). Local drafts: drafts/{home,case,nav,footer}.plain.html.

## Next
- Owner previews + publishes in da.live UI (MCP preview fails, see blocker): nav, footer, index,
  3 case-studies, library/blocks/{cert-badges,cards}, sheet /library/blocks (must be Published).
- Push bee60bc when owner asks.

## Open questions (ask owner)
- Blocker 2026-12-06: da_preview_content returns `Admin API Error (403) [admin] not authorized` for
  every path (admin.hlx.page status without auth = 401). Cause not verified: likely the MCP IMS token
  is not authorized for the site's admin API (site access/role config). Not documented on aem.live MCP page.

## Decisions
- 2026-12-06: naming real clients (NGS, EDB, EMA, CAG) is fine, no NDA issue (owner).
- 2026-12-06: line endings LF.
- 2026-12-06: `.mcp.json` committed (ac28dd3); no secrets in it.

## Reference
- DA MCP tools: da_list_sources, da_get_source, da_create_source, da_update_source, da_delete_source,
  da_copy_content, da_move_content, da_get_versions, da_get_version, da_create_version,
  da_lookup_media, da_lookup_fragment, da_upload_media, da_preview_content, da_publish_content,
  da_unpreview_content, da_unpublish_content (https://www.aem.live/docs/ew/authoring/mcp).
- DA source HTML format: `<body><header></header><main><div>section</div>...</main><footer></footer></body>`;
  block = `<div class="name"><div><div>cell</div>...</div></div>`; sheet source = JSON
  `{data:[...], ":type":"sheet", ":sheetname":"data"}`.
- DA library gotcha: config tab `library` needs headers on ROW 1 (horizontal); sheets must be Published
  (relative paths resolve to main--aem-eds--xuanuy.aem.live). Source: adobe/da-live
  blocks/edit/da-library/helpers/helpers.js.
- Paste-ready content (source of truth for the site text): ../eds-learning/content/site-content.html
- Library setup guide: ../eds-learning/library/library-setup.html
