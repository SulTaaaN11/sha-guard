import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Fingerprint,
  ScanFace,
  QrCode,
  ShieldCheck,
  ShieldX,
  Lock,
  Unlock,
  UserCheck,
  RotateCcw,
  Ticket,
  MapPinOff,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";
import { STUDENT_PROFILE } from "@/data/campusData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StepWalkthrough, type WalkthroughStep } from "@/components/StepWalkthrough";

type GateSimState = "idle" | "authorized" | "outside_geofence" | "unregistered";
type AttendanceState = "locked" | "proxy_blocked" | "face_verified" | "checked_in";

interface VisitorPassData {
  passCode: string;
  visitorName: string;
  nationalIdLast4: string;
  purpose: string;
  gate: string;
  validDate: string;
}

export function BiometricsAccessSection() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  // Tab 1: Gate Access Simulator state
  const [gateSim, setGateSim] = useState<GateSimState>("idle");

  // Tab 2: Visitor Guest Pass state
  const [visitorName, setVisitorName] = useState("");
  const [nationalIdLast4, setNationalIdLast4] = useState("");
  const [visitorPurpose, setVisitorPurpose] = useState("parent");
  const [visitorGate, setVisitorGate] = useState("gate-1");
  const [issuedPass, setIssuedPass] = useState<VisitorPassData | null>(null);

  // Tab 3: Lecture Attendance Flow state
  const [attendanceState, setAttendanceState] = useState<AttendanceState>("locked");
  const [attendanceReceiptId, setAttendanceReceiptId] = useState("");

  const handleGateSimulation = (state: GateSimState) => {
    setGateSim(state);
    if (state === "authorized") {
      toast.success(
        isAr
          ? "تم التحقق من الهوية والنطاق الجغرافي — البوابة مفتوحة"
          : "Geofence & Face ID verified — Gate 1 turnstile opened"
      );
    } else if (state === "outside_geofence") {
      toast.error(
        isAr
          ? "مرفوض: الجهاز خارج النطاق الجغرافي للأكاديمية"
          : "Access Denied: Outside Shorouk Academy geofence"
      );
    } else if (state === "unregistered") {
      toast.error(
        isAr
          ? "مرفوض: بصمة غير مسجلة في نظام القبول"
          : "Access Denied: Unregistered biometric profile"
      );
    }
  };

  const handleIssueVisitorPass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || nationalIdLast4.trim().length < 4) {
      toast.error(
        isAr
          ? "يرجى إدخال اسم الزائر وآخر 4 أرقام من الرقم القومي"
          : "Enter visitor full name and last 4 National ID digits"
      );
      return;
    }

    const code = `VIS-${Math.floor(1000 + Math.random() * 9000)}-SHA`;
    setIssuedPass({
      passCode: code,
      visitorName: visitorName.trim(),
      nationalIdLast4: nationalIdLast4.trim(),
      purpose: visitorPurpose,
      gate: visitorGate,
      validDate: new Date().toLocaleDateString("en-CA"),
    });
    toast.success(
      isAr
        ? `تم إصدار تصريح الزيارة اليومي (${code})`
        : `1-day visitor QR pass issued (${code})`
    );
  };

  const handleFillVisitorDemo = () => {
    setVisitorName(isAr ? "م. طارق أحمد المصري" : "Eng. Tarek Ahmed El-Masry");
    setNationalIdLast4("4821");
    setVisitorPurpose("parent");
    setVisitorGate("gate-1");
  };

  const handleResetVisitor = () => {
    setVisitorName("");
    setNationalIdLast4("");
    setIssuedPass(null);
  };

  const handleAttemptQrScan = () => {
    if (attendanceState === "locked" || attendanceState === "proxy_blocked") {
      setAttendanceState("proxy_blocked");
      toast.error(
        isAr
          ? "تم حظر المسح: تأكيد بصمة الوجه إلزامي قبل فتح ماسح الكود"
          : "Scanner Blocked: Face ID confirmation mandatory before QR scan"
      );
      return;
    }
    if (attendanceState === "face_verified") {
      const receipt = `ATT-CS304-${Math.floor(1000 + Math.random() * 8999)}`;
      setAttendanceReceiptId(receipt);
      setAttendanceState("checked_in");
      toast.success(
        isAr
          ? `تم تسجيل حضور محاضرة CS304 (${receipt})`
          : `CS304 lecture check-in verified (${receipt})`
      );
    }
  };

  const handleVerifyFaceId = () => {
    setAttendanceState("face_verified");
    toast.success(
      isAr
        ? "تطابقت بصمة الوجه — تم فتح ماسح حضور المحاضرة"
        : "Face ID matched — Lecture QR scanner unlocked"
    );
  };

  const gateSteps: WalkthroughStep[] = [
    {
      id: "gate-1",
      label: isAr ? "1. فحص النطاق الجغرافي (150 م)" : "1. Campus Geofence Check (150m)",
      unit:
        gateSim === "idle"
          ? isAr
            ? "بوابة 1 — في انتظار الاختبار"
            : "Gate 1 — Awaiting test"
          : gateSim === "outside_geofence"
          ? isAr
            ? "مرفوض: المسافة 420 م خارج السور"
            : "Failed: 420m outside perimeter"
          : isAr
          ? "مطابق: 12 م داخل الحرم"
          : "Matched: 12m inside perimeter",
      state:
        gateSim === "idle"
          ? "idle"
          : gateSim === "outside_geofence"
          ? "error"
          : "done",
    },
    {
      id: "gate-2",
      label: isAr ? "2. مطابقة بصمة القبول الجامعي" : "2. Admission Biometric Match",
      unit:
        gateSim === "idle"
          ? isAr
            ? "الوجه والإصبع مزامنان"
            : "Face ID & Fingerprint synced"
          : gateSim === "outside_geofence"
          ? isAr
            ? "توقف التحقق لخروج النطاق"
            : "Halted due to geofence failure"
          : gateSim === "unregistered"
          ? isAr
            ? "فشل التطابق — ملف غير مسجل"
            : "No match — unregistered profile"
          : isAr
            ? `تطابق ${STUDENT_PROFILE.biometricHash}`
            : `Matched ${STUDENT_PROFILE.biometricHash}`,
      state:
        gateSim === "idle" || gateSim === "outside_geofence"
          ? "idle"
          : gateSim === "unregistered"
          ? "error"
          : "done",
    },
    {
      id: "gate-3",
      label: isAr ? "3. قرار ذراع البوابة والأمن" : "3. Turnstile Relay Decision",
      unit:
        gateSim === "authorized"
          ? isAr
            ? "فتح ذراع بوابة 1 للطالب"
            : "Gate 1 turnstile unlocked"
          : gateSim === "outside_geofence" || gateSim === "unregistered"
          ? isAr
            ? "قفل البوابة + إخطار أمن البوابة"
            : "Turnstile locked + gate officer alerted"
          : isAr
          ? "بانتظار إشارة التحقق"
          : "Awaiting verification decision",
      state:
        gateSim === "authorized"
          ? "done"
          : gateSim === "idle"
          ? "idle"
          : "error",
    },
  ];

  const attendanceSteps: WalkthroughStep[] = [
    {
      id: "att-1",
      label: isAr ? "1. تأكيد بصمة الوجه الإلزامي" : "1. Mandatory Face ID Check",
      unit:
        attendanceState === "face_verified" || attendanceState === "checked_in"
          ? isAr
            ? "مطابقة حية ناجحة — منع الانتحال"
            : "Live Face ID passed — proxy blocked"
          : attendanceState === "proxy_blocked"
          ? isAr
            ? "مفقود — تم رفض محاولة المسح"
            : "Missing — scan attempt blocked"
          : isAr
          ? "مطلوب قبل فتح الكاميرا"
          : "Required before scanner unlock",
      state:
        attendanceState === "face_verified" || attendanceState === "checked_in"
          ? "done"
          : attendanceState === "proxy_blocked"
          ? "error"
          : "warn",
    },
    {
      id: "att-2",
      label: isAr ? "2. فحص قفل ماسح QR للمحاضرة" : "2. Lecture QR Scanner Gate",
      unit:
        attendanceState === "locked" || attendanceState === "proxy_blocked"
          ? isAr
            ? "مغلق أمنياً لمنع التحضير بالإنابة"
            : "Security locked against proxy check-in"
          : isAr
          ? `مفتوح لمقرر ${STUDENT_PROFILE.lecture.code}`
          : `Unlocked for ${STUDENT_PROFILE.lecture.code}`,
      state:
        attendanceState === "face_verified" || attendanceState === "checked_in"
          ? "done"
          : attendanceState === "proxy_blocked"
          ? "error"
          : "idle",
    },
    {
      id: "att-3",
      label: isAr ? "3. تسجيل الحضور في كشف المقرر" : "3. Lecture Roster Sync",
      unit:
        attendanceState === "checked_in"
          ? isAr
            ? `مسجل (${attendanceReceiptId}) • شؤون الطلاب`
            : `Recorded (${attendanceReceiptId}) • Registrar`
          : isAr
          ? "في انتظار تأكيد QR المحاضرة"
          : "Awaiting lecture QR capture",
      state: attendanceState === "checked_in" ? "done" : "idle",
    },
  ];

  return (
    <section id="access" className="flex flex-col gap-4 scroll-mt-20">
      <Card>
        <CardHeader className="border-b border-border pb-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-lg">
                {isAr
                  ? "الهوية البيومترية، دخول البوابات، تصاريح الزوار والحضور"
                  : "Biometric Identity, Gate Entry, Visitor Passes & Attendance"}
              </CardTitle>
              <CardDescription>
                {isAr
                  ? "بصمة الوجه والإصبع مسجلة مرة واحدة عند القبول ومربوطة ببوابات الأكاديمية وحضور المحاضرات"
                  : "Admission-synced biometric enrollment controlling campus turnstiles, 1-day visitor QR passes, and anti-proxy lecture check-in"}
              </CardDescription>
            </div>

            {/* Unified Student Admission Biometric Summary */}
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-subtle px-3.5 py-2.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Fingerprint className="size-5" />
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    {isAr ? STUDENT_PROFILE.name.ar : STUDENT_PROFILE.name.en}
                  </span>
                  <Badge variant="safe">
                    {isAr ? "بيومتري موثق" : "Enrolled at Admission"}
                  </Badge>
                </div>
                <span className="tabular-nums text-[11px] text-muted-foreground">
                  <bdi dir="ltr">
                    ID {STUDENT_PROFILE.id} • {STUDENT_PROFILE.biometricHash}
                  </bdi>
                </span>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-5">
          <Tabs defaultValue="gate" className="w-full">
            <TabsList className="w-full justify-start overflow-x-auto">
              <TabsTrigger value="gate" data-testid="tab-gate">
                <ShieldCheck className="size-3.5" />
                <span>{isAr ? "محاكي البوابة" : "Gate Access Simulator"}</span>
              </TabsTrigger>
              <TabsTrigger value="visitor" data-testid="tab-visitor">
                <Ticket className="size-3.5" />
                <span>{isAr ? "تصريح زيارة يومي" : "Visitor Guest Pass"}</span>
              </TabsTrigger>
              <TabsTrigger value="attendance" data-testid="tab-attendance">
                <QrCode className="size-3.5" />
                <span>{isAr ? "حضور المحاضرات" : "Lecture Attendance"}</span>
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: GATE ACCESS SIMULATOR */}
            <TabsContent value="gate" className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-subtle p-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {isAr ? "اختبارات البوابة:" : "Demo Triggers:"}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={gateSim === "authorized" ? "default" : "outline"}
                    onClick={() => handleGateSimulation("authorized")}
                    data-testid="sim-gate-authorized"
                  >
                    <ShieldCheck data-icon="inline-start" />
                    <span>{isAr ? "دخول مصرح" : "Authorized Entry"}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={gateSim === "outside_geofence" ? "destructive" : "outline"}
                    onClick={() => handleGateSimulation("outside_geofence")}
                    data-testid="sim-gate-geofence"
                  >
                    <MapPinOff data-icon="inline-start" />
                    <span>{isAr ? "خارج النطاق الجغرافي" : "Outside Geofence"}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={gateSim === "unregistered" ? "destructive" : "outline"}
                    onClick={() => handleGateSimulation("unregistered")}
                    data-testid="sim-gate-unregistered"
                  >
                    <ShieldX data-icon="inline-start" />
                    <span>{isAr ? "بصمة غير مسجلة" : "Unregistered Biometric"}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setGateSim("idle")}
                    data-testid="sim-gate-reset"
                  >
                    <RotateCcw data-icon="inline-start" />
                    <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-5 rounded-xl border border-border bg-card p-4 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {isAr ? "حالة ذراع بوابة 1" : "Main Gate 1 Turnstile"}
                    </span>
                    <Badge
                      variant={
                        gateSim === "authorized"
                          ? "safe"
                          : gateSim === "idle"
                          ? "secondary"
                          : "alert"
                      }
                    >
                      {gateSim === "authorized"
                        ? isAr
                          ? "مسموح بالدخول"
                          : "Authorized"
                        : gateSim === "idle"
                        ? isAr
                          ? "جاهز للتحقق"
                          : "Ready"
                        : isAr
                        ? "مرفوض"
                        : "Access Denied"}
                    </Badge>
                  </div>

                  {gateSim === "idle" && (
                    <Alert>
                      <ScanFace />
                      <AlertTitle>
                        {isAr ? "البوابة في وضع الجاهزية" : "Gate Terminal Armed"}
                      </AlertTitle>
                      <AlertDescription>
                        {isAr
                          ? "استخدم أزرار المحاكاة بالأعلى لاختبار حالة الدخول المصرح أو حالات الرفض الواقعية."
                          : "Use the isolated triggers above to test authorized campus entry or realistic security rejection states."}
                      </AlertDescription>
                    </Alert>
                  )}

                  {gateSim === "authorized" && (
                    <Alert variant="safe" data-testid="gate-result-authorized">
                      <CheckCircle2 />
                      <AlertTitle>
                        {isAr
                          ? "دخول مصرح — بوابة 1 مفتوحة"
                          : "Authorized Entry — Gate 1 Unlocked"}
                      </AlertTitle>
                      <AlertDescription>
                        {isAr
                          ? "تم التحقق من التواجد داخل النطاق الجغرافي (12 م) وتطابق بصمة الوجه المسجلة عند القبول."
                          : "Verified inside Shorouk Academy geofence (12m) with matching admission Face ID signature."}
                      </AlertDescription>
                    </Alert>
                  )}

                  {gateSim === "outside_geofence" && (
                    <Alert variant="alert" data-testid="gate-result-geofence">
                      <MapPinOff />
                      <AlertTitle>
                        {isAr
                          ? "تم الرفض: خارج النطاق الجغرافي للأكاديمية"
                          : "Access Denied: Outside Academy Geofence"}
                      </AlertTitle>
                      <AlertDescription>
                        {isAr
                          ? "الإشارة القادمة على بعد 420 متر خارج حرم أكاديمية الشروق؛ يمنع تمرير البوابة عن بُعد."
                          : "Signal originates 420m outside Shorouk Academy perimeter; remote gate relay blocked."}
                      </AlertDescription>
                    </Alert>
                  )}

                  {gateSim === "unregistered" && (
                    <Alert variant="alert" data-testid="gate-result-unregistered">
                      <ShieldX />
                      <AlertTitle>
                        {isAr
                          ? "تم الرفض: ملف بيومتري غير مسجل"
                          : "Unregistered Biometric Profile — Access Denied"}
                      </AlertTitle>
                      <AlertDescription>
                        {isAr
                          ? "لا يوجد تطابق في قاعدة بيانات القبول؛ تم إغلاق الذراع وتنبيه مشرف البوابة لإصدار تصريح زائر."
                          : "No match found in admission biometric registry; gate locked and security desk notified for visitor verification."}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                    <span>{isAr ? "بصمة القبول المرتبطة" : "Synced Enrollment"}</span>
                    <span className="tabular-nums font-medium text-foreground">
                      <bdi dir="ltr">{STUDENT_PROFILE.enrolledDate}</bdi>
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <StepWalkthrough
                    title={
                      isAr
                        ? "خطوات التحقق عند البوابة"
                        : "Real-Time Gate Verification Flow"
                    }
                    steps={gateSteps}
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: VISITOR GUEST PASS */}
            <TabsContent value="visitor" className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-subtle p-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {isAr
                    ? "تصريح زيارة مؤقت ليوم واحد (لأولياء الأمور والضيوف):"
                    : "Temporary 1-Day Scoped QR Pass (Parents & Authorized Visitors):"}
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleFillVisitorDemo}
                    data-testid="visitor-fill-demo"
                  >
                    <UserCheck data-icon="inline-start" />
                    <span>{isAr ? "تعبئة مثال ولي أمر" : "Fill Sample Parent"}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={handleResetVisitor}
                    data-testid="visitor-reset"
                  >
                    <RotateCcw data-icon="inline-start" />
                    <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <form
                  onSubmit={handleIssueVisitorPass}
                  className="lg:col-span-6 rounded-xl border border-border bg-card p-5"
                >
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="visitor-name">
                        {isAr ? "الاسم الكامل للزائر" : "Visitor Full Name"}
                      </FieldLabel>
                      <Input
                        id="visitor-name"
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder={
                          isAr ? "مثال: م. طارق أحمد المصري" : "e.g. Eng. Tarek El-Masry"
                        }
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field>
                        <FieldLabel htmlFor="visitor-nid">
                          {isAr
                            ? "آخر 4 أرقام من الرقم القومي"
                            : "Last 4 Digits of National ID"}
                        </FieldLabel>
                        <Input
                          id="visitor-nid"
                          dir="ltr"
                          maxLength={4}
                          value={nationalIdLast4}
                          onChange={(e) =>
                            setNationalIdLast4(e.target.value.replace(/\D/g, ""))
                          }
                          placeholder="4821"
                          className="tabular-nums text-end"
                        />
                      </Field>

                      <Field>
                        <FieldLabel>
                          {isAr ? "صفة الزائر" : "Visitor Role"}
                        </FieldLabel>
                        <Select value={visitorPurpose} onValueChange={setVisitorPurpose}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="parent">
                                {isAr ? "ولي أمر طالب" : "Parent / Guardian"}
                              </SelectItem>
                              <SelectItem value="guest">
                                {isAr ? "ضيف أكاديمي" : "Academic Guest"}
                              </SelectItem>
                              <SelectItem value="vendor">
                                {isAr ? "صيانة وتوريد معتمد" : "Verified Contractor"}
                              </SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                    </div>

                    <Field>
                      <FieldLabel>
                        {isAr ? "بوابة الدخول المخصصة" : "Assigned Entry Gate"}
                      </FieldLabel>
                      <Select value={visitorGate} onValueChange={setVisitorGate}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="gate-1">
                              {isAr
                                ? "البوابة الرئيسية 1 — الاستقبال"
                                : "Main Gate 1 — Reception Lane"}
                            </SelectItem>
                            <SelectItem value="gate-2">
                              {isAr
                                ? "بوابة 2 — مبنى الهندسة"
                                : "Gate 2 — Engineering Wing"}
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FieldDescription>
                        {isAr
                          ? "لا يمنح التصريح أي دخول للمعامل أو اللجان الامتحانية وتنتهي صلاحيته الساعة 17:00."
                          : "Scoped strictly to campus entry until 17:00 today; biometric student turnstiles remain isolated."}
                      </FieldDescription>
                    </Field>

                    <Button type="submit" data-testid="issue-visitor-pass">
                      <QrCode data-icon="inline-start" />
                      <span>
                        {isAr
                          ? "التحقق وإصدار تصريح اليوم"
                          : "Verify & Issue 1-Day Pass"}
                      </span>
                    </Button>
                  </FieldGroup>
                </form>

                {/* Issued QR Guest Pass Card */}
                <div className="lg:col-span-6 rounded-xl border border-border bg-surface-subtle p-5 flex flex-col justify-center">
                  {issuedPass ? (
                    <div
                      data-testid="issued-visitor-pass-card"
                      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col gap-1">
                          <Badge variant="safe">
                            {isAr ? "صالح ليوم واحد فقط" : "1-Day Scoped Pass"}
                          </Badge>
                          <h4 className="font-display text-base font-semibold text-foreground">
                            {issuedPass.visitorName}
                          </h4>
                          <span className="tabular-nums text-xs text-muted-foreground">
                            <bdi dir="ltr">
                              {issuedPass.passCode} • ID ***{issuedPass.nationalIdLast4}
                            </bdi>
                          </span>
                        </div>
                        <div className="rounded-lg border border-border bg-white p-2 shrink-0">
                          <QRCodeSVG
                            value={`SHA-VISITOR|${issuedPass.passCode}|${issuedPass.validDate}|${issuedPass.gate}`}
                            size={96}
                            fgColor="#0F233C"
                            bgColor="#FFFFFF"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 border-t border-border pt-3 text-xs">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-muted-foreground">
                            {isAr ? "فترة الصلاحية" : "Validity Window"}
                          </span>
                          <span className="tabular-nums font-medium text-foreground">
                            <bdi dir="ltr">{issuedPass.validDate} • 08:00–17:00</bdi>
                          </span>
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-muted-foreground">
                            {isAr ? "نطاق الدخول" : "Gate Scope"}
                          </span>
                          <span className="font-medium text-foreground">
                            {issuedPass.gate === "gate-1"
                              ? isAr
                                ? "بوابة 1 (مقيد)"
                                : "Main Gate 1 (Scoped)"
                              : isAr
                              ? "بوابة 2 (مقيد)"
                              : "Gate 2 (Scoped)"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center gap-2 py-8">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground">
                        <Ticket className="size-5" />
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {isAr ? "لم يصدر تصريح بعد" : "No Active Visitor Pass"}
                      </span>
                      <span className="max-w-xs text-xs text-muted-foreground leading-relaxed">
                        {isAr
                          ? "أدخل بيانات الزائر وأصدر رمز QR مؤقت صالح ليوم واحد تحت إشراف أمن البوابة."
                          : "Complete the visitor clearance form to generate a time-scoped single-day QR entry pass."}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: STRICT TWO-STEP LECTURE ATTENDANCE */}
            <TabsContent value="attendance" className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-subtle p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="tabular-nums">
                    <bdi dir="ltr">{STUDENT_PROFILE.lecture.code}</bdi>
                  </Badge>
                  <span className="text-xs font-medium text-foreground">
                    {isAr
                      ? STUDENT_PROFILE.lecture.title.ar
                      : STUDENT_PROFILE.lecture.title.en}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    •{" "}
                    {isAr
                      ? STUDENT_PROFILE.lecture.hall.ar
                      : STUDENT_PROFILE.lecture.hall.en}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setAttendanceState("locked");
                      handleAttemptQrScan();
                    }}
                    data-testid="sim-proxy-attempt"
                  >
                    <Lock data-icon="inline-start" />
                    <span>
                      {isAr ? "اختبار محاولة تحضير بالإنابة" : "Test Blocked Proxy"}
                    </span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setAttendanceState("locked");
                      setAttendanceReceiptId("");
                    }}
                    data-testid="attendance-reset"
                  >
                    <RotateCcw data-icon="inline-start" />
                    <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Step 1 + Step 2 Interactive Enforcement */}
                <div className="lg:col-span-6 flex flex-col gap-4">
                  {/* Step 1: Mandatory Face ID */}
                  <div className="rounded-xl border border-border bg-card p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {isAr
                          ? "الخطوة 1: تأكيد بصمة الوجه الحية"
                          : "Step 1: Mandatory Face ID Confirmation"}
                      </span>
                      <Badge
                        variant={
                          attendanceState === "face_verified" ||
                          attendanceState === "checked_in"
                            ? "safe"
                            : "warn"
                        }
                      >
                        {attendanceState === "face_verified" ||
                        attendanceState === "checked_in"
                          ? isAr
                            ? "تم التحقق"
                            : "Verified"
                          : isAr
                          ? "مطلوب"
                          : "Required"}
                      </Badge>
                    </div>
                    <Button
                      type="button"
                      variant={
                        attendanceState === "face_verified" ||
                        attendanceState === "checked_in"
                          ? "secondary"
                          : "default"
                      }
                      disabled={
                        attendanceState === "face_verified" ||
                        attendanceState === "checked_in"
                      }
                      onClick={handleVerifyFaceId}
                      data-testid="verify-face-id-btn"
                    >
                      <ScanFace data-icon="inline-start" />
                      <span>
                        {attendanceState === "face_verified" ||
                        attendanceState === "checked_in"
                          ? isAr
                            ? "بصمة الوجه مؤكدة"
                            : "Face ID Verified"
                          : isAr
                          ? "تأكيد بصمة الوجه لفتح الماسح"
                          : "Verify Face ID to Unlock Scanner"}
                      </span>
                    </Button>
                  </div>

                  {/* Step 2: QR Scanner (Locked until Face ID verified) */}
                  <div
                    data-testid="qr-scanner-panel"
                    className="rounded-xl border border-border bg-card p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {isAr
                          ? "الخطوة 2: ماسح رمز QR للمحاضرة"
                          : "Step 2: Lecture QR Code Scanner"}
                      </span>
                      <Badge
                        variant={
                          attendanceState === "checked_in"
                            ? "safe"
                            : attendanceState === "face_verified"
                            ? "safe"
                            : attendanceState === "proxy_blocked"
                            ? "alert"
                            : "warn"
                        }
                      >
                        {attendanceState === "checked_in"
                          ? isAr
                            ? "تم التسجيل"
                            : "Checked In"
                          : attendanceState === "face_verified"
                          ? isAr
                            ? "مفتوح"
                            : "Unlocked"
                          : isAr
                          ? "مقفل أمنياً"
                          : "Locked"}
                      </Badge>
                    </div>

                    {attendanceState === "proxy_blocked" && (
                      <Alert variant="alert" data-testid="proxy-blocked-alert">
                        <Lock />
                        <AlertTitle>
                          {isAr
                            ? "تم حظر مسح QR — بصمة الوجه غير مؤكدة"
                            : "QR Scanner Blocked — Face ID Unverified"}
                        </AlertTitle>
                        <AlertDescription>
                          {isAr
                            ? "يمنع النظام مسح رمز المحاضرة دون بصمة الوجه لمنع التحضير بالإنابة من زميل."
                            : "Scanning lecture QR codes without live Face ID confirmation is strictly blocked to prevent proxy check-ins."}
                        </AlertDescription>
                      </Alert>
                    )}

                    {attendanceState === "checked_in" ? (
                      <Alert variant="safe" data-testid="attendance-verified-alert">
                        <CheckCircle2 />
                        <AlertTitle>
                          {isAr
                            ? `تم تسجيل الحضور بنجاح (${attendanceReceiptId})`
                            : `Attendance Confirmed (${attendanceReceiptId})`}
                        </AlertTitle>
                        <AlertDescription>
                          {isAr
                            ? "تطابقت بصمة الوجه مع رمز المحاضرة وسُجل الحضور في مقرر نظم التشغيل."
                            : "Face ID matched lecture QR token and synced with Dr. Tamer El-Kholy's CS304 roster."}
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <Button
                        type="button"
                        variant={
                          attendanceState === "face_verified" ? "default" : "outline"
                        }
                        onClick={handleAttemptQrScan}
                        data-testid="scan-lecture-qr-btn"
                      >
                        {attendanceState === "face_verified" ? (
                          <Unlock data-icon="inline-start" />
                        ) : (
                          <Lock data-icon="inline-start" />
                        )}
                        <span>
                          {attendanceState === "face_verified"
                            ? isAr
                              ? "مسح رمز QR المحاضرة الآن"
                              : "Scan Lecture QR Code Now"
                            : isAr
                            ? "محاولة مسح QR (مقفل)"
                            : "Attempt QR Scan (Locked)"}
                        </span>
                      </Button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <StepWalkthrough
                    title={
                      isAr
                        ? "مسار التحقق الثنائي للحضور"
                        : "Two-Step Anti-Proxy Attendance Flow"
                    }
                    steps={attendanceSteps}
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}
