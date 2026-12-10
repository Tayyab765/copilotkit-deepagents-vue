/**
 * Page group "declarative": the Declarative generative UI pages (Components and surfaces and its sub-pages).
 * They sit in the Deep Agents sidebar (https://docs.copilotkit.ai/deepagents, Generative UI > Declarative) with a
 * Vue tab, not under /vue/deepagents, so docPath is a full URL. Each route runs on the Deep Agents runtime
 * (server.deepagents.ts, LangGraphAgent to sample_agent with CopilotKitMiddleware), the page's own path for an
 * existing setup ("Do step 3 only ... For a LangChain Python agent, add CopilotKitMiddleware").
 */
import { type PageDefinition } from '../core/types';

const D = 'my-copilot-app/src/pages/declarative';
const DOC = 'https://docs.copilotkit.ai/deepagents/generative-ui';
const AGENT = { filePath: 'backend/agents/sample_agent.py', startLine: 1, endLine: 16 };

export const PAGES_DECLARATIVE: PageDefinition[] = [
  {
    id: 'components', name: 'Components and surfaces (Vue)', videoName: 'Components', videoFile: '22-Components',
    docPath: `${DOC}/components`, route: '/components',
    ideFile: `${D}/components/App.vue`, startLine: 1, endLine: 18,
    extraTabs: [{ filePath: `${D}/components/main.ts`, startLine: 1, endLine: 7 }, AGENT],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    // The doc's prompt verbatim; the Deep Agent asks which product first (FINDINGS.md), so the reader answers it.
    prompts: ['Compare the Starter, Team, and Enterprise plans in a table', 'Any example plans are fine: make up the prices, seats and support, and render it with generative UI.'],
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'plans-table', selector: '.a2ui-surface table, [data-generative-ui-surface] table' }],
  },
  {
    id: 'surfaces', name: 'Surfaces (Vue)', videoName: 'Surfaces', videoFile: '23-Surfaces',
    docPath: `${DOC}/components/surfaces`, route: '/surfaces',
    ideFile: `${D}/surfaces/components/FeaturedProducts.vue`, startLine: 1, endLine: 19,
    extraTabs: [{ filePath: `${D}/surfaces/App.vue`, startLine: 1, endLine: 21 }, AGENT],
    prompt: 'Show me cheap running shoes',
    // The doc's prompt verbatim; the Deep Agent has no product source and asks for one (FINDINGS.md), so the reader gives products.
    prompts: ['Show me cheap running shoes', 'Use these example products: Road Runner $49, Trail Lite $59, City Jog $39 (imageUrl empty).'],
    waitAfterPromptMs: 5000,
    // The doc: "show me cheap running shoes" swaps the Featured Products row (a ProductCard in the page target).
    expectUi: [{ name: 'featured-cards', selector: 'main [data-generative-ui-surface] article' }],
  },
  {
    id: 'catalogs', name: 'Catalogs (Vue)', videoName: 'Catalogs', videoFile: '24-Catalogs',
    docPath: `${DOC}/components/catalogs`, route: '/catalogs',
    ideFile: `${D}/catalogs/shop-ui.ts`, startLine: 1, endLine: 21,
    extraTabs: [
      { filePath: `${D}/catalogs/components/ProductCard.vue`, startLine: 1, endLine: 11 },
      { filePath: `${D}/catalogs/App.vue`, startLine: 1, endLine: 12 },
    ],
    // The catalog's ProductCard copies values "from a product of a tool result"; the page gives no product tool, so the products are in the prompt.
    prompt: 'Show these running shoes as product cards in a product grid: Road Runner $49, Trail Lite $59, City Jog $39 (imageUrl empty).',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'product-cards', selector: 'article h4' }],
  },
  {
    id: 'standard-catalog', name: 'Standard catalog (Vue)', videoName: 'StandardCatalog', videoFile: '25-StandardCatalog',
    docPath: `${DOC}/components/standard-catalog`, route: '/standard-catalog',
    ideFile: `${D}/standard-catalog/App.vue`, startLine: 1, endLine: 11,
    extraTabs: [AGENT],
    prompt: 'Show Mercury, Venus, Earth and Mars in a table with their diameter in km.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'planets-table', selector: '.a2ui-surface table, [data-generative-ui-surface] table' }],
  },
  {
    id: 'state-and-actions', name: 'State and actions (Vue)', videoName: 'StateAndActions', videoFile: '26-StateAndActions',
    docPath: `${DOC}/components/state-and-actions`, route: '/state-and-actions',
    ideFile: `${D}/state-and-actions/shop-ui.ts`, startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: `${D}/state-and-actions/components/ProductCard.vue`, startLine: 1, endLine: 27 },
      { filePath: `${D}/state-and-actions/CartFunctions.vue`, startLine: 1, endLine: 11 },
    ],
    prompt: 'Show a ProductCard for the product with productId "trail-1" named Trail Runner.',
    waitAfterPromptMs: 5000,
    expectUi: [
      { name: 'card-in-cart', selector: 'article [data-in-cart]', text: 'In cart: 1' },
      { name: 'app-cart', selector: '[data-cart]', text: 'Cart: 1' },
    ],
  },
  {
    id: 'theming', name: 'Theming (Vue)', videoName: 'Theming', videoFile: '27-Theming',
    docPath: `${DOC}/components/theming`, route: '/theming',
    ideFile: `${D}/theming/App.vue`, startLine: 1, endLine: 17,
    extraTabs: [AGENT],
    prompt: 'Show a card with a short title, one sentence of text and a primary button labeled Buy now.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'themed-button', selector: '.a2ui-surface button' }],
  },
  {
    id: 'transports', name: 'Transports (Vue)', videoName: 'Transports', videoFile: '28-Transports',
    docPath: `${DOC}/components/transports`, route: '/transports',
    ideFile: `${D}/transports/App.vue`, startLine: 1, endLine: 13,
    extraTabs: [{ filePath: 'my-copilot-app/server.deepagents.ts', startLine: 62, endLine: 64 }, AGENT],
    prompt: 'Compare the Starter, Team, and Enterprise plans in a table',
    // The doc's prompt verbatim; the Deep Agent asks which product first (FINDINGS.md), so the reader answers it.
    prompts: ['Compare the Starter, Team, and Enterprise plans in a table', 'Any example plans are fine: make up the prices, seats and support, and render it with generative UI.'],
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'plans-table', selector: '.a2ui-surface table, [data-generative-ui-surface] table' }],
  },
  {
    id: 'markdown-mode', name: 'Markdown mode (Vue)', videoName: 'MarkdownMode', videoFile: '29-MarkdownMode',
    docPath: `${DOC}/components/markdown-mode`, route: '/markdown-mode',
    ideFile: `${D}/markdown-mode/App.vue`, startLine: 1, endLine: 11,
    extraTabs: [AGENT],
    prompt: 'Give me a plan estimator I can play with: a slider for seats from 1 to 50 and the monthly price at $29 per seat.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'estimator-slider', selector: '.a2ui-surface input[type="range"]' }],
  },
  {
    id: 'from-a2ui', name: 'Adopt from A2UI (Vue)', videoName: 'FromA2UI', videoFile: '30-FromA2UI',
    docPath: `${DOC}/components/from-a2ui`, route: '/from-a2ui',
    ideFile: `${D}/from-a2ui/app-ui.ts`, startLine: 1, endLine: 22,
    extraTabs: [{ filePath: `${D}/from-a2ui/App.vue`, startLine: 1, endLine: 13 }],
    prompt: 'Show my flight from SFO (San Francisco) to JFK (New York): the two airports with an arrow between them.',
    waitAfterPromptMs: 5000,
    expectUi: [{ name: 'airports', selector: '[data-airport]' }],
  },
];
