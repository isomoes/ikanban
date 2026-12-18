# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [0.6.20] - 2026-12-18

- Web: Combined sessions from multiple servers in one view with server badges and per-tab filters. Search results and session actions stay tied to the correct server. (@isomoes) [6f5de77](https://github.com/isomoes/ikanban/commit/6f5de77f3c90053eeee488bdf639a742712c5046)
- Web: Added a project picker for new sessions and improved project navigation on mobile and with a keyboard. (@isomoes) [6f5de77](https://github.com/isomoes/ikanban/commit/6f5de77f3c90053eeee488bdf639a742712c5046)
- Web: Changed the session outputs icon to a browser window. (@isomoes) [2224bb9](https://github.com/isomoes/ikanban/commit/2224bb9bd8b6cb5f2cdac63fab057ebf4182e2f8)
- Docs: Added the v0.6.18 Bilibili video to the README. (@isomoes) [900f44c](https://github.com/isomoes/ikanban/commit/900f44cc46d1f8c5963ee43925e4a01a02648759)

## [0.6.19] - 2026-12-04

- Web: Fixed inline PDF previews so they stay in the file panel instead of opening a dialog. (@isomoes) [765d7cd](https://github.com/isomoes/ikanban/commit/765d7cdfa330613a0387fb612c0e3e9cbe814514)
- Docs: Added a summary of changes from v0.6.2 to v0.6.18. (@isomoes) [7818db8](https://github.com/isomoes/ikanban/commit/7818db8400619239098a7ba31560547d390fb77f)

## [0.6.18] - 2026-12-04

- Web: Fixed mobile PDF previews so all pages are available. (@isomoes) [a8667b3](https://github.com/isomoes/ikanban/commit/a8667b3a2653ae30297da621e39cf0d5e673524c)

## [0.6.17] - 2026-11-26

- Web: Added keyboard-accessible tabs for previewing session artifacts. (@isomoes) [762e92a](https://github.com/isomoes/ikanban/commit/762e92a1cb123e865253b79728c0ce33378aedc7)

## [0.6.16] - 2026-11-25

- Web: Updated the OpenCode integration to 2.4.1. Open file previews now refresh automatically when files change, and session artifacts are accessible from the session header. (@isomoes) [753e252](https://github.com/isomoes/ikanban/commit/753e252284479b5ffd0e225921a89a7c17f7d045)
- Dependencies: Removed the redundant dnd-kit DOM patch. (@isomoes) [c5a0943](https://github.com/isomoes/ikanban/commit/c5a094393ed1e85fd972ae17b9e8720d6c4fe2e6)

## [0.6.15] - 2026-11-11

- Web: Added a persistent full-width file preview toggle to expand the file panel across the session workspace. (@isomoes) [fc14257](https://github.com/isomoes/ikanban/commit/fc14257c177d5d789735921749fe96a233c42c81)
- Markdown: Fixed rendering of dollar-delimited math in markdown previews. (@isomoes) [c64d6b2](https://github.com/isomoes/ikanban/commit/c64d6b2250bd12246b6e887fc3ac5711771b7da7)

## [0.6.14] - 2026-11-02

- Web: Added configurable leader-key shortcuts, using Ctrl+Space followed by a command key by default, with shortcut recording and display in settings and the command palette. (@isomoes) [e502852](https://github.com/isomoes/ikanban/commit/e5028521dfc721f0b2f9c47db1e2d102ae5d35ab)
- Dependencies: Updated Solid, Vite, drag-and-drop packages, and the terminal renderer, refreshed remaining patches, and removed fixes now provided upstream. (@isomoes) [50dd5b9](https://github.com/isomoes/ikanban/commit/50dd5b90d0ad722e9d428362587e0e043f2fd370)
- Docs: Refreshed README features and quick-start instructions and documented the new default keyboard shortcuts. (@isomoes) [739d50c](https://github.com/isomoes/ikanban/commit/739d50c352c945da8fb786b208a37e7b3f867037) [e502852](https://github.com/isomoes/ikanban/commit/e5028521dfc721f0b2f9c47db1e2d102ae5d35ab)

## [0.6.13] - 2026-10-17

- Session: Added a live output-throughput pill to the session header with a popover breaking down turns, steps, tool calls, LLM and tool time, tokens, and per-step TPS, also embedded in the mobile session details sheet. Metrics derive from the existing native Data layer. (@isomoes) [6ccc8d4](https://github.com/isomoes/ikanban/commit/6ccc8d40181b932bdcb8ab588968c0418305f015)
- Markdown: Colorized headings, links, emphasis, list markers, blockquotes, and inline code in rendered markdown, and strengthened bold text, matching the TUI renderer's accent colors. (@isomoes) [e9e9a99](https://github.com/isomoes/ikanban/commit/e9e9a99e5aed58ce46ee86066db692d7f7c34ae6)
- Docs: Noted the Chrome DevTools MCP local dev URL for browser checks in the agent notes. (@isomoes) [a39fc42](https://github.com/isomoes/ikanban/commit/a39fc42de43caffad7eb53fbf50c6157846cfd0c)

## [0.6.12] - 2026-10-14

- Models: Added a per-provider Hide all action to the model manager and model settings, hiding every model from a provider in one step while preserving favorites and the active selection. (@isomoes) [2c002d5](https://github.com/isomoes/ikanban/commit/2c002d5acef4c4068e46129e0e18f2133e54cb3d)
- Timeline: Preserved smooth scrolling during row resizes by deferring scroll compensation while native scrolling or touch momentum is active and applying it once scrolling settles. (@isomoes) [2da7c12](https://github.com/isomoes/ikanban/commit/2da7c12bf9ae3edf4a80076a6205575c7ce59e31)

## [0.6.11] - 2026-10-14

- Composer: Preserved native text input and protected IME composition from editor interactions. (@isomoes) [b15415b](https://github.com/isomoes/ikanban/commit/b15415b1879a09e81eed8efa3aa0c20b206798c2)
- Models: Prioritized favorite and recently used models in the selector, with grouped navigation and localized section labels. (@isomoes) [ea024f4](https://github.com/isomoes/ikanban/commit/ea024f44cf87d50c3fd0caca319e77ee01b23d3d)

## [0.6.10] - 2026-10-10

- Files: Added manual refresh controls to wide-screen and mobile file tabs, with loading indicators and localized file-size tooltips. (@isomoes) [e82d9f9](https://github.com/isomoes/ikanban/commit/e82d9f9014f5439aededd1b9dcd87d41d8c451f5)
- Integration: Updated the native OpenCode V2 client and schema packages to 2.0.26. (@isomoes) [84ebc0b](https://github.com/isomoes/ikanban/commit/84ebc0b37b279811f2abbf69dc92912bdac2b5b7)

## [0.6.9] - 2026-10-08

- Web: Removed desktop-only capabilities, including SSH, WSL, native browser panes, application launching, and desktop updates, keeping the shared OpenCode V2 frontend focused on web/PWA use. (@isomoes) [bc37219](https://github.com/isomoes/ikanban/commit/bc37219f6e8b1ee6e24533e286bf707a39c7decf)
- Integration: Derived projects, paths, and settings resources from the native OpenCode V2 Solid Data layer, removed redundant global-sync bootstrap mirrors and queues, and documented the data-layer architecture. (@isomoes) [ce09493](https://github.com/isomoes/ikanban/commit/ce09493890409052dbabf1afa13c7f6e1ff362d5)
- Composer: Split the editor and project selector into focused components and controllers, extracted paste and history-cursor helpers, and narrowed new-session prompt intake reactivity. (@isomoes) [278a415](https://github.com/isomoes/ikanban/commit/278a415dc56893d8f9c58d6f5b894a86136bbaba) [04604f2](https://github.com/isomoes/ikanban/commit/04604f2f5d8573bc80900439c29b0b8d9de27658) [f90227d](https://github.com/isomoes/ikanban/commit/f90227d65e20dc3601481e80d56e687ae17fe077) [0dd440e](https://github.com/isomoes/ikanban/commit/0dd440e520aceb0a608e9e2d4fe7d66d588cca36)
- Home: Split project and session views into reusable rows, lists, search panels, and server navigation components. (@isomoes) [76b048e](https://github.com/isomoes/ikanban/commit/76b048eff9c4e59950a56cc00093f1eb608390e1) [54b7af7](https://github.com/isomoes/ikanban/commit/54b7af7bb215affccd6f605b40f29b8f0ade6e44)
- Session: Extracted pane state, mobile tabs, timeline title headers, and question-dock models, replacing derived-state effects with memos and direct handlers and removing obsolete reset effects. (@isomoes) [9c4fe9c](https://github.com/isomoes/ikanban/commit/9c4fe9c4c5573b1e7d3efcbf1728417ed651765e) [867c93e](https://github.com/isomoes/ikanban/commit/867c93e7d20c11c6ff0a41af08b40f0a8788298d) [88c3e29](https://github.com/isomoes/ikanban/commit/88c3e29f656a03ce1420db78120ee511796f51b5) [7e2591a](https://github.com/isomoes/ikanban/commit/7e2591a1c37c48ac8f1dba243832f9469bc1c6e5)
- Session: Split server-panel menus and popovers, side-panel tab lists, and file trees into focused components. (@isomoes) [ffefbb6](https://github.com/isomoes/ikanban/commit/ffefbb666e2fd5c48b0fce2e4c654332acab3886) [2c82b95](https://github.com/isomoes/ikanban/commit/2c82b95767150dc57bd636285a54516a2f196e38)
- Settings: Extracted settings schemas, keybind controllers, workspace rows, paths, and bulk deletion dialogs, and simplified root-tab redirects and effects. (@isomoes) [091c536](https://github.com/isomoes/ikanban/commit/091c536546b324c63cee88c525c8a1934b0ca009) [aa34dc9](https://github.com/isomoes/ikanban/commit/aa34dc943caddd4dabe589278a71cd79e35b3bf4)
- Providers: Split provider connection and authentication views and model selection lists, popovers, and controllers. (@isomoes) [e3c2035](https://github.com/isomoes/ikanban/commit/e3c203599b115709b52cfbf7a8634fdcfeb9ed77) [ed21d8f](https://github.com/isomoes/ikanban/commit/ed21d8fa2ae82f2acd140dd425e3e0de074f799a)
- Connections: Closed the server connection dialog directly from its form controller instead of a reactive effect. (@isomoes) [9c99aa5](https://github.com/isomoes/ikanban/commit/9c99aa5f5d60290cd52774c6e02a69a7a639bbfc)
- Shell: Extracted titlebar controls, mobile navigation, layout schemas, route and session-tab APIs, tab helpers, keybind utilities, and debug diagnostics into focused modules. (@isomoes) [e8e104c](https://github.com/isomoes/ikanban/commit/e8e104c7389125400918715144c75df492c14193) [cb5b5db](https://github.com/isomoes/ikanban/commit/cb5b5db0f43f5212d0e4d45093a6a389fa96f51d) [7d99a9f](https://github.com/isomoes/ikanban/commit/7d99a9f915bd42eefb4715aef88def83e27c0799) [7a24eb5](https://github.com/isomoes/ikanban/commit/7a24eb5d90f556259e82ab00b5d235c5b6fe7f5c) [4048940](https://github.com/isomoes/ikanban/commit/4048940c4d86e28ff1541efe7889df6317f09bd1)

## [0.6.8] - 2026-10-02

- Integration: Updated the native OpenCode V2 client, schema, browser plugin, and utility packages to 2.0.22 and documented the matching backend version. (@isomoes) [1d6e407](https://github.com/isomoes/ikanban/commit/1d6e407c1a6edb0b0e5e2d059df8ea0202029bc6)
- Settings: Distinguished OAuth and API-key provider accounts, displayed server-reported authentication failures, and added a reconnect action for accounts needing authentication. (@isomoes) [1d6e407](https://github.com/isomoes/ikanban/commit/1d6e407c1a6edb0b0e5e2d059df8ea0202029bc6)
- Web: Improved fuzzy project search across project selectors and settings, including nested directory discovery. (@isomoes) [bbce24d](https://github.com/isomoes/ikanban/commit/bbce24de2c5a2f1ab489f1159846686f166ee54c)

## [0.6.7] - 2026-10-01

- Web: Replaced mobile session navigation labels with icons while retaining accessible labels and tooltips. (@isomoes) [49207ee](https://github.com/isomoes/ikanban/commit/49207ee4fad64d567c398d8eb890cbe10cfbc689)
- Web: Showed project names beside session titles in the top bar. (@isomoes) [9179c82](https://github.com/isomoes/ikanban/commit/9179c82f278872a417f5a081a2eb16acf829015b)
- Settings: Moved experimental options into Appearance and General settings and removed the separate Experimental page. (@isomoes) [3804466](https://github.com/isomoes/ikanban/commit/3804466c9c4d64c124f3a2c8fef9134ddd1aeef5)

## [0.6.6] - 2026-09-29

- Web: Fixed Backspace/Delete removal of skill mention pills in the composer and prevented mention text from reopening the suggestion list. (@isomoes) [9ce176c](https://github.com/isomoes/ikanban/commit/9ce176c80754a37a5fe6c208d650ffb3e1e30ff4)

## [0.6.5] - 2026-09-27

- Web: Added a Reload server configuration command in new and existing sessions using the native OpenCode V2 location reload API, with progress, success, and error notifications. (@isomoes) [e296e3e](https://github.com/isomoes/ikanban/commit/e296e3e19228b921a2ff991691580e892cd7929e)
- Web: Made the titlebar logo navigate Home and removed the separate Home button. (@isomoes) [5acb166](https://github.com/isomoes/ikanban/commit/5acb166b1ccf9acea94a5f741e5fc199a066e4c0)
- Web: Moved the new-session composer and wordmark to the bottom, with project and workspace selectors opening upward. (@isomoes) [3cff105](https://github.com/isomoes/ikanban/commit/3cff10505dd6525b563c0c66d8ddf11829bb343f)

## [0.6.4] - 2026-09-26

- Web: Added a Close project command to the Home command palette and removed the Open file shortcut; live commands without a keybind no longer fall back to the persisted catalog. (@isomoes) [fcbb61e](https://github.com/isomoes/ikanban/commit/fcbb61ed0fd9069458f28ad24b0a399b5570a32f)
- Branding: Pointed help, feedback, and error-report links to the iKanban repository. (@isomoes) [a8e0620](https://github.com/isomoes/ikanban/commit/a8e06207351ea6a6d1c2a851b4d01d3b0e1579d3)
- Web: Limited interface translations to English and Simplified Chinese. (@isomoes) [e9cb3c6](https://github.com/isomoes/ikanban/commit/e9cb3c64cb4c27bc1cc6a6873f39031edad2e343)
- Workspaces: Renamed the shared packages to `@ikanban/ui` and `@ikanban/session-ui`, versioned them with the application, and extended version bumping and release checks to all four manifests. (@isomoes) [4c72b05](https://github.com/isomoes/ikanban/commit/4c72b0550a4ca73f6d2e3f8edd25576ec680961a)
- Maintenance: Removed unused shared components, stories, tooling, assets, and dependencies, along with the Playwright end-to-end and Pages suites. (@isomoes) [4c72b05](https://github.com/isomoes/ikanban/commit/4c72b0550a4ca73f6d2e3f8edd25576ec680961a)

## [0.6.3] - 2026-09-24

- Web: Made project search available from Home and updated command-palette shortcuts across the app. (@isomoes) [84d9730](https://github.com/isomoes/ikanban/commit/84d9730268b0bdc46306c71410996811a3d22a41)
- Web: Showed all available commands when the command palette first opens. (@isomoes) [857397c](https://github.com/isomoes/ikanban/commit/857397cef43a968e10a93a13e0d2efd773bdc1f1)
- Branding: Showed iKanban branding on the new-session screen. (@isomoes) [5bda1e2](https://github.com/isomoes/ikanban/commit/5bda1e2e6928b24aeb411f7bf99934556c318a25)
- Docs: Added a README screenshot and Mermaid diagrams explaining the migration to the upstream OpenCode V2 frontend. (@isomoes) [d1f68cf](https://github.com/isomoes/ikanban/commit/d1f68cfde572149e2427af8303440479f9db535c) [4fd7355](https://github.com/isomoes/ikanban/commit/4fd7355279ff1d2ebd66184f2536739e1dbe75d7)
- Maintenance: Simplified release documentation and removed obsolete tracked reference files. (@isomoes) [a5c2810](https://github.com/isomoes/ikanban/commit/a5c28108c6b345963c7f7f780c7764f49c7d3eaf)
- CI: Simplified the Pages publish workflow after moving release checks to the local release process. (@isomoes) [0c1d096](https://github.com/isomoes/ikanban/commit/0c1d096c0245268bf97c3f155fbd81c0042d78c2)

## [0.6.2] - 2026-09-22

- Branding: Added the iKanban logo and application version to the titlebar, refreshed application icons, and branded the About page for iKanban. (@isomoes) [1df98c2](https://github.com/isomoes/ikanban/commit/1df98c2f4227cba1da40b913dba8fde88e2fee13) [0968188](https://github.com/isomoes/ikanban/commit/09681885fc85cfb6c10102190bf0164b06455beb)
- Web: Added Ctrl+H and Ctrl+L shortcuts to switch session tabs and removed conflicting bindings. (@isomoes) [ce03a44](https://github.com/isomoes/ikanban/commit/ce03a442e8be9ff450c0ff964d76717f4b756ac0)
- UI: Restored the GitHub Dark Colorblind theme as a local integration with the OpenCode V2 frontend, pinned to upstream 2.0.12 at `dcfe1ec7bd4922d4f44c141ba33047402bffc57e`. (@isomoes) [fff59dd](https://github.com/isomoes/ikanban/commit/fff59ddb37f1659a745ac1b45c1d8d466ac8ced5)
- Web: Prevented Escape in the prompt editor from interrupting a running response. (@isomoes) [a9e997a](https://github.com/isomoes/ikanban/commit/a9e997a7afb35b599f90ddc88aa5a6c86fe95e83)
- Web: Preserved plugin-driven timeline scrolling and added scroll-interaction regression coverage. (@isomoes) [e7d573f](https://github.com/isomoes/ikanban/commit/e7d573fb68d9c4a4cd538bc663475f31fdba3a93)
- Docs: Restored historical Bilibili introduction and version walkthrough links in the Chinese README. (@isomoes) [6bdeefe](https://github.com/isomoes/ikanban/commit/6bdeefedcdb9d50d41728b77ea7feecfdc681763)
- CI: Added GitHub Release creation after Pages deployment using the tagged version's changelog entry, with release-note updates on workflow reruns. (@isomoes) [6bdeefe](https://github.com/isomoes/ikanban/commit/6bdeefedcdb9d50d41728b77ea7feecfdc681763)

## [0.6.1] - 2026-09-22

- Web: Replaced the restored v0.3.18 UI and compatibility adapters with OpenCode's complete shared desktop/web frontend from the `v2` branch, pinned to upstream 2.0.12 at `dcfe1ec7bd4922d4f44c141ba33047402bffc57e`. (@isomoes) [6417bc3](https://github.com/isomoes/ikanban/commit/6417bc36c32161aed2db34e8b7d84e42fd5f70d8)
- Workspaces: Imported the upstream application into `packages/web` and its shared components into the private `packages/ui` and `packages/session-ui` workspaces. The shared libraries retain upstream version 2.0.12 independently of the iKanban release version. (@isomoes) [6417bc3](https://github.com/isomoes/ikanban/commit/6417bc36c32161aed2db34e8b7d84e42fd5f70d8)
- Web: Adopted native V2 types, `@opencode/client`, and its Solid data layer for project and session navigation, message timelines, the composer, permissions and forms, files and diffs, terminals, models, and settings. (@isomoes) [6417bc3](https://github.com/isomoes/ikanban/commit/6417bc36c32161aed2db34e8b7d84e42fd5f70d8)
- Connections: Adopted upstream URL/password connection and runtime server management with HTTP Basic authentication (`opencode` plus the server password). Without a configured or saved server, the application shows the connection screen without implicitly contacting localhost or the Pages origin. (@isomoes) [6417bc3](https://github.com/isomoes/ikanban/commit/6417bc36c32161aed2db34e8b7d84e42fd5f70d8)
- Branding: Added iKanban application metadata and browser-storage namespacing. Legacy connection and layout state is not automatically migrated; users may need to add their servers again after upgrading. (@isomoes) [6417bc3](https://github.com/isomoes/ikanban/commit/6417bc36c32161aed2db34e8b7d84e42fd5f70d8)
- Deployment: Integrated the imported frontend with static hosting at `/ikanban/`, including router and asset paths, Tailwind source scanning, the deep-link fallback, scoped PWA behavior, and distributed license notices. (@isomoes) [6417bc3](https://github.com/isomoes/ikanban/commit/6417bc36c32161aed2db34e8b7d84e42fd5f70d8)
- Maintenance: Added upstream provenance and synchronization documentation, version-policy checks, and Pages browser coverage for first connection, Basic-auth fixtures, deep links, and service-worker scope. Fixture tests do not establish live-backend or model-execution compatibility. (@isomoes) [6417bc3](https://github.com/isomoes/ikanban/commit/6417bc36c32161aed2db34e8b7d84e42fd5f70d8)
- CI: Required web unit tests and Pages browser checks against a build without a backend default in the deployment workflow, followed by an optional rebuild with the configured server URL. (@isomoes) [cc37f34](https://github.com/isomoes/ikanban/commit/cc37f3429a1259d0db63dded12a5a7cb59a1724b)

## [0.6.0]

- Restored the v0.3 standalone application boundary as one private web workspace, with GitHub Pages as the only publishing target.
- Removed the DSH packages, browser implementation, plugin composition, and pnpm development workflow; restored a single-package Bun workspace.
- Restored the v0.3.18 SolidJS interface, including project and session navigation, message timelines, the prompt composer, file and diff viewers, model selection, themes, and settings.
- Migrated backend connections to `@opencode/client` 2.0.11 with typed adapters for OpenCode V2 sessions, messages, permissions, forms, providers, files, and events. Backend sessions, execution, and provider credentials remain owned by OpenCode.
- Added header-based server authentication, event reconnection with session resynchronization, and settings updates that preserve comments and unrelated fields in existing server JSON/JSONC configuration.
- Added static deployment at `/ikanban/` with a direct-link fallback. The browser connects to a configured OpenCode V2 backend rather than the Pages origin; hosted use requires a reachable HTTPS backend with CORS enabled.
- Documented the migration's remaining differences: archives are browser-local and scoped by server, session sharing and worktree reset are unavailable, and LSP status is not supported by V2.
- Added adapter and UI regression coverage for the restored application and V2 integration.

## [0.5.3]

- Removed iKanban-specific Web runtime context from the system prompt while preserving the runtime environment registration.

## [0.5.2]

- Added a built-in commit-message command for generating concise Conventional Commit messages from staged changes.
- Bounded large workspace diffs to keep project change reviews responsive while clearly reporting omitted content.
- Fixed browser titles so product bundles preserve their configured branding.
- Limited Creator preset drafting to the healthy, shipped system preset.
- Refreshed production setup documentation and added the v0.5.0 introduction video.

## [0.5.1]

- Fixed clean production installs by declaring the shared Web UI as an iKanban runtime dependency while keeping it outside the DSH bundle layer list.
- Strengthened trusted-publishing checks to validate shared Web UI resolution from the generated package artifacts.

## [0.5.0]

- Fixed trusted publishing to publish the generated workspace tarballs through explicit local paths.
- Kept the shared Web UI as a build-time workspace dependency instead of installing it at runtime with the iKanban bundle.
- Added a documented overview of the product changes from v0.4.2 through v0.5.0.

## [0.4.18]

- Extracted the product-neutral browser surface into the publishable `@isomoes/dsh-web-ui` package while preserving iKanban branding in the bundle.
- Added trusted publishing and release artifacts for the shared Web UI package.

## [0.4.17]

- Added per-workspace persistence for model selection defaults.
- Added keyboard navigation to conversation message history.

## [0.4.16]

- Added documented support for binding the iKanban Web interface to LAN-accessible hosts.
- Hid the standard agent preset while preserving access to configured custom presets.

## [0.4.15]

- Migrated the complete DSH dependency family and owned browser source to `0.1.1-rc.1`.
- Adopted structured Web index injection, transport-aware boot loading, multiline questions, wide Markdown tables, improved reference editing, permission presentation, blank-session ordering, and exhausted-retry errors.
- Replaced the subagent catalog header action with the rc.1 lineage switcher while preserving iKanban identities, custom themes, keyboard behavior, workspace actions, and reminder sounds.

## [0.4.14]

- Added iKanban as a built-in DeepSeek Harness preset with its complete agent and plugin composition.
- Added configurable session reminder sounds for completed responses and permission requests.

## [0.4.13]

- Fixed file and session `@` references in clean published-profile startups by explicitly registering their remote API manifests.

## [0.4.12]

- Migrated the complete owned browser surface and runtime dependency family to DeepSeek Harness `0.1.0-rc.8`.
- Adopted the rc.8 module-loader facade and dynamic UI renderer, attachment, branding, and unified file/session reference plugins.
- Added command error banners, file-open failure recovery, a floating feedback-note editor, user-controlled workflow disclosures, and model-picker bulk selection.
- Preserved iKanban branding, keyboard shortcuts, timeline, workspace actions, custom themes, and release labels across the source refresh.

## [0.4.11]

- Updated DeepSeek Harness dependencies to `0.1.0-rc.7`.
- Preserved development build labels across client bundle rebuilds.
- Removed the redundant new-session button from the sidebar.

## [0.4.10]

- Added a workspace changes view for reviewing project diffs directly in the conversation interface.
- Added configurable keyboard shortcuts for switching between conversation views.

## [0.4.9]

- Added fuzzy-search workspace actions for quickly opening projects from the command palette.
- Opened the next available session automatically after archiving the active session.

## [0.4.8]

- Added customizable keyboard shortcuts with a settings interface, local persistence, and conflict-aware action registration.

## [0.4.7]

- Added a compact conversation view switcher for changing session modes with less visual clutter.
- Added a searchable session mode palette with keyboard-friendly navigation.
- Added a project-level MCP agent preset and bundled loader for project-specific MCP configuration.

## [0.4.6]

- Added a timeline branch command for starting a new session from an earlier conversation point.
- Removed obsolete upstream synchronization metadata and checks from the self-contained Web UI fork.
- Removed the session log download extension and its unused dependency.

## [0.4.5]

- Added a GitHub Dark Colorblind theme preset for higher-contrast, colorblind-friendly diffs and interface colors.
- Restored the `Cmd/Ctrl + L` sidebar toggle shortcut.
- Made Web UI builds reproducible by preserving the reviewed fork composition and discovering client entries dynamically.
- Strengthened browser bundle ownership by using local client package identities, theme styles, runtime slots, and platform module aliases.

## [0.4.4]

- Added an archive-session command with a keyboard shortcut for faster session cleanup.
- Preserved prompt focus when switching sessions.
- Displayed the package version in the sidebar brand and clearly labeled development builds.
- Excluded source maps from the published package and added package-content coverage.
- Expanded installation and update documentation, including the v0.4.2 Bilibili walkthrough.

## [0.4.3]

- Added workspace file mentions with fuzzy-search suggestions in the prompt composer.
- Stabilized file suggestions with improved matching, menu layout, and source ownership coverage.
- Refreshed README links and documented the recent release history.

## [0.4.2]

- Linked the sidebar brand to the home page for quicker navigation.
- Preserved the development build marker when client bundles rebuild during watch mode.
- Aligned tool scheduler dependencies with the packaged runtime composition.

## [0.4.1]

- Added a local command palette with searchable actions, keyboard navigation, and responsive desktop and mobile presentation.
- Identified release and development builds in the browser UI so the active build type and version are visible at runtime.
- Removed the native directory picker installation requirement by providing the picker through the iKanban bundle.
- Improved npm package metadata and installation documentation.

## [0.4.0]

- Reinitialized iKanban as the `@isomoes/dsh-ikanban` DeepSeek Harness plugin bundle.
- Removed the legacy standalone web application, Docker deployment, Bun workspace, and generated assets.
- Delegated the host runtime to the published DSH `0.1.0-rc.6` packages while replacing its browser composition with iKanban-owned clients.
- Imported the complete editable Web UI source into `packages/web-ui`, with pinned upstream provenance and explicit reviewed refreshes.
- Packaged the Vite browser shell and 30 isolated virtual client bundles inside the public plugin so profiles install only `@isomoes/dsh-ikanban`.
- Added a full development watch loop with per-client HMR, browser shell rebuilds, and an isolated `ikanban-dev` profile.
- Replaced DeepSeek browser branding with iKanban visuals and fixed Surfingkeys hints for opening sessions and session actions.
- Added self-contained package builds, browser boot and bundle coverage, upstream parity checks, and reproducible composition synchronization.
- Added tag-driven npm trusted publishing, packaged GitHub release artifacts, and documented release and local development workflows.
- Organized the publishable plugin and private Web UI fork in a pnpm workspace with standardized dependency management and scripts.

## [0.3.18]

- Web: Restored undo for pasted prompt content, including programmatic paste paths, so pasted text can be reverted reliably. (@isomoes)

## [0.3.17]

- Web: Added a project command to restart OpenCode and reload skills, MCPs, and project configuration without leaving the session. (@isomoes)
- Web: Displayed the active project name in the session status rail for clearer workspace context. (@isomoes)

## [0.3.16]

- CI: Integrated Docker image publishing into the release workflow, reusing the web build artifact and supporting Docker-only release backfills. (@isomoes)

## [0.3.15]

- Web: Prevented deleting the final configured server so the workspace always retains a usable connection. (@isomoes)
- Docker: Added a multi-stage web image and GitHub Actions workflow for publishing multi-platform releases to GitHub Container Registry. (@isomoes)
- Docs: Documented current features, Docker usage, the v0.3.1-to-v0.3.14 product evolution, and the v0.3.14 Bilibili introduction. (@isomoes)

## [0.3.14]

- Web: Linked the home icon to the iKanban GitHub repository for quicker access to the project source. (@isomoes)
- Web: Preserved the normal desktop conversation width in fullscreen so messages and the composer remain comfortably readable. (@isomoes)

## [0.3.13]

- Web: Enabled keyboard scrolling throughout session conversations so timeline navigation remains available across the full message view. (@isomoes)
- Web: Displayed MCP tool results with clearer result details and improved spacing for easier scanning. (@isomoes)

## [0.3.12]

- Web: Refined chat history spacing across conversation turns, thinking rows, context tools, and assistant text for clearer visual separation. (@isomoes)

## [0.3.11]

- Web: Compacted tool-call history and timing details for a denser, easier-to-scan conversation view. (@isomoes)
- Web: Reconstructed session and apply-patch file diffs so historical changes render reliably in review views and tool output. (@isomoes)

## [0.3.10]

- Web: Showed historical session changes in the sidebar so completed work remains visible when reviewing past sessions. (@isomoes)
- Web: Added distinct badges for tool calls so different tool types are easier to identify at a glance. (@isomoes)

## [0.3.9]

- Web: Added an expandable prompt composer with localized controls, responsive styling, and accessibility coverage for a more flexible writing area. (@isomoes)

## [0.3.8]

- Web: Refined session interactions and spacing, including improved mobile viewport handling and cleaner home and session layouts. (@isomoes)
- Docs: Added the MIT license and updated package and README licensing details. (@isomoes)

## [0.3.7]

- Web: Refined the cockpit layout across sessions, prompts, settings, dialogs, mobile navigation, and error states with denser responsive styling and stronger accessibility behavior. (@isomoes)
- Web: Improved home board interactions and simplified project directory selection to a single workspace at a time. (@isomoes)
- Skills: Added the `design-taste-frontend` skill for more deliberate frontend design and redesign workflows. (@isomoes)

## [0.3.6]

- Web: Preserved the active server independently per browser tab so switching servers in one tab no longer changes another tab's selection. (@isomoes)
- Web: Persisted archived sessions through the OpenCode SDK so archive state is shared with the server instead of remaining browser-local. (@isomoes)
- Docs: Refreshed the README diff panel preview to reflect the current review UI. (@isomoes)

## [0.3.5]

- Web: Redesigned the diff panel with a PR-style review UI, fetching the project diff via a single full-context VCS diff call instead of per-file reads and fixing empty diffs for modified files. Added a summary header with file counts and +/- totals, a file filter, and per-file viewed progress that persists. (@isomoes)
- Web: Defaulted the session todo dock to collapsed so sessions start with a cleaner composer. (@isomoes)

## [0.3.4]

- Web: Showed per-tool call durations and the session total run time in the title bar so long-running work is easier to track. (@isomoes)
- Web: Replaced OpenCode branding with the iKanban icon and defaulted the ikanban panel to closed on session entry. (@isomoes)
- Docs: Added a Chinese README plus an English translation with a remote control agent section. (@isomoes)
- Dependencies: Updated `@opencode-ai/sdk` to `1.17.18` to stay current with upstream fixes. (@isomoes)

## [0.3.3]

- Web: Showed the active server name in the page title and let the meta title control the page title so browser tabs reflect the current server. (@isomoes)
- Web: Removed the ikanban node graph function and simplified the project structure by clearing out dead code. (@isomoes)

## [0.3.2]

- Web: Removed the session ikanban task graph, including the task graph pane, node details, and related session/state helpers, reverting the ikanban panel to an empty placeholder. (@isomoes)

## [0.3.1]

- Home: Excluded child sessions from the home idle board so starting an ikanban task no longer shows duplicate session cards. (@isomoes)

## [0.3.0]

- Web: Added a session ikanban task graph, moved node details into the main pane, restored session tab borders, and persisted archive state in browser storage so session workflows stay clearer and more durable. (@isomoes)
- Config: Switched the default local server to port `4097` to better match the current local setup. (@isomoes)
- Docs: Expanded the multi-agent intro, added a release prompt checklist, and refreshed the README with a star history chart. (@isomoes)

## [0.2.15]

- Build: Replaced broken `packages/web/public` asset symlinks with real tracked files so release and GitHub Pages builds no longer fail after the UI package cleanup. (@isomoes)

## [0.2.14]

- Review: Moved diff context into file tabs, removed the separate file tree review flow, and restored renderable file diff context so change review stays simpler and more reliable. (@isomoes)
- Skills: Added support for task-scoped `ikanban` skill outputs so skill results stay isolated to the active task flow. (@isomoes)
- Build: Vendored the remaining shared UI code and removed obsolete workspace packages to simplify the project structure. (@isomoes)
- Dependencies: Updated `@opencode-ai/sdk` to `1.3.2` to stay current with upstream fixes and compatibility updates. (@isomoes)

## [0.2.13]

- Home: Limited the web home status board to opened sessions so the landing view stays focused on active work instead of showing every known session. (@isomoes)
- UI: Unified inline tool duration formatting across tool cards and session turns so timing details render more consistently in the interface. (@isomoes)

## [0.2.12]

- Web: Separated server row actions in the server picker so hint navigation and row interactions behave more predictably. (@isomoes)
- UI: Removed the desktop sidebar toggle to simplify the main web layout and reduce redundant navigation controls. (@isomoes)
- Home: Skipped project bootstrap work on the home screen so the landing view loads with less unnecessary session setup. (@isomoes)
- Branding: Updated iKanban naming and copy across the web UI to keep product text consistent. (@isomoes)
- Docs: Refreshed the README Bilibili video link. (@isomoes)

## [0.2.11]

- Web: Simplified home/session routing, hid the shell view on the home screen, and added a quick return shortcut so navigation feels cleaner when moving between the dashboard and active sessions. (@isomoes)
- Command Palette: Registered the main shortcut globally so it opens more reliably from anywhere in the web app. (@isomoes)

## [0.2.10]

- Web: Added a session status board home view to give the web app a clearer at-a-glance landing surface for active session state. (@isomoes)
- Sessions: History scrolling now respects plugin-driven behavior so custom integrations can control timeline navigation more reliably. (@isomoes)
- Skills: Added a lightweight `simple` skill for requirement gathering plus an `agent-browser` skill for browser-driven testing and automation flows. (@isomoes)
- Dependencies: Updated `@opencode-ai/sdk` to `1.2.21` to stay aligned with the latest SDK fixes and compatibility updates. (@isomoes)

## [0.2.9]

- Review: Added persistent review word-wrap controls plus word-level diff highlighting, and improved the GitHub Dark Colorblind diff colors so inline changes are easier to distinguish. (@isomoes)

## [0.2.8]

- Review: Added a project-wide changes review mode alongside session diffs so you can inspect broader workspace edits from the review flow. (@isomoes)
- Sessions: Added timeline jump controls and review file toggles to make it easier to navigate conversation history and focus file review context. (@isomoes)
- Settings: Disabled update prompts and linked changelog entries from settings to reduce noise while making release notes easier to access. (@isomoes)
- Projects: Added a close-project command in the web app for faster project switching and cleanup. (@isomoes)
- Docs: Refreshed the README with a Bilibili video link and added architecture/hosted-flow documentation updates. (@isomoes)

## [0.2.7]

- Settings: Deleted prop-injected servers (e.g. the default GitHub Pages server) now stay removed after a page reload instead of reappearing on every visit. (@isomoes)
- UI: Removed session sharing actions from the session header to simplify the interface. (@isomoes)
- Settings: Narrowed built-in i18n support to English and Chinese, removing unmaintained locale files to improve translation quality going forward. (@isomoes)
- Docs: Refreshed the README and Quick Start guide with clearer setup instructions; removed unused internal documentation files. (@isomoes)

## [0.2.6]

- Web/CLI: Added runtime support for serving the app under the `/ikanban/` base path, including prefixed SPA routes and API proxy path handling for same-origin deployments. (@isomoes)
- Routing: Updated the app router and OpenCode server URL resolution to honor Vite `BASE_URL`, preventing path mismatches when deployed to GitHub Pages subpaths. (@isomoes)
- CI: Simplified release build flow by producing the web artifact once with `VITE_BASE_PATH=/ikanban/` before publishing npm and GitHub Pages outputs. (@isomoes)

## [0.2.5]

- CI: Added GitHub Pages deployment to the publish workflow so site assets can be deployed automatically during releases. (@isomoes)
- CI: Fixed asset 404s on GitHub Pages by building with `VITE_BASE_PATH=/ikanban/` so all asset paths resolve correctly under the repository subpath. (@isomoes)

## [0.2.4]

- Settings: Simplified built-in UI language support to English and Chinese while we focus translation quality for actively maintained locales. (@isomoes)
- Settings: Added a `GitHub Dark Colorblind` theme preset to improve high-contrast readability for colorblind-friendly workflows. (@isomoes)
- Chat: Model picker now shows a `Recent` group with your last-used models at the top for faster reselection. (@isomoes)
- Chat: Pressing `Escape` no longer interrupts active responses, preserving Vim-style focus behavior and reducing accidental stops. (@isomoes)
- Chat: Standardized stop-response behavior around `Ctrl/Cmd + C` so interruption shortcuts are more predictable while composing. (@isomoes)
- Dev Experience: Removed the web Playwright end-to-end test suite and related setup to keep the package focused on unit-test workflows. (@isomoes)

## [0.2.3]

- CLI: Updated `cli.js` proxy rules to match `@opencode-ai/sdk` v2 API paths for compatibility with newer SDK routing. (@isomoes)

## [0.2.2]

- Workspaces: Internal `@opencode-ai/ui` and `@opencode-ai/util` dependencies now resolve through workspace dependencies to avoid package mismatch issues. (@isomoes)

## [0.2.1]

- Release: Updated changelog/version metadata for the `0.2.1` release line. (@isomoes)

## [0.2.0]

- UI: Removed the Files tab from the main layout to streamline navigation around chat, sessions, and git workflows. (@isomoes)
- UI: Removed the `Cmd/Ctrl + L` Git Sidebar shortcut to avoid conflicting with common terminal and editor keybindings. (@isomoes)
- Projects: Active project selection is now scoped per browser tab via URL state, so different tabs can stay on different projects. (@isomoes)
- Routing: Improved project/session URL synchronization so in-app navigation and direct URL updates stay consistent. (@isomoes)
- Chat: Hardened initial message bootstrapping to make session loading more reliable. (@isomoes)
- CLI: Added `npx ikanban` usage support and updated Quick Start guidance to make first-run setup easier without a global install. (@isomoes)
- Docs: Added collapsible prompt and diff screenshots in the README to make key UI behaviors easier to preview. (@isomoes)

## [0.1.6]

- Sessions: Remapped new-session shortcuts from `Cmd/Ctrl + N` / `Cmd/Ctrl + Shift + N` to bare `N` / `Shift + N` so they work without a modifier when the chat input is not focused. (@isomoes)
- Sessions: Changed session-switching shortcuts from `Ctrl + J` / `Ctrl + K` to `Shift + J` / `Shift + K` to avoid conflicts with Vim-style line scrolling. (@isomoes)
- Chat: Changed the model selector shortcut from `Cmd/Ctrl + Shift + M` to `Cmd/Ctrl + M` for easier one-handed access. (@isomoes)
- Server: The web server and dev proxy now respect the standard `PORT` environment variable in addition to `IKANBAN_PORT`. (@isomoes)
- Server: HTTPS proxy settings (`IKANBAN_OPENCODE_HTTPS_PROXY` / `OPENCODE_HTTPS_PROXY`) are now correctly forwarded to the OpenCode SDK at startup. (@isomoes)

## [0.1.5]

- UI: Updated sidebar shortcuts so `Cmd/Ctrl + H` toggles the Session Sidebar, while `Cmd/Ctrl + L` now toggles the Git Sidebar. (@isomoes)
- Chat: Added Vim-style input mode controls with `i` to focus the chat input and `Escape` to blur it when no autocomplete menu is open. (@isomoes)
- Chat: Added `Ctrl + C` in the focused chat input to quickly stop an in-progress response. (@isomoes)
- Chat: Improved `@` file mentions so selecting a file inserts a relative path label when available. (@isomoes)
- Sessions: Added Vim-style session switching with `Ctrl + J` and `Ctrl + K`, cycling by most recently updated sessions. (@isomoes)
- Command Palette: Added a Projects group so you can switch active projects directly from the palette. (@isomoes)
- Chat: Improved focus behavior after closing the agent selector so the chat input restores focus reliably. (@isomoes)

## [0.1.4]

- Command Palette: Changed the main shortcut from `Cmd/Ctrl + K` to `Cmd/Ctrl + P` and updated shortcut hints in Help to match. (thanks to @isomoes)
- Chat: Added Vim-style keyboard scrolling with `j`/`k` for line movement and `d`/`u` (plus `Ctrl + d`/`Ctrl + u`) for half-page movement in scrollable chat and diff views. (thanks to @isomoes)
- Chat: Improved pin-to-bottom behavior so scrolling upward consistently unpins the view and prevents jump-to-bottom interruptions while new output streams in. (thanks to @isomoes)
- Settings: Streamlined built-in theme presets and kept a focused `Dark Colorblind High Contrast` preset as the bundled option. (thanks to @isomoes)
- Docs: Refreshed the README intro and Quick Start section with install and common usage examples to make first-run setup faster. (thanks to @isomoes)

## [0.1.3]

- Release: Updated version metadata for the `0.1.3` release line. (@isomoes)

## [0.1.2]

- CLI: Renamed published npm package names to `ikanban-web` and `ikanban-ui`; update install commands to use the new names. (thanks to @isomoes)
- CLI: Added a one-line install script that checks Node.js requirements, detects your package manager, and installs `ikanban-web` automatically. (thanks to @isomoes)
- Docs: Updated CLI and setup examples to use the `ikanban` command and current repository links. (thanks to @isomoes)
- Release: Enabled npm trusted publishing (OIDC) to improve release security and reduce publish-token setup. (thanks to @isomoes)
- Release: Consolidated the publish workflow naming while keeping automated npm package and GitHub release artifact publishing. (thanks to @isomoes)

## [0.1.1]

- Release: Published the `0.1.1` release line. (@isomoes)

## [0.1.0]

- Initial release of iKanban with a web runtime for interacting with an OpenCode server.
- Added a Kanban-oriented interface with chat, settings, and terminal workflows.
- Added live OpenCode event streaming and client integration in the shared UI layer.
- Added web server support for OpenCode runtime integration, git operations, and PTY terminal sessions.
- Added a shared UI package with reusable components, theming, and typography foundations.
