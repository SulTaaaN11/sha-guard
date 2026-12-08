import { motion } from "framer-motion";
import { CheckCircle2, Clock3, ShieldAlert, Radio } from "lucide-react";
import { cn } from "@/lib/utils";

export type StepState = "idle" | "active" | "done" | "warn" | "error";

export interface WalkthroughStep {
  id: string;
  label: string;
  unit: string;
  state: StepState;
}

interface StepWalkthroughProps {
  title: string;
  steps: WalkthroughStep[];
  className?: string;
}

export function StepWalkthrough({ title, steps, className }: StepWalkthroughProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface-subtle p-4",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground">
          <Radio className="size-3.5 text-muted-foreground" />
          <span>{title}</span>
        </div>
        <span className="tabular-nums text-[11px] font-medium text-muted-foreground">
          {steps.filter((s) => s.state === "done").length}/{steps.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {steps.map((step, idx) => {
          const isDone = step.state === "done";
          const isActive = step.state === "active";
          const isWarn = step.state === "warn";
          const isError = step.state === "error";

          return (
            <motion.div
              key={step.id}
              initial={false}
              animate={{
                opacity: step.state === "idle" ? 0.65 : 1,
              }}
              transition={{ duration: 0.2 }}
              className={cn(
                "flex min-h-[58px] items-start gap-2.5 rounded-lg border p-2.5 transition-[border-color,background-color] duration-150",
                isDone && "border-status-safe-border bg-status-safe-bg",
                isActive && "border-primary/40 bg-card",
                isWarn && "border-status-warn-border bg-status-warn-bg",
                isError && "border-status-alert-border bg-status-alert-bg",
                step.state === "idle" && "border-border bg-card"
              )}
            >
              <div className="mt-0.5 shrink-0">
                {isDone ? (
                  <CheckCircle2 className="size-4 text-status-safe-fg" />
                ) : isError ? (
                  <ShieldAlert className="size-4 text-status-alert-fg" />
                ) : isWarn ? (
                  <Clock3 className="size-4 text-status-warn-fg" />
                ) : (
                  <span className="tabular-nums inline-flex size-4 items-center justify-center rounded border border-border text-[10px] font-medium text-muted-foreground">
                    {idx + 1}
                  </span>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-xs font-medium text-foreground leading-snug">
                  {step.label}
                </span>
                <span className="text-[11px] text-muted-foreground leading-snug break-words">
                  {step.unit}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
