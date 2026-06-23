import type { LucideIcon } from "lucide-react";
import { FileText, Globe, Database, Search, Shield, Zap, GitBranch } from "lucide-react";

export const SECTIONS = [
  { id: "hero", label: "Intro" },
  { id: "how", label: "Flow" },
  { id: "features", label: "Benefits" },
  { id: "usecases", label: "Teams" },
  { id: "pricing", label: "Plans" },
];

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export const HOW_STEPS: Array<{ icon: LucideIcon; title: string; body: string }> = [
  {
    icon: FileText,
    title: "Capture",
    body: "Collect order details, delivery notes, and customer addresses in one flow before the package is packed.",
  },
  {
    icon: GitBranch,
    title: "Validate",
    body: "Check postcodes, missing fields, and high-risk entries so issues are caught before dispatch.",
  },
  {
    icon: Zap,
    title: "Notify",
    body: "Send updates, exception alerts, and delivery confirmations so customers and staff stay in sync.",
  },
];

export const FEATURES = [
  { icon: Search, title: "Smart address checks", body: "Catch missing unit numbers, bad postcodes, and incomplete delivery info automatically." },
  { icon: Shield, title: "Fewer failed drops", body: "Reduce avoidable returns and reships with guardrails before an order leaves the warehouse." },
  { icon: Database, title: "One delivery view", body: "Bring checkout details, warehouse notes, and tracking updates into a single workspace." },
  { icon: Zap, title: "Fast exception handling", body: "Spot delays and failed attempts quickly so your team can act before customers complain." },
  { icon: Globe, title: "Customer updates everywhere", body: "Keep shoppers informed by email, SMS, or support workflows with consistent status messages." },
  { icon: GitBranch, title: "Operational history", body: "Review past issues, fixes, and route changes so the same mistake is less likely to repeat." },
];

export const USE_CASES = [
  {
    title: "Online stores",
    body: "Prevent wrong-address orders and reduce costly re-ships before packages ever leave the shelf.",
  },
  {
    title: "Operations teams",
    body: "Track dispatches, exceptions, and delivery issues in one place without bouncing between tools.",
  },
  {
    title: "Customer support",
    body: "Answer delivery questions faster with shared status details and clear next-step guidance.",
  },
  {
    title: "Courier partners",
    body: "Share accurate drop-off details and exception notes so handoffs stay smooth from depot to doorstep.",
  },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: "$0",
    tag: "For testing routes",
    features: ["Basic address checks", "Manual issue review", "Email support"],
    cta: "Start free",
    primary: false,
  },
  {
    name: "Team",
    price: "$99",
    tag: "per month",
    features: ["Live delivery alerts", "Exception tracking", "Priority support", "Shared workflows"],
    cta: "Start trial",
    primary: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    tag: "For large operations",
    features: ["Custom integrations", "SSO + audit logs", "Dedicated support", "SLA-backed rollout"],
    cta: "Contact sales",
    primary: false,
  },
];
