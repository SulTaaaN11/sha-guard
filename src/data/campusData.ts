export interface BilingualText {
  en: string;
  ar: string;
}

export interface CampusZone {
  id: string;
  code: string;
  name: BilingualText;
  building: BilingualText;
  coords: string;
  camerasOnline: number;
  patrolDistanceMeters: number;
  gateStatus: "authorized" | "monitored" | "standby";
  density: "empty" | "moderate" | "crowded";
  xPercent: number;
  yPercent: number;
}

export interface StudySpot {
  id: string;
  name: BilingualText;
  location: BilingualText;
  occupied: number;
  capacity: number;
  status: "empty" | "moderate" | "crowded";
  noiseLevel: BilingualText;
  cameraNode: string;
}

export interface TeamMember {
  id: string;
  ar: string;
  en: string;
  direction: "top" | "end" | "start" | "bottom";
}

export const STUDENT_PROFILE = {
  id: "202304182",
  name: {
    en: "Youssef El-Masry",
    ar: "يوسف المصري",
  },
  faculty: {
    en: "Higher Institute of Engineering — CS & AI",
    ar: "المعهد العالي للهندسة — علوم الحاسب",
  },
  level: {
    en: "Level 3 • Regular Enrollment",
    ar: "الفرقة الثالثة • انتظام",
  },
  enrolledDate: "2024-09-18",
  biometricHash: "BIO-SHA-9F42-881C",
  lecture: {
    code: "CS304",
    title: {
      en: "Operating Systems & Architecture",
      ar: "نظم التشغيل ومعمارية الحاسب",
    },
    hall: {
      en: "Hall B204 • Engineering Wing",
      ar: "مدرج B204 • جناح الهندسة",
    },
    instructor: {
      en: "Dr. Tamer El-Kholy",
      ar: "د. تامر الخولي",
    },
    windowTime: "10:00 – 10:15",
  },
};

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: "gate-1",
    code: "G-01",
    name: { en: "Main Gate 1 Plaza", ar: "البوابة الرئيسية 1" },
    building: { en: "North Perimeter • Al-Shorouk Rd", ar: "السور الشمالي • طريق الشروق" },
    coords: "30.1192° N, 31.6079° E",
    camerasOnline: 8,
    patrolDistanceMeters: 15,
    gateStatus: "authorized",
    density: "moderate",
    xPercent: 22,
    yPercent: 24,
  },
  {
    id: "bldg-a",
    code: "BLD-A",
    name: { en: "Engineering Building A", ar: "مبنى الهندسة أ" },
    building: { en: "Labs & Lecture Halls A1–A4", ar: "المعامل ومدرجات أ1–أ4" },
    coords: "30.1184° N, 31.6083° E",
    camerasOnline: 14,
    patrolDistanceMeters: 40,
    gateStatus: "monitored",
    density: "crowded",
    xPercent: 48,
    yPercent: 34,
  },
  {
    id: "library",
    code: "LIB-C",
    name: { en: "Central Library & Study Hall", ar: "المكتبة المركزية وقاعة المذاكرة" },
    building: { en: "Academic Core • Floor 1 & 2", ar: "المجمع الأكاديمي • الطابق 1 و 2" },
    coords: "30.1181° N, 31.6089° E",
    camerasOnline: 6,
    patrolDistanceMeters: 55,
    gateStatus: "monitored",
    density: "empty",
    xPercent: 72,
    yPercent: 28,
  },
  {
    id: "bldg-d",
    code: "BLD-D",
    name: { en: "Engineering Corridor D105", ar: "ممر الهندسة D105" },
    building: { en: "AI Vision Node • CAM-ENG-D105", ar: "نقطة الرصد الذكي • CAM-ENG-D105" },
    coords: "30.1178° N, 31.6081° E",
    camerasOnline: 12,
    patrolDistanceMeters: 35,
    gateStatus: "monitored",
    density: "moderate",
    xPercent: 44,
    yPercent: 65,
  },
  {
    id: "medical",
    code: "MED-01",
    name: { en: "Medical & Ambulance Bay", ar: "العيادة الطبية ونقطة الإسعاف" },
    building: { en: "East Courtyard • Rapid Exit", ar: "الساحة الشرقية • مخرج الطوارئ" },
    coords: "30.1176° N, 31.6094° E",
    camerasOnline: 4,
    patrolDistanceMeters: 10,
    gateStatus: "standby",
    density: "empty",
    xPercent: 76,
    yPercent: 68,
  },
  {
    id: "security-ops",
    code: "SEC-HQ",
    name: { en: "Campus Security Control", ar: "غرفة عمليات أمن الأكاديمية" },
    building: { en: "Gate 2 • Central Dispatch", ar: "بوابة 2 • مركز التوجيه" },
    coords: "30.1187° N, 31.6072° E",
    camerasOnline: 10,
    patrolDistanceMeters: 5,
    gateStatus: "authorized",
    density: "empty",
    xPercent: 20,
    yPercent: 68,
  },
];

export const INITIAL_STUDY_SPOTS: StudySpot[] = [
  {
    id: "lib-f2",
    name: { en: "Central Library — Floor 2", ar: "المكتبة المركزية — الطابق الثاني" },
    location: { en: "Academic Core", ar: "المجمع الأكاديمي" },
    occupied: 18,
    capacity: 120,
    status: "empty",
    noiseLevel: { en: "Quiet Zone", ar: "منطقة هادئة" },
    cameraNode: "CAM-LIB-202",
  },
  {
    id: "hall-a3",
    name: { en: "Quiet Study Hall A3", ar: "قاعة المذاكرة الهادئة A3" },
    location: { en: "Engineering Building A", ar: "مبنى الهندسة أ" },
    occupied: 14,
    capacity: 60,
    status: "empty",
    noiseLevel: { en: "Individual Desks", ar: "مكاتب فردية" },
    cameraNode: "CAM-ENG-A301",
  },
  {
    id: "cs-pod-c2",
    name: { en: "CS Study Pod C2", ar: "ركن مذاكرة الحاسب C2" },
    location: { en: "Computer Science Wing", ar: "جناح علوم الحاسب" },
    occupied: 34,
    capacity: 55,
    status: "moderate",
    noiseLevel: { en: "Group Discussion", ar: "نقاش جماعي" },
    cameraNode: "CAM-CS-C204",
  },
  {
    id: "media-court",
    name: { en: "Media Wing Courtyard", ar: "ساحة مبنى الإعلام" },
    location: { en: "Building B", ar: "مبنى ب" },
    occupied: 48,
    capacity: 80,
    status: "moderate",
    noiseLevel: { en: "Moderate Activity", ar: "نشاط متوسط" },
    cameraNode: "CAM-MED-B102",
  },
  {
    id: "atrium-main",
    name: { en: "Main Student Atrium", ar: "الساحة الطلابية الرئيسية" },
    location: { en: "Central Plaza", ar: "الساحة المركزية" },
    occupied: 176,
    capacity: 190,
    status: "crowded",
    noiseLevel: { en: "High Footfall", ar: "كثافة حركة عالية" },
    cameraNode: "CAM-PLZ-001",
  },
  {
    id: "north-reading",
    name: { en: "North Reading Terrace", ar: "شرفة القراءة الشمالية" },
    location: { en: "Administration Annex", ar: "ملحق الإدارة" },
    occupied: 9,
    capacity: 45,
    status: "empty",
    noiseLevel: { en: "Quiet Zone", ar: "منطقة هادئة" },
    cameraNode: "CAM-ADM-104",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: "m1", ar: "سلطان", en: "SulTaaN", direction: "top" },
  { id: "m2", ar: "عائشة طه", en: "Aeisha Taha", direction: "end" },
  { id: "m3", ar: "أميرة عيد", en: "Amira Eid", direction: "start" },
  { id: "m4", ar: "جنى محمد", en: "Jana Mohamed", direction: "bottom" },
  { id: "m5", ar: "هشام نايف", en: "Hesham Nayef", direction: "end" },
  { id: "m6", ar: "عمر حامد", en: "Omar Hamed", direction: "start" },
  { id: "m7", ar: "محمد فريد", en: "Mohamed Farid", direction: "top" },
];
