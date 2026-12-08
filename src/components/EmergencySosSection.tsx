import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import {
  ShieldAlert,
  Ambulance,
  WifiOff,
  RotateCcw,
  XCircle,
  MessageSquareLock,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Radio,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";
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
import { Switch } from "@/components/ui/switch";
import { FieldLabel } from "@/components/ui/field";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { StepWalkthrough, type WalkthroughStep } from "@/components/StepWalkthrough";
import campusDispatchImg from "@/assets/images/campus-dispatch.jpg";

type SosKind = "security" | "medical";
type MedicalCondition = "fainting" | "injury" | "breathing";
type SosPhase = "idle" | "grace" | "dispatched";

interface SlideToAlertProps {
  label: string;
  sublabel: string;
  disabled?: boolean;
  tone: "security" | "medical";
  isRtl: boolean;
  testId: string;
  onConfirm: () => void;
}

function SlideToAlert({
  label,
  sublabel,
  disabled,
  tone,
  isRtl,
  testId,
  onConfirm,
}: SlideToAlertProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const startPointerX = useRef(0);
  const maxTravelRef = useRef(0);

  const getMaxTravel = () => {
    const width = trackRef.current?.clientWidth ?? 280;
    return Math.max(120, width - 56);
  };

  const resetSlider = () => {
    animate(x, 0, { type: "spring", stiffness: 360, damping: 28 });
    setProgress(0);
    setDragging(false);
  };

  useEffect(() => {
    if (disabled) {
      x.set(0);
      setProgress(0);
    }
  }, [disabled, x]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startPointerX.current = e.clientX;
    maxTravelRef.current = getMaxTravel();
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    const maxTravel = maxTravelRef.current || getMaxTravel();
    const rawDelta = e.clientX - startPointerX.current;

    // In RTL, slide flows from right to left (negative delta)
    const clamped = isRtl
      ? Math.max(-maxTravel, Math.min(0, rawDelta))
      : Math.min(maxTravel, Math.max(0, rawDelta));

    x.set(clamped);
    setProgress(Math.abs(clamped) / maxTravel);
  };

  const handlePointerUp = () => {
    if (!dragging || disabled) return;
    const maxTravel = maxTravelRef.current || getMaxTravel();
    const ratio = Math.abs(x.get()) / maxTravel;

    if (ratio >= 0.8) {
      animate(x, isRtl ? -maxTravel : maxTravel, {
        duration: 0.14,
        onComplete: () => {
          onConfirm();
          resetSlider();
        },
      });
    } else {
      resetSlider();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onConfirm();
    }
  };

  return (
    <div
      ref={trackRef}
      data-testid={testId}
      className={cn(
        "relative flex h-14 w-full items-center overflow-hidden rounded-xl border bg-surface-subtle p-1 select-none",
        tone === "security" ? "border-status-alert-border" : "border-border",
        disabled && "opacity-50 pointer-events-none"
      )}
    >
      {/* Progress fill anchored at logical start */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
        className={cn(
          "pointer-events-none absolute inset-0 origin-left rtl:origin-right transition-none",
          tone === "security" ? "bg-status-alert-bg" : "bg-status-warn-bg"
        )}
      />

      {/* Centered Instruction */}
      <div className="pointer-events-none relative z-0 flex w-full flex-col items-center justify-center px-14 text-center">
        <span className="text-xs font-semibold text-foreground leading-tight">
          {label}
        </span>
        <span className="text-[11px] text-muted-foreground leading-tight">
          {sublabel}
        </span>
      </div>

      {/* Draggable Thumb */}
      <motion.div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ x, touchAction: "pan-y" }}
        className={cn(
          "absolute start-1 z-10 flex size-12 cursor-grab active:cursor-grabbing items-center justify-center rounded-lg border text-white shadow-xs transition-colors",
          tone === "security"
            ? "border-status-alert bg-status-alert"
            : "border-primary bg-primary text-primary-foreground"
        )}
      >
        {isRtl ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
      </motion.div>
    </div>
  );
}

export function EmergencySosSection() {
  const { lang, dir } = useApp();
  const isAr = lang === "ar";
  const isRtl = dir === "rtl";

  const [offlineSms, setOfflineSms] = useState(false);
  const [medicalCondition, setMedicalCondition] = useState<MedicalCondition>("fainting");
  const [phase, setPhase] = useState<SosPhase>("idle");
  const [activeKind, setActiveKind] = useState<SosKind | null>(null);
  const [graceRemainingMs, setGraceRemainingMs] = useState<number>(3000);
  const [dispatchTimestamp, setDispatchTimestamp] = useState<string>("");

  const graceTimerRef = useRef<number | null>(null);

  const clearGraceTimer = () => {
    if (graceTimerRef.current !== null) {
      window.clearInterval(graceTimerRef.current);
      graceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearGraceTimer();
  }, []);

  const triggerGraceWindow = (kind: SosKind) => {
    clearGraceTimer();
    setActiveKind(kind);
    setPhase("grace");
    setGraceRemainingMs(3000);

    const startedAt = Date.now();
    graceTimerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, 3000 - elapsed);
      setGraceRemainingMs(remaining);

      if (remaining <= 0) {
        clearGraceTimer();
        setPhase("dispatched");
        setDispatchTimestamp(
          new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        );
        toast.error(
          kind === "security"
            ? isAr
              ? "تم إرسال بلاغ الأمن وتوجيه أقرب دورية"
              : "Security alert locked and patrol dispatched"
            : isAr
            ? "تم إرسال بلاغ الإسعاف إلى العيادة الطبية"
            : "Medical dispatch locked and ambulance notified"
        );
      }
    }, 50);
  };

  const handleCancelGrace = () => {
    clearGraceTimer();
    setPhase("idle");
    setActiveKind(null);
    setGraceRemainingMs(3000);
    toast.success(
      isAr
        ? "تم إلغاء البلاغ خلال مهلة التراجع (3 ثوانٍ)"
        : "Dispatch cancelled within 3-second grace window"
    );
  };

  const handleReset = () => {
    clearGraceTimer();
    setPhase("idle");
    setActiveKind(null);
    setGraceRemainingMs(3000);
    setDispatchTimestamp("");
  };

  const conditionLabels: Record<MedicalCondition, { en: string; ar: string; code: string }> = {
    fainting: { en: "Fainting", ar: "إغماء", code: "FAINT" },
    injury: { en: "Injury", ar: "إصابة", code: "INJURY" },
    breathing: { en: "Breathing Difficulty", ar: "ضيق تنفس", code: "RESP" },
  };

  const smsPacket =
    activeKind === "medical"
      ? `SHG-SOS|MED|${conditionLabels[medicalCondition].code}|30.1184,31.6083|BLD-A|ENC:4C8E19`
      : `SHG-SOS|SEC|INCIDENT|30.1184,31.6083|BLD-A|ENC:9F4A2C`;

  const walkthroughSteps: WalkthroughStep[] = [
    {
      id: "sos-1",
      label: isAr ? "1. تأكيد السحب المقصود" : "1. Slide Gesture Confirmed",
      unit:
        phase === "idle"
          ? isAr
            ? "بانتظار السحب لمنع الضغط الخاطئ"
            : "Awaiting intentional slide"
          : activeKind === "security"
          ? isAr
            ? "تنبيه أمني — ساحة مبنى أ"
            : "Security Alert — Building A"
          : isAr
          ? `طوارئ طبية — ${conditionLabels[medicalCondition].ar}`
          : `Medical Alert — ${conditionLabels[medicalCondition].en}`,
      state: phase === "idle" ? "idle" : "done",
    },
    {
      id: "sos-2",
      label: isAr ? "2. مهلة الإلغاء (3 ثوانٍ)" : "2. 3-Second Cancel Window",
      unit:
        phase === "grace"
          ? isAr
            ? `متبقي ${(graceRemainingMs / 1000).toFixed(1)} ثانية للتراجع`
            : `${(graceRemainingMs / 1000).toFixed(1)}s left to cancel`
          : phase === "dispatched"
          ? isAr
            ? "انتهت المهلة وتأكد الإرسال"
            : "Window elapsed — dispatch locked"
          : isAr
          ? "تمنع البلاغات غير المقصودة"
          : "Prevents accidental triggers",
      state: phase === "grace" ? "warn" : phase === "dispatched" ? "done" : "idle",
    },
    {
      id: "sos-3",
      label: offlineSms
        ? isAr
          ? "3. تحويل إلى حزمة SMS مشفرة"
          : "3. Encrypted SMS Fallback Packet"
        : isAr
        ? "3. إرسال الإحداثيات عبر شبكة الحرم"
        : "3. Campus IP Coordinate Dispatch",
      unit:
        phase === "dispatched"
          ? offlineSms
            ? isAr
              ? "مسار GSM SMS -> غرفة العمليات"
              : "GSM SMS Gateway -> Control Room"
            : isAr
            ? "شبكة الحرم -> خادم الطوارئ"
            : "Campus Network -> Dispatch Core"
          : offlineSms
          ? isAr
            ? "وضع عدم الاتصال مفعل (SMS جاهز)"
            : "Offline SMS standby armed"
          : isAr
          ? "مسار البيانات المباشر جاهز"
          : "Live campus data link ready",
      state:
        phase === "dispatched"
          ? offlineSms
            ? "warn"
            : "done"
          : offlineSms
          ? "warn"
          : "idle",
    },
    {
      id: "sos-4",
      label: isAr ? "4. استلام الوحدة الميدانية" : "4. Responder Unit Assigned",
      unit:
        phase === "dispatched"
          ? activeKind === "security"
            ? isAr
              ? "وحدة أمن SEC-04 • الوصول 01:45 د"
              : "Security Unit SEC-04 • ETA 01:45"
            : isAr
            ? "سيارة إسعاف AMB-02 • الوصول 02:10 د"
            : "Medical Unit AMB-02 • ETA 02:10"
          : isAr
          ? "أمن الأكاديمية / العيادة الطبية"
          : "Security Control / Medical Bay",
      state: phase === "dispatched" ? "error" : "idle",
    },
  ];

  return (
    <section id="sos" className="flex flex-col gap-4 scroll-mt-20">
      <Card>
        <CardHeader className="flex flex-col gap-4 border-b border-border pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-lg">
                {isAr
                  ? "مركز الاستجابة للطوارئ (SOS)"
                  : "Emergency Response Center (SOS)"}
              </CardTitle>
              <Badge
                variant={
                  phase === "dispatched"
                    ? "alert"
                    : phase === "grace"
                    ? "warn"
                    : "safe"
                }
              >
                {phase === "dispatched"
                  ? isAr
                    ? "بلاغ نشط"
                    : "Dispatch Active"
                  : phase === "grace"
                  ? isAr
                    ? "مهلة التراجع"
                    : "Grace Period"
                  : isAr
                  ? "وضع الاستعداد الهادئ"
                  : "Calm Standby"}
              </Badge>
            </div>
            <CardDescription>
              {isAr
                ? "بلاغات الأمن والإسعاف بسحب مقصود، مهلة تراجع 3 ثوانٍ، ومسار SMS احتياطي عند انقطاع الشبكة"
                : "Intentional slide-to-alert triggers with 3-second cancel grace period and encrypted SMS fallback"}
            </CardDescription>
          </div>

          {/* Isolated Demo Toolbar (Never adjacent to slide confirmation) */}
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface-subtle px-3 py-2">
            <span className="text-[11px] font-medium text-muted-foreground">
              {isAr ? "أدوات المحاكاة:" : "Demo Controls:"}
            </span>
            <div className="flex items-center gap-2">
              <Switch
                id="offline-sms-toggle"
                data-testid="offline-sms-toggle"
                checked={offlineSms}
                onCheckedChange={setOfflineSms}
              />
              <FieldLabel
                htmlFor="offline-sms-toggle"
                className="flex items-center gap-1.5 cursor-pointer"
              >
                <WifiOff className="size-3.5 text-muted-foreground" />
                <span>
                  {isAr ? "محاكاة انقطاع الإنترنت (SMS)" : "Simulate Offline Data (SMS)"}
                </span>
              </FieldLabel>
            </div>

            {phase !== "idle" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReset}
                data-testid="sos-reset"
              >
                <RotateCcw data-icon="inline-start" />
                <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-5 pt-5">
          {offlineSms && (
            <Alert variant="warn" data-testid="offline-sms-banner">
              <MessageSquareLock />
              <AlertTitle>
                {isAr
                  ? "وضع الانقطاع مفعل — تحويل الطوارئ إلى حزمة SMS مشفرة"
                  : "Offline Fallback Armed — Routing via Encrypted SMS Packet"}
              </AlertTitle>
              <AlertDescription>
                {isAr
                  ? "في حال فقدان الواي فاي أو بيانات الهاتف داخل المدرجات، يرسل التطبيق إحداثيات الحرم في رسالة نصية مشفرة إلى غرفة الأمن والعيادة."
                  : "When Wi-Fi or mobile data drops inside lecture halls, SOS transmits GPS coordinates via encrypted SMS directly to campus security and medical control."}
              </AlertDescription>
            </Alert>
          )}

          {/* Active Grace Countdown or Locked Dispatch Banner */}
          {phase === "grace" && (
            <div
              data-testid="sos-grace-banner"
              className="flex flex-col gap-3 rounded-xl border border-status-warn-border bg-status-warn-bg p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-status-warn-fg">
                    {activeKind === "security"
                      ? isAr
                        ? "جارٍ إرسال بلاغ الأمن خلال مهلة التراجع"
                        : "Security dispatch locking in..."
                      : isAr
                      ? "جارٍ إرسال طلب الإسعاف خلال مهلة التراجع"
                      : "Medical ambulance dispatch locking in..."}
                  </span>
                  <span className="tabular-nums text-xs text-foreground">
                    {isAr ? "الوقت المتبقي للإلغاء:" : "Cancel window remaining:"}{" "}
                    <strong className="font-semibold">
                      <bdi dir="ltr">{(graceRemainingMs / 1000).toFixed(1)}s</bdi>
                    </strong>
                  </span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleCancelGrace}
                  data-testid="sos-cancel-dispatch"
                  className="border-status-warn-border bg-card text-foreground hover:bg-secondary"
                >
                  <XCircle data-icon="inline-start" />
                  <span>{isAr ? "إلغاء الإرسال" : "Cancel Dispatch"}</span>
                </Button>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                <div
                  style={{
                    transform: `scaleX(${graceRemainingMs / 3000})`,
                  }}
                  className="h-full w-full origin-left rtl:origin-right bg-status-warn transition-none"
                />
              </div>
            </div>
          )}

          {phase === "dispatched" && (
            <div
              data-testid="sos-dispatched-panel"
              className="flex flex-col gap-4 rounded-xl border border-status-alert-border bg-status-alert-bg p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-status-alert text-white">
                    {activeKind === "security" ? (
                      <ShieldAlert className="size-5" />
                    ) : (
                      <Ambulance className="size-5" />
                    )}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-status-alert-fg">
                      {activeKind === "security"
                        ? isAr
                          ? "تم تأكيد الإرسال — دورية الأمن في الطريق"
                          : "Dispatch Locked — Campus Security En Route"
                        : isAr
                        ? `تم تأكيد الإرسال — طاقم الإسعاف في الطريق (${conditionLabels[medicalCondition].ar})`
                        : `Dispatch Locked — Medical Unit En Route (${conditionLabels[medicalCondition].en})`}
                    </span>
                    <span className="text-xs text-foreground">
                      {isAr
                        ? "الموقع: مبنى الهندسة أ — الساحة الرئيسية"
                        : "Location: Engineering Building A — Main Courtyard"}
                    </span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                >
                  <RotateCcw data-icon="inline-start" />
                  <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-card p-3 flex flex-col gap-1">
                  <span className="text-[11px] text-muted-foreground">
                    {isAr ? "إحداثيات GPS" : "GPS Coordinates"}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-foreground flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-status-alert-fg shrink-0" />
                    <bdi dir="ltr">30.1184° N, 31.6083° E</bdi>
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3 flex flex-col gap-1">
                  <span className="text-[11px] text-muted-foreground">
                    {isAr ? "الوحدة المستجيبة" : "Assigned Unit"}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-foreground">
                    {activeKind === "security"
                      ? isAr
                        ? "دورية SEC-04 (بوابة 2)"
                        : "Patrol SEC-04 (Gate 2)"
                      : isAr
                      ? "طاقم AMB-02 (العيادة)"
                      : "Medical AMB-02 (Clinic Bay)"}
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3 flex flex-col gap-1">
                  <span className="text-[11px] text-muted-foreground">
                    {isAr ? "الزمن المتوقع للوصول" : "Estimated Arrival"}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-foreground">
                    <bdi dir="ltr">
                      {activeKind === "security" ? "01:45 min" : "02:10 min"} • {dispatchTimestamp}
                    </bdi>
                  </span>
                </div>
              </div>

              {offlineSms && (
                <div
                  data-testid="sms-packet-payload"
                  className="rounded-lg border border-status-warn-border bg-card p-3 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-status-warn-fg flex items-center gap-1.5">
                      <Radio className="size-3.5" />
                      <span>
                        {isAr
                          ? "حزمة SMS مشفرة مرسلة عبر الشبكة الخلوية"
                          : "Encrypted SMS Packet Transmitted via GSM"}
                      </span>
                    </span>
                    <Badge variant="warn">SMS OK</Badge>
                  </div>
                  <code
                    dir="ltr"
                    className="block rounded border border-border bg-surface-subtle px-3 py-2 text-xs font-mono tabular-nums text-foreground overflow-x-auto"
                  >
                    {smsPacket}
                  </code>
                </div>
              )}
            </div>
          )}

          {/* Main SOS Action Cards + Station Visual */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Security Alert Slider */}
            <div className="lg:col-span-4 rounded-xl border border-border bg-card p-4 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="size-4 text-status-alert-fg" />
                    <h4 className="font-display text-sm font-semibold">
                      {isAr ? "بلاغ أمني عاجل" : "Security Incident Alert"}
                    </h4>
                  </div>
                  <Badge variant="alert">{isAr ? "أمن" : "Security"}</Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {isAr
                    ? "لحالات المشاجرات أو التعدي أو الاشتباه الأمني داخل مباني الأكاديمية، يوجه الإشارة لأقرب ضابط أمن."
                    : "For physical altercations, intrusions, or perimeter threats inside Shorouk Academy buildings."}
                </p>
              </div>

              <SlideToAlert
                label={isAr ? "اسحب للإبلاغ الأمني" : "Slide to Alert Security"}
                sublabel={
                  isAr
                    ? "يبدأ مهلة تراجع 3 ثوانٍ"
                    : "Starts 3-second cancel window"
                }
                tone="security"
                isRtl={isRtl}
                disabled={phase !== "idle"}
                testId="slide-security-sos"
                onConfirm={() => triggerGraceWindow("security")}
              />
            </div>

            {/* Medical Emergency Slider */}
            <div className="lg:col-span-5 rounded-xl border border-border bg-card p-4 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Ambulance className="size-4 text-foreground" />
                    <h4 className="font-display text-sm font-semibold">
                      {isAr ? "طوارئ طبية وإسعاف" : "Medical Emergency / Ambulance"}
                    </h4>
                  </div>
                  <Badge variant="outline">{isAr ? "طبي" : "Medical"}</Badge>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    {isAr ? "نوع الحالة الطبية:" : "Quick Condition Selection:"}
                  </span>
                  <ToggleGroup
                    type="single"
                    value={medicalCondition}
                    onValueChange={(val) => {
                      if (val) setMedicalCondition(val as MedicalCondition);
                    }}
                    aria-label={isAr ? "اختر الحالة الطبية" : "Select medical condition"}
                  >
                    <ToggleGroupItem value="fainting">
                      {isAr ? "إغماء" : "Fainting"}
                    </ToggleGroupItem>
                    <ToggleGroupItem value="injury">
                      {isAr ? "إصابة" : "Injury"}
                    </ToggleGroupItem>
                    <ToggleGroupItem value="breathing">
                      {isAr ? "ضيق تنفس" : "Breathing Difficulty"}
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
              </div>

              <SlideToAlert
                label={isAr ? "اسحب لطلب الإسعاف" : "Slide to Alert Medical"}
                sublabel={
                  isAr
                    ? "يرسل الموقع والحالة للعيادة"
                    : "Sends coordinates & condition"
                }
                tone="medical"
                isRtl={isRtl}
                disabled={phase !== "idle"}
                testId="slide-medical-sos"
                onConfirm={() => triggerGraceWindow("medical")}
              />
            </div>

            {/* Architectural Dispatch Station Preview */}
            <div className="lg:col-span-3 overflow-hidden rounded-xl border border-border bg-card">
              <img
                src={campusDispatchImg}
                alt={
                  isAr
                    ? "محطة الاستجابة الأمنية والطبية في حرم أكاديمية الشروق"
                    : "Shorouk Academy security and medical response dispatch station"
                }
                className="h-full min-h-[168px] w-full object-cover"
              />
            </div>
          </div>

          <StepWalkthrough
            title={
              isAr
                ? "التتبع الفوري لإشارة الطوارئ"
                : "Live Emergency Signal Walkthrough"
            }
            steps={walkthroughSteps}
          />
        </CardContent>
      </Card>
    </section>
  );
}
