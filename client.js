/**
 * Browser half of the Trajectory reasoning translation plugin.
 *
 * Bundle format: window.__ModuleLoader__.load({ id, factory(require) }).
 * Only React comes from DSH's browser module table; no Harness Client package
 * is imported as a module.
 */
window.__ModuleLoader__.load({
  id: 'dsh-trajectory-translation',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

    const React = require('react')
    const h = React.createElement
    const NS = 'trajectoryTranslationUi'
    const REMOTE_NS = 'trajectoryTranslation'
    const ENTRY_ID = 'trajectory-translation'
    const BUNDLE_ID = 'dsh-trajectory-translation'
    const CACHE_PREFIX = 'dsh.trajectoryTranslation.v1.'
    const CACHE_RECIPE = 'trajectory-reasoning-zh-v1'
    const SUMMARY_CACHE_PREFIX = 'dsh.trajectorySummary.v1.'
    const SUMMARY_RECIPE = 'trajectory-record-summary-zh-v1'

    const SETTINGS_FIELDS = {
      translation: {
        provider: 'translationProvider',
        model: 'translationModel',
        effort: 'reasoningEffort',
      },
      summary: {
        provider: 'summaryProvider',
        model: 'summaryModel',
        effort: 'summaryReasoningEffort',
      },
    }

    const zh = {
      translateToChinese: '译为中文',
      translateTitle: '由所选模型翻译这条已完成的思考',
      loading: '翻译中…',
      original: '原文',
      translation: '译文',
      viewToggle: '原文／译文切换',
      retry: '重试',
      providerNote: '{model} · {effort}',
      settingsLink: '设置模型与思考强度',
      'effort.off': '关闭思考',
      'effort.low': '低（速度优先）',
      'effort.high': '高（均衡）',
      'effort.max': '最高（质量优先）',
      errorUnavailable: '所选翻译模型不可用。请到配置页重新选择模型或思考强度。',
      errorUnsupportedEffort: '所选思考强度不受翻译模型支持，请到配置页重新选择。',
      errorNetwork: '无法连接本地翻译服务。请重试或检查 DSH 连接。',
      errorGeneric: '翻译失败，请重试。',
      errorAuth: '所选模型的鉴权不可用。请到配置页检查登录或 API Key。',
      errorQuota: '所选模型额度不足，翻译失败。',
      errorTimeout: '翻译超时，请重试。',
      errorTooLong: '这条思考内容过长，无法翻译。',
      errorEmpty: '没有可翻译的思考内容。',
      errorTruncated: '单段译文达到长度上限，请重试。',
      errorInvalid: '所选模型返回了无效结果，请重试。',
      summaryWaiting: '这条记录还在进行中，完成后会自动生成总结。',
      summaryLoading: '正在总结这条记录…',
      summarySaved: '已保存，再次打开不会重复调用模型。',
      summaryErrorUnavailable: '所选总结模型不可用。请到配置页重新选择模型或思考强度。',
      summaryErrorUnsupportedEffort: '所选思考强度不受总结模型支持，请到配置页重新选择。',
      summaryErrorNetwork: '无法连接本地总结服务。请重试或检查 DSH 连接。',
      summaryErrorGeneric: '总结失败，请重试。',
      summaryErrorAuth: '所选模型的鉴权不可用。请到配置页检查登录或 API Key。',
      summaryErrorQuota: '所选模型额度不足，总结失败。',
      summaryErrorTimeout: '总结超时，请重试。',
      summaryErrorTooLong: '这条记录内容过长，无法总结。',
      summaryErrorEmpty: '这条记录没有可总结的内容。',
      summaryErrorTruncated: '总结达到输出长度上限，请重试。',
      summaryErrorInvalid: '所选模型返回了无效的总结，请重试。',
      settingsTitle: '轨迹思维链翻译',
      settingsIntro: '在 Trajectory 检查器里，把已完成的思考切换为简体中文译文或切回原文，并查看记录总结。',
      translationModelLabel: '翻译模型',
      summaryModelLabel: '总结模型',
      translationEffortLabel: '翻译思考强度',
      summaryEffortLabel: '总结思考强度',
      translationEffortHelp: '用于“译为中文”的请求；与总结的模型和思考强度分开保存。',
      summaryEffortHelp: '用于“总结”标签页的请求；与翻译的模型和思考强度分开保存。',
      privacyNote: '点击已完成的思考下方的“译为中文”时，这条思考的原文会发送给翻译所选的模型；首次打开助手或工具记录的“总结”标签页时，该记录的内容也会发送给总结所选的模型。主模型的思考语言、主模型上下文和 Session 中的原始记录都不会被改写。',
      costNote: '未命中本地缓存的翻译分段、首次生成的总结以及手动“链接测试”都会调用所选模型，可能产生费用；成功保存的内容不会重复调用。',
      linkTest: '链接测试',
      linkTesting: '测试中…',
      linkTestSuccess: '连接成功 · {ms} ms',
      linkTestFailed: '连接失败：{reason}',
      linkTestNoModel: '请先选择模型。',
      linkErrorUnavailable: '所选模型不可用，请重新选择模型或思考强度。',
      linkErrorUnsupportedEffort: '所选思考强度不受该模型支持。',
      linkErrorAuth: '模型鉴权失败，请检查登录或 API Key。',
      linkErrorQuota: '模型额度不足，链接测试失败。',
      linkErrorTimeout: '链接测试超时，请重试。',
      linkErrorNetwork: '无法连接本地测试服务。',
      linkErrorGeneric: '链接测试失败。',
      modelsLoading: '正在读取 DSH 已链接的模型…',
      modelsFailed: '无法读取 DSH 的模型列表。',
      noLinkedModels: 'DSH 当前没有可用的已链接模型。',
      trajectoryCompatibilityTitle: 'Trajectory 增强入口尚未挂载',
      trajectoryCompatibilityBody: '当前 DSH 的 Trajectory 客户端与已知补丁不匹配。模型配置、翻译／总结请求和“链接测试”仍可使用，但记录页可能看不到“译为中文”和“总结”。',
      trajectoryCompatibilityReason: '详情：{reason}',
      modelUnavailableOption: '当前不可用',
      noReasoningEffort: '无思考强度选项',
      saving: '正在保存…',
      saved: '已保存',
      saveFailed: '保存失败，请重试。',
      unwritable: '当前配置不可写。',
      loadingConfig: '正在读取配置…',
      configUnavailable: '配置服务当前不可用。',
      'effortDesc.off': '关闭思考，速度最快。',
      'effortDesc.low': '速度优先，默认。',
      'effortDesc.high': '更充分，速度较慢。',
      'effortDesc.max': '质量优先，最慢。',
    }

    const en = {
      translateToChinese: 'Translate to Chinese',
      translateTitle: 'Translate this completed reasoning with the selected model',
      loading: 'Translating…',
      original: 'Original',
      translation: 'Translation',
      viewToggle: 'Original / translation view',
      retry: 'Retry',
      providerNote: '{model} · {effort}',
      settingsLink: 'Model and effort settings',
      'effort.off': 'Off',
      'effort.low': 'Low (speed first)',
      'effort.high': 'High (balanced)',
      'effort.max': 'Max (quality first)',
      errorUnavailable: 'The selected translation model is unavailable. Pick another model or reasoning effort in the plugin settings.',
      errorUnsupportedEffort: 'The selected reasoning effort is not supported by the translation model. Pick another effort in the plugin settings.',
      errorNetwork: 'Could not reach the local translation service. Retry or check the DSH connection.',
      errorGeneric: 'Translation failed. Please retry.',
      errorAuth: 'Authentication for the selected model is unavailable. Check sign-in or the API key in the plugin settings.',
      errorQuota: 'The selected model’s quota is exhausted. Translation failed.',
      errorTimeout: 'The translation timed out. Please retry.',
      errorTooLong: 'This reasoning text is too long to translate.',
      errorEmpty: 'There is no reasoning text to translate.',
      errorTruncated: 'The translation hit the per-fragment length limit. Please retry.',
      errorInvalid: 'The selected model returned an invalid result. Please retry.',
      summaryWaiting: 'This record is still running. A summary will be generated once it settles.',
      summaryLoading: 'Summarizing this record…',
      summarySaved: 'Saved; reopening reuses it without another model call.',
      summaryErrorUnavailable: 'The selected summary model is unavailable. Pick another model or reasoning effort in the plugin settings.',
      summaryErrorUnsupportedEffort: 'The selected reasoning effort is not supported by the summary model. Pick another effort in the plugin settings.',
      summaryErrorNetwork: 'Could not reach the local summary service. Retry or check the DSH connection.',
      summaryErrorGeneric: 'Summary failed. Please retry.',
      summaryErrorAuth: 'Authentication for the selected model is unavailable. Check sign-in or the API key in the plugin settings.',
      summaryErrorQuota: 'The selected model’s quota is exhausted. Summary failed.',
      summaryErrorTimeout: 'The summary timed out. Please retry.',
      summaryErrorTooLong: 'This record is too long to summarize.',
      summaryErrorEmpty: 'There is no record content to summarize.',
      summaryErrorTruncated: 'The summary hit the output length limit. Please retry.',
      summaryErrorInvalid: 'The selected model returned an invalid summary. Please retry.',
      settingsTitle: 'Trajectory reasoning translation',
      settingsIntro: 'In the Trajectory inspector, switch completed reasoning to a Simplified Chinese translation or back to the original, and read record summaries.',
      translationModelLabel: 'Translation model',
      summaryModelLabel: 'Summary model',
      translationEffortLabel: 'Translation reasoning effort',
      summaryEffortLabel: 'Summary reasoning effort',
      translationEffortHelp: 'Used by “Translate to Chinese”. Its model and reasoning effort are saved separately from the summary settings.',
      summaryEffortHelp: 'Used by the Summary tab. Its model and reasoning effort are saved separately from the translation settings.',
      privacyNote: 'Clicking “Translate to Chinese” under a completed thought sends that reasoning text to the model selected for translation; first opening the Summary tab for an assistant or tool record sends that record’s content to the model selected for summary. The main model’s thinking language, main-model context, and original Session records are never rewritten.',
      costNote: 'Translation fragments not found in the local cache, first-time record summaries and a manual connection test all call the selected model and may cost tokens; saved content is not called again.',
      linkTest: 'Test connection',
      linkTesting: 'Testing…',
      linkTestSuccess: 'Connected · {ms} ms',
      linkTestFailed: 'Connection failed: {reason}',
      linkTestNoModel: 'Choose a model first.',
      linkErrorUnavailable: 'The selected model is unavailable. Pick another model or reasoning effort.',
      linkErrorUnsupportedEffort: 'The selected reasoning effort is not supported by this model.',
      linkErrorAuth: 'Model authentication failed. Check sign-in or the API key.',
      linkErrorQuota: 'The selected model’s quota is exhausted. The connection test failed.',
      linkErrorTimeout: 'The connection test timed out. Please retry.',
      linkErrorNetwork: 'Could not reach the local test service.',
      linkErrorGeneric: 'Connection test failed.',
      modelsLoading: 'Loading models linked in DSH…',
      modelsFailed: 'Could not load the model list from DSH.',
      noLinkedModels: 'DSH currently has no linked models available.',
      trajectoryCompatibilityTitle: 'Trajectory enhancements are not attached',
      trajectoryCompatibilityBody: 'This DSH version has a Trajectory client that does not match the known patch. Model settings, translation/summary requests and the connection tests still work, but the record view may not show “Translate to Chinese” or “Summary”.',
      trajectoryCompatibilityReason: 'Details: {reason}',
      modelUnavailableOption: 'currently unavailable',
      noReasoningEffort: 'No reasoning-effort options',
      saving: 'Saving…',
      saved: 'Saved',
      saveFailed: 'Save failed. Please retry.',
      unwritable: 'This configuration is not writable.',
      loadingConfig: 'Loading configuration…',
      configUnavailable: 'The configuration service is unavailable.',
      'effortDesc.off': 'Off. Fastest.',
      'effortDesc.low': 'Speed first. The default.',
      'effortDesc.high': 'More thorough. Slower.',
      'effortDesc.max': 'Quality first. Slowest.',
    }

    const CSS = `
.dsh-tct-root { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dsh-tct-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; min-height: 28px; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
.dsh-tct-button { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; min-height: 28px; margin: 0; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-sm, 4px); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); cursor: pointer; font: inherit; font-size: 13px; line-height: 22px; }
.dsh-tct-button:hover:not(:disabled):not([aria-disabled="true"]) { background: var(--dsw-alias-bg-layer-2); }
.dsh-tct-button:active:not(:disabled):not([aria-disabled="true"]) { background: var(--dsw-alias-bg-layer-2); }
.dsh-tct-button:focus-visible { outline: 1px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary)); outline-offset: 2px; }
.dsh-tct-button:disabled, .dsh-tct-button[aria-disabled="true"] { cursor: default; opacity: 0.65; }
.dsh-tct-button[aria-pressed="true"] { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-layer-1)); border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-label-primary); font-weight: 600; }
.dsh-tct-action-primary { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, var(--dsw-alias-border-l2)); }
.dsh-tct-link { box-sizing: border-box; min-height: 28px; margin: 0; padding: 0 4px; border: 0; border-radius: 4px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; font: inherit; font-size: 12px; text-decoration: underline; text-underline-offset: 2px; }
.dsh-tct-link:hover { color: var(--dsw-alias-label-primary); }
.dsh-tct-link:focus-visible { outline: 1px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary)); outline-offset: 1px; }
.dsh-tct-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.dsh-tct-note { color: var(--dsw-alias-label-tertiary); }
.dsh-tct-status { color: var(--dsw-alias-label-tertiary); }
.dsh-tct-error { color: var(--dsw-alias-state-error-primary); }
.dsh-tct-body { min-width: 0; }
.dsh-tct-summary { display: flex; flex-direction: column; gap: 12px; min-width: 0; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px; }
.dsh-tct-summary-status { display: flex; flex-direction: column; gap: 8px; margin: 0; color: var(--dsw-alias-label-secondary); }
.dsh-tct-summary-status p { margin: 0; }
.dsh-tct-summary-text { min-width: 0; color: var(--dsw-alias-label-primary); }
.dsh-tct-summary-meta { margin: 0; color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
.dsh-tct-settings { box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 720px; padding: 2px 0 10px; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px; }
.dsh-tct-settings-title { margin: 0; font-size: 14px; font-weight: 600; line-height: 20px; }
.dsh-tct-settings p { margin: 0; color: var(--dsw-alias-label-secondary); }
.dsh-tct-settings .dsh-tct-muted { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
.dsh-tct-field { display: flex; flex-direction: column; align-items: stretch; gap: 6px; margin-top: 2px; }
.dsh-tct-field label { color: var(--dsw-alias-label-primary); font-weight: 600; }
.dsh-tct-option-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; min-width: 0; }
.dsh-tct-option-pair { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-tct-option-pair label { white-space: nowrap; }
.dsh-tct-select { box-sizing: border-box; min-width: 0; max-width: 100%; padding: 5px 30px 5px 8px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 6px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; }
.dsh-tct-select-model { width: 250px; min-width: 190px; }
.dsh-tct-select-effort { width: 154px; min-width: 132px; }
.dsh-tct-select:focus-visible { outline: 1px solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary)); outline-offset: 1px; }
.dsh-tct-select:disabled { opacity: 0.6; }
.dsh-tct-test-result { min-width: 0; font-size: 12px; line-height: 18px; }
.dsh-tct-compat-warning { display: flex; flex-direction: column; gap: 3px; padding: 9px 10px; border: 1px solid var(--dsw-alias-state-warning-primary, var(--dsw-alias-border-l2)); border-radius: 6px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.dsh-tct-compat-warning strong { font-weight: 600; }
.dsh-tct-compat-warning .dsh-tct-muted { color: var(--dsw-alias-label-secondary); }
.dsh-tct-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dsh-tct-settings .dsh-tct-error { color: var(--dsw-alias-state-error-primary); }
.dsh-tct-settings .dsh-tct-ok { color: var(--dsw-alias-state-success-primary); }
`
    /** Visible UI strings are routed through the DSH locale service. */

    function effortText(t, id, fallback) {
      if (['off', 'low', 'high', 'max'].includes(id)) return t('effort.' + id)
      return typeof fallback === 'string' && fallback !== '' ? fallback : (id || t('noReasoningEffort'))
    }

    function effortDescription(t, id, fallback) {
      if (['off', 'low', 'high', 'max'].includes(id)) return t('effortDesc.' + id)
      return typeof fallback === 'string' ? fallback : ''
    }

    function failureText(t, code) {
      switch (code) {
        case 'UNAVAILABLE':
        case 'MODEL_UNAVAILABLE':
        case 'NO_MODEL': return t('errorUnavailable')
        case 'UNSUPPORTED_EFFORT': return t('errorUnsupportedEffort')
        case 'TIMEOUT': return t('errorTimeout')
        case 'AUTH': return t('errorAuth')
        case 'QUOTA': return t('errorQuota')
        case 'TOO_LONG': return t('errorTooLong')
        case 'EMPTY': return t('errorEmpty')
        case 'TRUNCATED': return t('errorTruncated')
        case 'INVALID_RESPONSE':
        case 'EMPTY_RESPONSE': return t('errorInvalid')
        case 'NETWORK':
        case 'NO_RPC': return t('errorNetwork')
        default: return t('errorGeneric')
      }
    }

    function summaryFailureText(t, code) {
      switch (code) {
        case 'UNAVAILABLE':
        case 'MODEL_UNAVAILABLE':
        case 'NO_MODEL': return t('summaryErrorUnavailable')
        case 'UNSUPPORTED_EFFORT': return t('summaryErrorUnsupportedEffort')
        case 'TIMEOUT': return t('summaryErrorTimeout')
        case 'AUTH': return t('summaryErrorAuth')
        case 'QUOTA': return t('summaryErrorQuota')
        case 'TOO_LONG': return t('summaryErrorTooLong')
        case 'EMPTY': return t('summaryErrorEmpty')
        case 'TRUNCATED': return t('summaryErrorTruncated')
        case 'INVALID_RESPONSE':
        case 'EMPTY_RESPONSE': return t('summaryErrorInvalid')
        case 'NETWORK':
        case 'NO_RPC': return t('summaryErrorNetwork')
        default: return t('summaryErrorGeneric')
      }
    }

    function linkFailureText(t, code) {
      switch (code) {
        case 'NO_MODEL': return t('linkTestNoModel')
        case 'UNAVAILABLE':
        case 'MODEL_UNAVAILABLE': return t('linkErrorUnavailable')
        case 'UNSUPPORTED_EFFORT': return t('linkErrorUnsupportedEffort')
        case 'TIMEOUT': return t('linkErrorTimeout')
        case 'AUTH': return t('linkErrorAuth')
        case 'QUOTA': return t('linkErrorQuota')
        case 'NETWORK':
        case 'NO_RPC': return t('linkErrorNetwork')
        default: return t('linkErrorGeneric')
      }
    }

    function selectionLabel(t, selection) {
      const model = selection && typeof selection.modelName === 'string' && selection.modelName !== ''
        ? selection.modelName
        : selection?.model || ''
      const effort = selection?.reasoningEffort || ''
      const option = Array.isArray(selection?.efforts)
        ? selection.efforts.find(candidate => candidate && candidate.id === effort)
        : undefined
      return t('providerNote', { model, effort: effortText(t, effort, option?.name) })
    }

    function encodeModelChoice(provider, model) {
      return JSON.stringify([provider || '', model || ''])
    }

    function decodeModelChoice(value) {
      try {
        const parsed = JSON.parse(value)
        return Array.isArray(parsed) && parsed.length === 2
          && typeof parsed[0] === 'string' && typeof parsed[1] === 'string'
          ? { provider: parsed[0], model: parsed[1] }
          : null
      } catch {
        return null
      }
    }

    function requestRpc(ctx, endpoint, args) {
      return new Promise((resolve, reject) => {
        let connection
        try { connection = ctx.get?.('connection') } catch {}
        if (!connection?.rpc || typeof connection.rpc.call !== 'function') {
          const error = new Error('DSH RPC connection is unavailable')
          error.code = 'NO_RPC'
          reject(error)
          return
        }
        let pending
        try {
          pending = connection.rpc.call('/api', REMOTE_NS + '/' + endpoint, { args: args ?? {} })
        } catch (error) {
          reject(error)
          return
        }
        Promise.resolve(pending).then((result) => {
          if (result && result.ok === true) {
            resolve(result.value)
            return
          }
          const remoteError = result && result.error
          const error = new Error(remoteError && remoteError.message ? remoteError.message : 'Remote call failed')
          if (remoteError && typeof remoteError.code === 'string') error.code = remoteError.code
          reject(error)
        }, (error) => {
          reject(error instanceof Error ? error : new Error(String(error)))
        })
      })
    }

    function useFormSnapshot(form) {
      const [snapshot, setSnapshot] = React.useState(() => form ? form.getSnapshot() : undefined)
      React.useEffect(() => {
        if (!form) return undefined
        const sync = () => setSnapshot(form.getSnapshot())
        sync()
        return form.subscribe(sync)
      }, [form])
      return snapshot
    }

    function hashText(input) {
      let h1 = 0xdeadbeef ^ input.length
      let h2 = 0x41c6ce57 ^ input.length
      for (let index = 0; index < input.length; index += 1) {
        const code = input.charCodeAt(index)
        h1 = Math.imul(h1 ^ code, 2654435761)
        h2 = Math.imul(h2 ^ code, 1597334677)
      }
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
      h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
      return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + input.length.toString(36)
    }

    function cacheKey(sessionId, recordId, provider, model, effort, text) {
      return CACHE_PREFIX + hashText([
        CACHE_RECIPE, sessionId, recordId, provider, model, effort, 'zh-CN', text,
      ].join('\u0000'))
    }

    function summaryCacheKey(sessionId, recordId, kind, toolName, text) {
      return SUMMARY_CACHE_PREFIX + hashText([
        SUMMARY_RECIPE, sessionId, recordId, kind, toolName ?? '', text,
      ].join('\u0000'))
    }

    function readCache(key) {
      try {
        if (typeof localStorage === 'undefined') return undefined
        const raw = localStorage.getItem(key)
        if (raw === null) return undefined
        const value = JSON.parse(raw)
        return value && typeof value.text === 'string' && value.text.trim() !== '' ? value.text : undefined
      } catch {
        return undefined
      }
    }

    function writeCache(key, text) {
      try {
        if (typeof localStorage === 'undefined') return
        localStorage.setItem(key, JSON.stringify({ text }))
      } catch {
        // Storage can be unavailable or full; the current view still works.
      }
    }

    exports.inject = ['slots', 'locale']
    exports.apply = function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register(NS, { zh, en }),
        'trajectory-translation: locale dictionaries',
      )

      const configForms = (() => {
        try { return ctx.get?.('configForms') } catch { return undefined }
      })()
      const form = configForms && typeof configForms.get === 'function'
        ? configForms.get(ENTRY_ID)
        : undefined

      const rpc = (endpoint, args) => requestRpc(ctx, endpoint, args)
      const summaryInflight = new Map()
      const openSettings = () => {
        try {
          const navigation = ctx.get?.('pluginNavigation')
          if (navigation && typeof navigation.openBundle === 'function') {
            navigation.openBundle(BUNDLE_ID)
            return
          }
        } catch {}
        try { ctx.get?.('layout')?.selectPanel?.('plugins') } catch {}
      }

      function useConfiguredTranslation() {
        const snapshot = useFormSnapshot(form)
        const effort = snapshot?.value?.reasoningEffort
        const model = snapshot?.value?.translationModel
        return {
          snapshot,
          model: typeof model === 'string' ? model : '',
          effort: typeof effort === 'string' ? effort : '',
        }
      }

      function ReasoningBody(props) {
        const { text, recordId, preview, sessionId, renderMarkdown, t } = props
        const config = useConfiguredTranslation()
        const [phase, setPhase] = React.useState('idle')
        const [view, setView] = React.useState('original')
        const [translated, setTranslated] = React.useState('')
        const [selectionNote, setSelectionNote] = React.useState('')
        const [failure, setFailure] = React.useState('')
        const sequence = React.useRef(0)
        const alive = React.useRef(true)
        const primaryRef = React.useRef(null)
        const translationRef = React.useRef(null)
        const focusAfterClick = React.useRef(false)

        React.useEffect(() => {
          alive.current = true
          return () => { alive.current = false; sequence.current += 1 }
        }, [])

        React.useEffect(() => {
          sequence.current += 1
          setPhase('idle')
          setView('original')
          setTranslated('')
          setSelectionNote('')
          setFailure('')
        }, [text, recordId, sessionId])

        React.useEffect(() => {
          if (!focusAfterClick.current) return
          if (phase === 'done') {
            focusAfterClick.current = false
            translationRef.current?.focus?.()
          } else if (phase === 'error') {
            focusAfterClick.current = false
            primaryRef.current?.focus?.()
          }
        }, [phase])

        const translateNow = async () => {
          if (phase === 'loading') return
          focusAfterClick.current = true
          const run = ++sequence.current
          setFailure('')
          setView('original')
          setPhase('loading')
          try {
            const state = await rpc('state', {})
            if (!alive.current || run !== sequence.current) return
            const selection = state && state.translation
            if (!selection || selection.available !== true) {
              setPhase('error')
              setFailure(failureText(t, selection && selection.reasonCode ? selection.reasonCode : 'UNAVAILABLE'))
              return
            }
            const provider = typeof selection.provider === 'string' ? selection.provider : ''
            const model = typeof selection.model === 'string' ? selection.model : ''
            const effort = typeof selection.reasoningEffort === 'string' ? selection.reasoningEffort : ''
            const note = selectionLabel(t, selection)
            const cachedAfterState = readCache(cacheKey(sessionId, recordId, provider, model, effort, text))
            if (cachedAfterState !== undefined) {
              setTranslated(cachedAfterState)
              setSelectionNote(note)
              setPhase('done')
              setView('translation')
              return
            }
            const result = await rpc('translate', { request: { text } })
            if (!alive.current || run !== sequence.current) return
            if (!result || result.ok !== true) {
              setPhase('error')
              setFailure(failureText(t, result && result.code))
              return
            }
            const returnedProvider = typeof result.provider === 'string' ? result.provider : provider
            const returnedModel = typeof result.model === 'string' ? result.model : model
            const returnedEffort = typeof result.effort === 'string' ? result.effort : effort
            writeCache(cacheKey(sessionId, recordId, returnedProvider, returnedModel, returnedEffort, text), result.text)
            setTranslated(result.text)
            setSelectionNote(note)
            setPhase('done')
            setView('translation')
          } catch (error) {
            if (!alive.current || run !== sequence.current) return
            setPhase('error')
            setFailure(error && error.code === 'NO_RPC' ? t('errorNetwork') : t('errorGeneric'))
          }
        }

        const toolbar = []
        if (phase === 'done') {
          toolbar.push(h('div', {
            key: 'view',
            role: 'group',
            'aria-label': t('viewToggle'),
            className: 'dsh-tct-row',
          }, [
            h('button', {
              key: 'original',
              type: 'button',
              className: 'dsh-tct-button',
              'aria-pressed': view === 'original',
              'data-dsh-trajectory-translation-action': 'show-original',
              onClick: () => { setView('original') },
            }, t('original')),
            h('button', {
              key: 'translation',
              ref: translationRef,
              type: 'button',
              className: 'dsh-tct-button',
              'aria-pressed': view === 'translation',
              'data-dsh-trajectory-translation-action': 'show-translation',
              onClick: () => { setView('translation') },
            }, t('translation')),
          ]))
          if (selectionNote !== '') {
            toolbar.push(h('span', { key: 'used', className: 'dsh-tct-note' },
              selectionNote))
          }
          toolbar.push(h('button', {
            key: 'settings',
            type: 'button',
            className: 'dsh-tct-link',
            'data-dsh-trajectory-translation-action': 'settings',
            onClick: openSettings,
          }, t('settingsLink')))
        } else {
          const loading = phase === 'loading'
          const failed = phase === 'error'
          toolbar.push(h('button', {
            key: 'primary',
            ref: primaryRef,
            type: 'button',
            className: loading ? 'dsh-tct-button' : 'dsh-tct-button dsh-tct-action-primary',
            title: loading ? undefined : t('translateTitle'),
            'aria-disabled': loading ? 'true' : undefined,
            'aria-busy': loading ? 'true' : undefined,
            'data-dsh-trajectory-translation-action': loading ? 'translating' : failed ? 'retry' : 'translate',
            onClick: loading ? undefined : () => { void translateNow() },
          }, loading ? t('loading') : failed ? t('retry') : t('translateToChinese')))
          if (loading) {
            toolbar.push(h('span', {
              key: 'loading-status',
              className: 'dsh-tct-sr-only',
              role: 'status',
              'data-dsh-trajectory-translation-status': 'loading',
            }, t('loading')))
          } else if (failed) {
            toolbar.push(h('span', {
              key: 'failure',
              className: 'dsh-tct-error',
              role: 'status',
              'data-dsh-trajectory-translation-status': 'error',
            }, failure))
            toolbar.push(h('button', {
              key: 'settings',
              type: 'button',
              className: 'dsh-tct-link',
              'data-dsh-trajectory-translation-action': 'settings',
              onClick: openSettings,
            }, t('settingsLink')))
          } else {
            if (config.model !== '') {
              toolbar.push(h('span', { key: 'note', className: 'dsh-tct-note' },
                t('providerNote', { model: config.model, effort: effortText(t, config.effort) })))
            }
            toolbar.push(h('button', {
              key: 'settings',
              type: 'button',
              className: 'dsh-tct-link',
              'data-dsh-trajectory-translation-action': 'settings',
              onClick: openSettings,
            }, t('settingsLink')))
          }
        }

        const shownText = phase === 'done' && view === 'translation' ? translated : text
        return h('div', {
          className: 'dsh-tct-root',
          'data-dsh-trajectory-translation': 'body',
          'data-dsh-trajectory-translation-preview': preview ? 'true' : undefined,
          'data-dsh-trajectory-translation-phase': phase,
        },
        h('style', { key: 'style' }, CSS),
        h('div', { key: 'toolbar', className: 'dsh-tct-toolbar' }, toolbar),
        h('div', {
          key: 'body',
          className: 'dsh-tct-body',
          'data-dsh-trajectory-translation-view': phase === 'done' && view === 'translation' ? 'translation' : 'original',
        }, renderMarkdown(shownText)))
      }

      function RecordSummary(props) {
        const { recordId, kind, toolName, settled, text, sessionId, renderMarkdown, t } = props
        const contentKey = summaryCacheKey(sessionId, recordId, kind, toolName, text)
        const [state, setState] = React.useState({ cacheKey: '', phase: 'loading', summary: '', error: '' })
        const [attempt, setAttempt] = React.useState(0)
        const sequence = React.useRef(0)

        React.useEffect(() => {
          const run = ++sequence.current
          let cancelled = false
          const cleanup = () => {
            cancelled = true
            sequence.current += 1
          }
          if (!settled) {
            setState({ cacheKey: contentKey, phase: 'waiting', summary: '', error: '' })
            return cleanup
          }
          const cached = readCache(contentKey)
          if (cached !== undefined) {
            setState({ cacheKey: contentKey, phase: 'done', summary: cached, error: '' })
            return cleanup
          }
          setState({ cacheKey: contentKey, phase: 'loading', summary: '', error: '' })
          let task = summaryInflight.get(contentKey)
          if (task === undefined) {
            task = rpc('summarize', { request: { text, kind, toolName, settled: true } }).then((result) => {
              if (result && result.ok === true && typeof result.text === 'string' && result.text.trim() !== '') {
                writeCache(contentKey, result.text)
                return { ok: true, text: result.text }
              }
              return {
                ok: false,
                code: result && typeof result.code === 'string' ? result.code : 'FAILED',
              }
            }).catch((error) => ({
              ok: false,
              code: error && error.code === 'NO_RPC' ? 'NO_RPC' : 'NETWORK',
            })).finally(() => {
              if (summaryInflight.get(contentKey) === task) summaryInflight.delete(contentKey)
            })
            summaryInflight.set(contentKey, task)
          }
          task.then((result) => {
            if (cancelled || sequence.current !== run) return
            if (result.ok === true) {
              setState({ cacheKey: contentKey, phase: 'done', summary: result.text, error: '' })
            } else {
              setState({ cacheKey: contentKey, phase: 'error', summary: '', error: result.code })
            }
          })
          return cleanup
        }, [contentKey, settled, text, kind, toolName, sessionId, attempt])

        const cachedOnRender = settled && state.cacheKey !== contentKey
          ? readCache(contentKey)
          : undefined
        const phase = !settled
          ? 'waiting'
          : state.cacheKey === contentKey
            ? state.phase === 'waiting' ? 'loading' : state.phase
            : cachedOnRender !== undefined ? 'done' : 'loading'
        const summaryText = phase === 'done'
          ? state.cacheKey === contentKey ? state.summary : cachedOnRender
          : ''
        const children = [h('style', { key: 'style' }, CSS)]
        if (phase === 'waiting') {
          children.push(h('p', {
            key: 'waiting',
            className: 'dsh-tct-summary-status',
            role: 'status',
          }, t('summaryWaiting')))
        } else if (phase === 'loading') {
          children.push(h('p', {
            key: 'loading',
            className: 'dsh-tct-summary-status',
            role: 'status',
          }, t('summaryLoading')))
        } else if (phase === 'error') {
          children.push(h('div', { key: 'error', className: 'dsh-tct-summary-status' }, [
            h('p', {
              key: 'message',
              className: 'dsh-tct-error',
              role: 'status',
            }, summaryFailureText(t, state.error)),
            h('div', { key: 'actions', className: 'dsh-tct-row' }, [
              h('button', {
                key: 'retry',
                type: 'button',
                className: 'dsh-tct-button dsh-tct-action-primary',
                'data-dsh-trajectory-summary-action': 'retry',
                onClick: () => { setAttempt(value => value + 1) },
              }, t('retry')),
              h('button', {
                key: 'settings',
                type: 'button',
                className: 'dsh-tct-link',
                'data-dsh-trajectory-summary-action': 'settings',
                onClick: openSettings,
              }, t('settingsLink')),
            ]),
          ]))
        } else {
          children.push(h('div', {
            key: 'content',
            className: 'dsh-tct-summary-text',
            'data-dsh-trajectory-summary-view': '',
          }, renderMarkdown(summaryText)))
          children.push(h('p', { key: 'saved', className: 'dsh-tct-summary-meta' }, t('summarySaved')))
          children.push(h('button', {
            key: 'settings',
            type: 'button',
            className: 'dsh-tct-link',
            'data-dsh-trajectory-summary-action': 'settings',
            onClick: openSettings,
          }, t('settingsLink')))
        }

        return h('div', {
          className: 'dsh-tct-summary',
          'data-dsh-trajectory-summary': 'root',
          'data-dsh-trajectory-summary-phase': phase,
          'aria-busy': phase === 'loading' ? 'true' : undefined,
        }, children)
      }

      function SettingsView(props) {
        const { t } = props
        const snapshot = useFormSnapshot(form)
        const [remoteState, setRemoteState] = React.useState(null)
        const [checking, setChecking] = React.useState(true)
        const [loadError, setLoadError] = React.useState('')
        const [saving, setSaving] = React.useState(false)
        const [notice, setNotice] = React.useState('')
        const [noticeRow, setNoticeRow] = React.useState('')
        const [tests, setTests] = React.useState({})
        const testRuns = React.useRef({ translation: 0, summary: 0 })
        const alive = React.useRef(true)

        React.useEffect(() => {
          alive.current = true
          void (async () => {
            setChecking(true)
            setLoadError('')
            try {
              const value = await rpc('state', {})
              if (!alive.current) return
              if (value && typeof value === 'object' && value.catalog) setRemoteState(value)
              else setLoadError('The state response has no model catalog')
            } catch (error) {
              if (alive.current) setLoadError(error && error.message ? error.message : 'Could not load the model catalog')
            } finally {
              if (alive.current) setChecking(false)
            }
          })()
          return () => { alive.current = false }
        }, [])

        const values = snapshot?.value ?? {}
        const catalog = remoteState?.catalog
        const groups = Array.isArray(catalog?.groups) ? catalog.groups : []

        const configuredTranslationProvider = typeof values.translationProvider === 'string' ? values.translationProvider : ''
        const configuredTranslationModel = typeof values.translationModel === 'string' ? values.translationModel : ''
        const hasTranslationModel = configuredTranslationProvider !== '' || configuredTranslationModel !== ''
        const translationProvider = hasTranslationModel ? configuredTranslationProvider : (remoteState?.translation?.provider ?? '')
        const translationModel = hasTranslationModel ? configuredTranslationModel : (remoteState?.translation?.model ?? '')

        const configuredSummaryProvider = typeof values.summaryProvider === 'string' ? values.summaryProvider : ''
        const configuredSummaryModel = typeof values.summaryModel === 'string' ? values.summaryModel : ''
        const hasSummaryModel = configuredSummaryProvider !== '' || configuredSummaryModel !== ''
        const summaryProvider = hasSummaryModel ? configuredSummaryProvider : (remoteState?.summary?.provider ?? '')
        const summaryModel = hasSummaryModel ? configuredSummaryModel : (remoteState?.summary?.model ?? '')

        const disabled = saving || !snapshot || snapshot.status !== 'ready' || !snapshot.writable
          || checking || loadError !== '' || !remoteState

        const describeChoice = (provider, model, storedEffort) => {
          const group = groups.find(candidate => candidate?.id === provider)
          const entry = group?.models?.find(candidate => candidate?.id === model)
          const efforts = Array.isArray(entry?.reasoning?.efforts) ? entry.reasoning.efforts : []
          const defaultEffort = typeof entry?.reasoning?.defaultEffort === 'string' ? entry.reasoning.defaultEffort : ''
          const stored = typeof storedEffort === 'string' ? storedEffort : ''
          let effort = ''
          if (efforts.length > 0) {
            if (efforts.some(candidate => candidate.id === stored)) effort = stored
            else if (stored !== '') effort = stored
            else effort = efforts.some(candidate => candidate.id === defaultEffort) ? defaultEffort : (efforts[0]?.id ?? '')
          }
          let issue = null
          if (!checking && loadError === '' && remoteState) {
            if (entry === undefined) issue = 'UNAVAILABLE'
            else if (efforts.length === 0 && stored !== '') issue = 'UNSUPPORTED_EFFORT'
            else if (efforts.length > 0 && !efforts.some(candidate => candidate.id === effort)) issue = 'UNSUPPORTED_EFFORT'
          }
          return {
            group,
            entry,
            efforts,
            defaultEffort,
            effort,
            effortOption: efforts.find(candidate => candidate.id === effort),
            issue,
          }
        }

        const translationChoice = describeChoice(translationProvider, translationModel, values.reasoningEffort)
        const summaryChoice = describeChoice(summaryProvider, summaryModel, values.summaryReasoningEffort)

        const setTest = (row, value) => {
          setTests(previous => {
            const next = { ...previous }
            if (value === undefined || value === null) delete next[row]
            else next[row] = value
            return next
          })
        }

        const clearTest = (row) => {
          testRuns.current[row] += 1
          setTest(row, null)
        }

        const saveFields = async (row, operations) => {
          if (operations.length === 0) return
          setSaving(true)
          setNoticeRow(row)
          setNotice(t('saving'))
          try {
            let accepted = true
            for (const [field, value] of operations) {
              const ok = await form.set(field, value)
              if (!ok) accepted = false
            }
            if (alive.current) setNotice(accepted ? t('saved') : t('saveFailed'))
          } catch {
            if (alive.current) setNotice(t('saveFailed'))
          } finally {
            if (alive.current) setSaving(false)
          }
        }

        const changeModel = (row, rawValue) => {
          if (disabled) return
          const next = decodeModelChoice(rawValue)
          if (!next) return
          const fields = SETTINGS_FIELDS[row]
          const entry = groups.find(group => group?.id === next.provider)?.models?.find(model => model?.id === next.model)
          if (!entry) return
          const efforts = Array.isArray(entry.reasoning?.efforts) ? entry.reasoning.efforts : []
          const currentStored = typeof values[fields.effort] === 'string' ? values[fields.effort] : ''
          let nextEffort = currentStored
          if (efforts.length === 0) nextEffort = ''
          else if (!efforts.some(effort => effort.id === nextEffort)) {
            const preferred = entry.reasoning?.defaultEffort
            nextEffort = efforts.some(effort => effort.id === preferred) ? preferred : efforts[0].id
          }
          clearTest(row)
          const operations = [[fields.provider, next.provider], [fields.model, next.model]]
          if (nextEffort !== currentStored) operations.push([fields.effort, nextEffort])
          void saveFields(row, operations)
        }

        const changeEffort = (row, nextEffort) => {
          if (disabled) return
          clearTest(row)
          void saveFields(row, [[SETTINGS_FIELDS[row].effort, nextEffort]])
        }

        const runTest = async (row) => {
          if (disabled) return
          const choice = row === 'translation' ? translationChoice : summaryChoice
          if (!choice.entry) {
            setTest(row, { status: 'error', message: t('linkTestNoModel') })
            return
          }
          const provider = row === 'translation' ? translationProvider : summaryProvider
          const model = row === 'translation' ? translationModel : summaryModel
          const run = ++testRuns.current[row]
          setTest(row, { status: 'testing' })
          const started = performance.now()
          try {
            const result = await rpc('test', { request: { provider, model, reasoningEffort: choice.effort } })
            if (testRuns.current[row] !== run) return
            if (result && result.ok === true) {
              const ms = typeof result.latencyMs === 'number' && Number.isFinite(result.latencyMs)
                ? Math.round(result.latencyMs)
                : Math.round(performance.now() - started)
              setTest(row, { status: 'ok', message: t('linkTestSuccess', { ms }) })
            } else {
              setTest(row, {
                status: 'error',
                code: result && typeof result.code === 'string' ? result.code : '',
                detail: result && typeof result.message === 'string' ? result.message : '',
                message: t('linkTestFailed', { reason: linkFailureText(t, result && result.code) }),
              })
            }
          } catch (error) {
            if (testRuns.current[row] !== run) return
            const code = error && error.code === 'NO_RPC' ? 'NETWORK' : 'FAILED'
            setTest(row, {
              status: 'error',
              code,
              detail: error && typeof error.message === 'string' ? error.message : '',
              message: t('linkTestFailed', {
                reason: linkFailureText(t, code),
              }),
            })
          }
        }

        const renderModelOptions = (provider, model, choice) => {
          const options = []
          const modelValue = encodeModelChoice(provider, model)
          if (!choice.entry && (provider !== '' || model !== '')) {
            options.push(h('option', {
              key: 'current-unavailable',
              value: modelValue,
              disabled: true,
            }, `${provider} / ${model} · ${t('modelUnavailableOption')}`))
          }
          for (const group of groups) {
            const models = Array.isArray(group?.models) ? group.models : []
            if (models.length === 0) continue
            options.push(h('optgroup', { key: group.id, label: group.name },
              models.map(entry => h('option', {
                key: entry.id,
                value: encodeModelChoice(group.id, entry.id),
                title: entry.description,
              }, entry.name))))
          }
          return options
        }

        const renderEffortOptions = (choice) => {
          if (choice.efforts.length === 0) {
            return [h('option', { key: 'none', value: '' }, t('noReasoningEffort'))]
          }
          const options = []
          if (choice.effort !== '' && !choice.efforts.some(effort => effort.id === choice.effort)) {
            options.push(h('option', {
              key: 'current-unavailable',
              value: choice.effort,
              disabled: true,
            }, `${choice.effort} · ${t('modelUnavailableOption')}`))
          }
          for (const effort of choice.efforts) {
            options.push(h('option', {
              key: effort.id,
              value: effort.id,
              title: effort.description,
            }, effortText(t, effort.id, effort.name)))
          }
          return options
        }

        const renderRow = (row, provider, model, choice, modelLabel, effortLabel, help) => {
          const test = tests[row]
          const testBusy = test?.status === 'testing'
          const modelValue = encodeModelChoice(provider, model)
          const effortValue = choice.efforts.length === 0 ? '' : choice.effort
          const description = choice.effortOption?.description || effortDescription(t, choice.effort)
          const modelId = `dsh-tct-${row}-model`
          const effortId = row === 'translation' ? 'dsh-tct-reasoning-effort' : 'dsh-tct-summary-reasoning-effort'
          return h('div', {
            key: row,
            className: 'dsh-tct-field',
            'data-dsh-trajectory-settings-row': row,
          },
          h('div', { className: 'dsh-tct-option-row' },
            h('div', { className: 'dsh-tct-option-pair' },
              h('label', { htmlFor: modelId }, modelLabel),
              h('select', {
                id: modelId,
                className: 'dsh-tct-select dsh-tct-select-model',
                [`data-dsh-trajectory-${row}-model`]: '',
                value: modelValue,
                disabled,
                onChange: (event) => { changeModel(row, event.target.value) },
              }, renderModelOptions(provider, model, choice))),
            h('div', { className: 'dsh-tct-option-pair' },
              h('label', { htmlFor: effortId }, effortLabel),
              h('select', {
                id: effortId,
                className: 'dsh-tct-select dsh-tct-select-effort',
                [`data-dsh-trajectory-${row}-effort`]: '',
                value: effortValue,
                disabled: disabled || choice.entry === undefined || choice.efforts.length === 0,
                onChange: (event) => { changeEffort(row, event.target.value) },
              }, renderEffortOptions(choice))),
            h('button', {
              type: 'button',
              className: 'dsh-tct-button',
              [`data-dsh-trajectory-${row}-test`]: '',
              disabled: disabled || choice.entry === undefined || choice.issue !== null || testBusy,
              'aria-busy': testBusy ? 'true' : undefined,
              onClick: () => { void runTest(row) },
            }, testBusy ? t('linkTesting') : t('linkTest')),
            test && test.status !== 'testing' && h('span', {
              key: 'test-result',
              className: 'dsh-tct-test-result ' + (test.status === 'ok' ? 'dsh-tct-ok' : 'dsh-tct-error'),
              role: 'status',
              'data-dsh-trajectory-test-status': test.status,
              'data-dsh-trajectory-test-code': test.status === 'ok' ? 'OK' : (test.code ?? ''),
              'data-dsh-trajectory-test-detail': test.status === 'ok' ? '' : (test.detail ?? ''),
            }, test.message)),
          h('span', { className: 'dsh-tct-muted' }, help),
          description !== '' && h('span', { className: 'dsh-tct-muted' }, description),
          choice.issue !== null && h('span', { className: 'dsh-tct-error', role: 'status' },
            linkFailureText(t, choice.issue)),
          noticeRow === row && notice !== '' && h('span', {
            className: notice === t('saveFailed') ? 'dsh-tct-error' : 'dsh-tct-muted',
            role: 'status',
          }, notice))
        }

        return h('section', {
          className: 'dsh-tct-settings',
          'data-dsh-trajectory-translation': 'settings',
          'aria-label': t('settingsTitle'),
        },
        h('style', { key: 'style' }, CSS),
        h('h3', { key: 'title', className: 'dsh-tct-settings-title' }, t('settingsTitle')),
        h('p', { key: 'intro' }, t('settingsIntro')),
        remoteState?.compatibility?.trajectory
          && remoteState.compatibility.trajectory.ok !== true
          && remoteState.compatibility.trajectory.state !== 'pending'
          && h('div', {
            key: 'trajectory-compatibility',
            className: 'dsh-tct-compat-warning',
            role: 'status',
            'data-dsh-trajectory-compatibility': 'degraded',
          }, [
            h('strong', { key: 'title' }, t('trajectoryCompatibilityTitle')),
            h('span', { key: 'body' }, t('trajectoryCompatibilityBody')),
            typeof remoteState.compatibility.trajectory.reason === 'string'
              && remoteState.compatibility.trajectory.reason !== ''
              && h('span', { key: 'reason', className: 'dsh-tct-muted' },
                t('trajectoryCompatibilityReason', { reason: remoteState.compatibility.trajectory.reason })),
          ]),
        !form || (snapshot && snapshot.status === 'unavailable')
          ? h('p', { key: 'config-unavailable', className: 'dsh-tct-error' }, t('configUnavailable'))
          : snapshot?.status === 'loading'
            ? h('p', { key: 'loading-config', className: 'dsh-tct-muted' }, t('loadingConfig'))
            : null,
        snapshot && snapshot.status === 'ready' && !snapshot.writable
          ? h('p', { key: 'unwritable', className: 'dsh-tct-error' }, t('unwritable'))
          : null,
        checking && h('p', { key: 'models-loading', className: 'dsh-tct-muted' }, t('modelsLoading')),
        loadError !== '' && h('p', { key: 'models-error', className: 'dsh-tct-error' }, t('modelsFailed') + ' ' + loadError),
        !checking && loadError === '' && remoteState && groups.length === 0
          && h('p', { key: 'no-models', className: 'dsh-tct-error' }, t('noLinkedModels')),
        renderRow(
          'translation',
          translationProvider,
          translationModel,
          translationChoice,
          t('translationModelLabel'),
          t('translationEffortLabel'),
          t('translationEffortHelp'),
        ),
        renderRow(
          'summary',
          summaryProvider,
          summaryModel,
          summaryChoice,
          t('summaryModelLabel'),
          t('summaryEffortLabel'),
          t('summaryEffortHelp'),
        ),
        h('p', { key: 'privacy' }, t('privacyNote')),
        h('p', { key: 'cost', className: 'dsh-tct-muted' }, t('costNote')))
      }

      ctx.slots.inject('conversation.trajectory.reasoning.body', () => ctx.slots.register({
        name: 'conversation.trajectory.reasoning.body',
        priority: 50,
        locale: NS,
      }, ReasoningBody))

      ctx.slots.inject('conversation.trajectory.record.summary', () => ctx.slots.register({
        name: 'conversation.trajectory.record.summary',
        priority: 50,
        locale: NS,
      }, RecordSummary))

      if (form) {
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: BUNDLE_ID,
          locale: NS,
        }, SettingsView))
      }
    }

    return module.exports
  },
})
