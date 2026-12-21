/**
 * Deterministic additions to the shipped Trajectory client bundle:
 *  - a slot for the completed reasoning body (original / translation switch);
 *  - an AI-summary tab and a slot that renders one record's summary content.
 *
 * DSH 0.3.0-rc.4 ships Trajectory as a pre-bundled artifact (byte-identical to
 * the rc.3 bundle this patch was developed against), so this patch is
 * deliberately textual and asserts every anchor before changing the source.
 */
export const TRAJECTORY_MODULE_ID = '@deepseek-ai/dsh-client-ui-trajectory'

const ORIGINAL_CHILDREN = 'children:{"conversation.trajectory.images":{kind:`single`,scope:`session`}}'
const PATCHED_CHILDREN = [
  'children:{"conversation.trajectory.images":{kind:`single`,scope:`session`}',
  ',"conversation.trajectory.reasoning.body":{kind:`single`,scope:`session`}',
  ',"conversation.trajectory.record.summary":{kind:`single`,scope:`session`}}',
].join('')

const ORIGINAL_REASONING = 'thinkingExpanded&&(0,react_jsx_runtime.jsx)(MarkdownFragment,{text:record.cell.thinkingDetail,rendered,preview,variant:`compact`,t})'
const PATCHED_REASONING = [
  'thinkingExpanded&&(stateOf(record)===`complete`?',
  '(0,react_jsx_runtime.jsx)(`div`,{className:preview?TrajectoryTable_module_css_default.markdownPreview:TrajectoryTable_module_css_default.markdownPayload,children:',
  'renderSlot(`conversation.trajectory.reasoning.body`,{',
  'recordId:trajectoryRecordId(record.cell),text:record.cell.thinkingDetail,preview,',
  'renderMarkdown:value=>(0,react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.MarkdownText,{text:value,labels:markdownLabels(t),variant:`compact`})',
  '},{fallback:(0,react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.MarkdownText,{text:record.cell.thinkingDetail,labels:markdownLabels(t),variant:`compact`})})',
  '}):(0,react_jsx_runtime.jsx)(MarkdownFragment,{text:record.cell.thinkingDetail,rendered,preview,variant:`compact`,t}))',
].join('')

const SUMMARY_LOCALE_LABELS = [
  ['"tab.summary":`概述`', '"tab.summary":`概述`,"tab.aiSummary":`总结`'],
  ['"tab.summary":`Summary`', '"tab.summary":`Summary`,"tab.aiSummary":`Summary`'],
  ['"tab.summary":`概要`', '"tab.summary":`概要`,"tab.aiSummary":`要約`'],
  ['"tab.summary":`Resumen`', '"tab.summary":`Resumen`,"tab.aiSummary":`Síntesis`'],
  ['"tab.summary":`Résumé`', '"tab.summary":`Résumé`,"tab.aiSummary":`Synthèse`'],
  ['"tab.summary":`Zusammenfassung`', '"tab.summary":`Zusammenfassung`,"tab.aiSummary":`Kurzfassung`'],
  ['"tab.summary":`Резюме`', '"tab.summary":`Резюме`,"tab.aiSummary":`Краткий итог`'],
  ['"tab.summary":`Resumo`', '"tab.summary":`Resumo`,"tab.aiSummary":`Síntese`'],
]

const ORIGINAL_MARKDOWN_TABS_END = '...record.cell.messageSource===void 0?[]:[{id:`source`,labelKey:`tab.source`}]];return['
const PATCHED_MARKDOWN_TABS_END = '...record.cell.messageSource===void 0?[]:[{id:`source`,labelKey:`tab.source`}],...record.cell.kind===`message`?[{id:`ai-summary`,labelKey:`tab.aiSummary`}]:[]];return['

const ORIGINAL_TOOL_TABS_END = '{id:`schema`,labelKey:`tab.schema`},{id:`timing`,labelKey:`tab.timing`}]}function recordDisplayText(cell,t)'
const PATCHED_TOOL_TABS_END = '{id:`schema`,labelKey:`tab.schema`},{id:`timing`,labelKey:`tab.timing`},{id:`ai-summary`,labelKey:`tab.aiSummary`}]}function recordDisplayText(cell,t)'

const ORIGINAL_RECORD_DISPLAY = 'function recordDisplayText(cell,t)'
const RECORD_SUMMARY_MATERIAL = [
  'function recordSummaryMaterial(record){',
  'const cell=record.cell;const sections=[];',
  'const push=(label,value)=>{if(value===void 0||value.trim()===``)return;sections.push(label+`:\\n`+value)};',
  'if(cell.kind===`message`){push(`Assistant reasoning`,cell.thinkingDetail);push(`Assistant reply`,cell.outputDetail)}',
  'else{push(`Tool name`,cell.toolName);push(`Input`,cell.inputDetail);push(`Result`,cell.outputDetail??cell.result)}',
  'const calls=cell.sourceBlocks?.filter(block=>block.type===`tool-call`).map(block=>block.toolName??`unnamed tool`)??[];',
  'if(calls.length>0)sections.push(`${cell.kind===`message`?`Tool calls requested`:`Nested tool calls requested`}:\\n${calls.join(`, `)}`);',
  'if(cell.isError)sections.push(`Recorded status: error`);',
  'return sections.join(`\\n\\n`)||cell.text||`No textual content was recorded for this record.`}',
].join('')

const ORIGINAL_TIMING_CHILD = '!promptSelected&&selected!==void 0&&activeTab===`timing`&&(0,react_jsx_runtime.jsx)(RecordTiming,{record:selected,t})]'
const SUMMARY_CHILD = [
  '!promptSelected&&selected!==void 0&&activeTab===`timing`&&(0,react_jsx_runtime.jsx)(RecordTiming,{record:selected,t}),',
  '!promptSelected&&selected!==void 0&&activeTab===`ai-summary`&&',
  '(0,react_jsx_runtime.jsx)(`div`,{className:TrajectoryTable_module_css_default.markdownPayload,children:',
  'renderSlot(`conversation.trajectory.record.summary`,{',
  'recordId:trajectoryRecordId(selected.cell),kind:selected.cell.kind,toolName:selected.cell.toolName,',
  'settled:stateOf(selected)!==`running`,text:recordSummaryMaterial(selected),',
  'renderMarkdown:value=>(0,react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.MarkdownText,{text:value,labels:markdownLabels(t)})',
  '})})]',
].join('')

function replaceOnce(source, before, after, label) {
  const first = source.indexOf(before)
  if (first < 0) throw new Error(`Trajectory bundle is not the expected 0.3.0-rc.4 artifact: ${label} was not found`)
  if (source.indexOf(before, first + before.length) >= 0) throw new Error(`Trajectory bundle contains more than one ${label}`)
  return source.slice(0, first) + after + source.slice(first + before.length)
}

/**
 * Add the Trajectory slots and the Summary tab to a bundled client module.
 * @param {string} source original bundled client.js text
 * @returns {string} patched client.js text
 */
export function patchTrajectoryClient(source) {
  let patched = replaceOnce(source, ORIGINAL_CHILDREN, PATCHED_CHILDREN, 'slot declaration')
  patched = replaceOnce(patched, ORIGINAL_REASONING, PATCHED_REASONING, 'reasoning body')
  for (const [before, after] of SUMMARY_LOCALE_LABELS) {
    patched = replaceOnce(patched, before, after, 'Summary locale label')
  }
  patched = replaceOnce(patched, ORIGINAL_MARKDOWN_TABS_END, PATCHED_MARKDOWN_TABS_END, 'assistant Summary tab')
  patched = replaceOnce(patched, ORIGINAL_TOOL_TABS_END, PATCHED_TOOL_TABS_END, 'tool Summary tab')
  patched = replaceOnce(patched, ORIGINAL_RECORD_DISPLAY, RECORD_SUMMARY_MATERIAL + ORIGINAL_RECORD_DISPLAY, 'summary material helper')
  patched = replaceOnce(patched, ORIGINAL_TIMING_CHILD, SUMMARY_CHILD, 'Summary tab content')
  return patched
}
