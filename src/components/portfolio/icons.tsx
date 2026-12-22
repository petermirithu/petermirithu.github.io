import {
  AppWindow,
  BotMessageSquare,
  BrainCircuit,
  CloudCog,
  CodeXml,
  Compass,
  Database,
  MonitorSmartphone,
  Server,
  Smartphone,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "./data";

const ICONS: Record<IconKey, LucideIcon> = {
  code: CodeXml,
  server: Server,
  devices: MonitorSmartphone,
  database: Database,
  brain: BrainCircuit,
  cloud: CloudCog,
  tools: Wrench,
  people: Users,
  mobile: Smartphone,
  web: AppWindow,
  bot: BotMessageSquare,
  compass: Compass,
};

export function CardIcon({ name, index }: { name: IconKey; index: number }) {
  const Icon = ICONS[name];
  return (
    <div className="mb-8 flex items-start justify-between gap-6">
      <div className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center border border-border bg-background transition-colors duration-500 group-hover:border-primary">
        <Icon
          aria-hidden="true"
          strokeWidth={1.25}
          className="h-8 w-8 text-signal transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute -left-1 -top-1 h-2 w-2 border-l border-t border-primary" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border-b border-r border-primary" />
      </div>
      <span
        aria-hidden="true"
        data-testid="card-number"
        className="stroke-text-dim select-none text-6xl font-black leading-none tracking-tighter transition-opacity duration-500 group-hover:opacity-60"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
