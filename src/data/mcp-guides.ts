/**
 * The free set-up guides: how to connect Claude, Codex (and ChatGPT) or Gemini
 * (CLI and app) straight to Google Ads, GA4, AdMob, Google Play and
 * RevenueCat, using the platforms' own MCP servers and two open-source ones.
 *
 * This is NOT the E2E Apps MCP server. That one lives at MCP.address in
 * automation.ts, is read-only by construction, and connects no account yet.
 * These guides describe the route people can take today, on their own
 * computer, with other people's servers, three of which can write. Every page
 * that links here says so.
 *
 * One page template (src/pages/automation/guides/[tool].astro) renders all
 * three guides. Everything that differs by assistant is in GUIDES below;
 * everything the platforms need is written once in the template.
 *
 * Commands are written to work as typed in PowerShell on Windows and in
 * Terminal on macOS:
 *   - one line each, so no line-continuation character differs by shell;
 *   - the separator is written '--' (quoted): Windows PowerShell drops a bare
 *     -- when the tool was installed with npm, because npm installs a .ps1
 *     wrapper and PowerShell reads -- as its own end-of-parameters marker.
 *     Quoted, it arrives intact; in a Unix shell the quotes are simply removed;
 *   - the two servers installed with npm (AdMob, Google Play) start through
 *     `cmd /c` on Windows, because npm installs them as .cmd files, which a
 *     program cannot start directly.
 *
 * The read-only lock (checked against each server on 28 November 2026):
 *   - Codex and Gemini CLI take an ALLOW list per server (enabled_tools,
 *     includeTools): the assistant sees only the read tools named in
 *     READ_TOOLS. That is complete.
 *   - Claude Code takes only a DENY list. It names every Google Ads write tool
 *     and the Play and RevenueCat tools that publish, refund, cancel, revoke,
 *     grant or delete (CLAUDE_DENY). Play has about 95 write tools and the
 *     list does not name them all, so the Claude guide says the view-only Play
 *     Console permission is what stops the rest.
 */

export const GUIDES_UPDATED = '28 November 2026';
export const GUIDES_UPDATED_ISO = '2026-11-28';

/** Where the help notes send people. The contact form on the homepage. */
export const HELP_HREF = '/#contact';

export type GuideSlug = 'claude' | 'codex' | 'gemini';

/** The paths a reader fills in, once, and then pastes into the commands. */
export const PATHS = [
  {
    key: 'ADC_FILE',
    what: 'Your Google sign-in for Google Ads (created in section 1, step 3)',
    win: 'C:\\Users\\YOU\\AppData\\Roaming\\gcloud\\application_default_credentials.json',
    mac: '/Users/YOU/.config/gcloud/application_default_credentials.json',
  },
  {
    key: 'GA4_KEY',
    what: 'The GA4 service account key (section 2)',
    win: 'C:\\Users\\YOU\\.google-mcp\\service-account.json',
    mac: '/Users/YOU/.google-mcp/service-account.json',
  },
  {
    key: 'PLAY_KEY',
    what: 'The Google Play service account key (section 4)',
    win: 'C:\\Users\\YOU\\.google-play-developer-mcp\\service-account.json',
    mac: '/Users/YOU/.google-play-developer-mcp/service-account.json',
  },
] as const;

/** Play tools that only read and never open a draft edit. */
export const PLAY_READ_TOOLS = [
  'auth_status',
  'accounts_list',
  'apps_list',
  'reviews_list',
  'subscriptions_list',
  'reports_crash_rate_query',
  'reports_anr_rate_query',
  'reports_apps_search',
] as const;

/**
 * The only tools an allow list lets through. Play adds `accounts_add`, which
 * writes the server's own local account file (no call to Google) and is how
 * the guide points it at the key.
 */
export const READ_TOOLS = {
  ads: ['customers_list_accessible_customers', 'search_search', 'metadata_get_resource_metadata'],
  play: [...PLAY_READ_TOOLS, 'accounts_add'],
  revenuecat: [
    'list-projects',
    'list-apps',
    'get-app',
    'get-overview-metrics',
    'get-chart-data',
    'get-chart-options-schema',
    'get-revenue-metric',
    'list-customers',
    'get-customer',
    'list-subscriptions',
    'get-subscription',
    'list-purchases',
    'list-products',
    'get-product',
    'list-entitlements',
    'get-entitlement',
    'list-offerings',
    'get-offering',
    'list-packages',
    'list-paywalls',
    'get-paywall',
    'list-experiments',
    'get-experiment',
    'get-experiment-results',
  ],
} as const;

/** Claude Code's deny list. See the header for why it is not complete for Play. */
export const CLAUDE_DENY = {
  ads: ['assets_create_asset', 'assets_upload_video_asset', 'labels_manage_labels', 'labels_manage_label_associations'],
  play: [
    'edits_insert',
    'edits_commit',
    'edits_delete',
    'tracks_create',
    'tracks_update',
    'tracks_patch',
    'orders_refund',
    'external_transactions_refund',
    'purchases_subscriptions_v2_cancel',
    'purchases_subscriptions_v2_revoke',
    'purchases_subscriptions_v2_defer',
    'reviews_reply',
    'users_create',
    'users_update',
    'users_delete',
    'grants_create',
    'grants_update',
    'grants_delete',
    'app_recovery_deploy',
    'orders_review_refund',
    'purchases_products_consume',
    'subscriptions_delete',
    'subscription_base_plans_delete',
    'subscription_offers_delete',
    'onetime_products_delete',
    'listings_delete',
    'listings_delete_all',
    'images_delete',
    'images_delete_all',
  ],
  revenuecat: [
    'grant-customer-entitlement',
    'archive-product',
    'archive-offering',
    'archive-entitlement',
    'publish-paywall',
    'unpublish-paywall',
    'submit-products-to-store',
    'set-product-store-state',
    'apply-product-store-state-plan',
    'delete-package-from-offering',
    'delete-webhook-integration',
    'equalize-subscription-prices',
    'delete-chart-annotation',
    'delete-targeting-rule',
    'delete-iam-authentication-method',
    'delete-entitlement-ad-reward',
    'delete-virtual-currency-ad-reward',
  ],
} as const;

export const RC_URL = 'https://mcp.revenuecat.ai/mcp';

interface Snippets {
  /** Commands (or config entries) that add each server. */
  ads: string;
  ga4: string;
  admobMac: string;
  admobWin: string;
  playMac: string;
  playWin: string;
  rc: string;
  /** How to sign in to RevenueCat once it is added. */
  rcSignIn: string;
  /** How to check all five are connected. */
  check: string;
  /** The finished config, for people who would rather paste it. */
  config: string;
  /** The read-only lock. */
  lock: string;
}

export interface Guide {
  slug: GuideSlug;
  /** The assistant, as the switcher and the cards name it. */
  name: string;
  /** Which products the guide covers. */
  covers: string;
  /** <title>, at most 60 characters with the brand. */
  title: string;
  description: string;
  /** The page h1. */
  heading: string;
  lead: string;
  /** The card on /automation. */
  card: string;
  /** Where its config lives, as the map shows it. */
  configFile: { win: string; mac: string; what: string };
  /** What to do after adding a server so it is picked up. */
  restart: string;
  /** Where the config section says the block goes. */
  configWhere: string;
  /** The lock section's lead paragraph. */
  lockLead: string;
  /** What the lock leaves on, if anything. */
  lockGap: string;
  /** Extra rows for "When something fails", first in the table. */
  fails: { see: string; why: string; fix: string }[];
  /** How to sign in again when RevenueCat asks. */
  rcAgain: string;
  /** How to add the E2E Apps server. */
  e2e: string;
  /** Only Codex: the ChatGPT app. */
  chatgpt?: boolean;
  /** Only Gemini: the Gemini app. */
  geminiApp?: boolean;
  s: Snippets;
}

const ADS_ENV = [
  'GOOGLE_APPLICATION_CREDENTIALS=ADC_FILE',
  'GOOGLE_CLOUD_PROJECT=YOUR_PROJECT_ID',
  'GOOGLE_ADS_LOGIN_CUSTOMER_ID=1234567890',
];
const GA4_ENV = ['GOOGLE_APPLICATION_CREDENTIALS=GA4_KEY', 'GOOGLE_CLOUD_PROJECT=YOUR_PROJECT_ID'];

const toml = (xs: readonly string[]) => `[${xs.map((t) => `'${t}'`).join(', ')}]`;
const json = (xs: readonly string[]) => `[${xs.map((t) => `"${t}"`).join(', ')}]`;

const DENY = [
  ...CLAUDE_DENY.ads.map((t) => `mcp__google-ads__${t}`),
  ...CLAUDE_DENY.play.map((t) => `mcp__google-play-developer__${t}`),
  ...CLAUDE_DENY.revenuecat.map((t) => `mcp__revenuecat__${t}`),
];

export const GUIDES: Guide[] = [
  {
    slug: 'claude',
    name: 'Claude',
    covers: 'Claude Code and Claude desktop',
    title: 'Connect Claude to Google Ads, GA4 and AdMob — E2E Apps',
    description:
      'Free guide: connect Claude Code or Claude desktop to Google Ads, GA4, AdMob, Google Play and RevenueCat through MCP servers, read-only first.',
    heading: 'Connect Claude to Google Ads, GA4, AdMob, Google Play and RevenueCat',
    lead: 'The setup we run every day, for Claude Code and Claude desktop. Five servers, step by step, read-only first.',
    card: 'All five platforms, read-only first. The commands are for Claude Code.',
    configFile: { what: 'by claude mcp add; your server list', win: '.claude.json', mac: '.claude.json' },
    restart: 'Start a new Claude session so it loads the server.',
    configWhere:
      'Every claude mcp add command writes an entry into .claude.json in your home folder, under "mcpServers". You do not need to touch it. Claude desktop reads its local servers from claude_desktop_config.json instead (Settings, Developer, Edit Config): paste the block below inside its outer { }. RevenueCat is not in it: Claude desktop adds it under Connectors (section 5). Close Claude and back the file up before you edit it. Inside JSON, a Windows path needs double backslashes: C:\\\\Users\\\\YOU\\\\….',
    lockLead:
      'Claude asks before every tool call, which protects you only if nobody clicks “Always allow” in a hurry. Claude Code can refuse tools outright with a deny list in .claude/settings.json in your home folder. If that file already has a "permissions" section, add only the "deny" list inside it.',
    lockGap:
      'This list switches off every Google Ads write tool, and the main Play and RevenueCat tools that publish, refund, cancel, revoke, grant or delete. It does not name every tool that can change something: the Play server alone has about 95. On Play, the view-only Play Console permission from section 4 is what stops the rest; on RevenueCat, decline any call whose tool name does not start with get or list. The deny list works in Claude Code only: in Claude desktop and on claude.ai, declining is your lock.',
    fails: [
      {
        see: 'A server is missing in /mcp',
        why: 'Claude loads servers when a session starts',
        fix: 'Start a new session, then run claude mcp list',
      },
    ],
    rcAgain: 'Run /mcp, choose revenuecat, then Authenticate',
    e2e: `claude mcp add --transport http --scope user e2e-apps https://mcp.e2eapp.com/mcp`,
    s: {
      ads: `claude mcp add google-ads --scope user ${ADS_ENV.map((e) => `-e "${e}"`).join(' ')} '--' google-ads-mcp`,
      ga4: `claude mcp add analytics-mcp --scope user ${GA4_ENV.map((e) => `-e "${e}"`).join(' ')} '--' analytics-mcp`,
      admobMac: `claude mcp add admob --scope user '--' npx -y admob-mcp-server`,
      admobWin: `claude mcp add admob --scope user '--' cmd /c npx -y admob-mcp-server`,
      playMac: `claude mcp add google-play-developer --scope user '--' google-play-developer-mcp`,
      playWin: `claude mcp add google-play-developer --scope user '--' cmd /c google-play-developer-mcp`,
      rc: `claude mcp add --transport http --scope user revenuecat ${RC_URL}`,
      rcSignIn:
        'In Claude Code, run /mcp, choose revenuecat, then Authenticate, and sign in to RevenueCat in the browser. In Claude desktop or on claude.ai, add it instead under Customize, Connectors, Add, Add custom connector, with the same address; on a Team or Enterprise plan an owner adds it under Organization settings, Connectors.',
      check: 'claude mcp list',
      config: `"mcpServers": {
  "google-ads": {
    "command": "google-ads-mcp",
    "env": {
      "GOOGLE_APPLICATION_CREDENTIALS": "ADC_FILE",
      "GOOGLE_CLOUD_PROJECT": "YOUR_PROJECT_ID",
      "GOOGLE_ADS_LOGIN_CUSTOMER_ID": "1234567890"
    }
  },
  "analytics-mcp": {
    "command": "analytics-mcp",
    "env": {
      "GOOGLE_APPLICATION_CREDENTIALS": "GA4_KEY",
      "GOOGLE_CLOUD_PROJECT": "YOUR_PROJECT_ID"
    }
  },
  "admob": { "command": "npx", "args": ["-y", "admob-mcp-server"] },
  "google-play-developer": { "command": "google-play-developer-mcp" }
}`,
      lock: `{
  "permissions": {
    "deny": [
${DENY.map((t) => `      "${t}"`).join(',\n')}
    ]
  }
}`,
    },
  },
  {
    slug: 'codex',
    name: 'Codex and ChatGPT',
    covers: 'Codex, plus the ChatGPT app',
    title: 'Connect Codex to Google Ads, GA4 and AdMob — E2E Apps',
    description:
      'Free guide: connect Codex to Google Ads, GA4, AdMob, Google Play and RevenueCat through MCP servers, read-only first, and add RevenueCat to ChatGPT.',
    heading: 'Connect Codex to Google Ads, GA4, AdMob, Google Play and RevenueCat',
    lead: 'The setup we run every day, for OpenAI\'s tools. Codex reaches all five; the ChatGPT app can add RevenueCat, which is hosted online.',
    card: 'Codex reaches all five. The ChatGPT app can add RevenueCat, which is hosted online.',
    configFile: { what: 'by codex mcp add; your server list', win: '.codex\\config.toml', mac: '.codex/config.toml' },
    restart: 'Start a new Codex session so it loads the server.',
    configWhere:
      'Every codex mcp add command writes into config.toml in the .codex folder in your home folder. If you would rather paste the whole setup than run the commands, use this block instead of them, not as well: a server listed twice is an error. Close Codex, back the file up, add the block, reopen. In config.toml, put Windows paths in single quotes, so their backslashes stay as they are.',
    lockLead:
      'Codex can be given an allow list per server: it then sees only the tools named on it. Close Codex and back up config.toml. Find each heading below, which codex mcp add already wrote, and add the enabled_tools line directly under the heading line, before any .env heading that follows it. Do not add the heading a second time: a heading twice is an error. Keep Codex\'s approval setting on asking before it acts, too.',
    lockGap: '',
    fails: [
      {
        see: 'A server is missing in Codex',
        why: 'Codex reads its config when a session starts',
        fix: 'Start a new session, then run codex mcp list',
      },
      {
        see: 'Codex reports a config error on start',
        why: 'A typo in config.toml: a heading written twice, or double quotes around a Windows path',
        fix: 'Restore your backup; add lines under the existing headings; use single quotes around paths',
      },
    ],
    rcAgain: 'Run codex mcp login revenuecat; in ChatGPT, reconnect it under Plugins',
    e2e: `codex mcp add e2e-apps --url https://mcp.e2eapp.com/mcp`,
    chatgpt: true,
    s: {
      ads: `codex mcp add google-ads ${ADS_ENV.map((e) => `--env "${e}"`).join(' ')} '--' google-ads-mcp`,
      ga4: `codex mcp add analytics-mcp ${GA4_ENV.map((e) => `--env "${e}"`).join(' ')} '--' analytics-mcp`,
      admobMac: `codex mcp add admob '--' npx -y admob-mcp-server`,
      admobWin: `codex mcp add admob '--' cmd /c npx -y admob-mcp-server`,
      playMac: `codex mcp add google-play-developer '--' google-play-developer-mcp`,
      playWin: `codex mcp add google-play-developer '--' cmd /c google-play-developer-mcp`,
      rc: `codex mcp add revenuecat --url ${RC_URL}`,
      rcSignIn:
        'Then run codex mcp login revenuecat. It opens RevenueCat\'s sign-in in your browser; no key is pasted anywhere.',
      check: 'codex mcp list',
      config: `[mcp_servers.google-ads]
command = 'google-ads-mcp'
enabled_tools = ${toml(READ_TOOLS.ads)}
[mcp_servers.google-ads.env]
GOOGLE_APPLICATION_CREDENTIALS = 'ADC_FILE'
GOOGLE_CLOUD_PROJECT = 'YOUR_PROJECT_ID'
GOOGLE_ADS_LOGIN_CUSTOMER_ID = '1234567890'

[mcp_servers.analytics-mcp]
command = 'analytics-mcp'
[mcp_servers.analytics-mcp.env]
GOOGLE_APPLICATION_CREDENTIALS = 'GA4_KEY'
GOOGLE_CLOUD_PROJECT = 'YOUR_PROJECT_ID'

# On Windows: command = 'cmd' and args = ['/c', 'npx', '-y', 'admob-mcp-server']
[mcp_servers.admob]
command = 'npx'
args = ['-y', 'admob-mcp-server']

# On Windows: command = 'cmd' and args = ['/c', 'google-play-developer-mcp']
[mcp_servers.google-play-developer]
command = 'google-play-developer-mcp'
enabled_tools = ${toml(READ_TOOLS.play)}

[mcp_servers.revenuecat]
url = '${RC_URL}'
enabled_tools = ${toml(READ_TOOLS.revenuecat)}`,
      lock: `[mcp_servers.google-ads]
enabled_tools = ${toml(READ_TOOLS.ads)}

[mcp_servers.google-play-developer]
enabled_tools = ${toml(READ_TOOLS.play)}

[mcp_servers.revenuecat]
enabled_tools = ${toml(READ_TOOLS.revenuecat)}`,
    },
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    covers: 'Gemini CLI, plus the Gemini app',
    title: 'Connect Gemini CLI to Google Ads, GA4 and AdMob — E2E Apps',
    description:
      'Free guide: connect Gemini CLI to Google Ads, GA4, AdMob, Google Play and RevenueCat through MCP servers, and add RevenueCat to the Gemini app.',
    heading: 'Connect Gemini CLI to Google Ads, GA4, AdMob, Google Play and RevenueCat',
    lead: 'The setup we run every day, for Gemini. Gemini CLI reaches all five from one settings file; the Gemini app can add RevenueCat, which is hosted online.',
    card: 'Gemini CLI reaches all five from one settings file. The Gemini app can add RevenueCat.',
    configFile: { what: 'your server list and read-only rules', win: '.gemini\\settings.json', mac: '.gemini/settings.json' },
    restart: 'Start Gemini CLI again so it loads the server.',
    configWhere:
      'All five entries together, in place, inside settings.json in the .gemini folder in your home folder. The file already holds your sign-in settings: keep them, and put "mcpServers" after them, separated by a comma. Close Gemini CLI and back the file up first. Inside JSON, a Windows path needs double backslashes: C:\\\\Users\\\\YOU\\\\….',
    lockLead:
      'Each server entry can carry an includeTools list: Gemini CLI then sees only the tools named on it. The Google Ads, Play and RevenueCat entries in this guide already have one, so nothing else is needed. Never add "trust": true to an entry: it switches off the question Gemini asks before each call.',
    lockGap: '',
    fails: [
      {
        see: 'Gemini CLI will not start after editing settings',
        why: 'A JSON mistake: a missing comma, or single backslashes in a Windows path',
        fix: 'Restore your backup and paste again; use \\\\ in Windows paths',
      },
      {
        see: 'A server shows as disconnected in /mcp',
        why: 'Its command was not found',
        fix: 'Use the full path to the command, or the Windows cmd /c form',
      },
    ],
    rcAgain: 'Run /mcp auth revenuecat',
    e2e: `"e2e-apps": { "httpUrl": "https://mcp.e2eapp.com/mcp" }`,
    geminiApp: true,
    s: {
      ads: `"google-ads": {
  "command": "google-ads-mcp",
  "env": {
    "GOOGLE_APPLICATION_CREDENTIALS": "ADC_FILE",
    "GOOGLE_CLOUD_PROJECT": "YOUR_PROJECT_ID",
    "GOOGLE_ADS_LOGIN_CUSTOMER_ID": "1234567890"
  },
  "includeTools": ${json(READ_TOOLS.ads)}
}`,
      ga4: `"analytics-mcp": {
  "command": "analytics-mcp",
  "env": {
    "GOOGLE_APPLICATION_CREDENTIALS": "GA4_KEY",
    "GOOGLE_CLOUD_PROJECT": "YOUR_PROJECT_ID"
  }
}`,
      admobMac: `"admob": { "command": "npx", "args": ["-y", "admob-mcp-server"] }`,
      admobWin: `"admob": { "command": "cmd", "args": ["/c", "npx", "-y", "admob-mcp-server"] }`,
      playMac: `"google-play-developer": {
  "command": "google-play-developer-mcp",
  "includeTools": ${json(READ_TOOLS.play)}
}`,
      playWin: `"google-play-developer": {
  "command": "cmd",
  "args": ["/c", "google-play-developer-mcp"],
  "includeTools": ${json(READ_TOOLS.play)}
}`,
      rc: `"revenuecat": {
  "httpUrl": "${RC_URL}",
  "includeTools": ${json(READ_TOOLS.revenuecat)}
}`,
      rcSignIn: 'Start gemini and type /mcp auth revenuecat. Your browser opens RevenueCat\'s sign-in; no key is pasted anywhere.',
      check: '/mcp',
      config: `"mcpServers": {
  "google-ads": {
    "command": "google-ads-mcp",
    "env": {
      "GOOGLE_APPLICATION_CREDENTIALS": "ADC_FILE",
      "GOOGLE_CLOUD_PROJECT": "YOUR_PROJECT_ID",
      "GOOGLE_ADS_LOGIN_CUSTOMER_ID": "1234567890"
    },
    "includeTools": ${json(READ_TOOLS.ads)}
  },
  "analytics-mcp": {
    "command": "analytics-mcp",
    "env": {
      "GOOGLE_APPLICATION_CREDENTIALS": "GA4_KEY",
      "GOOGLE_CLOUD_PROJECT": "YOUR_PROJECT_ID"
    }
  },
  "admob": { "command": "npx", "args": ["-y", "admob-mcp-server"] },
  "google-play-developer": {
    "command": "google-play-developer-mcp",
    "includeTools": ${json(READ_TOOLS.play)}
  },
  "revenuecat": {
    "httpUrl": "${RC_URL}",
    "includeTools": ${json(READ_TOOLS.revenuecat)}
  }
}`,
      lock: '',
    },
  },
];

export const guide = (slug: GuideSlug) => GUIDES.find((g) => g.slug === slug)!;
