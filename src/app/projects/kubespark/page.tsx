import type { Metadata } from "next";
import ProductLanding, { ProductLandingData } from "@/components/features/ProductLanding";

export const metadata: Metadata = {
  title: "KubeSpark — Native Kubernetes Desktop Client | Anurag Ambuj",
  description:
    "Operate Kubernetes with clarity, speed, and hindsight. Native Rust/GPUI Kubernetes client with Incident DVR and FinOps Cost Lens.",
};

const KUBESPARK_DATA: ProductLandingData = {
  name: "KubeSpark",
  eyebrow: "Product · Kubernetes Desktop Client",
  headline: "Operate Kubernetes with clarity, speed, and hindsight.",
  summary:
    "A native, GPU-accelerated Kubernetes desktop client for macOS, Linux, and Windows built in Rust with GPUI and kube-rs. Browse 26 built-in resource kinds and CRDs, scrub backward through incidents with Incident DVR, and inspect cluster burn with FinOps Cost Lens.",
  metaLine: "Rust · GPUI · Tokio · kube-rs · macOS, Linux & Windows",
  logoSrc: "https://anuragambuj.github.io/kubespark/assets/icon.png",
  logoAlt: "KubeSpark logo",
  siteUrl: "https://anuragambuj.github.io/kubespark/",
  siteLabel: "Visit KubeSpark Site",
  repoUrl: "https://github.com/AnuragAmbuj/kubespark",
  atticSlug: "kubespark",
  heroScreenshot: {
    src: "https://anuragambuj.github.io/kubespark/assets/screenshots/dashboard.jpg",
    alt: "KubeSpark Cluster Overview showing health gauges, usage trend and the DVR timeline",
    title: "Cluster Overview & DVR Timeline",
    description: "Health donut gauges, live metrics-server charts, and the Incident DVR scrubber.",
  },
  featureScreenshots: [
    {
      src: "https://anuragambuj.github.io/kubespark/assets/screenshots/dvr-replay.jpg",
      alt: "KubeSpark Time-Travel mode showing reconstructed pods and incident timeline",
      title: "Incident DVR (Time-Travel Mode)",
      description:
        "Rewind the cluster timeline to inspect reconstructed pod states and events at the moment an incident began.",
    },
    {
      src: "https://anuragambuj.github.io/kubespark/assets/screenshots/finops.jpg",
      alt: "KubeSpark FinOps Cost Lens drawer showing cluster burn and top cost workloads",
      title: "FinOps Cost Lens",
      description:
        "Track cluster burn rates, top-spending workloads, and right-sizing hints without leaving your cluster view.",
    },
    {
      src: "https://anuragambuj.github.io/kubespark/assets/screenshots/pod-detail.jpg",
      alt: "Pod inspector with summary, YAML, logs, telemetry and flows tabs",
      title: "5-Tab Resource Inspector",
      description:
        "Inspect Summary, YAML, live-following Logs, Prometheus/OTel Telemetry, and network Flows in one drawer.",
    },
    {
      src: "https://anuragambuj.github.io/kubespark/assets/screenshots/manifest-editor-completions.jpg",
      alt: "YAML manifest editor with Kubernetes completions",
      title: "Kubernetes-Aware YAML Editor",
      description:
        "Create and edit multi-document manifests with schema-aware completions for kinds, API versions, and keys.",
    },
  ],
  capabilities: [
    {
      title: "26 Built-In Kinds & Dynamic CRD Catalog",
      description:
        "Organized across Workloads, Network, Config & Storage, Access Control, and Cluster resources, plus Kubernetes API discovery for every CustomResourceDefinition in your cluster.",
    },
    {
      title: "Live Cluster & Application Telemetry",
      description:
        "Combines metrics-server CPU/memory charts with automatic Prometheus RED metrics, Loki/OpenTelemetry event streams, and direct pod /metrics scrapes.",
    },
    {
      title: "Operational Actions with Guarded Defaults",
      description:
        "Exec into containers, port-forward services, follow pod logs, scale replicas, restart or rollback deployments, and cordon/drain nodes with structured drain reports.",
    },
    {
      title: "Keyboard-First Palette & 7 Themes",
      description:
        "Double-tap Shift or press ⌘K / Ctrl+K to jump between contexts, namespaces, and screens; switch across 7 themes including Obsidian Dark and Parchment Light.",
    },
  ],
  docs: [
    {
      label: "Features Guide",
      description: "Deep dive into Incident DVR, FinOps Cost Lens, and the resource browser.",
      url: "https://anuragambuj.github.io/kubespark/features.html",
    },
    {
      label: "Architecture",
      description: "How GPUI, Tokio, and kube-rs power the native desktop client.",
      url: "https://anuragambuj.github.io/kubespark/architecture.html",
    },
    {
      label: "Installation",
      description: "Platform prerequisites and native launcher scripts for macOS, Linux, and Windows.",
      url: "https://anuragambuj.github.io/kubespark/installation.html",
    },
    {
      label: "Configuration",
      description: "Themes, auto-refresh intervals, telemetry discovery, and workspace defaults.",
      url: "https://anuragambuj.github.io/kubespark/configuration.html",
    },
    {
      label: "Product Website",
      description: "Official KubeSpark landing page and release overview.",
      url: "https://anuragambuj.github.io/kubespark/",
    },
    {
      label: "GitHub Repository",
      description: "Source code, build scripts, and issue tracker.",
      url: "https://github.com/AnuragAmbuj/kubespark",
    },
  ],
};

export default function KubeSparkPage() {
  return <ProductLanding product={KUBESPARK_DATA} />;
}
