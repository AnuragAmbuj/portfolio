import type { Metadata } from "next";
import ProductLanding, { ProductLandingData } from "@/components/features/ProductLanding";

export const metadata: Metadata = {
  title: "chesster.in — Chess, together | Anurag Ambuj",
  description:
    "A quiet place for a good game of chess. Jump straight in as a guest, challenge a friend with a code, practice with a bot, or spectate live games.",
};

const CHESSTER_DATA: ProductLandingData = {
  name: "chesster.in",
  eyebrow: "Product · Realtime Chess",
  status: "Live Product",
  accentHex: "#3D6B52",
  headline: "A quiet place for a good game of chess.",
  summary:
    "Play a friend, find a rated match, or practice against bots without a sign-up wall. Built on a server-authoritative Rust and WebSocket backend with instant guest play, Blitz and Rapid clocks, and a distraction-free board.",
  metaLine: "Rust · WebSockets · React · TypeScript · Live at chesster.in",
  logoSrc: "/projects/chesster-logo.svg",
  logoAlt: "chesster.in crowned knight logo",
  siteUrl: "https://chesster.in",
  siteLabel: "Play on chesster.in",
  atticSlug: "chesster",
  heroAspectClass: "aspect-[1200/1162] w-full max-w-[744px]",
  heroCentered: true,
  heroScreenshot: {
    src: "/projects/chesster.png",
    alt: "chesster.in Play chess board and New game lobby",
    title: "Play Chess — Zero-Friction Board & Lobby",
    description: "Instant guest play with Blitz (3+2, 5+0) and Rapid (10+0, 15+10) time controls.",
  },
  featureScreenshots: [
    {
      src: "/projects/chesster-bots.png",
      alt: "chesster.in Practice with a bot modal showing Aarav, Vihaan, Arjun, and Krishna",
      title: "Practice with Bot Opponents",
      description:
        "Pick from tiered house bots (Aarav · Beginner, Vihaan · Club, Arjun · Strong, Krishna · Master) for solo practice.",
    },
    {
      src: "/projects/chesster-match.png",
      alt: "Active bot practice game against Aarav with move list and active turn highlight",
      title: "Live Match & Move Navigation",
      description:
        "Clear turn indicators, move-by-move notation list, history scrubbing, and one-click board focus.",
    },
    {
      src: "/projects/chesster-walnut.png",
      alt: "chesster.in board in walnut brown and cream color theme",
      title: "Switchable Board Palettes",
      description:
        "Cycle between sage, walnut, and terracotta board themes directly from the top bar.",
    },
    {
      src: "/projects/chesster-stats.png",
      alt: "chesster.in Your games and Your stats view",
      title: "Game History & Personal Stats",
      description:
        "Track your games and performance, or optionally sign in to persist your record across sessions.",
    },
  ],
  capabilities: [
    {
      title: "Zero-Friction Guest Play",
      description:
        "Visitors land directly on a live 8×8 board with an auto-assigned guest handle—no sign-up modal blocking your first move.",
    },
    {
      title: "Online Lobby, Friend Codes & Live Spectating",
      description:
        "Queue for Blitz or Rapid online, generate shareable invite codes for friends, or spectate live games in progress.",
    },
    {
      title: "Server-Authoritative Rust & WebSocket Engine",
      description:
        "Legal move validation, clock arithmetic, and match state transitions run server-side in Rust over low-latency WebSockets.",
    },
    {
      title: "Calm, Focused Board Controls",
      description:
        "Flip board orientation, mute sound effects, toggle distraction-free focus mode, and cycle board square palettes.",
    },
  ],
  docs: [
    {
      label: "Play Live at chesster.in",
      description: "Launch straight into a game as a guest, challenge a friend, or practice vs. a bot.",
      url: "https://chesster.in",
    },
  ],
};

export default function ChessterPage() {
  return <ProductLanding product={CHESSTER_DATA} />;
}
