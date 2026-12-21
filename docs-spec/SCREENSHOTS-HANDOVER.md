# Screenshots: handover (2026-12-21)

Where the documentation screenshots stand and how to continue. The standard itself (size, themes, what a
picture may show) is Part 6 of `UPDATE-PLAN-2026-12.md`. The live list of what is captured and what is not is
`SCREENSHOTS.md` (regenerate it with `pnpm screenshots:list`).

## Where things stand

- Branch `claude/quirky-wozniak-8yzpvr`, draft PR nimbit-platform/nimbit-docs#22. Everything is committed and
  pushed. `pnpm typecheck` and `pnpm build` (en and de) pass.
- 137 screenshots on 72 pages. 126 are captured, light and dark: all in English and German except the two
  Periscope web UI shots, which are English only (the box UI has no German; German pages fall back to the English
  picture). 11 still show a placeholder (list below).
- The Cloudflare check "Workers Builds: nimbit-docs" fails on every push. This is not caused by the PR and is
  already commented there. The Bitbucket pipelines are what deploy the site.

## The docs tenant

- Tenant `docs_demo` at https://docs-demo.demo.nimbit.ai, seeded with nimbit's `demo-seed` catalog `kieswerk`.
  Every person in it is made up.
- Capture user: `anna.becker@example.com` (tenant admin). The password is in no file. Ask for it and pass it only
  as an environment variable.
- Changes made to the tenant for the pictures, beyond the seed:
  - Meeting room 1 (thing `01a2887a-c34f-7108-84ea-06134d19cdf8`) has a dashboard `01a288a3-0026-7104-8389-1a789d1455bf`.
    The quickstart and explorer shots use both.
  - Two AI models without a key, `claude-default` (Anthropic) and `openai-mini` (OpenAI), for
    `knowledge/ai-model/01-models`. Leave them, or the shot cannot be retaken.
  - The tenant's secondary device signing key was rotated after the credentials shot showed a credential signed with it.
  - Periscope gateway **Hall 3 line controller** (`01a29816-c9e6-73a4-958b-4ccede168f43`) with 4 things
    (PrimaryCrusher, Conveyor2, VibratingScreen, Server) and the thing types Crusher, BeltConveyor and
    VibratingScreen. `shots.json` and `steps/watch/opc-ua-alarms/01-alarm-sheet.js` use its id. It was fed from
    a throwaway session container, so it shows **Offline** now; retaking its shots needs the box again (below).
  - Its configuration versions v1–v6: v5 is a **Box** version awaiting approval and v6 the desired one. Leave
    v5 unapproved, or `remote-configuration/01-configuration` cannot be retaken.
  - The event types "OPC UA alarm" and "OPC UA alarm acknowledged", created by Periscope.
  - A first gateway attempt (with the opc-plc simulator) was deleted with its things and types, but its alarm
    episodes stay open in NBQ (Green/Silver… on a deleted Server thing) until they age out. The alarm shots filter
    on the new gateway (`alarmGateway=<id>`), so they don't show.
  - The gateways created for the onboarding-code shot are deleted, so the codes in the pictures are dead.

## How to capture

```bash
cd nimbit-docs
export IOTBREEZE_URL=https://docs-demo.demo.nimbit.ai
export IOTBREEZE_EMAIL=anna.becker@example.com
export IOTBREEZE_PASSWORD='…'
export SCREENSHOT_FORBIDDEN_TEXT='…'   # comma-separated real names and domains; ask for the list
node scripts/screenshots/capture.mjs --only gateways/fleet-health/ [--lang de] [--theme light|dark]
```

- `--only` takes comma-separated prefixes of `<page>/<id>`. Without `--lang` it captures English. `--theme` runs one
  pass only (useful when a run stopped in the dark pass).
- Pictures go to `static/img/screens/<page>/<id>.<lang>.<theme>.png`. The dark pass adds the key to
  `src/data/screenshots.json`, the list of pictures the site shows. A key belongs there only when both its light
  and dark files exist.
- Route parameters (`params`), crops (`clips`) and simple steps (`steps`) are in `scripts/screenshots/shots.json`.
  Longer steps are scripts in `scripts/screenshots/steps/<page>/<id>.js`, which get `p` (the page) and `lang`.
- Run one capture at a time. The theme is a server-side user setting, so two runs at once overwrite each other's theme.
- A long batch can take more than 30 minutes, so give it a long enough timeout.
- Look at every picture before committing it: no tour, toast, open menu or loading placeholder unless the state asks for it.
- Run `pnpm screenshots:list` and commit `docs-spec/SCREENSHOTS.md` with the pictures.

## The Periscope box behind the gateway shots

The gateway shots need the box running and sending. It was set up in a session container like this:

- **PLC:** an OPC UA simulator with Python `asyncua` (`server.py`, not committed) on `opc.tcp://127.0.0.1:50000`,
  namespace `urn:docs:hall3`: `Objects/Hall3/{PrimaryCrusher, Conveyor2, VibratingScreen}` as *objects* (not
  folders) with `EventNotifier` and `HasNotifier` from Server, so alarms land on the machine and not on the Server
  thing. Variables with engineering units that move every 2 s. Three OffNormal alarms: "Bearing temperature high"
  (700), "Belt slip" (500), "Vibration high" (400, cleared after a minute). It must implement `ConditionRefresh`.
  The public `opc-plc` image is unusable for docs: random names (`Anomaly_869fbb`), "Invalid argument" events, a
  new certificate per start, and an address space too large to discover.
- **Periscope:** built from `apps/periscope`, `periscope enroll -code …`, then `periscope serve` with
  `[ocb] gateway=true, mode="confirm", mount="weserbogen/hall-3", levels=["site","area"]`, `[server] listen
  127.0.0.1:8400` with `[server.auth]` against `id.nimbit.ai` (cell `demo`), one `[[inputs.opcua]]` (`alias =
  "line3-plc"`, `include = ["Hall3/**"]`, `events = true`, `alarms = true`) and `[[outputs.tsflux]]`. In a
  cloud container `[ocb] ca` must be the egress proxy's CA bundle. Confirm and apply the proposals in the box UI.
- **Order matters for alarms:** alarms that arrive before apply has mapped their thing are dropped
  (`alarms_unmapped`). Start the alarms after the first apply, or delete `state/opcua-<alias>-alarms.json` and
  restart.
- `tsflux_stream` (gRPC) did not reach the demo cell (443 lands in Next.js, 8301 is closed); the `tsflux` HTTP
  output does. The web UI state text says so.
- **Box UI shots:** `PERISCOPE_UI_URL=http://127.0.0.1:8400 node scripts/screenshots/capture.mjs --only
  gateways/periscope/web-ui/ --lang en`. The capture signs in with the same user (`[server.auth]`). Routes that
  start with `/ui` go to the box; they are skipped in German and when `PERISCOPE_UI_URL` is unset.
- **Remote configuration:** a version is polled every 5 minutes and kept on trial for 2. Restarting the agent
  during the trial rolls it back, and a rolled-back body is never tried again (publish a different body). The
  remote layer wins over the local file, so a box edit only drifts a key the applied version does not set: v4 sets
  only `publishing_interval`, the local file then set `sampling_interval = "500ms"`, the box proposed v5, and v6
  (sampling 1s) made "Against the desired version" show one *Changed* row. The step selects v5 and that comparison.

## Pitfalls we hit

- **German labels.** A step or crop selector that matches English text fails in German. Look the label up in
  nimbit's `apps/iot-breeze/public/locales/{en,de}/*.json` and use the step helper
  `L(en, de)`, or a selector list for crops (see `clips` for widgets 08 and 22).
- **Slow widgets.** Some widgets were captured while still loading in dark mode. They now get
  `{ "wait": 6000 }` in `steps`.
- **Dialogs remember values.** The simulate dialog keeps the last run length, so its steps click "15 min" explicitly.
- **Live data.** Charts need recent telemetry. Either start the demo-seed live generator from the nimbit repo:

  ```bash
  SEED_USER_EMAIL=anna.becker@example.com SEED_USER_PASSWORD="$IOTBREEZE_PASSWORD" npx tsx libs/tools/demo-seed/src/cli.ts live --catalog kieswerk --url https://docs-demo.demo.nimbit.ai --directory-url https://id.nimbit.ai --interval 30
  ```

  or simulate Meeting room 1 from its thing page (… › Simulate device…, Random 15–35, 4 h) and stop it afterwards.
- **Unawaited promises in steps** (e.g. a bare `p.reload()`) crash the whole batch. Always `await` or `.catch()`.

## What is left: 11 placeholders

| Shot | Blocked by |
|---|---|
| `gateways/mqtt-gateway/01-mqtt-credential` | The demo cell's OCB hands out MQTT host `localhost:1883` (a deployment setting). The step script exists; capture once the cell shows its real host. |
| `gateways/ewon-flexy/01-flexy-gateway-online` | An MQTT client that reaches the cell: a session container can't (1883/8883 refused) and the cell has no MQTT over WSS (`/nats/mqtt` 404). Use a machine with MQTT egress. |
| `gateways/rollouts/03-releases`, `01-new-rollout`, `02-rollout-detail` | The demo cell imports no releases (empty list: no `GATEWAY_RELEASES_ANCHOR`). The detail shot also needs boxes that apply updates, which the page says come with a later Periscope release. |
| `connect/vnc-servers/01-vnc-form`, `visualize/widgets/42-vnc-console` | `BREEZE_VNC_ENABLED` is off in the demo cell (the route redirects home). Once on: run Xvfb + x11vnc and `apps/edge-vnc-proxy` on 127.0.0.1 next to the capture browser (a loopback `ws://` works from the https page) with the tenant origin in `allowed_origins`. |
| `analyze/index/01-lake-connect` | "Lake Connect is not enabled on this deployment." (cell setting) |
| `knowledge/confirm-ai-changes/01-proposal` | `CTX_MCP_CHAT_WRITES`; skipped on purpose for now. |

## Found in the app while capturing (not docs work)

- The checklist widget shows English text in German: "Failed · 1 finding", "fields · last submitted", "Fill in".
- NimBit AI citations can garble a word (seen as "Was1hing").
- A bug in nbq `/geo/paths`, noted while capturing the map shots. Check it against current nbq before filing.
- Gateway detail, Alarms tab in German: the filters and column headers stay English ("All severities", "All
  things", "Active", "Unacknowledged", "Cleared", "Alarm", "Thing", "State", "Since", "Acknowledgement").
- A box version's message is English in German ("Edited on the box: …"): the box writes it.
- A box version adds every allow-listed key in effect, so a change to one key also shows unchanged ones (here
  `agent.log_level`) as *Added* against its base.
- Periscope web UI Overview: the Changes list and "last change by" in **Last apply** include security events
  (`token_rejected` from API calls without a token), not only changes.
