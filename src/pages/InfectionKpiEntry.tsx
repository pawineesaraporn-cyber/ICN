import React, { useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  CHIBI_ASSETS,
  formatThaiDate,
  IPC_INDICATORS,
  WARD_LABELS,
  WARDS,
} from '../data/icwnStore';
import {
  CaseStatus,
  IcwnState,
  IndicatorKey,
  MonthKey,
  UserRole,
  WardKpiRow,
  WardName,
} from '../types/icwn';

interface InfectionKpiEntryProps {
  state: IcwnState;
  onSetRole: (role: UserRole) => void;
  onSaveKpi: (month: MonthKey, ward: WardName, rows: WardKpiRow[]) => void;
  onSubmitCase: (payload: {
    ward: WardName;
    indicator: IndicatorKey;
    pathogen: string;
    foundDate: string;
    treatDate: string;
    note?: string;
    monthKey: MonthKey;
  }) => void;
  onVerifyCase: (caseId: number, status: CaseStatus) => void;
}

export const InfectionKpiEntry: React.FC<InfectionKpiEntryProps> = ({
  state,
  onSetRole,
  onSaveKpi,
  onSubmitCase,
  onVerifyCase,
}) => {
  const effectiveRole: 'ICN' | 'ICWN' = state.role === 'ICWN' ? 'ICWN' : 'ICN';

  const [selectedWard, setSelectedWard] = useState<WardName>(state.activeUserWard || 'ICU');
  const [selectedMonth, setSelectedMonth] = useState<MonthKey>('2569-12');
  const [kpiRows, setKpiRows] = useState<WardKpiRow[]>(() => state.kpiEntries['2569-12'][selectedWard]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Infection report form
  const [caseWard, setCaseWard] = useState<WardName>(selectedWard);
  const [caseIndicator, setCaseIndicator] = useState<IndicatorKey>('VAP');
  const [casePathogen, setCasePathogen] = useState('');
  const [caseFoundDate, setCaseFoundDate] = useState('2026-12-11');
  const [caseTreatDate, setCaseTreatDate] = useState('2026-12-11');
  const [caseNote, setCaseNote] = useState('');

  useEffect(() => {
    setKpiRows(state.kpiEntries[selectedMonth][selectedWard]);
    setCaseWard(selectedWard);
  }, [selectedMonth, selectedWard, state.kpiEntries]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleKpiRowChange = (idx: number, field: 'count' | 'denominator', value: number) => {
    setKpiRows((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: Math.max(0, value) } : row))
    );
  };

  const handleSaveKpiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveKpi(selectedMonth, selectedWard, kpiRows);
    showToast(`บันทึก KPI รายเดือนแผนก ${selectedWard} เรียบร้อยแล้ว`);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pathogen = casePathogen.trim();
    if (!pathogen || !caseFoundDate || !caseTreatDate) return;

    onSubmitCase({
      ward: caseWard,
      indicator: caseIndicator,
      pathogen,
      foundDate: formatThaiDate(caseFoundDate),
      treatDate: formatThaiDate(caseTreatDate),
      note: caseNote.trim() || undefined,
      monthKey: selectedMonth,
    });

    setCasePathogen('');
    setCaseNote('');
    showToast(`ส่งรายงานเคส ${caseIndicator} (${caseWard}) รอ ICN ยืนยันแล้ว`);
  };

  const handleVerify = (id: number, status: CaseStatus) => {
    if (effectiveRole !== 'ICN') return;
    onVerifyCase(id, status);
    showToast(
      status === 'confirmed'
        ? 'ยืนยันติดเชื้อจริงตามหลัก IPC แล้ว'
        : 'บันทึกสถานะไม่เข้าเกณฑ์ IPC แล้ว'
    );
  };

  const visibleCases = state.cases.filter((c) => c.monthKey === selectedMonth);
  const pendingCount = visibleCases.filter((c) => c.status === 'pending').length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Banner with 2D Chibi ICN Mascot & Role Mode Switch */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                assignment_turned_in
              </span>
              <span>บันทึกตัวชี้วัด KPI &amp; ยืนยันการติดเชื้อ IPC</span>
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">รอบเดือน: ธันวาคม 2569</span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            บันทึกข้อมูลรายเดือนและยืนยันเคสติดเชื้อตามหลัก IPC
          </h1>

          {effectiveRole === 'ICN' ? (
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              โหมด <strong className="text-light-primary">ICN (พยาบาลควบคุมการติดเชื้อ)</strong>: สามารถลงข้อมูล KPI รายเดือน แจ้งพบการติดเชื้อ และกดยืนยันการติดเชื้อจริงตามหลัก IPC ได้ครบทุกขั้นตอน
            </p>
          ) : (
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              โหมด <strong className="text-light-secondary">ICWN (ตัวแทนหน่วยงาน)</strong>: สามารถลงข้อมูล KPI รายเดือนและแจ้งพบการติดเชื้อได้ แต่ปุ่มยืนยันการติดเชื้อตามหลัก IPC จะสงวนไว้สำหรับ ICN เท่านั้น
            </p>
          )}

          {/* Interactive Role Tabs */}
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => onSetRole('ICN')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-lg transition-colors duration-150 ${
                effectiveRole === 'ICN'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                verified_user
              </span>
              <span>3. มุมมอง ICN (ลงข้อมูล + ยืนยัน IPC)</span>
            </button>
            <button
              type="button"
              onClick={() => onSetRole('ICWN')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-lg transition-colors duration-150 ${
                effectiveRole === 'ICWN'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                edit_document
              </span>
              <span>2. มุมมอง ICWN (ลงข้อมูลหน่วยงาน)</span>
            </button>
          </div>
        </div>

        {/* 2D Chibi ICN Mascot */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant gap-gutter-sm">
          <ResilientImage
            src={CHIBI_ASSETS.icnChecklist}
            alt="ตัวการ์ตูนพยาบาล ICN สไตล์ Chibi กำลังตรวจสอบข้อมูลตัวชี้วัด IPC"
            className="w-44 h-44 lg:w-48 lg:h-48 object-cover rounded-md border border-light-outline-variant"
            fallbackTitle="ผู้ช่วยตรวจสอบ IPC"
          />
          <div className="text-center">
            <p className="font-title text-title-md text-light-primary">ผู้ช่วยตรวจสอบ IPC</p>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              “ระบุชนิดเชื้อ วันที่พบ และวันรักษาให้ครบถ้วนนะคะ”
            </p>
          </div>
        </div>
      </section>

      {/* Ward & Month Selector */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="select-ward" className="font-label text-label-md text-light-on-surface-variant">
              เลือกหน่วยงาน (10 แผนก)
            </label>
            <select
              id="select-ward"
              value={selectedWard}
              onChange={(e) => setSelectedWard(e.target.value as WardName)}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-xs focus:border-light-primary focus:ring-light-primary"
            >
              {WARDS.map((w) => (
                <option key={w} value={w}>
                  {WARD_LABELS[w]}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="select-month" className="font-label text-label-md text-light-on-surface-variant">
              ประจำเดือน
            </label>
            <select
              id="select-month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value as MonthKey)}
              className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-xs focus:border-light-primary focus:ring-light-primary"
            >
              <option value="2569-12">ธันวาคม 2569</option>
              <option value="2569-11">พฤศจิกายน 2569</option>
              <option value="2569-10">ตุลาคม 2569</option>
            </select>
          </div>
        </div>

        {toastMsg && (
          <div
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              check_circle
            </span>
            <span>{toastMsg}</span>
          </div>
        )}
      </section>

      {/* Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left 6 Cols: Monthly KPI Entry */}
        <section className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                1. ลงข้อมูล KPI รายเดือนของแผนก
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                เรียงลำดับตัวชี้วัดตามความสำคัญ (แผนก {selectedWard})
              </p>
            </div>
            <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
              analytics
            </span>
          </div>

          <form onSubmit={handleSaveKpiSubmit} className="flex flex-col gap-gutter-sm">
            <div className="border border-light-outline-variant rounded-md overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                      ตัวชี้วัด (เรียงตามความสำคัญ)
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant w-28">
                      จำนวน (ราย)
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant w-32">
                      วันนอน/วันใส่สาย
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {IPC_INDICATORS.map((ind, idx) => {
                    const row = kpiRows[idx] || { indicator: ind.key, count: 0, denominator: 0 };
                    return (
                      <tr key={ind.key}>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                          {ind.shortName}
                        </td>
                        <td className="px-gutter-md py-gutter-sm">
                          <input
                            type="number"
                            min={0}
                            value={row.count}
                            onChange={(e) => handleKpiRowChange(idx, 'count', Number(e.target.value))}
                            aria-label={`จำนวน ${ind.key}`}
                            className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs font-body text-body-md tabular-nums"
                          />
                        </td>
                        <td className="px-gutter-md py-gutter-sm">
                          <input
                            type="number"
                            min={0}
                            value={row.denominator}
                            onChange={(e) => handleKpiRowChange(idx, 'denominator', Number(e.target.value))}
                            aria-label={ind.denominatorLabel}
                            className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs font-body text-body-md tabular-nums"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-gutter-xs">
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  save
                </span>
                <span>บันทึก KPI ประจำเดือน</span>
              </button>
            </div>
          </form>
        </section>

        {/* Right 6 Cols: Mandatory Infection Reporting Form */}
        <section className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                2. แจ้งพบการติดเชื้อ (บังคับระบุข้อมูลครบ)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ต้องระบุชนิดของเชื้อ วันที่พบ และวันที่ให้การรักษาทุกครั้ง
              </p>
            </div>
            <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container font-label text-label-md shrink-0">
              * บังคับกรอก
            </span>
          </div>

          <form onSubmit={handleReportSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="case-ward" className="font-label text-label-md text-light-on-surface">
                  แผนกที่พบ *
                </label>
                <select
                  id="case-ward"
                  required
                  value={caseWard}
                  onChange={(e) => setCaseWard(e.target.value as WardName)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                >
                  {WARDS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="case-indicator" className="font-label text-label-md text-light-on-surface">
                  ประเภทตัวชี้วัด *
                </label>
                <select
                  id="case-indicator"
                  required
                  value={caseIndicator}
                  onChange={(e) => setCaseIndicator(e.target.value as IndicatorKey)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                >
                  {IPC_INDICATORS.map((ind) => (
                    <option key={ind.key} value={ind.key}>
                      {ind.rank}. {ind.key}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="case-pathogen" className="font-label text-label-md text-light-on-surface">
                ชนิดของเชื้อ (Pathogen) * <span className="text-light-error">(บังคับระบุ)</span>
              </label>
              <input
                id="case-pathogen"
                type="text"
                required
                value={casePathogen}
                onChange={(e) => setCasePathogen(e.target.value)}
                placeholder="เช่น Acinetobacter baumannii (XDR), MRSA, CRE"
                className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="case-found-date" className="font-label text-label-md text-light-on-surface">
                  วันที่พบการติดเชื้อ *
                </label>
                <input
                  id="case-found-date"
                  type="date"
                  required
                  value={caseFoundDate}
                  onChange={(e) => setCaseFoundDate(e.target.value)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="case-treat-date" className="font-label text-label-md text-light-on-surface">
                  วันที่เริ่มให้การรักษา *
                </label>
                <input
                  id="case-treat-date"
                  type="date"
                  required
                  value={caseTreatDate}
                  onChange={(e) => setCaseTreatDate(e.target.value)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="case-note" className="font-label text-label-md text-light-on-surface">
                หมายเหตุ / แนวทางแยกกักโรคเบื้องต้น
              </label>
              <input
                id="case-note"
                type="text"
                value={caseNote}
                onChange={(e) => setCaseNote(e.target.value)}
                placeholder="เช่น Contact Precaution ห้องแยกเตียง 4"
                className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
              />
            </div>

            <div className="flex justify-end pt-gutter-xs">
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:opacity-90 transition-opacity duration-150"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add_alert
                </span>
                <span>ส่งรายงานเพื่อรอ ICN ยืนยัน</span>
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Section 3: IPC Verification Queue */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              3. ระบบยืนยันว่าผู้ป่วยติดเชื้อจริง (ตามหลัก IPC)
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              เคสที่ผ่านการยืนยันจาก ICN แล้วเท่านั้นจึงจะถูกนับขึ้นแดชบอร์ด Real-time
            </p>
          </div>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              pending_actions
            </span>
            <span className="tabular-nums">รอยืนยัน {pendingCount} รายการ</span>
          </span>
        </div>

        <div className="w-full overflow-x-auto border border-light-outline-variant rounded-md">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  แผนก / ตัวชี้วัด
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  ชนิดของเชื้อ
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  วันที่พบ / วันรักษา
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  สถานะ IPC
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                  การยืนยัน (เฉพาะ ICN)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {visibleCases.map((c) => (
                <tr key={c.id} className="hover:bg-light-surface-container-low transition-colors duration-150">
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                    {c.ward} · {c.indicator}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-primary">
                    {c.pathogen}
                  </td>
                  <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant tabular-nums">
                    {c.foundDate} / {c.treatDate}
                  </td>
                  <td className="px-gutter-md py-gutter-sm">
                    {c.status === 'pending' && (
                      <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
                        รอ ICN ยืนยัน
                      </span>
                    )}
                    {c.status === 'confirmed' && (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          verified
                        </span>
                        ยืนยันติดเชื้อจริง (IPC)
                      </span>
                    )}
                    {c.status === 'rejected' && (
                      <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-md">
                        ไม่เข้าเกณฑ์ IPC
                      </span>
                    )}
                  </td>
                  <td className="px-gutter-md py-gutter-sm text-right">
                    {c.status === 'pending' ? (
                      effectiveRole === 'ICN' ? (
                        <div className="inline-flex items-center gap-gutter-xs justify-end">
                          <button
                            type="button"
                            onClick={() => handleVerify(c.id, 'confirmed')}
                            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success text-on-success font-label text-label-md hover:opacity-90 transition-opacity"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              check
                            </span>
                            <span>ยืนยัน IPC</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleVerify(c.id, 'rejected')}
                            className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-md hover:bg-light-surface-dim transition-colors"
                          >
                            <span>ไม่เข้าเกณฑ์</span>
                          </button>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            lock
                          </span>
                          เฉพาะสิทธิ์ ICN
                        </span>
                      )
                    ) : (
                      <span className="font-label text-label-md text-light-on-surface-variant">ดำเนินการแล้ว</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
