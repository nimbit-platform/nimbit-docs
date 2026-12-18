# Docs update plan — December 2026 (towards 1.0.0)

Status: plan, nothing changed in `docs/` yet. Written 2026-12-17.
Goal: (A) bring the docs site in step with nimbit `development`, (B) capture every screenshot automatically
against a development tenant. Part 7 is the handover for the session that does the work.

## 1. Baseline

| | |
|---|---|
| Docs base | `origin/master` @ `98da2f0` (2026-12-10, last merge: checklists #10) |
| Last sync recorded | `docs-spec/docs-sync.json`: nimbit `3eac9e9a2` (2026-11-07) — stale, `base` still points at `claude/bold-keller-1g3i6v` |
| Checked against | nimbit `origin/development` @ `02b7424468` (2026-12-17), 3,394 non-merge commits since the sync |
| Release line | `release/1.0.0` at `v1.0.0-rc.6` (2026-12-17); no GA tag yet |
| `pnpm check:app` | passes for all `app.routes`; only `src/data/tours.json` is missing tours `read-your-data-chart`, `read-your-data-thing` |

The feature branches merged into docs `master` between 11-21 and 12-10 (gateways route move, sign-in security,
webhook destinations, checklists, NimBit AI rename, AAS, product links, Lake Connect) already cover much of the
November work. What follows is what is still wrong or missing.

## 2. Housekeeping first (½ day)

1. **Delete stale docs branches, don't merge them.** All were squash-merged; their bases are older than `master`, so a
   merge would delete ~1–2k lines of newer content:
   `docs/CU-1247yh23zw9-webhook-destination-control` (#11), `docs/CU-1247yh200c8-sign-in-security` (#12),
   `docs/CU-1247yh23d8f-checklists-service-plans` (#10), `claude/youthful-dijkstra-isxf2b` (#13),
   `docs/aas-defaults-and-vdi2770-classification` (#3). Also delete the old unmerged branches (decided 2026-12-17):
   `AI-documentation`, `Elena`, `feature/flo`, `feature/refactor-design`, `feature/review`, `development` (Bitbucket era),
   `feature/CU-1247yh20874_Align-Page-URLs-With-Sidebar-Sections`, `docs/CU-1247yh215p4-lake-connect`,
   `docs/calculated-measures-aggregates`, `docs/help-panel-primary`, `docs/audit-dataspace-and-gs1`,
   `docs/gs1-digital-link-and-data-matrix`, `docs/CU-1247yh1yn7b-aas-passport-dataspace`, `claude/bold-keller-1g3i6v`
   (check each is in `master` or abandoned before deleting; keep `master`).
2. `docs-sync.json`: set `base` to `master`, and `nimbit` to the commit the update is checked against.
3. `node scripts/sync-tours.mjs --repo ../nimbit` → adds the **Read your data** guide to `src/data/tours.json`.
4. `pnpm screenshots:list` → regenerates `SCREENSHOTS.md` (currently misses the 6 checklist shots).
5. `docs-spec/SITEMAP.md` lines ~199–207: `administration/*` source routes → `access/*`, `workspace/*`.
6. `docs-spec/MISSING.md`: gateways are no longer blocked (route move merged) — unblock the 4 ⏸ shots; "Embedd" typo is fixed in the app.

## 3. Pages to update (existing pages that are now wrong or incomplete)

P1 = wrong today, misleads users. P2 = incomplete. Evidence = nimbit commit/PR.

### Automate & Watch
| P | Page | What changed | Evidence |
|---|---|---|---|
| P1 | `automate/conditions.mdx` | Condition tabs are **Builder** / **Advanced** (not Simple) | `rule.json` `conditionTabBuilder` |
| P1 | `automate/threshold-alert.mdx`, `webhook-from-rule.mdx`, `get-started/quickstart.mdx` (rule steps), `troubleshooting/rule-not-firing.mdx` §1/3/5 | Rule designer rebuilt: status pill **Live / Off / Not live yet**, **Publish**, **Publish and make live**, **Turn on/off**, version menu, **Discard draft**; trigger panel "Run the actions" (When it starts and when it ends, After several readings in a row, Once then pause, When no data arrives) replaces Toggle/Direction/Sleep; undo/redo; Test dock. The rule **list** still says Active / Inactive | CU-1247yh1yhmr: 9fe6804bf7, bf3ced389b, b4f2cea63a |
| P1 | `automate/rules-actions-reports.mdx` | Each condition branch raises its own event type/title/severity; rule events carry firing evidence; remove Node-RED mention | d0f3e61cb5 (#3822), be29e1d945 |
| P2 | `automate/action-types.mdx` | **While it still holds, remind** on Email/Notification/Channel message; Notification only to readers of the thing; **Move to a destination…**; "Execute permission for destinations" wording; `REDIRECT_LIMIT` refusal code; drop "Coming next" note at release | 03c9a8f625, 9bc010fd64, 0c9c97f28b, 0b35928097 |
| P2 | `automate/checklists/review-submissions.mdx` | Correcting a submission reconciles follow-up work (kept / resolved "No action needed") | 2a12da8b2e, 1211ccef91 |
| P2 | `troubleshooting/email-not-arriving.mdx` | Per-tenant email cap (rule mails wait up to 2 h), failure reasons incl. expired Microsoft login, dead-letter after 5 attempts | 8be017653a, b2dc6216fd, 5e06e8589a |
| P2 | `watch/event-types.mdx`, `watch/events-incidents-notifications.mdx` | Titles worded in viewer's language and searchable; live reload; "Search budget reached"; bell links (no `/notifications` page) | 2640f2b7ae, 93ae363fe3, 714a68ee29 |
| P2 | `api/webhooks.mdx` | Add `REDIRECT_LIMIT`; checklist webhooks use the same URL checks | 0b35928097, 12d269bd17 |

### Devices, Model, Connect, Gateways
| P | Page | What changed | Evidence |
|---|---|---|---|
| P1 | `gateways/mqtt-gateway.mdx` (L47), `gateways/gateway-reference.mdx`, `connect/mqtt-topics.mdx` | Gateway client ids are a fixed set (`<t>:gateway:<g>` + `:out`, `:out2`, `:out3`, `:ctl`); other suffixes refused. Add presence topic, last will, 600 s session cap, MQTT over WSS (`/nats/mqtt`) | 37e98396c4, 01427ef26d, ec163f7bb0 |
| P1 | `gateways/fleet-health.mdx` | Gateway tabs now Health, Things, Scope, **Alarms**, Events, **Access & keys**, **Configuration**; **Buffer** card; header KPIs | a0c59be81b, f52bf9876a |
| P2 | `gateways/revoke-and-replace.mdx`, `gateway-reference.mdx` | "Rotate the signing key?" tenant-wide warning; rollout fields/states. Leave out the **Commands** switch (gateway commands are not documented in 1.0) | 8136e45d9e |
| P2 | `model/register-thing.mdx`, `connect/simulate.mdx`, `get-started/real-hardware.mdx` | Thing page tabs (Action history, Members, Connections, Events, Incidents); live **Messages** sheet as the place to check data arrives | 1825cdc98e, 9c9737e9f5 |
| P2 | `model/things-and-types.mdx`, `create-thing-type.mdx`, `drafts-and-versions.mdx` | **Kind** filter/badge (Device / Aggregate), Kind fixed at creation, capabilities as JSON; evolution now publishes a new version | `thing-type.json`, `overviewEvolutionOnNote` |
| P2 | `downloads.mdx` (Packs) | Short pointer to the new packs page | 804d78a3e5 |

### Periscope (edge gateway)
| P | Page | What changed | Evidence |
|---|---|---|---|
| P1 | `gateways/periscope/install.mdx`, `deploy/onboard.mdx`, `deploy/upgrade.mdx`, `deploy/run-in-a-container.mdx`, `deploy/run-as-a-service.mdx` | Signed releases: `install.sh` needs `--digest`, cosign verification, `periscope-updater` (Quadlet / binary in `/opt/periscope` / Compose with `PERISCOPE_IMAGE`), delivery via support download link. Rework install + onboard together | 010c17e3f3 (#3835), 5784b9169c, 0ce791b0de |
| P1 | `gateways/periscope/configuration.mdx`, `deploy/requirements.mdx` | New keys: `[agent.watchdog]`, `[nbq] url`, `[server] allow_insecure_listen`/`allow_plaintext_listen` (off-loopback needs token or auth+TLS), `server.token` min length, `allow_govarsel`, `allow_unsupported_commands`, `[suggest]`, `ca`, remote config layer; `tsflux_stream` `sync_interval`, `replay_rate`, `replay_order`, `buffer_max_age`; ~23 B per buffered value | `config.example.toml` diff, b594af17e2 |
| P2 | `gateways/periscope/commands.mdx` (CLI commands, not gateway commands) | Add `suggest`, `decommission`, `import modicon`, `import telegraf-modbus`, `version`, `healthcheck -update`, `enroll -revoke` | 010c17e3f3 |
| P2 | `gateways/periscope/opc-ua.mdx` | OPC UA alarms model and keys; `security_policy` defaults to `auto` | a3ea197ee2, 1aae175485 |
| P2 | `gateways/periscope/modbus.mdx`, `outputs.mdx`, `sparkplug-and-mqtt.mdx`, `troubleshooting.mdx` | Modbus rate/busy retries, STRING sizing; watchdog exit codes 75/76, refused token, UUID-shaped type names. **Not** the PLC writers (S7/Modbus/OPC UA writes), command catalog or `allow_unsupported_commands` — unsupported preview, left out of 1.0 | 4d0b65fb02 |

### Visualize, Knowledge, Share
| P | Page | What changed | Evidence |
|---|---|---|---|
| P1 | `visualize/dashboards.mdx` §Time | "Dashboard time is always on" is wrong: **Time range** switch; time travel **Play** + speed; "hierarchy node" wording | c123cdfa11, 3f0cffe94e |
| P1 | `visualize/share.mdx` | Menu is **More › Embed** (typo fixed) — remove the "spelled that way" note | `embedd` key |
| P2 | `visualize/home.mdx` | **Set as default › For everyone / Just for me**; new/copied dashboard opens; add `/` to `app.routes` | 3b3ce39591 |
| P2 | `visualize/widgets.mdx` | Setup journey: Hide for me / Remove from dashboard; picker Thing group; **Linked records** widget | 16313e83df, 4bb573f0d3 |
| P2 | `visualize/canvas/editor-reference.mdx`, `how-canvas-works.mdx`, `actions.mdx`, `draw-a-floor-plan.mdx` | Wall display (`/bare/canvas/:id`), server-side aggregate tiles, bad-quality blocks actions, image limits, managed-copy merge dialog, template four-eyes review; actions: step-up, allowed origins, rate limit, BLOCKED vs FAILED; P&ID: flow arrows, **Learned** tags, plant graph | eca8174bb8, cbd9118a01, 4d10f7429f, 52468947ca, a8d9191492 |
| P2 | `knowledge/ask.mdx`, `nimbit-ai-answers.mdx` (resolve TODO L92), `map-sites.mdx`, `outside-source.mdx`, `connector-types.mdx` | Dictation; AI proposals need confirmation; documents read (PDF/Office/text/CSV/HTML ≤ 50 MB); Documents tab flow; connectors create-only, credential validation, OData delta | e77afeac61, a6ed8512a8, 5e1acead72 |
| P2 | `troubleshooting/empty-dashboard.mdx` | Widgets keep own range when Time range is off; hidden data a member may not read | 3b96bcdc09 |

### Administer, Analyze, API, Changelog
| P | Page | What changed | Evidence |
|---|---|---|---|
| P1 | `administer/tenant-settings.mdx` | **Statistics → Usage** tab (messages, data, files, per-day CSV); opens for `Tenant:u` (Email/Connections hidden); store sizes on Data; checklist PDF sub-page; SMTP port check | d830ebd04c, e1f9c6981b, f249627c99 |
| P1 | `administer/api-key.mdx` | **MCP policy** dialog; Allowed addresses validated; scope list relabelled (`mcp_*`); "exchange disabled" note | ed869452a5, 5448c0edd4, de0cee8366 |
| P2 | `administer/roles.mdx`, `get-started/roles/*` | New resources: `GatewayRelease`, `GatewayConfig`, `ActionRequest`, `ThingLock`, `ChecklistTemplate`, `Checklist`; re-check every row and the new labels | 328900604e, bdc136eeae |
| P2 | `administer/audit-log.mdx` | Resource filter list, directory changes by tenant admins, readable labels, what is not recorded, retention TODO | cf68d06b2a, ed6d32c930, 80189cb8fd |
| P2 | `administer/invite.mdx`, `access.mdx` | Invite links without mail, dismiss declined, bulk delete; user detail `/access/users/:id` with **Reset second factor** | c486ff3b15, `ResetSecondFactor.tsx` |
| P2 | `administer/sign-in-security.mdx` | Re-check after "passkeys on by default / always link password and second factor" | 384ada8cdd |
| P2 | `analyze/operate/metering.mdx` + `analyze/*` `app.routes` | UI term is "Usage"; Lake Connect card is on the Data tab | d830ebd04c |
| P2 | `api/errors-and-limits.mdx`, `api/api-keys.mdx` | 429 `action_trigger_rate_limited` on `/rest/v2/actions/trigger`; one 50 MiB upload limit; key/role changes in audit log | 0bda5e08b9, a983b0b636, ed6d32c930 |
| P1 | `changelog/index.mdx` → new `changelog/v1-0-0.mdx` | **Decided:** 1.0 is a complete rewrite; the changelog starts with 1.0. One `v1-0-0.mdx` with a short bullet list of the main features (rule designer, Actions/Destinations, Schedules, Checklists, Errors, Alarms, gateways and rollouts, packs, NimBit AI and MCP, Lake Connect, sign-in security, product links/AAS). No per-rc pages, no full fix list. Index: drop the "0.minor.patch" line, say tracking starts with 1.0 | CHANGELOG.md rc.3–rc.6 |

## 4. New pages

| P | New page | Title | App route(s) | Scope | Evidence |
|---|---|---|---|---|---|
| P1 | `automate/rule-versions-and-testing.mdx` | Version, compare and test a rule | `/automation/rule-designer/:id` | Draft vs live, make live, compare versions, Replay, live check, undo/redo | CU-1247yh1yhmr |
| P1 | `automate/actions.mdx` | Actions and destinations | `/automation/actions`, `/automation/actions/destinations` | Tenant-wide action list (Lives in, Used by, Last result incl. Blocked/Held); destinations: base URL, login type, headers, users | 4116d73125, 0c9c97f28b |
| P1 | `automate/schedules.mdx` | Schedules and run log | `/automation/schedules`, `/:id`, `/runs`, `/data-deletion` | Jobs / Run log / Data deletion tabs, 14 job types, cron/interval/once, run now, limits | 17f938763f (`delete-data.mdx` already links here) |
| P1 | `watch/errors.mdx` | Pipeline errors | `/monitor/errors` | Stages, error codes with "How to fix", ranges up to 90 d, per-rule errors | 4bb746eec6, cc3af2fb6b |
| P1 | `knowledge/connect-ai-assistants.mdx` | Connect Claude and other AI assistants (MCP) | `/access/api-keys` (MCP policy) | `<origin>/mcp`, OAuth, toolsets, skills, admin policy. Adapt nimbit `docs/mcp/connect-claude.md` | ed869452a5, c2026a918f |
| P2 | `watch/opc-ua-alarms.mdx` | OPC UA alarms | `/monitor/alarms` (+ gateway Alarms tab) | Per-episode list, side sheet, read-only (acknowledge on the PLC) | a0c59be81b |
| P2 | `gateways/rollouts.mdx` (incl. releases) | Roll out a Periscope release in waves | `/devices/gateway-rollouts`, `/:id`, `/releases` | Waves, soak, tolerance, per-box states, abort; signed releases list (Available/Yanked); who may (`GatewayRelease`, Admin). See the OTA note below | #3192 (OTA batch 2, merged 12-02), #3184, ec0b035f15 |
| P2 | `gateways/remote-configuration.mdx` | Review and approve a gateway's configuration | `/devices/gateways/:id` (Configuration tab) | Versions, diff, approve, rollback on failed reload. The tab shows only for **Periscope** gateways and members with gateway-config read (`GATEWAY_CONFIG_READ`; Admin by default) | f52bf9876a, `GatewayDetailPage.tsx` L245 |
| P2 | `gateways/periscope/deploy/updates-and-signed-releases.mdx` | Update Periscope safely | — | Updater, health gate, rollback, manual update, digest | 5784b9169c, `apps/periscope/docs/guides/updater.md` |
| P2 | `gateways/periscope/deploy/decommission.mdx` | Retire or hand over a box | — | `decommission`, `enroll -revoke` | `guides/decommissioning.md` |
| P2 | `gateways/periscope/keeping-it-alive.mdx` | Watchdog | — | Three layers, exit 75/76, boot-loop backoff | `guides/watchdog.md` |
| P2 | `model/packs.mdx` | Install and update packs | `/devices/packs` | Install, install missing items, reset, uninstall, states | 804d78a3e5, 4d10f7429f |
| P2 | `connect/vnc-servers.mdx` | Register a VNC server | `/devices/vnc`, `/devices/vnc/:id` | Secret generate/keep, match edge proxy `config.yml`, private addresses only | 721e604c17 |
| P2 | `knowledge/confirm-ai-changes.mdx` (or section in `ask.mdx`) | Let NimBit AI change things | `/chat`, `/monitor/canvas/:id` | Needs your confirmation card, confirm/decline, canvas preview approve/discard | a6ed8512a8 |
| P2 | `administer/account-security.mdx` | Your password, passkeys and second factor | `/user-settings` | Own sign-in settings, recovery codes | 0129826676, 384ada8cdd |
| P3 | `visualize/canvas/wall-display.mdx` (or section in `embed-a-canvas.mdx`) | Wall display | `/bare/canvas/:id` | Kiosk, signed-out state | eca8174bb8 |
| P3 | `administer/feedback.mdx` (or section) | Read member feedback | `/workspace/feedback` | List, retention | f06622a4f9 |
| P3 | `gateways/periscope/suggest-names.mdx`, `web-ui.mdx` | Suggest names; Periscope web UI tour | Periscope `:8400/ui/*` | Opt-in Suggest step; screen tour from `apps/periscope/docs/guides/screens/*.md` | dc69a00df8 |
| P3 | `get-started/mobile-app.mdx` | IoT Breeze mobile — coming soon | — | **Decided:** not released in 1.0. One short "Coming soon" page (what it will do: scan a nameplate, Nearby things, checklists in the field); no install steps, no screenshots, not linked from task pages | 186e61c4f3, c60e4709f3; PR #4318 still open |

**Left out of 1.0 (decided):** gateway commands — command catalog, **Automation › Actions › Requests**
(`/automation/actions/requests`), approvals, PLC writes, the gateway **Commands** switch. They run only with
Periscope's `allow_unsupported_commands` (unsupported preview). `/access/api-scopes` is platform-admin only
(`side-menu.ts`: `API_SCOPES = NimbitAdmin`), so no customer page.

**OTA note (checked 2026-12-17).** All OTA work is merged; there is no open OTA PR (last: #3192 OTA batch 2,
#3184, #4021/#4022 Podman ≥ 5.2 for Quadlet). The platform side is complete: rollout and release pages, hourly
import of signed releases, desired-state manifest signing, `gateway-desired-state` REST controller, the `GatewayRelease`
permission. The box side cannot apply a rollout yet: `periscope-updater` reads the manifest from a file only
(`apply -manifest FILE`; polling OCB is "U2", not built), `apps/periscope/release/anchor.json` does not exist (root
ceremony not run, so every manifest is refused), and the installer does not install the updater. Document the
rollout screens as they are, with a note that boxes apply a rollout once the updater is installed (coming with a
later Periscope release), and document the **manual signed update** as the way to update in 1.0. Re-check
`anchor.json` and `apps/periscope/docs/guides/updater.md` before publishing; drop the note when both are done.

Each new page: `app.routes` front matter, `_category_.json` position, German page with `translated_from`, `<Screenshot>` elements (Part 6).

## 5. Pages to delete

| Page | Why | Then |
|---|---|---|
| `automate/node-red.mdx` | **Automation › Node Red** link and the legacy plane were removed (e5e16f1bcd, #2394) | Remove links in `automate/index.mdx`, `rules-actions-reports.mdx`; add a redirect (plugin-client-redirects) to `automate/index`; delete German page |
| `changelog/v0-9-0.mdx` … `v0-12-5.mdx` (8 pages), `changelog/unreleased.mdx` | Decided: changelog starts with 1.0 (rewrite). Delete the 0.x pages (confirmed 2026-12-17) | Redirect the old URLs to `changelog/`; delete German pages |

Merges (optional): Packs section of `downloads.mdx` → `model/packs.mdx` with a pointer; `periscope/install.mdx` and `deploy/onboard.mdx` overlap — rework together.

## 6. Screenshot standard

All full-size screenshots use one size so the site looks consistent:

| Setting | Value |
|---|---|
| Viewport (CSS px) | **1920 × 1200** (a 15.4" Full HD laptop at 16:10) |
| Device scale factor | **2** → PNG files are **3840 × 2400**, so text stays sharp on high-density screens and when a reader clicks the picture to enlarge it |
| Themes | light **and** dark (site switches with its theme) |
| Languages | `en` first, then `de` (`--lang de`); German page falls back to English until captured |
| Capture area | the viewport only (no full-page scroll); sidebar expanded; no browser chrome |
| Parts of a screen | a shot about one dialog, panel or widget uses `clips` (element capture) at the same viewport and scale, so it shows only that part |
| Clean screen | no guided tour, toast, hover tooltip or open menu unless the shot's `state` asks for it; `capture.mjs` closes tours and hides toasts |
| Hidden | Next.js dev overlays, carets, animations (already in `capture.mjs` `HIDE_CSS`) |
| File | `static/img/screens/<page>/<id>.<lang>.<theme>.png`, listed in `src/data/screenshots.json` |
| Data | the docs tenant `https://docs-demo.demo.nimbit.ai` (display name *Lindenfeld*), created for the screenshots and seeded with the `kieswerk` demo-seed catalog (`libs/tools/demo-seed` in nimbit). Every person in it is made up: sign in as its admin *Anna Becker* (anna.becker@example.com; the password is passed on by hand, never written down). Never shoot a tenant with real users: names, addresses and ids of real people must not appear in a published picture. The tutorial records (*Room sensor*, *Meeting room 1*, *Room too warm*) are added to it by hand. |
| Periscope web UI | separate base URL (`http://<box>:8400/ui/…`), same 1920 × 1200 |

This is what `scripts/screenshots/capture.mjs` and `<Screenshot>` already implement; keep it.

**Scope of the screenshot pass:** 94 existing `<Screenshot>` elements (88 + 6 checklists; 4 previously blocked gateway
shots are now unblocked) plus the new ones proposed below. Before capturing, update the `state` text of these
existing shots, which describe the old UI: `automate/threshold-alert/01-rule-canvas`, `get-started/quickstart/04-rule`,
`automate/webhook-from-rule/01-webhook-request`, `gateways/fleet-health/01-traffic`, `knowledge/ask/01-answer` (mic button),
`visualize/share/01-embeddable-url` (Embed), `visualize/home/01-show-on-home` (Set as default), `visualize/widgets/39-setup-journey`.

New shots to add (id — route — state):

- `automate/actions/01-actions-list` — `/automation/actions` — rows with Lives in and Last result
- `automate/actions/02-destination` — `/automation/actions/destinations` — Edit destination sheet
- `automate/schedules/01-jobs` — `/automation/schedules` — jobs list with KPI strip
- `automate/schedules/02-run-log` — `/automation/schedules/runs`
- `automate/schedules/03-data-deletion` — `/automation/schedules/data-deletion`
- (no shots for gateway command requests or the Commands switch — left out of 1.0)
- `automate/rule-versions-and-testing/01-versions` — `/automation/rule-designer/:id` — version menu, Compare with…
- `automate/rule-versions-and-testing/02-test-dock` — same — Replay result
- `watch/errors/01-errors` — `/monitor/errors` — 24 h, one row open with How to fix
- `watch/opc-ua-alarms/01-alarm-sheet` — `/monitor/alarms` — alarm sheet open
- `gateways/fleet-health/02-buffer`, `03-alarms` — `/devices/gateways/:id`
- `gateways/remote-configuration/01-configuration` — Configuration tab, pending box version with diff
- `gateways/rollouts/01-new-rollout`, `02-rollout-detail`, `03-releases` — `/devices/gateway-rollouts…`
- `model/packs/01-packs` — `/devices/packs` — one Current, one Update available
- `connect/vnc-servers/01-vnc-form` — `/devices/vnc/new`
- `model/register-thing/01-messages-sheet`, `02-action-history` — `/devices/things/:id`
- `administer/access/01-users`, `02-user-detail` — `/access/users`, `/access/users/:id`
- `administer/invite/01-dialog` — `/access/users`
- `administer/roles/01-matrix` — `/access/roles`
- `administer/api-key/01-create`, `02-mcp-policy` — `/access/api-keys`
- `administer/sign-in-security/01-tab` — `/access/users/sign-in-security`
- `administer/audit-log/01-list` — `/workspace/audit-log`
- `administer/tenant-settings/01-general`, `02-usage` — `/workspace/settings`
- `analyze/index/01-lake-connect` — `/workspace/settings` Data tab
- `administer/files/01-browser` — `/workspace/files`
- `share/product-links/01-tab`, `02-print-label` — `/devices/things/:id`
- `share/asset-administration-shell/01-defaults`, `02-classify`; `share/dataspace-offers/01-offers`
- `knowledge/knowledge-graph/01-graph`, `knowledge/types-and-traits/01-types`, `knowledge/nimbit-ai-answers/01-trace`, `knowledge/confirm-ai-changes/01-proposal`
- `visualize/dashboards/01-time-bar`, `visualize/canvas/index/01-canvas-list`, `visualize/canvas/how-canvas-works/01-viewer`, `visualize/widgets/43-checklist`, `44-linked-records`

Reference pages (`connect/*` protocol pages, Periscope config reference, `api/*`) stay without screenshots.

## 7. Handover: how the next session does the work

**Repos and branches.** `nimbit-platform/nimbit-docs` from `master`; `nimbit-platform/nimbit` `origin/development`
(fetch history back to `3eac9e9a2`). Work on a new docs branch; open draft PRs. Never push to `master` (production deploy).

**Phase A — docs content** (one PR per section is easiest to review: Automate & Watch, Devices & Gateways,
Periscope, Visualize & Knowledge, Administer & Changelog):
1. Housekeeping (Part 2).
2. For each row in Parts 3–5: read the nimbit code at `origin/development` (locales `apps/iot-breeze/public/locales/{en,de}`,
   the commit named), then fix the English page per `docs-spec/WRITING.md`; quote labels exactly.
3. New pages with `app.routes` and `<Screenshot>` placeholders (ids from Part 6).
4. German pages per `docs-spec/WRITING-de.md`, `translated_from` set; `node scripts/i18n/status.mjs` shows nothing outdated.
5. `pnpm check:app --repo ../nimbit --ref origin/development` and `pnpm build` pass. Update `docs-sync.json`.
6. Follow the decisions in Part 8; anything the code doesn't settle: leave out and list in the PR.

**Phase B — screenshots** (after Phase A content is merged or on top of it):
1. Credentials are given in the session chat. Pass them **only as environment variables**; never write them to a file, commit, PR or log:
   `IOTBREEZE_URL=<tenant host> IOTBREEZE_EMAIL=… IOTBREEZE_PASSWORD=… pnpm screenshots`
2. The account must sign in **without a second factor** (the script fills email → Continue → password → Sign in on `/auth/login`).
   If the tenant enforces a second factor, ask for an exempt demo account.
3. Seed the demo data the pages name (MISSING.md, "Notes for that pass"), via the app or the API — dev tenant only.
4. Fill `scripts/screenshots/shots.json`: `params` (record ids) and `steps` (clicks to open dialogs/tabs) per shot; check with
   `node scripts/screenshots/capture.mjs --list`.
5. Capture `--lang en`, review every image (no personal data, no dev banners, correct state), then `--lang de`.
6. Commit PNGs + `src/data/screenshots.json`; `pnpm screenshots:list`; `pnpm build`.

## 8. Decisions (answered 2026-12-17)

| Question | Decision |
|---|---|
| Gateway rollouts / OTA | Document. All OTA work is merged; box side not yet able to apply (see OTA note in Part 4) |
| Gateway commands, requests, PLC writes | Leave out of 1.0 |
| Mobile app | Not released in 1.0; one "Coming soon" page |
| Changelog | 1.0 was a rewrite; changelog starts at 1.0 with a short bullet list of main features |
| Gateway Configuration tab | Shown for Periscope gateways to members with gateway-config read (Admin) — document |
| `/access/api-scopes` | Platform-admin only — no customer docs |
| Rule list labels | List shows **Active / Inactive** (`common:active`); designer header shows **Live / Off / Not live yet** |
| Old docs branches | Delete all (Part 2) |

| 0.x changelog pages | Delete; the changelog starts with 1.0 |
