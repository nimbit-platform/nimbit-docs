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
   `docs/aas-defaults-and-vdi2770-classification` (#3). Older: `AI-documentation`, `Elena`, `feature/*` — owner to decide.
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
| P1 | `automate/threshold-alert.mdx`, `webhook-from-rule.mdx`, `get-started/quickstart.mdx` (rule steps), `troubleshooting/rule-not-firing.mdx` §1/3/5 | Rule designer rebuilt: status pill **Live / Off / Not live yet**, **Publish**, **Publish and make live**, **Turn on/off**, version menu, **Discard draft**; trigger panel "Run the actions" (When it starts and when it ends, After several readings in a row, Once then pause, When no data arrives) replaces Toggle/Direction/Sleep; undo/redo; Test dock | CU-1247yh1yhmr: 9fe6804bf7, bf3ced389b, b4f2cea63a |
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
| P2 | `gateways/revoke-and-replace.mdx`, `gateway-reference.mdx` | **Commands** kill switch; "Rotate the signing key?" tenant-wide warning; rollout fields/states | 8136e45d9e |
| P2 | `model/register-thing.mdx`, `connect/simulate.mdx`, `get-started/real-hardware.mdx` | Thing page tabs (Action history, Members, Connections, Events, Incidents); live **Messages** sheet as the place to check data arrives | 1825cdc98e, 9c9737e9f5 |
| P2 | `model/things-and-types.mdx`, `create-thing-type.mdx`, `drafts-and-versions.mdx` | **Kind** filter/badge (Device / Aggregate), Kind fixed at creation, capabilities as JSON; evolution now publishes a new version | `thing-type.json`, `overviewEvolutionOnNote` |
| P2 | `downloads.mdx` (Packs) | Short pointer to the new packs page | 804d78a3e5 |

### Periscope (edge gateway)
| P | Page | What changed | Evidence |
|---|---|---|---|
| P1 | `gateways/periscope/install.mdx`, `deploy/onboard.mdx`, `deploy/upgrade.mdx`, `deploy/run-in-a-container.mdx`, `deploy/run-as-a-service.mdx` | Signed releases: `install.sh` needs `--digest`, cosign verification, `periscope-updater` (Quadlet / binary in `/opt/periscope` / Compose with `PERISCOPE_IMAGE`), delivery via support download link. Rework install + onboard together | 010c17e3f3 (#3835), 5784b9169c, 0ce791b0de |
| P1 | `gateways/periscope/configuration.mdx`, `deploy/requirements.mdx` | New keys: `[agent.watchdog]`, `[nbq] url`, `[server] allow_insecure_listen`/`allow_plaintext_listen` (off-loopback needs token or auth+TLS), `server.token` min length, `allow_govarsel`, `allow_unsupported_commands`, `[suggest]`, `ca`, remote config layer; `tsflux_stream` `sync_interval`, `replay_rate`, `replay_order`, `buffer_max_age`; ~23 B per buffered value | `config.example.toml` diff, b594af17e2 |
| P2 | `gateways/periscope/commands.mdx` | Add `suggest`, `decommission`, `import modicon`, `import telegraf-modbus`, `version`, `healthcheck -update`, `enroll -revoke` | 010c17e3f3 |
| P2 | `gateways/periscope/opc-ua.mdx` | OPC UA alarms model and keys; `security_policy` defaults to `auto` | a3ea197ee2, 1aae175485 |
| P2 | `gateways/periscope/modbus.mdx`, `s7.mdx`, `outputs.mdx`, `sparkplug-and-mqtt.mdx`, `troubleshooting.mdx` | Modbus rate/busy retries, STRING sizing; S7 writer; control channel `:ctl`; watchdog exit codes 75/76, refused token, UUID-shaped type names | 4d0b65fb02, 4c09b7ca1e, 7f956b9510 |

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
| P1 | `changelog/unreleased.mdx`, `changelog/index.mdx` | Add rule designer, Actions/Destinations, Schedules, Errors, Alarms, packs, rollouts, Usage, MCP, reset 2nd factor, `/auth/login` removal; fix "0.minor.patch" line. At GA: rename to `v1-0-0.mdx` (one page for 1.0.0, not per rc) | CHANGELOG.md rc.3–rc.6 |

## 4. New pages

| P | New page | Title | App route(s) | Scope | Evidence |
|---|---|---|---|---|---|
| P1 | `automate/rule-versions-and-testing.mdx` | Version, compare and test a rule | `/automation/rule-designer/:id` | Draft vs live, make live, compare versions, Replay, live check, undo/redo | CU-1247yh1yhmr |
| P1 | `automate/actions.mdx` | Actions and destinations | `/automation/actions`, `/automation/actions/destinations` | Tenant-wide action list (Lives in, Used by, Last result incl. Blocked/Held); destinations: base URL, login type, headers, users | 4116d73125, 0c9c97f28b |
| P1 | `automate/schedules.mdx` | Schedules and run log | `/automation/schedules`, `/:id`, `/runs`, `/data-deletion` | Jobs / Run log / Data deletion tabs, 14 job types, cron/interval/once, run now, limits | 17f938763f (`delete-data.mdx` already links here) |
| P1 | `watch/errors.mdx` | Pipeline errors | `/monitor/errors` | Stages, error codes with "How to fix", ranges up to 90 d, per-rule errors | 4bb746eec6, cc3af2fb6b |
| P1 | `knowledge/connect-ai-assistants.mdx` | Connect Claude and other AI assistants (MCP) | `/access/api-keys` (MCP policy) | `<origin>/mcp`, OAuth, toolsets, skills, admin policy. Adapt nimbit `docs/mcp/connect-claude.md` | ed869452a5, c2026a918f |
| P2 | `watch/opc-ua-alarms.mdx` | OPC UA alarms | `/monitor/alarms` (+ gateway Alarms tab) | Per-episode list, side sheet, read-only (acknowledge on the PLC) | a0c59be81b |
| P2 | `automate/gateway-command-requests.mdx` | Gateway command requests and approvals | `/automation/actions/requests` | Awaiting approval → Confirmed/Offline, second-person approve, readback | 8136e45d9e — **confirm public** (preview flag) |
| P2 | `gateways/rollouts.mdx` (incl. releases) | Roll out a Periscope release in waves | `/devices/gateway-rollouts`, `/:id`, `/releases` | Waves, soak, tolerance, per-box states, abort; signed releases list (Available/Yanked) | ec0b035f15, e30ad4291e — **confirm customer-visible** |
| P2 | `gateways/remote-configuration.mdx` | Review and approve a gateway's configuration | `/devices/gateways/:id` (Configuration tab) | Versions, diff, approve, rollback on failed reload | f52bf9876a |
| P2 | `gateways/periscope/deploy/updates-and-signed-releases.mdx` | Update Periscope safely | — | Updater, health gate, rollback, manual update, digest | 5784b9169c, `apps/periscope/docs/guides/updater.md` |
| P2 | `gateways/periscope/deploy/decommission.mdx` | Retire or hand over a box | — | `decommission`, `enroll -revoke` | `guides/decommissioning.md` |
| P2 | `gateways/periscope/keeping-it-alive.mdx` | Watchdog | — | Three layers, exit 75/76, boot-loop backoff | `guides/watchdog.md` |
| P2 | `model/packs.mdx` | Install and update packs | `/devices/packs` | Install, install missing items, reset, uninstall, states | 804d78a3e5, 4d10f7429f |
| P2 | `connect/vnc-servers.mdx` | Register a VNC server | `/devices/vnc`, `/devices/vnc/:id` | Secret generate/keep, match edge proxy `config.yml`, private addresses only | 721e604c17 |
| P2 | `knowledge/confirm-ai-changes.mdx` (or section in `ask.mdx`) | Let NimBit AI change things | `/chat`, `/monitor/canvas/:id` | Needs your confirmation card, confirm/decline, canvas preview approve/discard | a6ed8512a8 |
| P2 | `administer/account-security.mdx` | Your password, passkeys and second factor | `/user-settings` | Own sign-in settings, recovery codes | 0129826676, 384ada8cdd |
| P3 | `visualize/canvas/wall-display.mdx` (or section in `embed-a-canvas.mdx`) | Wall display | `/bare/canvas/:id` | Kiosk, signed-out state | eca8174bb8 |
| P3 | `administer/feedback.mdx` (or section) | Read member feedback | `/workspace/feedback` | List, retention | f06622a4f9 |
| P3 | `gateways/periscope/gateway-commands.mdx`, `suggest-names.mdx`, `web-ui.mdx` | Command catalog; Suggest names; Periscope web UI tour | Periscope `:8400/ui/*` | **Confirm public** — commands are "unsupported preview" | 7f956b9510, dc69a00df8 |
| ? | Mobile app (`get-started/mobile-app.mdx`) | IoT Breeze mobile | app | Scan nameplate, Nearby, checklists in the field | 186e61c4f3, c60e4709f3 — **decide if in scope for 1.0** |

Each new page: `app.routes` front matter, `_category_.json` position, German page with `translated_from`, `<Screenshot>` elements (Part 5).

## 5. Pages to delete

| Page | Why | Then |
|---|---|---|
| `automate/node-red.mdx` | **Automation › Node Red** link and the legacy plane were removed (e5e16f1bcd, #2394) | Remove links in `automate/index.mdx`, `rules-actions-reports.mdx`; add a redirect (plugin-client-redirects) to `automate/index`; delete German page |

Merges (optional): Packs section of `downloads.mdx` → `model/packs.mdx` with a pointer; `periscope/install.mdx` and `deploy/onboard.mdx` overlap — rework together.

## 6. Screenshot standard

All full-size screenshots use one size so the site looks consistent:

| Setting | Value |
|---|---|
| Viewport (CSS px) | **1440 × 900** |
| Device scale factor | **2** → PNG files are **2880 × 1800** |
| Themes | light **and** dark (site switches with its theme) |
| Languages | `en` first, then `de` (`--lang de`); German page falls back to English until captured |
| Capture area | the viewport only (no full-page scroll); sidebar expanded; no browser chrome |
| Parts of a screen | dialogs/widgets use `clips` (element capture) at the same scale 2, never a different viewport |
| Hidden | Next.js dev overlays, carets, animations (already in `capture.mjs` `HIDE_CSS`) |
| File | `static/img/screens/<page>/<id>.<lang>.<theme>.png`, listed in `src/data/screenshots.json` |
| Data | demo tenant with realistic, non-customer data; same record names the pages use (thing type *Room sensor*, thing *Meeting room 1*, rule *Room too warm*, …) |
| Periscope web UI | separate base URL (`http://<box>:8400/ui/…`), same 1440 × 900 @2 |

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
- `automate/rule-versions-and-testing/01-versions` — `/automation/rule-designer/:id` — version menu, Compare with…
- `automate/rule-versions-and-testing/02-test-dock` — same — Replay result
- `watch/errors/01-errors` — `/monitor/errors` — 24 h, one row open with How to fix
- `watch/opc-ua-alarms/01-alarm-sheet` — `/monitor/alarms` — alarm sheet open
- `gateways/fleet-health/02-buffer`, `03-alarms`, `04-commands-switch` — `/devices/gateways/:id`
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
6. Items marked **confirm** in Part 4 and the open questions below: leave out and list in the PR until answered.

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

## 8. Open questions (product owner)

1. Gateway rollouts / releases and Periscope OTA: customer-visible in 1.0? (UI exists; updater guide says manifest still comes from a file.)
2. Gateway commands, command requests and PLC writes are "unsupported preview" — document publicly?
3. Mobile app: in scope for the 1.0 docs?
4. Gateway Configuration tab: which condition shows it (`showConfig`)?
5. `/access/api-scopes`: user-facing?
6. Does the rule list show Active/Inactive or Live/Off?
7. Changelog: one 1.0.0 page at GA (recommended) or per-rc pages?
8. Older branches `AI-documentation`, `Elena`, `feature/*`: delete?
