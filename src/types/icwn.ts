export type AppPage = 'dashboard' | 'kpi-entry' | 'hand-hygiene' | 'monthly-report' | 'auth';

export type UserRole = 'PUBLIC' | 'ICWN' | 'ICN';

export type WardName =
  | 'ER'
  | 'OPD 1'
  | 'OPD 2'
  | 'OPD 4'
  | 'ICU'
  | 'Cath Lab'
  | 'OR/ANS'
  | 'LR'
  | 'NS'
  | 'IPD 6B';

export type IndicatorKey =
  | 'VAP'
  | 'CLABSI'
  | 'Phlebitis'
  | 'SSI'
  | 'แผลกดทับระดับ 2 ขึ้นไป'
  | 'CAUTI'
  | 'เชื้อดื้อยา (MDRO)';

export type MonthKey = '2569-12' | '2569-11' | '2569-10';

export type CaseStatus = 'pending' | 'confirmed' | 'rejected';

export interface IndicatorDefinition {
  rank: number;
  key: IndicatorKey;
  shortName: string;
  fullName: string;
  targetLabel: string;
  targetMax: number;
  denominatorLabel: string;
}

export interface WardKpiRow {
  indicator: IndicatorKey;
  count: number;
  denominator: number;
}

export interface IpcCase {
  id: number;
  ward: WardName;
  indicator: IndicatorKey;
  pathogen: string;
  foundDate: string;
  treatDate: string;
  note?: string;
  status: CaseStatus;
  monthKey: MonthKey;
}

export interface WardHandHygiene {
  ward: WardName;
  decemberPct: number;
  annualPct: number;
  rnPct: number;
  pnPct: number;
  naPct: number;
}

export interface HandHygieneAuditEntry {
  id: number;
  ward: WardName;
  staffRole: 'พยาบาลวิชาชีพ' | 'ผู้ช่วยพยาบาล' | 'พนักงานช่วยเหลือผู้ป่วย';
  staffName: string;
  momentsPassed: number;
  stepsPassed: number;
  scorePct: number;
  createdAt: string;
}

export interface TrainingVideo {
  id: string;
  title: string;
  ward: string;
  description: string;
  duration: string;
  img: string;
  videoUrl?: string;
  uploadedAt: string;
}

export interface StaffRoleRecord {
  id: number;
  name: string;
  ward: string;
  role: UserRole;
}

export interface IcwnState {
  role: UserRole;
  activeUserWard: WardName;
  activeUserName: string;
  cases: IpcCase[];
  kpiEntries: Record<MonthKey, Record<WardName, WardKpiRow[]>>;
  wardHandHygiene: Record<WardName, WardHandHygiene>;
  fiveMomentsPct: [number, number, number, number, number];
  audits: HandHygieneAuditEntry[];
  videos: TrainingVideo[];
  staffRoles: StaffRoleRecord[];
  lastUpdatedText: string;
}
