import {
  IcwnState,
  IndicatorDefinition,
  IndicatorKey,
  MonthKey,
  WardHandHygiene,
  WardKpiRow,
  WardName,
} from '../types/icwn';

export const CHIBI_ASSETS = {
  welcome:
    'https://lh3.googleusercontent.com/aida/ALJJyrCqysNqUt_QLLQVksUaNvaXUPkfXgW98O2eI6yAuvNcL8pYDQlGmTF8wiv6-7HQq3hGDs4TxQ6scwwDyWajViJTZzSS6ip2VmnpTr9w1DXuLH1MdWnPCAnOaACeayfqY0ci9HUPCpgd9XjMAIWjJ19lMjSOZfJfktSss8oJodZeCTttkRPJEsYr1b2kwlafmIjavGPo_o7jbyuiMRrNYDD4dEOK__TZvuTNgSNcGpJXpsndnqGN-pKomB3TiIg',
  handWashing:
    'https://lh3.googleusercontent.com/aida/ALJJyrDhcur8Do5cvbSLu77gy1KcR9JBgfOlAB9TvsKDnlns_MOFk1IkVi55SBkPpzYnVmkAL8nURNJSuNnKRp1IEw8MSCEioQvD6dmlUptJUnifCoTGIapLtBMvfhlpa0k-2a9GCZzzkN8VTAAF-jSBhfxd4ZsN8Ob3y2rEA4HaJtNxus3zx1rFDmqO59vJqh4cJI4cCK--jk9h8DPgr5IV81jNNlBikmKn4fI0wedCKsJQbMBpUohw1iiMNDppmg',
  videoGuide:
    'https://lh3.googleusercontent.com/aida/ALJJyrAes93JbeuZgWSl7MU0CWy4MqsRA9flreVkbomiNebDceGPKFcAXSPNstoC4fkvcGoV_FBRVRdElq6GwLI41wbVd4V79rgmDABp3r__oTu2fZxV2OZ5lH2MfKMd-WkQgfGKvbNnQhNG-SQ-5cJEm0jk80AUWfAXV-Ab51E3t63X9uGIEOJywi4MLU_IfaocYEEdCEyZ1DKcbTK6zPzh7x5cVxNEWt1HSOtDqyXT9H30KPkLaJt9cxtDZFde',
  icnChecklist:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_ASQ4omWse0CptrVjiE73SRi5tpK9SqEq5XaYmxVbAiTpt_8_9iuGla5ygCyahoVvhoQr4NXWThanXzzWA35CwvItfd335lTv4ALojDpPPtT8476DhrY0c5h6fTXPSSgKV03Jq_wr6tPsX1KYkY4CfJMEXGtzuKPOpUl8jF8acl86Mc1GSazpKIbiuoHbiWmidZ-e5Pt1x9fp1mlTJMm55jKkj5NHVTp0FAhLI3jTmvC6G4GmmsJc7wGlBT8',
} as const;

export const WARDS: WardName[] = [
  'ER',
  'OPD 1',
  'OPD 2',
  'OPD 4',
  'ICU',
  'Cath Lab',
  'OR/ANS',
  'LR',
  'NS',
  'IPD 6B',
];

export const WARD_LABELS: Record<WardName, string> = {
  ER: 'ER (แผนกฉุกเฉิน)',
  'OPD 1': 'OPD 1',
  'OPD 2': 'OPD 2',
  'OPD 4': 'OPD 4',
  ICU: 'ICU (หอผู้ป่วยหนัก)',
  'Cath Lab': 'Cath Lab',
  'OR/ANS': 'OR/ANS',
  LR: 'LR',
  NS: 'NS',
  'IPD 6B': 'IPD 6B',
};

export const MONTH_LABELS: Record<MonthKey, string> = {
  '2569-12': 'ธันวาคม 2569',
  '2569-11': 'พฤศจิกายน 2569',
  '2569-10': 'ตุลาคม 2569',
};

export const IPC_INDICATORS: IndicatorDefinition[] = [
  {
    rank: 1,
    key: 'VAP',
    shortName: '1. VAP',
    fullName: 'VAP (ปอดอักเสบจากเครื่องช่วยหายใจ)',
    targetLabel: '0 ราย/เดือน',
    targetMax: 0,
    denominatorLabel: 'วันใช้เครื่องช่วยหายใจ',
  },
  {
    rank: 2,
    key: 'CLABSI',
    shortName: '2. CLABSI',
    fullName: 'CLABSI (ติดเชื้อในกระแสเลือดจากสายสวน)',
    targetLabel: '0 ราย/เดือน',
    targetMax: 0,
    denominatorLabel: 'วันใส่สายสวน',
  },
  {
    rank: 3,
    key: 'Phlebitis',
    shortName: '3. Phlebitis',
    fullName: 'Phlebitis (หลอดเลือดดำอักเสบ)',
    targetLabel: '≤ 1 ราย/เดือน',
    targetMax: 1,
    denominatorLabel: 'วันให้สารน้ำ',
  },
  {
    rank: 4,
    key: 'SSI',
    shortName: '4. SSI',
    fullName: 'SSI (ติดเชื้อที่แผลผ่าตัด)',
    targetLabel: '0 ราย/เดือน',
    targetMax: 0,
    denominatorLabel: 'จำนวนรายผ่าตัด',
  },
  {
    rank: 5,
    key: 'แผลกดทับระดับ 2 ขึ้นไป',
    shortName: '5. แผลกดทับ 2+',
    fullName: 'แผลกดทับระดับ 2 ขึ้นไป',
    targetLabel: '0 ราย/เดือน',
    targetMax: 0,
    denominatorLabel: 'วันนอนรวม',
  },
  {
    rank: 6,
    key: 'CAUTI',
    shortName: '6. CAUTI',
    fullName: 'CAUTI (ติดเชื้อทางเดินปัสสาวะจากสายสวน)',
    targetLabel: '0 ราย/เดือน',
    targetMax: 0,
    denominatorLabel: 'วันคาสายสวนปัสสาวะ',
  },
  {
    rank: 7,
    key: 'เชื้อดื้อยา (MDRO)',
    shortName: '7. เชื้อดื้อยา',
    fullName: 'เชื้อดื้อยา (MDRO)',
    targetLabel: '0 ราย/เดือน',
    targetMax: 0,
    denominatorLabel: 'วันนอนรวม MDRO',
  },
];

function createEmptyWardKpi(ward: WardName, month: MonthKey): WardKpiRow[] {
  const defaultDenoms: Record<IndicatorKey, number> = {
    VAP: ward === 'ICU' ? 142 : 0,
    CLABSI: ward === 'ICU' ? 98 : 12,
    Phlebitis: ward === 'ICU' ? 210 : ward === 'IPD 6B' ? 260 : 85,
    SSI: ward === 'OR/ANS' ? 185 : ward === 'ICU' ? 45 : 10,
    'แผลกดทับระดับ 2 ขึ้นไป': ward === 'ICU' ? 310 : ward === 'IPD 6B' ? 420 : 120,
    CAUTI: ward === 'ICU' ? 184 : ward === 'ER' ? 64 : 50,
    'เชื้อดื้อยา (MDRO)': ward === 'ICU' ? 310 : ward === 'IPD 6B' ? 420 : 120,
  };

  return IPC_INDICATORS.map((ind) => {
    let count = 0;
    if (month === '2569-12') {
      if (ward === 'ICU' && (ind.key === 'VAP' || ind.key === 'เชื้อดื้อยา (MDRO)')) count = 1;
      if (ward === 'IPD 6B' && ind.key === 'Phlebitis') count = 1;
    } else if (month === '2569-11') {
      if (ward === 'ICU' && ind.key === 'CAUTI') count = 1;
      if (ward === 'OR/ANS' && ind.key === 'SSI') count = 1;
    } else if (month === '2569-10') {
      if (ward === 'IPD 6B' && ind.key === 'Phlebitis') count = 1;
    }
    return {
      indicator: ind.key,
      count,
      denominator: defaultDenoms[ind.key],
    };
  });
}

function buildInitialKpiEntries(): IcwnState['kpiEntries'] {
  const months: MonthKey[] = ['2569-12', '2569-11', '2569-10'];
  const result = {} as IcwnState['kpiEntries'];
  for (const m of months) {
    result[m] = {} as Record<WardName, WardKpiRow[]>;
    for (const w of WARDS) {
      result[m][w] = createEmptyWardKpi(w, m);
    }
  }
  return result;
}

const INITIAL_WARD_HH: Record<WardName, WardHandHygiene> = {
  'OR/ANS': { ward: 'OR/ANS', decemberPct: 96.0, annualPct: 94.8, rnPct: 97.2, pnPct: 95.1, naPct: 92.4 },
  ICU: { ward: 'ICU', decemberPct: 95.2, annualPct: 94.1, rnPct: 96.5, pnPct: 94.0, naPct: 91.5 },
  'Cath Lab': { ward: 'Cath Lab', decemberPct: 94.6, annualPct: 93.2, rnPct: 95.8, pnPct: 93.4, naPct: 90.6 },
  LR: { ward: 'LR', decemberPct: 93.4, annualPct: 91.9, rnPct: 95.2, pnPct: 92.0, naPct: 89.4 },
  'OPD 1': { ward: 'OPD 1', decemberPct: 93.0, annualPct: 91.5, rnPct: 94.9, pnPct: 91.8, naPct: 89.0 },
  'OPD 2': { ward: 'OPD 2', decemberPct: 92.2, annualPct: 90.7, rnPct: 94.2, pnPct: 91.0, naPct: 88.2 },
  NS: { ward: 'NS', decemberPct: 91.8, annualPct: 90.2, rnPct: 93.8, pnPct: 90.6, naPct: 87.9 },
  ER: { ward: 'ER', decemberPct: 91.5, annualPct: 89.8, rnPct: 93.6, pnPct: 90.4, naPct: 87.8 },
  'IPD 6B': { ward: 'IPD 6B', decemberPct: 91.0, annualPct: 89.5, rnPct: 93.4, pnPct: 90.2, naPct: 87.6 },
  'OPD 4': { ward: 'OPD 4', decemberPct: 90.8, annualPct: 89.1, rnPct: 93.0, pnPct: 89.8, naPct: 87.1 },
};

export const INITIAL_STATE: IcwnState = {
  role: 'PUBLIC',
  activeUserWard: 'ICU',
  activeUserName: 'ผู้เยี่ยมชมทั่วไป',
  lastUpdatedText: '11 ธ.ค. 2569 · 15:56 น.',
  fiveMomentsPct: [94, 96, 98, 91, 84],
  wardHandHygiene: INITIAL_WARD_HH,
  kpiEntries: buildInitialKpiEntries(),
  cases: [
    {
      id: 1,
      ward: 'ER',
      indicator: 'CAUTI',
      pathogen: 'Escherichia coli (ESBL)',
      foundDate: '10 ธ.ค. 2569',
      treatDate: '10 ธ.ค. 2569',
      note: 'เปลี่ยนสายสวนและเฝ้าระวังเชื้อดื้อยา',
      status: 'pending',
      monthKey: '2569-12',
    },
    {
      id: 2,
      ward: 'OR/ANS',
      indicator: 'SSI',
      pathogen: 'Staphylococcus aureus (MRSA)',
      foundDate: '11 ธ.ค. 2569',
      treatDate: '11 ธ.ค. 2569',
      note: 'แยกกัก Contact Precaution และส่งเพาะเชื้อซ้ำ',
      status: 'pending',
      monthKey: '2569-12',
    },
    {
      id: 3,
      ward: 'ICU',
      indicator: 'VAP',
      pathogen: 'Acinetobacter baumannii (XDR)',
      foundDate: '04 ธ.ค. 2569',
      treatDate: '04 ธ.ค. 2569',
      note: 'VAP Bundle ครบถ้วน · แยกกักห้องแยก',
      status: 'confirmed',
      monthKey: '2569-12',
    },
    {
      id: 4,
      ward: 'IPD 6B',
      indicator: 'Phlebitis',
      pathogen: 'Staphylococcus epidermidis',
      foundDate: '07 ธ.ค. 2569',
      treatDate: '07 ธ.ค. 2569',
      note: 'ถอดสายน้ำเกลือและย้ายตำแหน่งเปิดเส้นใหม่',
      status: 'confirmed',
      monthKey: '2569-12',
    },
    {
      id: 5,
      ward: 'ICU',
      indicator: 'เชื้อดื้อยา (MDRO)',
      pathogen: 'CRE (Klebsiella pneumoniae)',
      foundDate: '09 ธ.ค. 2569',
      treatDate: '09 ธ.ค. 2569',
      note: 'Strict Contact Precaution · ติดป้ายหน้าห้อง',
      status: 'confirmed',
      monthKey: '2569-12',
    },
    // November 2569 confirmed history
    {
      id: 6,
      ward: 'ICU',
      indicator: 'CAUTI',
      pathogen: 'Pseudomonas aeruginosa',
      foundDate: '14 พ.ย. 2569',
      treatDate: '14 พ.ย. 2569',
      status: 'confirmed',
      monthKey: '2569-11',
    },
    {
      id: 7,
      ward: 'OR/ANS',
      indicator: 'SSI',
      pathogen: 'Staphylococcus aureus',
      foundDate: '22 พ.ย. 2569',
      treatDate: '22 พ.ย. 2569',
      status: 'confirmed',
      monthKey: '2569-11',
    },
    // October 2569 confirmed history
    {
      id: 8,
      ward: 'IPD 6B',
      indicator: 'Phlebitis',
      pathogen: 'Coagulase-negative Staphylococci',
      foundDate: '19 ต.ค. 2569',
      treatDate: '19 ต.ค. 2569',
      status: 'confirmed',
      monthKey: '2569-10',
    },
  ],
  audits: [
    {
      id: 101,
      ward: 'ICU',
      staffRole: 'พยาบาลวิชาชีพ',
      staffName: 'พว. กมลชนก ใจดี',
      momentsPassed: 5,
      stepsPassed: 7,
      scorePct: 100,
      createdAt: '11 ธ.ค. 2569 · 14:20 น.',
    },
    {
      id: 102,
      ward: 'ER',
      staffRole: 'ผู้ช่วยพยาบาล',
      staffName: 'ผช. พิมพ์ชนก สุขใจ',
      momentsPassed: 5,
      stepsPassed: 6,
      scorePct: 91.7,
      createdAt: '11 ธ.ค. 2569 · 11:05 น.',
    },
  ],
  videos: [
    {
      id: 'vid-1',
      title: 'สาธิตการล้างมือ 7 ขั้นตอน',
      ward: 'ICN กลาง',
      description: 'อัปโหลดโดย ICN · สำหรับบุคลากรและผู้มาเยี่ยม',
      duration: '02:45',
      img: CHIBI_ASSETS.videoGuide,
      uploadedAt: '01 ธ.ค. 2569',
    },
    {
      id: 'vid-2',
      title: '5 Moments ในหอผู้ป่วย ICU',
      ward: 'ICU',
      description: 'อัปโหลดโดย ICWN ICU · อัปเดต ธ.ค. 2569',
      duration: '03:18',
      img: CHIBI_ASSETS.handWashing,
      uploadedAt: '05 ธ.ค. 2569',
    },
    {
      id: 'vid-3',
      title: 'แนวทางป้องกันเชื้อดื้อยา (MDRO)',
      ward: 'ICN กลาง',
      description: 'อัปโหลดโดย ICN · มาตรฐาน Contact Precaution',
      duration: '04:10',
      img: CHIBI_ASSETS.welcome,
      uploadedAt: '09 ธ.ค. 2569',
    },
  ],
  staffRoles: [
    { id: 1, name: 'พว. ศิริพร รักษ์สะอาด', ward: 'ICN กลาง', role: 'ICN' },
    { id: 2, name: 'พว. กมลชนก ใจดี', ward: 'ICU', role: 'ICWN' },
    { id: 3, name: 'พว. ปิยะดา สุขสันต์', ward: 'IPD 6B', role: 'ICWN' },
    { id: 4, name: 'พว. ณัฐธิดา แสงทอง', ward: 'ER', role: 'ICWN' },
    { id: 5, name: 'ผู้เยี่ยมชมทั่วไป', ward: 'Public Portal', role: 'PUBLIC' },
  ],
};

const STORAGE_KEY = 'icwn_ratchathani_state_v1';

export function loadIcwnState(): IcwnState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<IcwnState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      cases: Array.isArray(parsed.cases) ? parsed.cases : INITIAL_STATE.cases,
      videos: Array.isArray(parsed.videos)
        ? parsed.videos.map((v) => ({
            ...v,
            // Blob URLs expire across reloads; clear stale blob URLs safely
            videoUrl: v.videoUrl?.startsWith('blob:') ? undefined : v.videoUrl,
          }))
        : INITIAL_STATE.videos,
      staffRoles: Array.isArray(parsed.staffRoles) ? parsed.staffRoles : INITIAL_STATE.staffRoles,
      audits: Array.isArray(parsed.audits) ? parsed.audits : INITIAL_STATE.audits,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveIcwnState(state: IcwnState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function formatThaiDate(dateStr: string): string {
  if (!dateStr) return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const [yStr, mStr, dStr] = dateStr.split('-');
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const y = Number(yStr) + 543;
  const mIdx = Math.max(0, Math.min(11, Number(mStr) - 1));
  return `${dStr} ${months[mIdx]} ${y}`;
}

export function getNowThaiTimestamp(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const month = months[now.getMonth()];
  const year = 2569; // Keep consistent Buddhist Era context or current BE
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year} · ${hh}:${mm} น.`;
}
