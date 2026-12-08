import { useState } from "react";
import { Shield, Video, Users, Navigation, ArrowUpRight } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { CAMPUS_ZONES } from "@/data/campusData";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import campusGateImg from "@/assets/images/campus-gate.jpg";

export function CampusOverviewSection() {
  const { lang, scrollToSection } = useApp();
  const isAr = lang === "ar";
  const [selectedZoneId, setSelectedZoneId] = useState<string>(CAMPUS_ZONES[0].id);

  const selectedZone =
    CAMPUS_ZONES.find((z) => z.id === selectedZoneId) ?? CAMPUS_ZONES[0];

  const stats = [
    {
      label: isAr ? "الهويات البيومترية المسجلة" : "Enrolled Campus Profiles",
      value: "12,480",
      note: isAr ? "مزامنة كاملة مع شؤون الطلاب" : "Synced with Academy Registry",
    },
    {
      label: isAr ? "نقاط المراقبة النشطة" : "Active AI Camera Nodes",
      value: "54 / 54",
      note: isAr ? "رصد هادئ على مدار الساعة" : "Quiet continuous monitoring",
    },
    {
      label: isAr ? "متوسط استجابة الأمن" : "Median Patrol Response",
      value: isAr ? "01:35 د" : "01:35 min",
      note: isAr ? "انخفاض 18 ثانية عن الفصل السابق" : "18s faster vs last term",
    },
    {
      label: isAr ? "بوابات الدخول الذكية" : "Biometric Gate Lanes",
      value: "4 / 4",
      note: isAr ? "محيط جغرافي مفعل 150 م" : "150m geofence active",
    },
  ];

  return (
    <section id="overview" className="flex flex-col gap-6 scroll-mt-20">
      {/* Asymmetric Editorial Bento Hero */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card className="lg:col-span-7 flex flex-col justify-between">
          <CardHeader className="gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="safe">
                {isAr ? "وضع التشغيل الهادئ" : "Operational Mode"}
              </Badge>
              <Badge variant="outline">
                {isAr ? "أكاديمية الشروق — القاهرة" : "Shorouk Academy — Cairo"}
              </Badge>
            </div>
            <h1 className="font-display text-2xl font-semibold text-foreground sm:text-3xl leading-tight">
              {isAr
                ? "درع الشروق لحماية الحرم الجامعي والدخول البيومتري"
                : "SHA Guard Campus Safety, Biometric Access & Operations"}
            </h1>
            <CardDescription className="text-sm sm:text-base max-w-2xl">
              {isAr
                ? "منظومة موحدة لأكاديمية الشروق تربط الاستجابة الفورية للطوارئ مع بوابات التحقق البيومتري، حضور المحاضرات المحصن، البلاغات السرية، وكاميرات الرصد الذكية."
                : "Unified operational console for Shorouk Academy linking SOS emergency dispatch, admission-synced biometric gate verification, anti-proxy lecture check-in, zero-trace reporting, and AI vision monitoring."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-2.5 pt-1">
            <Button type="button" onClick={() => scrollToSection("sos")}>
              <Shield data-icon="inline-start" />
              <span>{isAr ? "مركز الطوارئ" : "Open SOS Console"}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => scrollToSection("access")}
            >
              <span>{isAr ? "محاكاة البوابات والحضور" : "Access & Attendance"}</span>
              <ArrowUpRight data-icon="inline-end" className="rtl:-scale-x-100" />
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 overflow-hidden p-0">
          <img
            src={campusGateImg}
            alt={
              isAr
                ? "بوابة الدخول الرئيسية الذكية في حرم أكاديمية الشروق"
                : "Shorouk Academy main smart gate courtyard and biometric access lanes"
            }
            className="h-full min-h-[220px] w-full object-cover"
          />
        </Card>
      </div>

      {/* Stat Strip (Numbers + Clear Reference Only) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex flex-col justify-between p-5 gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              {stat.label}
            </span>
            <span className="font-display text-2xl font-semibold tabular-nums text-foreground">
              <bdi dir="ltr">{stat.value}</bdi>
            </span>
            <span className="text-xs text-muted-foreground">{stat.note}</span>
          </Card>
        ))}
      </div>

      {/* Interactive Campus Zone Radar / Map */}
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
          <div className="flex flex-col gap-1">
            <CardTitle>
              {isAr ? "رادار مناطق أكاديمية الشروق" : "Shorouk Academy Campus Zone Radar"}
            </CardTitle>
            <CardDescription>
              {isAr
                ? "اختر أي مبنى أو بوابة لاستعراض التغطية الأمنية والكاميرات وكثافة التواجد"
                : "Select any campus building or gate node to inspect patrol distance, camera health, and density"}
            </CardDescription>
          </div>
          <Badge variant="outline" className="tabular-nums self-start sm:self-center">
            <bdi dir="ltr">30.1184° N, 31.6083° E</bdi>
          </Badge>
        </CardHeader>

        <CardContent className="pt-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Clean Architectural Campus Grid Schematic */}
            <div className="lg:col-span-7 relative min-h-[290px] rounded-xl border border-border bg-surface-subtle p-4 overflow-hidden">
              {/* Architectural Grid Lines */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
              >
                <defs>
                  <pattern
                    id="campus-grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      className="text-border"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#campus-grid)" />
                {/* Campus Perimeter Outline */}
                <rect
                  x="8%"
                  y="12%"
                  width="84%"
                  height="76%"
                  rx="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="6 4"
                  className="text-muted-foreground/40"
                />
                {/* Main Boulevard Axis */}
                <line
                  x1="12%"
                  y1="48%"
                  x2="88%"
                  y2="48%"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-border"
                />
              </svg>

              <div className="relative z-10 mb-2 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>{isAr ? "المحيط الجغرافي: 150 متر" : "Geofence Perimeter: 150m"}</span>
                <span className="tabular-nums">
                  {isAr ? "6 نقاط رصد رئيسية" : "6 Primary Nodes"}
                </span>
              </div>

              {CAMPUS_ZONES.map((zone) => {
                const isSelected = zone.id === selectedZone.id;
                const dotColor =
                  zone.density === "empty"
                    ? "bg-status-safe"
                    : zone.density === "moderate"
                    ? "bg-status-warn"
                    : "bg-status-alert";

                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    style={{
                      left: `${zone.xPercent}%`,
                      top: `${zone.yPercent}%`,
                    }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-[background-color,border-color,transform] duration-150 cursor-pointer",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground shadow-sm scale-[1.03] z-20"
                        : "border-border bg-card text-foreground hover:bg-secondary z-10"
                    )}
                  >
                    <span className={cn("size-2 rounded-full shrink-0", dotColor)} />
                    <span className="tabular-nums font-semibold">
                      <bdi dir="ltr">{zone.code}</bdi>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Zone Inspector */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-border bg-card p-4 gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="tabular-nums">
                    <bdi dir="ltr">{selectedZone.code}</bdi>
                  </Badge>
                  <Badge
                    variant={
                      selectedZone.density === "empty"
                        ? "safe"
                        : selectedZone.density === "moderate"
                        ? "warn"
                        : "alert"
                    }
                  >
                    {selectedZone.density === "empty"
                      ? isAr
                        ? "فاضي / متاح"
                        : "Empty / Available"
                      : selectedZone.density === "moderate"
                      ? isAr
                        ? "كثافة متوسطة"
                        : "Moderate Density"
                      : isAr
                      ? "مزدحم"
                      : "Crowded"}
                  </Badge>
                </div>

                <h4 className="font-display text-lg font-semibold text-foreground">
                  {isAr ? selectedZone.name.ar : selectedZone.name.en}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {isAr ? selectedZone.building.ar : selectedZone.building.en}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border bg-surface-subtle p-3 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Video className="size-3.5" />
                    <span>{isAr ? "الكاميرات" : "Cameras"}</span>
                  </div>
                  <span className="tabular-nums text-base font-semibold text-foreground">
                    {selectedZone.camerasOnline}
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-surface-subtle p-3 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Navigation className="size-3.5" />
                    <span>{isAr ? "أقرب دورية" : "Nearest Patrol"}</span>
                  </div>
                  <span className="tabular-nums text-base font-semibold text-foreground">
                    {selectedZone.patrolDistanceMeters}m
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="size-3.5" />
                  <span>{isAr ? "الإحداثيات الدقيقة" : "Exact Coordinates"}</span>
                </span>
                <span className="tabular-nums font-medium text-foreground">
                  <bdi dir="ltr">{selectedZone.coords}</bdi>
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
