# Trajectory reasoning translation

English | [简体中文](README.zh.md)

[![npm](https://img.shields.io/npm/v/dsh-trajectory-translation)](https://www.npmjs.com/package/dsh-trajectory-translation)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Translate **completed** reasoning in DSH's Trajectory inspector into Simplified Chinese and read summaries of assistant/tool records. Translation and summary each choose a model and reasoning effort from the models linked in DSH; the recorded model's thinking language and the main conversation are never changed.

![Independent model and reasoning-effort settings for translation and summary, with inline connection tests](assets/settings.png)

## Highlights

- **One-click Chinese translation for reasoning traces**: click **Translate to Chinese** and the selected model translates settled reasoning. Switch between **Original** and **Translation** at any time; the main model's thinking language and context are not rewritten.
- **Record summaries**: assistant messages and tool/nested-tool records get a **Summary** tab describing what the record contains, what it did, and its outcome — useful for scanning a long trajectory.
- **Independent translation and summary settings**: each has its own model, reasoning effort, and call settings. Use a fast model for translation and a stronger one for summaries if you prefer.
- **Models come from DSH**: the list is read from DSH's linked-model catalog and grouped by provider; reasoning-effort options change to match the selected model.
- **Inline connection test**: the **Test connection** button immediately after the model and effort selectors makes one minimal real request with that exact combination to check model access, auth, and network.
- **No repeated generation**: successful translations and summaries live in this WebView's `localStorage`. Reopening, refreshing, or switching records reuses them; a saved summary is not invalidated by a model or effort change.
- **More resilient to DSH updates**: `engines.dsh` is a range rather than an exact pin; if a Trajectory patch no longer matches a newer DSH, it fails safely, the settings page remains usable, and a compatibility warning is shown.

## Typical use cases

- **Read English or mixed-language traces** in Chinese, then switch back to the original to verify details.
- **Review long agent runs**: summaries surface key reasoning, tool calls, and results so you can zoom into the relevant record.
- **Code audits and debugging**: inspect why a tool was called, what went in and came out, and which step changed the conclusion.
- **Compare models or reasoning efforts**: choose different models/efforts for translation and summary, verify with **Test connection**, then run the request.
- **Cost-conscious long sessions**: successful results are cached, so the model is only called for new content or changed parameters.

## Installation

**From DSH (recommended)**: open **Plugins → Add plugin**, enter `dsh-trajectory-translation`, then install and enable it.

**From the command line**:

```sh
dsh plugin --profile desktop add dsh-trajectory-translation
```

On DSH Desktop, prefer **Plugins → Add plugin** in the app (the desktop profile is managed by the app's plugin manager). For a package published less than 24 hours ago, pin the version: `dsh-trajectory-translation@0.4.1`.

**From GitHub source**: clone [Silhouette0617/dsh-trajectory-translation](https://github.com/Silhouette0617/dsh-trajectory-translation) and choose the cloned directory in **Plugins → Add plugin**.

## Requirements

- **DSH**: `>=0.3.0-rc.4` (`engines.dsh`). Verified on DSH `0.3.0-rc.4` on Windows Desktop.
- **Models**: translation, summary, and **Test connection** need at least one routable model in DSH's model catalog. Which providers and API keys/accounts are available is decided by DSH's own model settings; the plugin does not store provider credentials.
- **No extra dependencies**: a plain JavaScript ESM plugin with no build step or separate Python/Node service. It uses the `@deepseek-ai/*` services and React provided by DSH. Development/tests need Node.js 20+.
- **Network and cost**: only **Translate to Chinese**, the first summary generation, uncached translation fragments, and a manual **Test connection** send content to the selected model and can incur token charges. Saved translations/summaries are not sent again.
- **Upgrades**: DSH upgrades are no longer refused by an exact version gate. If a newer DSH changes Trajectory's compiled structure, the text patch fails safely: settings, the model catalog, and connection tests remain available, and the settings page shows a “Trajectory enhancements are not attached” warning. Full support for a changed structure still needs a patched adapter or public upstream extension points.

## Use

1. Open **Plugins → Trajectory reasoning translation** and open its detail/configuration page. Choose a **model** and **reasoning effort** for translation, and separately for summary. The two groups are independent and persist after saving. Each group has a **Test connection** button immediately after its option boxes that makes one minimal real request with the selected model and effort.
2. Open a Session and switch to the **Trajectory** tab.
3. Select an assistant record with settled reasoning and expand **Thinking**.
4. Click **Translate to Chinese**. The completed text is translated with the model selected for translation and the view switches to the translation.
5. Use **Original** and **Translation** to switch views. Reopening the same record can reuse the browser-local translation cache without another model request.

The **Model and effort settings** link beside the Trajectory translation control opens this bundle's configuration page directly.

Only completed assistant reasoning gets the translation control. While an answer is still running, the built-in original body is shown without the control. Final answers, tool output, system prompts, collapsed summaries and Chat's reasoning rows are not translated.

### Summary tab

Assistant message records (including reasoning records) and tool/nested-tool records show a **Summary** tab after their existing tabs.

- The first time you select a record's **Summary** tab, the model and reasoning effort selected for summary produce a Simplified Chinese summary of what the record contains, what role it plays in the trajectory, and its outcome.
- A running record does not call the model; generation starts automatically after it settles.
- A successful summary is saved in this WebView's `localStorage`. Switching tabs or records, refreshing, or reopening reuses the saved summary without another model call.
- A failed generation shows the reason and **Retry**, and no result is cached. Entering again after a failure retries.
- Content changes or a summary-prompt version change produce a new cache entry; changing a model or reasoning effort does not invalidate a saved summary.

## Configuration

| Field | Values | Default |
|---|---|---|
| Use | Provider/model fields | Reasoning-effort field |
|---|---|---|
| Translation | `translationProvider` + `translationModel` | `reasoningEffort` |
| Summary | `summaryProvider` + `summaryModel` | `summaryReasoningEffort` |

The model options come from DSH's live model catalog: currently linked and routable models are grouped by provider, so the same model name under different providers appears separately. Effort options come from the selected model's actual capabilities; changing the model replaces them, and if the old effort is unsupported the model's default effort is chosen. A model without reasoning metadata shows “No reasoning-effort options”.

When no model has been chosen, the old fallback applies: an available DeepSeek Flash is preferred, otherwise DSH's current default model or the first linked model. Both reasoning efforts default to `low`. Translation and summary models and efforts are stored separately in the plugin's own profile configuration.

**Test connection** sits immediately after that group's model and effort options. It sends one minimal real request using the selected model plus effort, reports the elapsed time on success, or a localized failure reason. The test saves no generated content and does not touch record caches. It consumes a small number of tokens and a higher reasoning effort may take longer.

## Data and privacy

- The transcript is read only. Translation writes neither the original thought nor translated text into the Session, system prompt, agent context, or main-model request.
- Clicking **Translate to Chinese** sends the selected thought text to the model selected for translation; the first visit to an assistant or tool record's **Summary** tab sends that record's recorded reasoning, reply, arguments, result and tool-call names to the model selected for summary. The request goes through the corresponding configured provider in DSH.
- Each uncached fragment, each first-time summary and a manual **Test connection** call the selected model with its configured reasoning effort and can incur token costs. Saved translations and summaries are not called again.
- A failed request is shown inline with a Retry button. The plugin does not automatically retry or fall back to another provider.
- Completed translations are cached in this WebView's `localStorage` keyed by Session, record, provider, model, source text and reasoning effort. Summaries are keyed by Session, record, record content and prompt version, so a model or effort change does not invalidate them. Host memory also caches translation fragments during the current app run. None of these caches is part of the Session log.
- The translator's own reasoning is discarded. Only its text output is displayed.

Known limits:

- The Trajectory patch is verified against **DSH 0.3.0-rc.4** (whose Trajectory client is byte-identical to rc.3). The plugin no longer pins an exact DSH version; if a future Trajectory compiled structure changes, the patch fails safely, the settings page shows a compatibility warning, and model settings and requests remain available.
- Very long reasoning is split at paragraph/whitespace boundaries (bounded to 4000 UTF-16 code units per request) and translations are concatenated in order. A failure part-way through a multi-fragment record fails the visible request; Host-memory fragments already completed can be reused on retry.
- A summary sends the record's available content in one request (up to about 500,000 UTF-16 code units); it is not split into multiple summarization passes. An over-limit record shows a retryable error.
- A single translated fragment that hits the output-token limit fails with a retryable message; the original remains visible.
- Machine translation can alter Markdown or code formatting. The original is always one click away and is never modified.
- The model catalog is supplied by DSH. If the selected model disappears from the catalog or the selected effort is no longer supported, the page asks you to choose again. A linked model whose endpoint cannot be reached is reported by **Test connection**.

## How it works

DSH 0.3.0-rc.4 does not expose an extension point for Trajectory's reasoning body. This bundle therefore carries a focused change to the shipped Trajectory UI:

- a single slot named `conversation.trajectory.reasoning.body`, rendered only when the selected record's reasoning has settled;
- the owner passes the original text, a stable record id, the preview flag, and a Markdown renderer that uses the built-in Trajectory typography;
- appends a **Summary** tab for assistant messages and tool/nested-tool records, backed by the `conversation.trajectory.record.summary` slot with the record's stable id, kind, tool name, settled flag and summary material;
- without a contributor, the slot's fallback is the original Markdown, so nothing changes when the plugin is disabled.

The source-level change is in [patches/trajectory-ui-extensions.patch](patches/trajectory-ui-extensions.patch). At runtime the Host half reads the already-bundled Trajectory client from DSH's `clientModules` record, applies the deterministic textual patch in [trajectory-patch.js](trajectory-patch.js) for the reasoning slot, Summary tab and summary slot, writes a cache copy under the OS temp directory, and lets DSH's normal HMR replacement load it. On plugin disposal the original path is restored. No file inside the DSH installation is edited.

`state().compatibility.trajectory` reports the patch health (`applied`, `already-applied`, `unavailable`, `unsupported`, or `pending`). If the client record is missing, a patch anchor fails, or generation throws, the Host leaves the client path untouched, the settings page still opens, and it displays a “Trajectory enhancements are not attached” warning. Supporting a new Trajectory structure still requires updating the patch or using a public extension point from DSH.

The plugin reads DSH's linked model catalog through `modelController.catalog()` and calls DSH's own `llm` service (`prepareCall` + `stream`) for translation, summary and the connection test. Host methods are exposed through the existing Typert Remote/service mechanism; the browser half does not import Harness Client packages.

## Development

```powershell
node --test tests/*.test.mjs
node --check index.js
node --check client.js
node --check trajectory-patch.js
node --check text-utils.js
```

`tests/patch.test.mjs` reads `.build/trajectory-client.original.js` when present and verifies the exact patch produces valid JavaScript. It is skipped when that development fixture is absent.

## Compatibility and rollback

Tested with DSH `0.3.0-rc.4`. `engines.dsh` is the range `>=0.3.0-rc.4`, not an exact pin.

- Disable or uninstall this bundle in **Plugins**. Its Host cleanup restores the original Trajectory client path and triggers DSH's reload path; the original reasoning body then renders through the slot fallback or untouched bundled UI.
- A DSH restart with the bundle still installed retries the same patch at startup; if it fails, the settings page shows the degraded state.
- Upgrading DSH no longer triggers a version-gate refusal. If Trajectory's compiled structure changes, the patch still needs updating. The model-catalog requests and settings page do not depend on the Trajectory patch succeeding.

Implementation details and limits are documented in [docs/IMPLEMENTATION.md](docs/IMPLEMENTATION.md). Upstream attribution is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## License

Plugin code is MIT licensed. Trajectory UI modifications are based on DeepSeek Harness under its MIT license; upstream attribution is retained in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
