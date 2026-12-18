# Screenshots: handover (2026-12-18)

Where the documentation screenshots stand and how to continue. The standard itself (size, themes, what a
picture may show) is Part 6 of `UPDATE-PLAN-2026-12.md`. The live list of what is captured and what is not is
`SCREENSHOTS.md` (regenerate it with `pnpm screenshots:list`).

## Where things stand

- Branch `claude/quirky-wozniak-8yzpvr`, draft PR nimbit-platform/nimbit-docs#22. Everything is committed and
  pushed. `pnpm typecheck` and `pnpm build` (en and de) pass.
- 137 screenshots on 72 pages. 119 are captured in English and German, light and dark. 18 still show a
  placeholder (list below).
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

## What is left: 18 placeholders

All need something the docs tenant does not have yet. The page and the expected state are in `SCREENSHOTS.md`.

| Shot | Needs |
|---|---|
| `gateways/add-a-gateway/01-onboarding-code` | Creating a Periscope gateway (shows a one-time onboarding code) |
| `gateways/mqtt-gateway/01-mqtt-credential` | Creating an MQTT device gateway |
| `gateways/ewon-flexy/01-flexy-gateway-online` | An MQTT gateway that is online and sending |
| `gateways/periscope/install/01-gateway-online` | An enrolled, online Periscope gateway |
| `gateways/fleet-health/01-traffic`, `02-buffer`, `03-alarms` | An online Periscope gateway with buffer data and OPC UA alarms |
| `gateways/remote-configuration/01-configuration` | A Periscope gateway with a config version awaiting approval |
| `gateways/rollouts/03-releases`, `01-new-rollout`, `02-rollout-detail` | Imported gateway releases and a running rollout |
| `gateways/periscope/web-ui/01-overview`, `02-proposals` | The Periscope web UI on the box (`http://<box>:8400`), not IoT Breeze |
| `watch/opc-ua-alarms/01-alarm-sheet` | OPC UA alarms coming from a gateway |
| `connect/vnc-servers/01-vnc-form`, `visualize/widgets/42-vnc-console` | A reachable VNC server behind the edge VNC proxy |
| `analyze/index/01-lake-connect` | Lake Connect set up for the tenant, with one lake user |
| `knowledge/confirm-ai-changes/01-proposal` | Chat write proposals switched on (`CTX_MCP_CHAT_WRITES`) |

For the gateway shots the nimbit repo has a `periscope-gateway` skill and `scripts/cloud-dev-stack.sh gateways`.
They stand up an enrolled gateway, but against a local stack, not the docs tenant. Decide first which tenant the
pictures should come from. Gateway shots must show only made-up names. Do not show a real onboarding code or key.
If a shot reveals one, rotate it afterwards.

## Found in the app while capturing (not docs work)

- The checklist widget shows English text in German: "Failed · 1 finding", "fields · last submitted", "Fill in".
- NimBit AI citations can garble a word (seen as "Was1hing").
- A bug in nbq `/geo/paths`, noted while capturing the map shots. Check it against current nbq before filing.
