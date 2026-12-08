import { useState } from "react";
import { motion } from "framer-motion";
import {
  Video,
  AlertTriangle,
  RotateCcw,
  Users,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";
import { INITIAL_STUDY_SPOTS, type StudySpot } from "@/data/campusData";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { StepWalkthrough, type WalkthroughStep } from "@/components/StepWalkthrough";
import cameraCorridorImg from "@/assets/images/camera-corridor.jpg";
import campusLibraryImg from "@/assets/images/campus-library.jpg";

type WeaponType = "none" | "swiss_knife" | "utility_blade" | "baton";
type DensityFilter = "all" | "empty" | "moderate" | "crowded";

interface WeaponSpec {
  id: Exclude<WeaponType, "none">;
  labelEn: string;
  labelAr: string;
  confidence: string;
  responderEn: string;
  responderAr: string;
  eta: string;
  box: { left: string; top: string; width: string; height: string };
}

const WEAPON_SPECS: Record<Exclude<WeaponType, "none">, WeaponSpec> = {
  swiss_knife: {
    id: "swiss_knife",
    labelEn: "Swiss Pocket Knife",
    labelAr: "سكين جيب / مطواة",
    confidence: "96.4%",
    responderEn: "Officer Tarek Mansour • Building D Patrol (35m)",
    responderAr: "الضابط طارق منصور • دورية مبنى د (35 م)",
    eta: "00:40",
    box: { left: "69%", top: "64%", width: "13%", height: "13%" },
  },
  utility_blade: {
    id: "utility_blade",
    labelEn: "Utility Blade / Cutter",
    labelAr: "قاطع حاد / كتر",
    confidence: "94.8%",
    responderEn: "Officer Karim Adel • Floor 1 Desk (28m)",
    responderAr: "الضابط كريم عادل • نقطة الطابق الأول (28 م)",
    eta: "00:32",
    box: { left: "73%", top: "67%", width: "11%", height: "11%" },
  },
  baton: {
    id: "baton",
    labelEn: "Rigid Baton / Stick",
    labelAr: "عصا صلبة / أداة اعتداء",
    confidence: "92.1%",
    responderEn: "Security Team D-02 • Corridor Gate (45m)",
    responderAr: "فريق أمن د-02 • مدخل الممر (45 م)",
    eta: "00:50",
    box: { left: "66%", top: "59%", width: "14%", height: "14%" },
  },
};

export function SmartCamerasSection() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  const [detectedWeapon, setDetectedWeapon] = useState<WeaponType>("none");
  const [densityFilter, setDensityFilter] = useState<DensityFilter>("all");
  const [studySpots, setStudySpots] = useState<StudySpot[]>(INITIAL_STUDY_SPOTS);
  const [rushSimulated, setRushSimulated] = useState(false);

  const activeSpec =
    detectedWeapon !== "none" ? WEAPON_SPECS[detectedWeapon] : null;

  const triggerWeaponSim = (type: Exclude<WeaponType, "none">) => {
    setDetectedWeapon(type);
    const spec = WEAPON_SPECS[type];
    toast.error(
      isAr
        ? `تنبيه كاميرا CAM-ENG-D105: رصد ${spec.labelAr} وإخطار أقرب دورية`
        : `CAM-ENG-D105 Alert: ${spec.labelEn} detected — responder dispatched`
    );
  };

  const handleResetWeapon = () => {
    setDetectedWeapon("none");
  };

  const handleToggleRush = () => {
    if (rushSimulated) {
      setStudySpots(INITIAL_STUDY_SPOTS);
      setRushSimulated(false);
    } else {
      setStudySpots([
        {
          ...INITIAL_STUDY_SPOTS[0],
          occupied: 42,
          status: "empty",
        },
        {
          ...INITIAL_STUDY_SPOTS[1],
          occupied: 44,
          status: "moderate",
        },
        {
          ...INITIAL_STUDY_SPOTS[2],
          occupied: 51,
          status: "crowded",
        },
        {
          ...INITIAL_STUDY_SPOTS[3],
          occupied: 74,
          status: "crowded",
        },
        {
          ...INITIAL_STUDY_SPOTS[4],
          occupied: 186,
          status: "crowded",
        },
        {
          ...INITIAL_STUDY_SPOTS[5],
          occupied: 15,
          status: "empty",
        },
      ]);
      setRushSimulated(true);
    }
  };

  const filteredSpots =
    densityFilter === "all"
      ? studySpots
      : studySpots.filter((s) => s.status === densityFilter);

  const weaponSteps: WalkthroughStep[] = [
    {
      id: "cam-1",
      label: isAr ? "1. تحليل إطار الكاميرا" : "1. Edge Vision Frame Scan",
      unit: "CAM-ENG-D105 • Building D, Floor 1",
      state: activeSpec ? "done" : "idle",
    },
    {
      id: "cam-2",
      label: isAr ? "2. تصنيف جسم محظور" : "2. Prohibited Object Classified",
      unit: activeSpec
        ? isAr
          ? `${activeSpec.labelAr} (${activeSpec.confidence})`
          : `${activeSpec.labelEn} (${activeSpec.confidence})`
        : isAr
        ? "الممر خالٍ من الأجسام الخطرة"
        : "Corridor clear — normal monitoring",
      state: activeSpec ? "error" : "idle",
    },
    {
      id: "cam-3",
      label: isAr ? "3. إخطار غرفة العمليات" : "3. Security Ops Alerted",
      unit: activeSpec
        ? isAr
          ? "تم إرسال لقطة الكاميرا لغرفة الأمن"
          : "Frame & floor tag -> Security Desk"
        : isAr
        ? "جاهز لإرسال التنبيه الفوري"
        : "Alert pipeline standing by",
      state: activeSpec ? "done" : "idle",
    },
    {
      id: "cam-4",
      label: isAr ? "4. توجيه أقرب فرد أمن" : "4. Nearest Floor Patrol Dispatched",
      unit: activeSpec
        ? `${isAr ? activeSpec.responderAr : activeSpec.responderEn} • ${activeSpec.eta}`
        : isAr
        ? "دورية مبنى د في الجاهزية"
        : "Building D patrol standby",
      state: activeSpec ? "error" : "idle",
    },
  ];

  return (
    <section id="cameras" className="flex flex-col gap-6 scroll-mt-20">
      {/* PANEL A: WEAPON DETECTION SIMULATOR */}
      <Card>
        <CardHeader className="border-b border-border pb-4 gap-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <Video className="size-4 text-foreground" />
                <CardTitle className="text-lg">
                  {isAr
                    ? "كاميرات الرؤية الذكية — كشف الأسلحة والمواد الحادة"
                    : "Smart AI Cameras — Edge-Bladed & Weapon Detection"}
                </CardTitle>
                <Badge variant={activeSpec ? "alert" : "safe"}>
                  {activeSpec
                    ? isAr
                      ? "تم رصد جسم محظور"
                      : "Threat Detected"
                    : isAr
                    ? "مراقبة هادئة"
                    : "Clear Monitoring"}
                </Badge>
              </div>
              <CardDescription>
                {isAr
                  ? "تحليل لحظي لكاميرات الممرات لرصد السكاكين والأدوات الحادة والعصي وتوجيه أقرب فرد أمن فوراً"
                  : "Real-time corridor vision analyzing edge-bladed weapons or batons and alerting the nearest floor responder"}
              </CardDescription>
            </div>

            {/* Isolated Demo Triggers */}
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface-subtle p-2">
              <span className="px-1.5 text-[11px] font-medium text-muted-foreground">
                {isAr ? "اختبار الرصد:" : "Demo Triggers:"}
              </span>
              <Button
                type="button"
                size="sm"
                variant={detectedWeapon === "swiss_knife" ? "destructive" : "outline"}
                onClick={() => triggerWeaponSim("swiss_knife")}
                data-testid="sim-weapon-knife"
              >
                {isAr ? "سكين جيب / مطواة" : "Swiss Knife"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={detectedWeapon === "utility_blade" ? "destructive" : "outline"}
                onClick={() => triggerWeaponSim("utility_blade")}
                data-testid="sim-weapon-blade"
              >
                {isAr ? "قاطع حاد" : "Utility Blade"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={detectedWeapon === "baton" ? "destructive" : "outline"}
                onClick={() => triggerWeaponSim("baton")}
                data-testid="sim-weapon-baton"
              >
                {isAr ? "عصا صلبة" : "Baton / Stick"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={handleResetWeapon}
                data-testid="sim-weapon-reset"
              >
                <RotateCcw data-icon="inline-start" />
                <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-5 flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Live Camera Feed Frame + Bounding Box */}
            <div className="lg:col-span-7 flex flex-col gap-2">
              <div className="relative overflow-hidden rounded-xl border border-border bg-surface-subtle aspect-video">
                <img
                  src={cameraCorridorImg}
                  alt={
                    isAr
                      ? "كاميرا ممر مبنى الهندسة D105 في أكاديمية الشروق"
                      : "Shorouk Academy Engineering Building D corridor camera CAM-ENG-D105"
                  }
                  className="h-full w-full object-cover"
                />

                {/* Subtle top telemetry bar (part of camera OSD, crisp solid dark bar) */}
                <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2 pointer-events-none">
                  <div className="rounded-md bg-[#0D1015]/85 px-2.5 py-1 text-[11px] font-medium text-white tabular-nums">
                    <bdi dir="ltr">CAM-ENG-D105 • BLDG D • FL 1</bdi>
                  </div>
                  <div
                    className={cn(
                      "rounded-md px-2.5 py-1 text-[11px] font-medium text-white tabular-nums",
                      activeSpec ? "bg-status-alert" : "bg-[#0D1015]/85"
                    )}
                  >
                    {activeSpec
                      ? isAr
                        ? "تنبيه أمني نشط"
                        : "ALERT TRIGGERED"
                      : isAr
                      ? "بث طبيعي"
                      : "STATUS: CLEAR"}
                  </div>
                </div>

                {/* Precision Bounding Box when a weapon simulation is triggered */}
                {activeSpec && (
                  <motion.div
                    key={activeSpec.id}
                    data-testid="weapon-bounding-box"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    style={{
                      left: activeSpec.box.left,
                      top: activeSpec.box.top,
                      width: activeSpec.box.width,
                      height: activeSpec.box.height,
                    }}
                    className="absolute border-2 border-status-alert bg-status-alert/15 rounded-sm pointer-events-none"
                  >
                    {/* Label Tag anchored cleanly above bounding box */}
                    <div className="absolute -top-6 left-0 whitespace-nowrap rounded bg-status-alert px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                      <bdi dir="ltr">
                        {isAr ? activeSpec.labelAr : activeSpec.labelEn} •{" "}
                        {activeSpec.confidence}
                      </bdi>
                    </div>

                    {/* Minimalist geometric weapon target marker inside box */}
                    <div className="flex h-full w-full items-center justify-center">
                      <AlertTriangle className="size-4 text-white drop-shadow-sm" />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Live Dispatch Callout & Walkthrough */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {activeSpec ? (
                <Alert variant="alert" data-testid="weapon-dispatch-alert">
                  <ShieldAlert />
                  <AlertTitle>
                    {isAr
                      ? `رصد ${activeSpec.labelAr} في ممر D105`
                      : `${activeSpec.labelEn} Detected in Corridor D105`}
                  </AlertTitle>
                  <AlertDescription>
                    {isAr
                      ? `تم توجيه ${activeSpec.responderAr} (الوقت المقدر للوصول ${activeSpec.eta} دقيقة).`
                      : `Dispatched ${activeSpec.responderEn} (Estimated arrival ${activeSpec.eta} min).`}
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert variant="safe">
                  <CheckCircle2 />
                  <AlertTitle>
                    {isAr
                      ? "كاميرات الممرات تعمل بوضع هادئ"
                      : "All Corridor Vision Nodes Clear"}
                  </AlertTitle>
                  <AlertDescription>
                    {isAr
                      ? "اضغط على أي من أزرار اختبار الرصد في الشريط العلوي لمعاينة التتبع الفوري وإشارة الاستجابة."
                      : "Trigger any detection test in the toolbar above to inspect the bounding box overlay and floor patrol dispatch flow."}
                  </AlertDescription>
                </Alert>
              )}

              <StepWalkthrough
                title={
                  isAr
                    ? "مسار الاستجابة لكاميرا D105"
                    : "Real-Time Detection & Patrol Dispatch"
                }
                steps={weaponSteps}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PANEL B: STUDY & CROWD DENSITY MAP */}
      <Card>
        <CardHeader className="border-b border-border pb-4 gap-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Users className="size-4 text-foreground" />
                <CardTitle className="text-lg">
                  {isAr
                    ? "خريطة كثافة قاعات المذاكرة والزحام"
                    : "Study & Crowd Density Radar"}
                </CardTitle>
              </div>
              <CardDescription>
                {isAr
                  ? "توزيع مباشر لأماكن المذاكرة والمكتبات مصنف إلى فاضي ومتوسط ومزدحم لتوجيه الطلاب لأهدأ قاعة"
                  : "Camera-counted occupancy across libraries and halls categorized into Empty, Moderate, and Crowded"}
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant={rushSimulated ? "secondary" : "outline"}
                onClick={handleToggleRush}
                data-testid="sim-crowd-rush"
              >
                {rushSimulated
                  ? isAr
                    ? "إعادة ضبط الكثافة"
                    : "Reset Density"
                  : isAr
                  ? "محاكاة ذروة بين المحاضرات"
                  : "Simulate Break Rush"}
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <ToggleGroup
              type="single"
              value={densityFilter}
              onValueChange={(v) => {
                if (v) setDensityFilter(v as DensityFilter);
              }}
              aria-label={isAr ? "تصفية حسب الكثافة" : "Filter by crowd density"}
            >
              <ToggleGroupItem value="all">
                {isAr ? "الكل" : "All"} ({studySpots.length})
              </ToggleGroupItem>
              <ToggleGroupItem value="empty" data-testid="filter-empty">
                {isAr ? "فاضي" : "Empty"} (
                {studySpots.filter((s) => s.status === "empty").length})
              </ToggleGroupItem>
              <ToggleGroupItem value="moderate" data-testid="filter-moderate">
                {isAr ? "متوسط" : "Moderate"} (
                {studySpots.filter((s) => s.status === "moderate").length})
              </ToggleGroupItem>
              <ToggleGroupItem value="crowded" data-testid="filter-crowded">
                {isAr ? "مزدحم" : "Crowded"} (
                {studySpots.filter((s) => s.status === "crowded").length})
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Editorial Study Hall Frame */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <img
                  src={campusLibraryImg}
                  alt={
                    isAr
                      ? "المكتبة المركزية وقاعة المذاكرة الهادئة في أكاديمية الشروق"
                      : "Shorouk Academy Central Library study hall"
                  }
                  className="aspect-video lg:aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="rounded-xl border border-border bg-surface-subtle p-4 flex flex-col gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {isAr ? "التوصية الفورية للمذاكرة" : "Recommended Quiet Spot"}
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {isAr
                    ? "المكتبة المركزية — الطابق الثاني وشرفة القراءة الشمالية تسجلان أقل نسبة إشغال حالياً."
                    : "Central Library Floor 2 and North Reading Terrace currently hold the most open individual desks."}
                </p>
              </div>
            </div>

            {/* Study Spots Occupancy Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredSpots.map((spot) => {
                const ratio = Math.min(
                  1,
                  Math.round((spot.occupied / spot.capacity) * 100) / 100
                );
                const percent = Math.round((spot.occupied / spot.capacity) * 100);
                const badgeVariant =
                  spot.status === "empty"
                    ? "safe"
                    : spot.status === "moderate"
                    ? "warn"
                    : "alert";
                const statusLabel =
                  spot.status === "empty"
                    ? isAr
                      ? "فاضي"
                      : "Empty / Available"
                    : spot.status === "moderate"
                    ? isAr
                      ? "متوسط"
                      : "Moderate"
                    : isAr
                    ? "مزدحم"
                    : "Crowded";
                const barClass =
                  spot.status === "empty"
                    ? "bg-status-safe"
                    : spot.status === "moderate"
                    ? "bg-status-warn"
                    : "bg-status-alert";

                return (
                  <div
                    key={spot.id}
                    className="rounded-xl border border-border bg-card p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-col gap-0.5">
                        <h4 className="font-display text-sm font-semibold text-foreground leading-snug">
                          {isAr ? spot.name.ar : spot.name.en}
                        </h4>
                        <span className="text-xs text-muted-foreground">
                          {isAr ? spot.location.ar : spot.location.en}
                        </span>
                      </div>
                      <Badge variant={badgeVariant}>{statusLabel}</Badge>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {isAr ? spot.noiseLevel.ar : spot.noiseLevel.en}
                        </span>
                        <span className="tabular-nums font-semibold text-foreground">
                          <bdi dir="ltr">
                            {spot.occupied}/{spot.capacity} ({percent}%)
                          </bdi>
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          style={{ transform: `scaleX(${ratio})` }}
                          className={cn(
                            "h-full w-full origin-left rtl:origin-right transition-transform duration-300",
                            barClass
                          )}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="tabular-nums">
                        <bdi dir="ltr">{spot.cameraNode}</bdi>
                      </span>
                      <span>
                        {spot.status === "empty"
                          ? isAr
                            ? "مناسب للمذاكرة الفردية"
                            : "Ideal for focus"
                          : spot.status === "moderate"
                          ? isAr
                            ? "مقاعد محدودة متاحة"
                            : "Moderate seats left"
                          : isAr
                          ? "يفضل التوجه للمكتبة"
                          : "Prefer Library F2"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
