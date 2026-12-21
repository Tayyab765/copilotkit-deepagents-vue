/** Page group "interact": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const C = 'my-copilot-app/src/components/interact';
const P = 'my-copilot-app/src/pages';
const I = 'my-copilot-app/src/pages/interrupts';
const B = 'backend/agents';

export const PAGES_INTERACT: PageDefinition[] = [
  {
    id: 'shared-state', name: 'Shared State (Vue)', videoName: 'SharedState', videoFile: '12-SharedState',
    docPath: 'shared-state', route: '/shared-state',
    ideFile: `${C}/shared-state/SharedWorkspace.vue`, startLine: 1, endLine: 36,
    extraTabs: [
      { filePath: `${B}/shared_state.py`, startLine: 1, endLine: 26 },
      { filePath: `${P}/SharedStateApp.vue`, startLine: 1, endLine: 12 },
    ],
    prompt: 'Please remember that my favourite colour is green.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'shared-state-rendering', name: 'Render agent state in your app (Vue)', videoName: 'SharedStateRendering', videoFile: '13-SharedStateRendering',
    docPath: 'shared-state/rendering-in-app', route: '/shared-state-rendering',
    ideFile: `${C}/rendering/Canvas.vue`, startLine: 1, endLine: 53,
    extraTabs: [{ filePath: `${P}/RenderingInAppApp.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Mark the prototype item as done.', // the doc's own check step
    waitAfterPromptMs: 8000,
    // The doc promises the prototype item's data-done flips to true on the canvas.
    expectUi: [{ name: 'prototype-done', selector: 'li[data-done="true"]', text: 'Build a prototype' }],
  },
  {
    id: 'shared-state-streaming', name: 'State Streaming (Vue)', videoName: 'SharedStateStreaming', videoFile: '14-SharedStateStreaming',
    docPath: 'shared-state/streaming', route: '/shared-state-streaming',
    ideFile: `${P}/interact/shared-state-streaming/components/StreamingDocument.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${B}/state_streaming.py`, startLine: 1, endLine: 64 },
      { filePath: `${P}/interact/shared-state-streaming/App.vue`, startLine: 1, endLine: 12 },
    ],
    prompt: 'Draft a short document about the sea.', // the doc's own check step
    waitAfterPromptMs: 5000,
  },
  {
    id: 'shared-state-readonly', name: 'Agent Read-Only Context (Vue)', videoName: 'SharedStateReadonly', videoFile: '15-SharedStateReadonly',
    docPath: 'shared-state/agent-readonly', route: '/shared-state-readonly',
    ideFile: `${C}/readonly/WorkspaceContext.vue`, startLine: 1, endLine: 15,
    extraTabs: [{ filePath: `${P}/AgentReadonlyApp.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Which workspace am I in right now?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'hitl', name: 'HITL Overview (Vue)', videoName: 'HumanInTheLoop', videoFile: '16-HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '/hitl',
    ideFile: `${C}/hitl/MeetingApproval.vue`, startLine: 1, endLine: 17,
    extraTabs: [
      { filePath: `${B}/interrupt_agent.py`, startLine: 1, endLine: 36 },
      { filePath: `${C}/hitl/TimePickerCard.vue`, startLine: 1, endLine: 18 },
    ],
    prompt: 'Please book an onboarding call with the sales team, my name is Sam.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'use-interrupt', name: 'Pausing the Agent for Input (Vue)', videoName: 'UseInterrupt', videoFile: '17-UseInterrupt',
    docPath: 'human-in-the-loop/useInterrupt', route: '/use-interrupt',
    ideFile: `${I}/use-interrupt/components/MeetingChat.vue`, startLine: 1, endLine: 35,
    extraTabs: [
      { filePath: `${B}/interrupt_agent.py`, startLine: 1, endLine: 36 },
      { filePath: `${I}/use-interrupt/App.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Book a call with Alice about the roadmap.', // the doc's own check step: "Ask the agent to book a call."
    waitAfterPromptMs: 5000,
  },
  {
    id: 'headless-interrupts', name: 'Headless Interrupts (Vue)', videoName: 'HeadlessInterrupts', videoFile: '18-HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless', route: '/headless-interrupts',
    ideFile: `${I}/headless/components/HeadlessInterruptPanel.vue`, startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: `${I}/headless/components/ApprovalPanel.vue`, startLine: 1, endLine: 16 },
      { filePath: `${I}/headless/App.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Prepare the governed action.', // the doc's kickOff() text, sent by its Start button
    waitAfterPromptMs: 5000,
  },
  {
    id: 'governed-actions', name: 'Governed Actions (Vue)', videoName: 'GovernedActions', videoFile: '19-GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: `${C}/governed/GovernedActionTool.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${C}/governed/GovernedActionCard.vue`, startLine: 1, endLine: 44 },
      { filePath: `${C}/governed/GovernedActionApproval.vue`, startLine: 1, endLine: 58 },
      { filePath: `${P}/GovernedActionsApp.vue`, startLine: 1, endLine: 14 },
    ],
    prompt: 'Send an email to bob at example dot com saying hi. Before sending, call approve_governed_action with id a1, summary Send email to Bob, tool send_email, reference POL-7, verdict require_approval.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'webmcp', name: 'WebMCP (Vue)', videoName: 'WebMcp', videoFile: '20-WebMcp',
    docPath: 'webmcp', route: '/webmcp',
    ideFile: `${C}/webmcp/OrderSearch.vue`, startLine: 1, endLine: 23,
    extraTabs: [{ filePath: `${P}/WebmcpApp.vue`, startLine: 1, endLine: 13 }],
    prompt: 'Use the searchOrders tool to find my open orders.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'subagents', name: 'Sub-Agents (Vue)', videoName: 'SubAgents', videoFile: '21-SubAgents',
    docPath: 'multi-agent/subagents', route: '/subagents',
    ideFile: `${P}/SubagentsApp.vue`, startLine: 1, endLine: 11,
    prompt: 'Write a short paragraph about why the sky is blue.',
    waitAfterPromptMs: 15000,
  },
];
