import { MotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { AppProvider, useApp } from "@/contexts/AppContext";
import { AppShell } from "@/components/AppShell";
import { CampusOverviewSection } from "@/components/CampusOverviewSection";
import { EmergencySosSection } from "@/components/EmergencySosSection";
import { BiometricsAccessSection } from "@/components/BiometricsAccessSection";
import { SupportZoneSection } from "@/components/SupportZoneSection";
import { SmartCamerasSection } from "@/components/SmartCamerasSection";
import { TeamSection } from "@/components/TeamSection";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

function PlatformFooter() {
  const { lang, scrollToTop } = useApp();
  const isAr = lang === "ar";

  return (
    <footer className="flex flex-col gap-4 pt-2 pb-4">
      <Separator />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-foreground">
            {isAr ? "درع الشروق — أكاديمية الشروق" : "SHA Guard — Shorouk Academy"}
          </span>
          <span>•</span>
          <span>
            {isAr
              ? "منظومة السلامة الجامعية والتحكم البيومتري"
              : "Campus Safety & Biometric Operations Platform"}
          </span>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={scrollToTop}
          className="self-start sm:self-auto"
        >
          <ArrowUp data-icon="inline-start" />
          <span>{isAr ? "العودة للأعلى" : "Back to top"}</span>
        </Button>
      </div>
    </footer>
  );
}

function ShaGuardAppContent() {
  const { dir, theme } = useApp();

  return (
    <>
      <AppShell>
        <CampusOverviewSection />
        <EmergencySosSection />
        <BiometricsAccessSection />
        <SupportZoneSection />
        <SmartCamerasSection />
        <TeamSection />
        <PlatformFooter />
      </AppShell>
      <Toaster
        dir={dir}
        theme={theme}
        position={dir === "rtl" ? "bottom-left" : "bottom-right"}
        mobileOffset={{ bottom: 76 }}
      />
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <ShaGuardAppContent />
      </AppProvider>
    </MotionConfig>
  );
}

export default App;
