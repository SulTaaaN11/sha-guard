import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RotateCcw, Users } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { TEAM_MEMBERS, type TeamMember } from "@/data/campusData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function getInitialOffset(direction: TeamMember["direction"], isRtl: boolean) {
  switch (direction) {
    case "top":
      return { x: 0, y: -28 };
    case "bottom":
      return { x: 0, y: 28 };
    case "start":
      return { x: isRtl ? 56 : -56, y: 0 };
    case "end":
      return { x: isRtl ? -56 : 56, y: 0 };
  }
}

export function TeamSection() {
  const { lang, dir } = useApp();
  const isAr = lang === "ar";
  const isRtl = dir === "rtl";
  const prefersReduced = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });
  const [replayCount, setReplayCount] = useState(0);
  const [manualPlay, setManualPlay] = useState(false);

  const shouldShow = prefersReduced || isInView || manualPlay;

  const handleReplay = () => {
    setManualPlay(true);
    setReplayCount((prev) => prev + 1);
  };

  return (
    <section
      id="team"
      ref={containerRef}
      className="flex flex-col gap-4 scroll-mt-20 overflow-x-hidden"
    >
      <Card>
        <CardHeader className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Users className="size-4 text-foreground" />
              <CardTitle className="text-xl font-semibold">
                {isAr ? "فريق العمل" : "Team"}
              </CardTitle>
              <Badge variant="outline" className="tabular-nums">
                7
              </Badge>
            </div>
            <CardDescription>
              {isAr
                ? "فريق تطوير وتنفيذ منظومة درع الشروق — أكاديمية الشروق"
                : "Design and engineering contributors behind SHA Guard — Shorouk Academy"}
            </CardDescription>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleReplay}
            data-testid="team-replay-btn"
          >
            <RotateCcw data-icon="inline-start" />
            <span>{isAr ? "إعادة العرض" : "Replay"}</span>
          </Button>
        </CardHeader>

        <CardContent className="pt-6 overflow-x-hidden">
          <div
            key={replayCount}
            data-testid="team-stack"
            className="mx-auto flex max-w-2xl flex-col gap-3 overflow-x-hidden"
          >
            {TEAM_MEMBERS.map((member, index) => {
              const offset = getInitialOffset(member.direction, isRtl);
              const staggerDelay = index * 0.65;

              return (
                <div
                  key={member.id}
                  className="min-h-[68px] h-[68px] w-full flex items-center overflow-hidden rounded-xl border border-border bg-surface-subtle px-4 sm:px-5"
                >
                  <motion.div
                    data-testid={`team-member-${index + 1}`}
                    initial={
                      prefersReduced
                        ? false
                        : {
                            opacity: 0,
                            x: offset.x,
                            y: offset.y,
                            filter: "blur(4px)",
                          }
                    }
                    animate={
                      shouldShow
                        ? {
                            opacity: 1,
                            x: 0,
                            y: 0,
                            filter: "blur(0px)",
                          }
                        : {
                            opacity: 0,
                            x: offset.x,
                            y: offset.y,
                            filter: "blur(4px)",
                          }
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : {
                            x: {
                              type: "spring",
                              stiffness: 320,
                              damping: 26,
                              mass: 0.9,
                              delay: staggerDelay,
                            },
                            y: {
                              type: "spring",
                              stiffness: 320,
                              damping: 26,
                              mass: 0.9,
                              delay: staggerDelay,
                            },
                            opacity: {
                              duration: 0.55,
                              ease: [0.22, 1, 0.36, 1],
                              delay: staggerDelay,
                            },
                            filter: {
                              duration: 0.55,
                              ease: [0.22, 1, 0.36, 1],
                              delay: staggerDelay,
                            },
                          }
                    }
                    className="flex w-full items-center justify-between gap-4 will-change-transform"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="tabular-nums inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-xs font-semibold text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-semibold text-foreground truncate">
                        {isAr ? member.ar : member.en}
                      </span>
                    </div>

                    <span className="hidden sm:inline text-xs text-muted-foreground shrink-0">
                      {isAr ? member.en : member.ar}
                    </span>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
