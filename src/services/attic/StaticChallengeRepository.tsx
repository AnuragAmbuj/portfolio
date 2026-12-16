import { Challenge } from "./types";
import { Terminal, Cpu, BookOpen, Boxes, Smartphone, Activity, Crown } from "lucide-react";
import React from "react";
import { ChallengeRepository as IChallengeRepository } from "./ChallengeRepository";

const challenges: Challenge[] = [
  {
    id: "chesster",
    slug: "chesster",
    title: "chesster.in",
    category: "Realtime Web & Chess",
    description:
      "A quiet place for a good game of chess — jump straight in as a guest, challenge a friend with a game code, practice with a bot, or spectate live games.",
    fullDescription:
      "chesster.in is a distraction-free online chess platform built around instant play. Visitors land directly on a live 8×8 board with Blitz (3+2, 5+0) and Rapid (10+0, 15+10) time controls, shareable friend-invite codes, bot practice, live game spectating, and customizable board palettes—backed by a server-authoritative Rust and WebSockets engine.",
    icon: <Crown className="w-7 h-7 text-primary" />,
    tags: ["Rust", "WebSockets", "React", "TypeScript"],
    screenshots: [
      {
        src: "/projects/chesster.png",
        alt: "chesster.in live board and game lobby",
        caption: "chesster.in — Play chess, New game lobby & Live games",
      },
    ],
    links: [
      { label: "Play on chesster.in", url: "https://chesster.in", kind: "site" },
      {
        label: "Open Live App",
        url: "https://chesster.in",
        kind: "docs",
      },
    ],
    snippet: {
      title: "chesster.in · chess, together",
      lines: [
        "> modes: Play online · Invite a friend · Practice with a bot",
        "> clocks: 3+2 Blitz · 5+0 Blitz · 10+0 Rapid · 15+10 Rapid",
        "> controls: Flip board · Mute sound · Focus board · Board colors",
        "live at https://chesster.in",
      ],
    },
    steps: [
      {
        title: "Zero-Friction Guest Play",
        description:
          "No sign-up wall—visitors are assigned a guest handle immediately and can launch into Blitz or Rapid games in one click.",
      },
      {
        title: "Online Lobby, Friend Codes & Bot Practice",
        description:
          "Supports open online matchmaking, private friend invites via game codes, solo bot practice, and spectating live games in progress.",
      },
      {
        title: "Server-Authoritative Rust & WebSocket Engine",
        description:
          "Legal move validation, clock synchronization, and live game state run server-side in Rust with a responsive React/TypeScript board UI.",
      },
    ],
  },
  {
    id: "symbiote",
    slug: "symbiote",
    title: "Symbiote",
    category: "Terminal & Agents",
    description:
      "An agentic terminal emulator for macOS and Linux where the desktop UI, sym CLI, and AI agents share one live daemon-owned workspace.",
    fullDescription:
      "Symbiote splits the terminal into a persistent daemon (symd) and thin clients. Panes, spaces, and real PTYs live inside symd, so closing the GPUI desktop window never kills your shells. Every client—the desktop app, the sym CLI, and AI agents—speaks the same validated manifest/v1 wire protocol over Unix sockets.",
    icon: <Terminal className="w-7 h-7 text-primary" />,
    tags: ["Rust", "GPUI Kit", "Unix Sockets", "Daemon"],
    screenshots: [
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/Symbiote/mainline/assets/screenshots/workspace.png",
        alt: "Symbiote workspace with Safari-style pill tabs and split panes",
        caption: "Workspace & Safari-style pill tabs",
      },
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/Symbiote/mainline/assets/screenshots/workspace-collapsed.png",
        alt: "Symbiote full-width terminal with collapsed sidebar",
        caption: "Full-width terminal with collapsed sidebar",
      },
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/Symbiote/mainline/assets/screenshots/settings-agents.png",
        alt: "Symbiote agent configuration settings",
        caption: "Settings · Agents integration",
      },
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/Symbiote/mainline/assets/screenshots/settings-appearance.png",
        alt: "Symbiote theme and appearance settings",
        caption: "Settings · Ghostty-compatible themes",
      },
    ],
    links: [
      { label: "Documentation Site", url: "https://anuragambuj.github.io/Symbiote/", kind: "site" },
      { label: "GitHub Repository", url: "https://github.com/AnuragAmbuj/Symbiote", kind: "repo" },
      {
        label: "Architecture Guide",
        url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/architecture.md",
        kind: "docs",
      },
      {
        label: "Agents Protocol",
        url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/agents.md",
        kind: "docs",
      },
      {
        label: "Command Manifest (v1)",
        url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/commands.md",
        kind: "docs",
      },
      {
        label: "Remote Boxes & Daemon",
        url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/remote-boxes.md",
        kind: "docs",
      },
      {
        label: "Security Model",
        url: "https://github.com/AnuragAmbuj/Symbiote/blob/mainline/docs/security.md",
        kind: "docs",
      },
    ],
    snippet: {
      title: "sym-protocol · manifest/v1",
      lines: [
        "$ sym pane split --dir right",
        "$ sym pane send --pane p2 \"cargo test\"",
        "$ sym agent status",
        "ok  dispatched via symd Unix socket",
      ],
    },
    steps: [
      {
        title: "Daemon-Owned PTYs (crates/symd)",
        description:
          "symd owns spaces, tabs, and panes and runs a real PTY per pane. Desktop windows and CLI clients attach to snapshots over a Unix socket.",
      },
      {
        title: "Unified Command Manifest (crates/sym-protocol)",
        description:
          "manifest/v1 defines every valid action. Neither the GPUI shell nor an agent has a private backdoor—every action is a validated Invocation.",
      },
      {
        title: "Data-Driven Appearance (theme/v1)",
        description:
          "Terminal cells store palette indices rather than resolved colors, enabling instant Ghostty-compatible theme repaints without re-parsing.",
      },
      {
        title: "GPUI Desktop Shell & sym CLI",
        description:
          "crates/sym-ui renders the native desktop window using GPUI Kit, while crates/sym-cli exposes one subcommand per manifest command.",
      },
    ],
  },
  {
    id: "bhailang",
    slug: "bhailang",
    title: "Bhailang (bhaic)",
    category: "Compiler & Assembly",
    description:
      "A self-contained compiler for Serious Bhailang written in pure Intel-syntax x86-64 assembly with zero C or libc dependencies.",
    fullDescription:
      "bhaic is a single static ELF binary built with `as` and `ld` that compiles `.bhai` Hinglish source code directly into standalone, statically linked Linux x86-64 executables. Generated binaries talk to the Linux kernel via raw syscalls—no interpreter, no VM, and no libc.",
    icon: <Cpu className="w-7 h-7 text-primary" />,
    tags: ["x86-64 Assembly", "Linux ELF", "Compiler", "Zero libc"],
    screenshots: [],
    links: [
      { label: "Documentation Site", url: "https://anuragambuj.github.io/bhailang/", kind: "site" },
      { label: "GitHub Repository", url: "https://github.com/AnuragAmbuj/bhailang", kind: "repo" },
      {
        label: "Language Reference",
        url: "https://github.com/AnuragAmbuj/bhailang/blob/mainline/docs/src/language-reference.md",
        kind: "docs",
      },
      {
        label: "Compiler Internals",
        url: "https://github.com/AnuragAmbuj/bhailang/blob/mainline/docs/src/compiler-internals.md",
        kind: "docs",
      },
      {
        label: "Memory & Arenas",
        url: "https://github.com/AnuragAmbuj/bhailang/blob/mainline/docs/src/memory-and-arenas.md",
        kind: "docs",
      },
      {
        label: "Value Structs (dhancha bhai)",
        url: "https://github.com/AnuragAmbuj/bhailang/blob/mainline/docs/src/structs.md",
        kind: "docs",
      },
      {
        label: "Protocols (niyam bhai)",
        url: "https://github.com/AnuragAmbuj/bhailang/blob/mainline/docs/src/protocols.md",
        kind: "docs",
      },
      {
        label: "Formal Grammar",
        url: "https://github.com/AnuragAmbuj/bhailang/blob/mainline/docs/src/grammar.md",
        kind: "docs",
      },
    ],
    snippet: {
      title: "hello.bhai · static x86-64 ELF",
      lines: [
        "hi bhai",
        '  bol bhai "Hello, Bhailang!";',
        "bye bhai",
        "$ ./bhaic hello.bhai -o hello && ./hello",
      ],
    },
    steps: [
      {
        title: "Pure Intel-Syntax x86-64 Assembly",
        description:
          "The entire compiler—lexer, parser, type/memory checker, and x86-64 ELF emitter—is written in assembly with zero C or libc.",
      },
      {
        title: "Value Structs & Nominal Protocols",
        description:
          "Supports inline value structs (dhancha bhai) with methods (khud) and nominal protocols (niyam bhai) using [table][payload] O(1) dispatch.",
      },
      {
        title: "Compile-Time Arena & Lifetime Checks",
        description:
          "Rejects use-after-free and scoped-arena escape mistakes before code generation, while runtime guards catch division-by-zero and bounds errors.",
      },
      {
        title: "Direct Syscalls & Embedded Stdlib",
        description:
          "Ships 9 embedded standard library modules with file I/O, CLI args, raw syscalls, and TCP, UDP, and UNIX-domain sockets.",
      },
    ],
  },
  {
    id: "bhailang-cookbook",
    slug: "bhailang-cookbook",
    title: "Bhailang Cookbook",
    category: "Systems Examples",
    description:
      "Seven compilable Serious Bhailang projects—from a JSON linter and log analyzer to an HTTP/1.1 server, REST todo API, and UDP metrics daemon.",
    fullDescription:
      "A collection of seven real-world programs written in Serious Bhailang and compiled with bhaic into standalone static Linux ELF binaries. Designed to stress-test Bhailang's constraints: zero runtime, 256-byte struct limit, no closures, and fork-based concurrency.",
    icon: <BookOpen className="w-7 h-7 text-primary" />,
    tags: ["Bhailang", "HTTP/1.1", "UDP", "Static ELF"],
    screenshots: [],
    links: [
      { label: "Cookbook Site", url: "https://anuragambuj.github.io/bhailang-cookbook/", kind: "site" },
      { label: "GitHub Repository", url: "https://github.com/AnuragAmbuj/bhailang-cookbook", kind: "repo" },
      {
        label: "04 · HTTP/1.1 Client",
        url: "https://github.com/AnuragAmbuj/bhailang-cookbook/tree/main/projects/04_http_client",
        kind: "docs",
      },
      {
        label: "05 · Concurrent HTTP Server",
        url: "https://github.com/AnuragAmbuj/bhailang-cookbook/tree/main/projects/05_http_server",
        kind: "docs",
      },
      {
        label: "06 · REST Todo API",
        url: "https://github.com/AnuragAmbuj/bhailang-cookbook/tree/main/projects/06_rest_todo",
        kind: "docs",
      },
      {
        label: "07 · UDP Metrics",
        url: "https://github.com/AnuragAmbuj/bhailang-cookbook/tree/main/projects/07_udp_metrics",
        kind: "docs",
      },
    ],
    snippet: {
      title: "05_http_server · fork + reap",
      lines: [
        "$ ./build/05_http_server 8080 projects/05_http_server/www",
        "$ ./build/04_http_client -i http://127.0.0.1:8080/health",
        "HTTP/1.1 200 OK",
      ],
    },
    steps: [
      {
        title: "CLI & Parsing Utilities (01–03)",
        description:
          "Expression calculator, streaming log analyzer, and JSON linter built with fixed-size value structs and arena allocation.",
      },
      {
        title: "Raw TCP & HTTP/1.1 Client (04)",
        description:
          "Constructs HTTP/1.1 requests over raw IPv4 TCP sockets, parsing chunked transfer bodies and following redirects.",
      },
      {
        title: "Fork-Based HTTP Server & REST API (05–06)",
        description:
          "Concurrent static file server and persistent REST todo API using fork() worker processes and signal reaping.",
      },
      {
        title: "UDP Metrics Collector (07)",
        description:
          "Exchanges and aggregates UDP datagrams directly via Linux socket syscalls.",
      },
    ],
  },
  {
    id: "kubespark",
    slug: "kubespark",
    title: "KubeSpark",
    category: "Kubernetes GUI",
    description:
      "A modern, GPU-accelerated Kubernetes desktop client built with Rust, Zed's GPUI framework, and kube-rs.",
    fullDescription:
      "KubeSpark replaces heavy Electron Kubernetes dashboards with a native, hardware-accelerated UI powered by Zed's GPUI framework and kube-rs. Inspect cluster overviews, pod states, and workloads at 120fps.",
    icon: <Boxes className="w-7 h-7 text-primary" />,
    tags: ["Rust", "GPUI", "Kubernetes", "kube-rs"],
    screenshots: [
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/kubespark/master/assets/screenshots/overview.png",
        alt: "KubeSpark cluster overview screenshot",
        caption: "Cluster Overview",
      },
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/kubespark/master/assets/screenshots/podslist.png",
        alt: "KubeSpark pods list screenshot",
        caption: "Pods List & Live Status",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/AnuragAmbuj/kubespark", kind: "repo" },
      { label: "README & Setup", url: "https://github.com/AnuragAmbuj/kubespark/blob/master/README.md", kind: "docs" },
    ],
    steps: [
      {
        title: "GPU-Accelerated UI with GPUI",
        description:
          "Built on Zed's GPUI framework and gpui-component for crisp native rendering and low memory footprint.",
      },
      {
        title: "Async Kubernetes Client (kube-rs)",
        description:
          "Connects directly to kubeconfig contexts using kube-rs to stream cluster overview metrics and pod lists.",
      },
    ],
  },
  {
    id: "whisper",
    slug: "whisper",
    title: "Whisper",
    category: "macOS & iOS App",
    description:
      "A free native Apple-platform app for reading books, listening to audiobooks, and browsing comics & webtoons in Swift 6.0.",
    fullDescription:
      "Whisper is a unified reader for iOS 18, iPadOS 18, and macOS 15 built with Swift 6.0. It brings together an organized personal library, distraction-free book reader, audiobook player, and comic/webtoon viewer in one native experience.",
    icon: <Smartphone className="w-7 h-7 text-primary" />,
    tags: ["Swift 6.0", "macOS", "iOS", "SwiftUI"],
    screenshots: [
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/whisper/mainline/Docs/images/screenshot_library.jpg",
        alt: "Whisper library view",
        caption: "Personal Library",
      },
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/whisper/mainline/Docs/images/screenshot_reader.jpg",
        alt: "Whisper book reader view",
        caption: "Book Reader",
      },
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/whisper/mainline/Docs/images/screenshot_audiobook.jpg",
        alt: "Whisper audiobook player view",
        caption: "Audiobook Player",
      },
      {
        src: "https://raw.githubusercontent.com/AnuragAmbuj/whisper/mainline/Docs/images/screenshot_comic.jpg",
        alt: "Whisper comic and webtoon reader view",
        caption: "Comic & Webtoon Reader",
      },
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/AnuragAmbuj/whisper", kind: "repo" },
      { label: "Documentation & Tests", url: "https://github.com/AnuragAmbuj/whisper/blob/mainline/README.md", kind: "docs" },
    ],
    steps: [
      {
        title: "Multi-Format Native Reader",
        description:
          "Supports ebooks, audiobooks, and comics/webtoons with dedicated layouts tuned for iPhone, iPad, and Mac.",
      },
      {
        title: "Swift 6.0 Concurrency & Testing",
        description:
          "Written with strict Swift 6.0 concurrency and backed by a 54-test suite covering library parsing and playback state.",
      },
    ],
  },
  {
    id: "jvmtui",
    slug: "jvmtui",
    title: "jvmtui",
    category: "Terminal Tool",
    description:
      "Inspect live JVM metrics, heap usage, threads, and controls directly in your terminal over local attach, SSH, or Jolokia HTTP.",
    fullDescription:
      "jvmtui is a Rust terminal user interface for monitoring and controlling running Java Virtual Machines without spinning up heavy GUI profilers. Connect locally or remotely via SSH tunnels and Jolokia HTTP/HTTPS agents.",
    icon: <Activity className="w-7 h-7 text-primary" />,
    tags: ["Rust", "JVM", "TUI", "Jolokia"],
    screenshots: [],
    links: [
      { label: "GitHub Repository", url: "https://github.com/AnuragAmbuj/jvmtui", kind: "repo" },
      { label: "Releases", url: "https://github.com/AnuragAmbuj/jvmtui/releases/latest", kind: "site" },
      { label: "Jolokia HTTP Setup", url: "https://github.com/AnuragAmbuj/jvmtui/blob/master/README.md", kind: "docs" },
    ],
    snippet: {
      title: "jvmtui · remote Jolokia",
      lines: [
        "$ jvmtui --url http://api.example.com:8080/jolokia",
        "connected  JVM 21 · heap 412MB / 2048MB",
      ],
    },
    steps: [
      {
        title: "Flexible JVM Transports",
        description:
          "Supports local JVM inspection as well as remote production hosts via SSH or Jolokia HTTP/HTTPS agents.",
      },
      {
        title: "Lightweight Rust TUI",
        description:
          "Distributed as a single native binary with zero JVM overhead on the operator's workstation.",
      },
    ],
  },
];

export class StaticChallengeRepository implements IChallengeRepository {
  async getAll(): Promise<Challenge[]> {
    return challenges;
  }

  async getBySlug(slug: string): Promise<Challenge | null> {
    const challenge = challenges.find((c) => c.slug === slug);
    return challenge || null;
  }
}
