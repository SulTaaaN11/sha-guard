import React, { useState } from "react";
import {
  LayoutDashboard,
  Siren,
  Fingerprint,
  ShieldCheck,
  Video,
  Users,
  Sun,
  Moon,
  Languages,
  Menu,
  ArrowUp,
  Radio,
  MapPin,
} from "lucide-react";
import { useApp, type SectionId } from "@/contexts/AppContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

interface NavItem {
  id: SectionId;
  icon: React.ComponentType<{ className?: string }>;
  en: string;
  ar: string;
  shortEn: string;
  shortAr: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    icon: LayoutDashboard,
    en: "Campus Overview",
    ar: "نظرة عامة والحرم",
    shortEn: "Campus",
    shortAr: "الحرم",
  },
  {
    id: "sos",
    icon: Siren,
    en: "Emergency (SOS)",
    ar: "مركز الطوارئ",
    shortEn: "SOS",
    shortAr: "طوارئ",
  },
  {
    id: "access",
    icon: Fingerprint,
    en: "Biometrics & Gates",
    ar: "البوابات والحضور",
    shortEn: "Access",
    shortAr: "البوابات",
  },
  {
    id: "support",
    icon: ShieldCheck,
    en: "Safe Zone & IT",
    ar: "المنطقة الآمنة والدعم",
    shortEn: "Support",
    shortAr: "الدعم",
  },
  {
    id: "cameras",
    icon: Video,
    en: "Smart AI Cameras",
    ar: "الكاميرات الذكية",
    shortEn: "Cameras",
    shortAr: "الكاميرات",
  },
  {
    id: "team",
    icon: Users,
    en: "Team",
    ar: "فريق العمل",
    shortEn: "Team",
    shortAr: "الفريق",
  },
];

function ShaShieldMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
    >
      <path
        d="M12 2.5L4.5 5.8V11.6C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.6V5.8L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.2L11.1 14.3L15.4 9.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    activeSection,
    scrollToSection,
    scrollToTop,
  } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isAr = lang === "ar";
  const activeNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  const handleJump = (id: SectionId) => {
    setDrawerOpen(false);
    scrollToSection(id);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col lg:flex-row">
      {/* Persistent Desktop Navigation Rail */}
      <aside
        aria-label={isAr ? "التنقل الرئيسي" : "Primary Navigation"}
        className="hidden lg:flex lg:w-[264px] lg:shrink-0 lg:flex-col lg:sticky lg:top-0 lg:h-screen border-e border-border bg-card"
      >
        <div className="flex h-16 items-center gap-3 px-5 border-b border-border">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShaShieldMark />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="font-display text-sm font-semibold leading-tight truncate">
              {isAr ? "درع الشروق" : "SHA Guard"}
            </span>
            <span className="text-[11px] text-muted-foreground truncate">
              {isAr ? "أكاديمية الشروق" : "Shorouk Academy"}
            </span>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3 overflow-y-auto">
          <span className="px-3 pt-2 pb-1 text-xs font-medium text-muted-foreground">
            {isAr ? "وحدات المنظومة" : "Platform Modules"}
          </span>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  "flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-[background-color,color,border-color] duration-150 cursor-pointer text-start border",
                  isActive
                    ? "bg-secondary text-foreground border-border"
                    : "bg-transparent text-muted-foreground border-transparent hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{isAr ? item.ar : item.en}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border">
          <div className="rounded-lg border border-border bg-surface-subtle p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-foreground">
                {isAr ? "حالة التشغيل" : "System State"}
              </span>
              <Badge variant="safe">
                {isAr ? "جاهز" : "Ready"}
              </Badge>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" />
              <span className="truncate">
                {isAr ? "مدينة الشروق، القاهرة" : "Al-Shorouk City, Cairo"}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{isAr ? "نطاق الإحداثيات" : "Coordinates"}</span>
              <span className="tabular-nums">
                <bdi dir="ltr">30.118° N</bdi>
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Solid Top Header Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground lg:hidden">
              <ShaShieldMark className="size-4" />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-display text-sm font-semibold text-foreground truncate">
                {isAr ? activeNav.ar : activeNav.en}
              </span>
              <span className="hidden sm:inline text-xs text-muted-foreground truncate">
                {isAr
                  ? "بوابة السلامة والتحكم الميداني — أكاديمية الشروق"
                  : "Campus Safety & Operations Console — Shorouk Academy"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden xl:flex items-center gap-2 rounded-lg border border-border bg-surface-subtle px-3 py-1.5 text-xs text-muted-foreground">
              <Radio className="size-3.5 text-status-safe-fg" />
              <span>{isAr ? "4 بوابات نشطة" : "4 Gates Online"}</span>
              <Separator orientation="vertical" className="h-3.5" />
              <span className="tabular-nums">
                <bdi dir="ltr">12,480 IDs</bdi>
              </span>
            </div>

            {/* Instant Bilingual Language Switcher */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={toggleLang}
              aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
              data-testid="lang-toggle"
              className="font-medium"
            >
              <Languages data-icon="inline-start" />
              <span>{isAr ? "EN" : "العربية"}</span>
            </Button>

            {/* Light / Dark Mode Switch */}
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? isAr
                    ? "تفعيل الوضع الداكن"
                    : "Enable Dark Mode"
                  : isAr
                  ? "تفعيل الوضع الفاتح"
                  : "Enable Light Mode"
              }
              data-testid="theme-toggle"
              className="size-8"
            >
              {theme === "light" ? <Moon /> : <Sun />}
            </Button>

            {/* Mobile Vaul Drawer for Section Jumps & Campus Controls */}
            <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
              <DrawerTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={isAr ? "قائمة التنقل" : "Open Navigation Menu"}
                  className="size-8 lg:hidden"
                >
                  <Menu />
                </Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>
                    {isAr ? "درع الشروق — أقسام المنظومة" : "SHA Guard — Campus Sections"}
                  </DrawerTitle>
                  <DrawerDescription>
                    {isAr
                      ? "انتقل مباشرة إلى أي وحدة أو عد إلى الأعلى"
                      : "Jump directly to any operational module or return to top"}
                  </DrawerDescription>
                </DrawerHeader>
                <div className="flex flex-col gap-1.5 px-5 pb-6 pt-2">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <Button
                        key={item.id}
                        type="button"
                        variant={isActive ? "secondary" : "ghost"}
                        className="justify-start h-11"
                        onClick={() => handleJump(item.id)}
                      >
                        <Icon data-icon="inline-start" />
                        <span>{isAr ? item.ar : item.en}</span>
                      </Button>
                    );
                  })}
                  <Separator className="my-2" />
                  <Button
                    type="button"
                    variant="outline"
                    className="justify-start h-11"
                    onClick={() => {
                      setDrawerOpen(false);
                      scrollToTop();
                    }}
                  >
                    <ArrowUp data-icon="inline-start" />
                    <span>{isAr ? "العودة لأعلى الصفحة" : "Back to Top"}</span>
                  </Button>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </header>

        {/* Main Scrollable Canvas */}
        <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col gap-10 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label={isAr ? "التنقل السريع" : "Mobile Bottom Navigation"}
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-border bg-card px-1 lg:hidden"
      >
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={cn(
                "flex min-h-[44px] min-w-[56px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                isActive ? "text-foreground bg-secondary" : "text-muted-foreground"
              )}
            >
              <Icon className="size-4" />
              <span className="truncate">{isAr ? item.shortAr : item.shortEn}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
