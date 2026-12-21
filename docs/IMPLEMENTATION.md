# Implementation notes

## Why a Trajectory client patch is needed

DSH 0.3.0-rc.4 gives Chat a public `conversation.chat.reasoning.body` slot, but
Trajectory draws its inspector thinking body inline and only declares the image
slot. It also has no extension point for an extra record-detail tab. This plugin
adds a Trajectory reasoning slot, a record-summary tab, and a summary-content
slot, then contributes the translation and summary UIs through those slots.

Source-level changes live in `patches/trajectory-ui-extensions.patch`:

- `trajectory-contract.ts`: the owner-props interface and `SlotMap` entry.
- `TrajectoryView.tsx` and `TrajectoryTable.tsx`: widen the render-slot type and
  replace the completed-record reasoning body with an owner wrapper plus the
  optional slot. The untranslated Markdown remains the fallback.
- `TrajectoryTable.tsx`: append `ai-summary` to the detail tabs of assistant
  message records and tool/subtool records; derive summary material from the
  recorded reasoning, reply, arguments, result and tool-call names without
  altering that record; render the `conversation.trajectory.record.summary`
  slot only while its tab is active.
- `locales.ts`: add the localized **Summary** tab label for every shipped
  locale.
- `index.ts`: declare the child slot on the `conversation.view` registration.

`stateOf(record) === 'complete'` gates the slot at the owner, so a streaming or
interrupted record never offers translation. The slot contract also passes the
display-ready Markdown renderer so the contributor can render both original and
translation with the same typography without importing a Harness Client package.
The summary owner also supplies the record id, kind, tool name, settled flag and
Markdown renderer. Only assistant messages (including reasoning records) and
tool/subtool records get the tab.

## Runtime application

The package contains no build toolchain. `trajectory-patch.js` replaces exact
anchors in the pre-bundled `lib/client.js` of the installed Trajectory package
and throws if the artifact does not match. On activation the Host half
retrieves the record from `ctx.clientModules`, writes the patched bundle under
`os.tmpdir()/dsh-trajectory-translation`, swaps the record's `meta.clientPath`,
and calls the existing `clientModules.rebuilt(id)` API. DSH's ordinary client
HMR path then replaces the already loaded module. Disposal swaps the original
path back and calls `rebuilt` again.

The approach avoids editing the installation's `app.asar`; its cost is a
dependence on DSH's internal client-module record shape and the compiled
Trajectory bundle. The manifest declares `engines.dsh: >=0.3.0-rc.4` instead of
an exact pin, so a DSH version change alone no longer refuses the bundle. The
rc.4 Trajectory client and its five source files were verified byte-identical
to the rc.3 fixture, so the same patch applies unchanged.

`installTrajectorySlot()` reports a structured health result through
`state().compatibility.trajectory`: `applied`, `already-applied`, `unavailable`,
`unsupported`, or `pending`. The install path is still fail-closed: a missing
record, failed anchor, or other patch error leaves `meta.clientPath` untouched
and returns a no-op disposer. The settings page reads the health result and
shows a visible degraded warning when the patch is not attached, while the
settings form and model Remote methods remain usable. Supporting a changed
Trajectory structure still requires updating the patch or a public upstream
extension point.

## Model catalog and requests

The Host exposes four source-mode Typert Remote methods:

- `trajectoryTranslation/state`: reads DSH's linked model catalog through
  `modelController.catalog()` (falling back to the public `llm` provider,
  list-models and resolve-model-info methods) and returns provider-grouped
  models plus effective `translation` and `summary` selections. Reading the
  catalog sends no record text to a model.
- `trajectoryTranslation/translate`: validates and splits text, resolves the
  translation provider/model/effort from config, calls `ctx.llm.prepareCall`
  with those values and `maxTokens: 8192`, then iterates the prepared stream.
  Only text blocks are joined; reasoning and tool-call blocks never become
  output.
- `trajectoryTranslation/summarize`: validates one record's summary material
  and uses the independently configured summary provider, model and effort.
  It asks for a Simplified Chinese Markdown summary of the record's content,
  role and outcome. The model's reasoning blocks are discarded.
- `trajectoryTranslation/test`: validates the requested provider/model/effort
  against the live catalog and sends a minimal real `Reply with OK.` request
  (max 32 tokens). A normal finish, including a max-token stop, proves
  connectivity; content is discarded. It returns the mapped status and
  latency for the inline **Test connection** button.

`static Config` stores `translationProvider`, `translationModel`,
`reasoningEffort`, `summaryProvider`, `summaryModel` and
`summaryReasoningEffort`. Effort values are validated against the selected
model's resolved reasoning metadata rather than a fixed list. If the provider
and model are both unset, the old fallback is preserved: a DeepSeek Flash
model when available, then DSH's default selection, then the first linked
model. An empty effort uses the model's default; a model without reasoning
metadata omits `reasoningEffort` from the call.

`text-utils.js` owns the bounded, whitespace-preserving splitting rule.

## Local display state

The browser half keeps a module-level recipe hash in a `localStorage` key:
session id, record id, provider, model, reasoning effort, target language,
recipe version, and exact original text. Completed translations are written
only to that local cache. Host memory also holds up to 500 fragment
translations for the current app run, which helps retries after a later
fragment fails.

Summaries use a separate `dsh.trajectorySummary.v1.*` namespace. The key hashes
the session id, record id, record kind, tool name, summary prompt version and
derived record content; it deliberately excludes both the model and reasoning
effort so a previously completed summary is still reused after a configuration
change.
The summary tab auto-generates only when its record is settled and the cache
misses. It writes the successful result to `localStorage`, keeps an in-flight
promise per key to deduplicate concurrent visits, and shows a localized error
with Retry when generation fails. Switching tabs, switching back, refreshing,
or reloading the app reads the saved result instead of calling the model again.

Original records are never copied into DSH session events or main-model
requests. Translation, summary and the connection test go only through the
selected DSH-linked model route described above. The settings page exposes two
independent groups backed by `configForms`: each has a provider-grouped model
select, an effort select populated from that model's capabilities, and an
inline **Test connection** button. Both groups persist through DSH's existing
settings machinery.
