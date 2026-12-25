import type { Metadata } from "next";
import ProductLanding, { ProductLandingData } from "@/components/features/ProductLanding";

export const metadata: Metadata = {
  title: "Symbiote — Agentic Terminal | Anurag Ambuj",
  description:
    "The agentic terminal built for you and your agents. Daemon-owned PTYs, unified manifest/v1 protocol, and native Metal/WGPU shell.",
};

const SYMBIOTE_DATA: ProductLandingData = {
  name: "Symbiote",
  eyebrow: "Product · Agentic Terminal",
  headline: "The agentic terminal built for you and your agents.",
  summary:
    "Everything you expect from a fast native terminal — plus an agent control plane. Panes live in a persistent daemon (symd), so the Metal/WGPU desktop window, the sym CLI, and AI agents all share one live workspace over a single validated protocol.",
  metaLine: "Rust · Metal / WGPU · Daemon-Owned PTY · macOS & Linux",
  logoSrc: "https://anuragambuj.github.io/Symbiote/assets/symbiote.svg",
  logoAlt: "Symbiote logo",
  siteUrl: "https://anuragambuj.github.io/Symbiote/",
  siteLabel: "Visit Symbiote Site",
  repoUrl: "https://github.com/AnuragAmbuj/Symbiote",
  atticSlug: "symbiote",
  heroScreenshot: {
    src: "https://anuragambuj.github.io/Symbiote/assets/screenshots/workspace.png",
    alt: "Symbiote workspace with matte elevated cards, minimal status dots, and agent sidebar",
    title: "Workspace & Agent Sidebar",
    description: "Matte elevated cards, project spaces, flat tabs, and live agent state.",
  },
  featureScreenshots: [
    {
      src: "https://anuragambuj.github.io/Symbiote/assets/screenshots/workspace-split.png",
      alt: "Symbiote multi-pane split workspace",
      title: "Multi-Pane Multiplexer",
      description:
        "Split panes horizontally or vertically while symd preserves every running PTY across window closes.",
    },
    {
      src: "https://anuragambuj.github.io/Symbiote/assets/screenshots/agent-attention.png",
      alt: "Symbiote Attention Inbox with approval gates and agent state cards",
      title: "Attention Inbox & Approval Gates",
      description:
        "Review agent requests, inspect command context, and approve or deny actions from one focused inbox.",
    },
    {
      src: "https://anuragambuj.github.io/Symbiote/assets/screenshots/settings-servers.png",
      alt: "Symbiote Settings Servers tab with remote profiles and Setup Agent button",
      title: "Remote Boxes & Daemon Profiles",
      description:
        "Connect to remote hosts with saved profiles and one-click Setup Agent provisioning.",
    },
    {
      src: "https://anuragambuj.github.io/Symbiote/assets/screenshots/settings-appearance.png",
      alt: "Appearance settings with bundled themes and WCAG contrast checks",
      title: "Themes with WCAG Contrast Checks",
      description:
        "Ghostty-compatible theme/v1 documents with instant palette repaints and built-in contrast verification.",
    },
  ],
  capabilities: [
    {
      title: "Daemon-Owned PTYs (symd)",
      description:
        "symd owns spaces, tabs, and panes and runs a real PTY per pane. Closing the desktop window never kills your shells, and multiple clients see the exact same live state.",
    },
    {
      title: "Unified Command Manifest (manifest/v1)",
      description:
        "Every action—from splitting a pane to sending keys—is an Invocation validated against crates/sym-protocol. The UI, sym CLI, and agents speak the exact same wire protocol.",
    },
    {
      title: "One-Click Agent & MCP Integration",
      description:
        "Configure hooks and MCP servers directly from Settings so coding agents can inspect pane output, manage splits, and surface approval prompts safely.",
    },
    {
      title: "Native Metal / WGPU Shell",
      description:
        "Built with GPUI Kit in Rust for crisp sub-frame rendering, TOML configuration reload, and bundled typography and theme controls.",
    },
  ],
  docs: [
    {
      label: "Architecture Guide",
      description: "How symd, sym-protocol, sym-cli, and sym-ui fit together.",
      url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/architecture.md",
    },
    {
      label: "Agents Protocol",
      description: "Attention Inbox, hooks, and MCP integration for coding agents.",
      url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/agents.md",
    },
    {
      label: "Command Manifest (v1)",
      description: "Complete list of validated manifest commands and CLI flags.",
      url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/commands.md",
    },
    {
      label: "Remote Boxes & Daemon",
      description: "Running symd on remote machines and connecting from the desktop shell.",
      url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/remote-boxes.md",
    },
    {
      label: "Security Model",
      description: "Command validation, theme sandboxing, and approval gates.",
      url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/security.md",
    },
    {
      label: "Product Website",
      description: "Official Symbiote documentation and release overview.",
      url: "https://anuragambuj.github.io/Symbiote/",
    },
  ],
};

export default function SymbiotePage() {
  return <ProductLanding product={SYMBIOTE_DATA} />;
}
