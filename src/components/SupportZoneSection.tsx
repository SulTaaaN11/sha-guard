import { useState } from "react";
import {
  ShieldCheck,
  EyeOff,
  Search,
  Laptop,
  RotateCcw,
  FileText,
  Wrench,
  CheckCircle2,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StepWalkthrough, type WalkthroughStep } from "@/components/StepWalkthrough";

interface AnonymousCase {
  code: string;
  category: string;
  location: string;
  statusEn: string;
  statusAr: string;
  committeeNoteEn: string;
  committeeNoteAr: string;
  submittedAt: string;
}

const INITIAL_CASES: Record<string, AnonymousCase> = {
  "SHG-7419-K": {
    code: "SHG-7419-K",
    category: "faculty",
    location: "Engineering Hall A2",
    statusEn: "Under Ethics Committee Review",
    statusAr: "قيد المراجعة لدى لجنة القيم والشؤون الأكاديمية",
    committeeNoteEn:
      "Case received anonymously. Department head notified without identity metadata; follow-up scheduled.",
    committeeNoteAr:
      "تم استلام البلاغ بسرية تامة دون أي بيانات تعريفية، وجرى إخطار رئيس القسم للمتابعة.",
    submittedAt: "Today 09:15",
  },
};

type ItStage = 0 | 1 | 2 | 3;

export function SupportZoneSection() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  // Safe Zone state
  const [safeTab, setSafeTab] = useState("submit");
  const [safeCategory, setSafeCategory] = useState("faculty");
  const [safeLocation, setSafeLocation] = useState("");
  const [safeMessage, setSafeMessage] = useState("");
  const [casesMap, setCasesMap] = useState<Record<string, AnonymousCase>>(INITIAL_CASES);
  const [lastSubmittedCode, setLastSubmittedCode] = useState<string | null>(null);
  const [lookupInput, setLookupInput] = useState("SHG-7419-K");
  const [lookedUpCase, setLookedUpCase] = useState<AnonymousCase | null>(
    INITIAL_CASES["SHG-7419-K"]
  );

  // IT Support state
  const [itType, setItType] = useState("wifi");
  const [itRoom, setItRoom] = useState("");
  const [itDetails, setItDetails] = useState("");
  const [itTicketCode, setItTicketCode] = useState<string>("IT-2049");
  const [itStage, setItStage] = useState<ItStage>(1);
  const [itSubmitted, setItSubmitted] = useState<boolean>(false);

  const handleFillSafeDemo = () => {
    setSafeCategory("faculty");
    setSafeLocation(
      isAr ? "مبنى الهندسة أ — مدرج A2" : "Engineering Building A — Hall A2"
    );
    setSafeMessage(
      isAr
        ? "ملاحظة حول تعامل غير مهني أثناء تسليم مشروع المقرر، أرجو المراجعة دون كشف الهوية."
        : "Report regarding unprofessional conduct during project grading review; requesting confidential committee check."
    );
  };

  const handleResetSafe = () => {
    setSafeLocation("");
    setSafeMessage("");
    setLastSubmittedCode(null);
  };

  const handleSubmitSafeReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!safeLocation.trim() || !safeMessage.trim()) {
      toast.error(
        isAr
          ? "يرجى تحديد الموقع وكتابة تفاصيل البلاغ"
          : "Please enter the campus location and incident details"
      );
      return;
    }

    const suffix = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const code = `SHG-${Math.floor(1000 + Math.random() * 8999)}-${suffix}`;
    const newCase: AnonymousCase = {
      code,
      category: safeCategory,
      location: safeLocation.trim(),
      statusEn: "Queued for Confidential Review",
      statusAr: "تم الاستلام بسرية وجارٍ العرض على اللجنة المختصة",
      committeeNoteEn:
        "Zero identity trace stored. Save this tracking code to inspect committee actions privately.",
      committeeNoteAr:
        "لم يتم حفظ أي بيانات شخصية. احتفظ بكود المتابعة لفحص الردود بسرية تامة.",
      submittedAt: new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setCasesMap((prev) => ({ ...prev, [code]: newCase }));
    setLastSubmittedCode(code);
    setLookupInput(code);
    setLookedUpCase(newCase);
    setSafeLocation("");
    setSafeMessage("");
    toast.success(
      isAr
        ? `تم إرسال البلاغ دون أي بيانات شخصية (${code})`
        : `Zero-trace report submitted (${code})`
    );
  };

  const handleLookupCase = (e: React.FormEvent) => {
    e.preventDefault();
    const key = lookupInput.trim().toUpperCase();
    const found = casesMap[key] ?? null;
    setLookedUpCase(found);
    if (!found) {
      toast.error(
        isAr
          ? "لم يتم العثور على كود المتابعة المدخل"
          : "Tracking code not found in encrypted store"
      );
    }
  };

  const handleSubmitItTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itRoom.trim() || !itDetails.trim()) {
      toast.error(
        isAr
          ? "يرجى إدخال رقم المعمل أو القاعة ووصف المشكلة التقنية"
          : "Please provide the lab/room location and technical issue"
      );
      return;
    }

    const code = `IT-${Math.floor(2100 + Math.random() * 7800)}`;
    setItTicketCode(code);
    setItStage(1);
    setItSubmitted(true);
    setItRoom("");
    setItDetails("");
    toast.success(
      isAr
        ? `تم تحويل التذكرة إلى غرفة تكنولوجيا المعلومات (${code})`
        : `Technical ticket routed to IT Room (${code})`
    );
  };

  const handleFillItDemo = () => {
    setItType("lab");
    setItRoom(isAr ? "معمل الحاسب C102" : "Computer Lab C102");
    setItDetails(
      isAr
        ? "انقطاع الاتصال في نقطة الشبكة السلكية وجهاز العرض بالصف الثاني"
        : "Network switch drop and projector HDMI failure at workstation row 2"
    );
  };

  const handleAdvanceItStage = () => {
    setItSubmitted(true);
    setItStage((prev) => (prev < 3 ? ((prev + 1) as ItStage) : 3));
  };

  const handleResetIt = () => {
    setItTicketCode("IT-2049");
    setItStage(1);
    setItSubmitted(false);
    setItRoom("");
    setItDetails("");
  };

  const safeSteps: WalkthroughStep[] = [
    {
      id: "sz-1",
      label: isAr ? "1. إزالة بيانات الهوية والجهاز" : "1. Identity & IP Stripped",
      unit: lastSubmittedCode
        ? isAr
          ? "لا يوجد اسم أو رقم جامعي مسجل"
          : "Zero student ID or token stored"
        : isAr
        ? "بانتظار الإرسال"
        : "Zero-trace policy armed",
      state: lastSubmittedCode ? "done" : "idle",
    },
    {
      id: "sz-2",
      label: isAr ? "2. توليد كود متابعة سري" : "2. Encrypted Case Code Issued",
      unit: lastSubmittedCode
        ? lastSubmittedCode
        : isAr
        ? "مثال: SHG-7419-K"
        : "Example: SHG-7419-K",
      state: lastSubmittedCode ? "done" : "idle",
    },
  ];

  const itSteps: WalkthroughStep[] = [
    {
      id: "it-1",
      label: isAr ? "1. استلام البلاغ التقني" : "1. Ticket Logged",
      unit: itTicketCode,
      state: itSubmitted || itStage >= 1 ? "done" : "idle",
    },
    {
      id: "it-2",
      label: isAr ? "2. توجيه إلى غرفة الـ IT" : "2. Assigned to IT Room",
      unit: isAr ? "مكتب الدعم — مبنى ب" : "IT Desk — Building B",
      state: itStage >= 2 ? "done" : itStage === 1 ? "warn" : "idle",
    },
    {
      id: "it-3",
      label: isAr ? "3. تحرك فني الدعم" : "3. Technician Dispatched",
      unit: isAr ? "مهندس شبكة في الموقع" : "Field engineer en route",
      state: itStage >= 3 ? "done" : itStage === 2 ? "warn" : "idle",
    },
    {
      id: "it-4",
      label: isAr ? "4. إغلاق العطل والتحقق" : "4. Verified & Resolved",
      unit:
        itStage === 3
          ? isAr
            ? "تم الإصلاح وإغلاق التذكرة"
            : "Resolved & closed"
          : isAr
          ? "بانتظار الإغلاق"
          : "Pending verification",
      state: itStage === 3 ? "done" : "idle",
    },
  ];

  return (
    <section id="support" className="grid grid-cols-1 gap-6 lg:grid-cols-12 scroll-mt-20">
      {/* SAFE ZONE (ANONYMOUS REPORTING) */}
      <Card className="lg:col-span-6 flex flex-col">
        <CardHeader className="border-b border-border pb-4 gap-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-status-safe-fg" />
                <CardTitle className="text-lg">
                  {isAr ? "المنطقة الآمنة (بلاغ سري)" : "Safe Zone (Anonymous Reporting)"}
                </CardTitle>
              </div>
              <CardDescription>
                {isAr
                  ? "بلاغات سرية تماماً دون اسم أو رقم جامعي أو أثر رقمي مع كود متابعة خاص"
                  : "Zero-identity, zero-trace reporting for faculty or peer incidents with private tracking code"}
              </CardDescription>
            </div>
            <Badge variant="safe">
              <EyeOff className="size-3" />
              <span>{isAr ? "بدون هوية" : "Zero Trace"}</span>
            </Badge>
          </div>

          {/* Isolated Demo Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-subtle px-3 py-2">
            <span className="text-[11px] font-medium text-muted-foreground">
              {isAr ? "تجربة البلاغ السري:" : "Safe Zone Controls:"}
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleFillSafeDemo}
                data-testid="safe-fill-demo"
              >
                <FileText data-icon="inline-start" />
                <span>{isAr ? "تعبئة مثال" : "Fill Sample"}</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={handleResetSafe}
                data-testid="safe-reset"
              >
                <RotateCcw data-icon="inline-start" />
                <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-4 pt-5">
          <Tabs value={safeTab} onValueChange={setSafeTab} className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="submit" className="flex-1" data-testid="safe-tab-submit">
                {isAr ? "تقديم بلاغ جديد" : "Submit Report"}
              </TabsTrigger>
              <TabsTrigger value="lookup" className="flex-1" data-testid="safe-tab-lookup">
                {isAr ? "متابعة بكود سري" : "Check Code Follow-Up"}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="submit" className="flex flex-col gap-4">
              {lastSubmittedCode && (
                <Alert variant="safe" data-testid="safe-code-receipt">
                  <CheckCircle2 />
                  <AlertTitle>
                    {isAr
                      ? `تم حفظ البلاغ — كود المتابعة: ${lastSubmittedCode}`
                      : `Report Logged — Tracking Code: ${lastSubmittedCode}`}
                  </AlertTitle>
                  <AlertDescription>
                    {isAr
                      ? "تم تجريد البلاغ من أي بيانات شخصية. يمكنك استخدام الكود في تبويب المتابعة لعرض رد اللجنة."
                      : "All personal metadata was excluded. Use this code in Check Code Follow-Up to read responses."}
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmitSafeReport}>
                <FieldGroup>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel>
                        {isAr ? "نوع البلاغ" : "Incident Category"}
                      </FieldLabel>
                      <Select value={safeCategory} onValueChange={setSafeCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="faculty">
                              {isAr ? "شكوى ضد عضو هيئة تدريس" : "Faculty Member Conduct"}
                            </SelectItem>
                            <SelectItem value="peer">
                              {isAr ? "واقعة بين طلاب" : "Peer Incident"}
                            </SelectItem>
                            <SelectItem value="safety">
                              {isAr ? "ملاحظة سلامة بالحرم" : "Campus Safety Concern"}
                            </SelectItem>
                            <SelectItem value="integrity">
                              {isAr ? "نزاهة أكاديمية" : "Academic Integrity"}
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="safe-location">
                        {isAr ? "المبنى أو المدرج" : "Campus Location"}
                      </FieldLabel>
                      <Input
                        id="safe-location"
                        value={safeLocation}
                        onChange={(e) => setSafeLocation(e.target.value)}
                        placeholder={
                          isAr ? "مثال: مبنى أ — مدرج A2" : "e.g. Engineering Hall A2"
                        }
                      />
                    </Field>
                  </div>

                  <Field>
                    <FieldLabel htmlFor="safe-details">
                      {isAr ? "تفاصيل الواقعة" : "Confidential Details"}
                    </FieldLabel>
                    <Textarea
                      id="safe-details"
                      value={safeMessage}
                      onChange={(e) => setSafeMessage(e.target.value)}
                      placeholder={
                        isAr
                          ? "اكتب التفاصيل دون ذكر اسمك أو رقمك الجامعي"
                          : "Describe the incident without including your name or student ID"
                      }
                    />
                    <FieldDescription>
                      {isAr
                        ? "لا يتم تسجيل عنوان IP أو حساب الطالب مع هذا النموذج."
                        : "Zero student ID, email, or session fingerprint is attached."}
                    </FieldDescription>
                  </Field>

                  <Button type="submit" data-testid="safe-submit-btn">
                    <Send data-icon="inline-start" className="rtl:-scale-x-100" />
                    <span>
                      {isAr ? "إرسال بلاغ مجهول الهوية" : "Submit Zero-Trace Report"}
                    </span>
                  </Button>
                </FieldGroup>
              </form>

              <StepWalkthrough
                title={isAr ? "مسار إخفاء الهوية" : "Zero-Trace Pipeline"}
                steps={safeSteps}
              />
            </TabsContent>

            <TabsContent value="lookup" className="flex flex-col gap-4">
              <form onSubmit={handleLookupCase} className="flex items-end gap-2">
                <Field className="flex-1">
                  <FieldLabel htmlFor="safe-code-lookup">
                    {isAr ? "أدخل كود المتابعة السري" : "Enter Case Tracking Code"}
                  </FieldLabel>
                  <Input
                    id="safe-code-lookup"
                    dir="ltr"
                    value={lookupInput}
                    onChange={(e) => setLookupInput(e.target.value)}
                    placeholder="SHG-7419-K"
                    className="tabular-nums font-mono text-end"
                  />
                </Field>
                <Button type="submit" variant="outline" data-testid="safe-lookup-btn">
                  <Search data-icon="inline-start" />
                  <span>{isAr ? "فحص" : "Lookup"}</span>
                </Button>
              </form>

              {lookedUpCase && (
                <div
                  data-testid="safe-lookup-result"
                  className="rounded-xl border border-border bg-surface-subtle p-4 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="tabular-nums font-mono text-xs font-semibold text-foreground">
                      <bdi dir="ltr">{lookedUpCase.code}</bdi>
                    </span>
                    <Badge variant="warn">
                      {isAr ? lookedUpCase.statusAr : lookedUpCase.statusEn}
                    </Badge>
                  </div>
                  <p className="text-xs text-foreground leading-relaxed">
                    {isAr
                      ? lookedUpCase.committeeNoteAr
                      : lookedUpCase.committeeNoteEn}
                  </p>
                  <div className="flex items-center justify-between border-t border-border pt-2.5 text-[11px] text-muted-foreground">
                    <span>{lookedUpCase.location}</span>
                    <span className="tabular-nums">
                      <bdi dir="ltr">{lookedUpCase.submittedAt}</bdi>
                    </span>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* IT SUPPORT ZONE */}
      <Card className="lg:col-span-6 flex flex-col">
        <CardHeader className="border-b border-border pb-4 gap-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Laptop className="size-4 text-foreground" />
                <CardTitle className="text-lg">
                  {isAr ? "الدعم التقني (غرفة الـ IT)" : "IT Support Zone"}
                </CardTitle>
              </div>
              <CardDescription>
                {isAr
                  ? "الإبلاغ عن أعطال التطبيق أو شبكة الواي فاي أو أجهزة المعامل مع متابعة فورية من غرفة الـ IT"
                  : "Technical issue reporting for app glitches, campus Wi-Fi, or lab terminals routed to the IT room"}
              </CardDescription>
            </div>
            <Badge variant="outline" className="tabular-nums">
              <bdi dir="ltr">{itTicketCode}</bdi>
            </Badge>
          </div>

          {/* Isolated Demo Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-subtle px-3 py-2">
            <span className="text-[11px] font-medium text-muted-foreground">
              {isAr ? "محاكاة حالة التذكرة:" : "Ticket Demo Controls:"}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleFillItDemo}
                data-testid="it-fill-demo"
              >
                <Wrench data-icon="inline-start" />
                <span>{isAr ? "تعبئة عطل" : "Fill Sample"}</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleAdvanceItStage}
                data-testid="it-advance-stage"
              >
                <span>{isAr ? "تحديث مرحلة الـ IT" : "Advance IT Status"}</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={handleResetIt}
                data-testid="it-reset"
              >
                <RotateCcw data-icon="inline-start" />
                <span>{isAr ? "إعادة ضبط" : "Reset"}</span>
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-5">
          <form onSubmit={handleSubmitItTicket}>
            <FieldGroup>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel>
                    {isAr ? "نوع العطل التقني" : "Issue Category"}
                  </FieldLabel>
                  <Select value={itType} onValueChange={setItType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="wifi">
                          {isAr ? "شبكة واي فاي الحرم" : "Campus Wi-Fi"}
                        </SelectItem>
                        <SelectItem value="lab">
                          {isAr ? "أجهزة وشاشات المعامل" : "Lab Equipment"}
                        </SelectItem>
                        <SelectItem value="app">
                          {isAr ? "عطل في تطبيق درع الشروق" : "SHA Guard App Glitch"}
                        </SelectItem>
                        <SelectItem value="terminal">
                          {isAr ? "وحدة مسح بوابة ذكية" : "Gate Biometric Terminal"}
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="it-room">
                    {isAr ? "المعمل أو القاعة" : "Lab / Hall Number"}
                  </FieldLabel>
                  <Input
                    id="it-room"
                    value={itRoom}
                    onChange={(e) => setItRoom(e.target.value)}
                    placeholder={isAr ? "مثال: معمل C102" : "e.g. Lab C102"}
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="it-details">
                  {isAr ? "وصف المشكلة" : "Technical Description"}
                </FieldLabel>
                <Textarea
                  id="it-details"
                  value={itDetails}
                  onChange={(e) => setItDetails(e.target.value)}
                  placeholder={
                    isAr
                      ? "اشرح العطل التقني لتوجيه فني الدعم بالأدوات المناسبة"
                      : "Describe the hardware, Wi-Fi, or app glitch for the IT room team"
                  }
                />
              </Field>

              <Button type="submit" data-testid="it-submit-btn">
                <Wrench data-icon="inline-start" />
                <span>
                  {isAr ? "إرسال لغرفة الدعم التقني" : "Route Ticket to IT Room"}
                </span>
              </Button>
            </FieldGroup>
          </form>

          <StepWalkthrough
            title={
              isAr
                ? `متابعة حية من غرفة الـ IT (${itTicketCode})`
                : `Live IT Room Ticket Status (${itTicketCode})`
            }
            steps={itSteps}
          />
        </CardContent>
      </Card>
    </section>
  );
}
