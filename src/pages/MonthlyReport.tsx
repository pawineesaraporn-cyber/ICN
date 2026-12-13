import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { CHIBI_ASSETS, IPC_INDICATORS, MONTH_LABELS, WARDS } from '../data/icwnStore';
import { AppPage, IcwnState, MonthKey } from '../types/icwn';

interface MonthlyReportProps {
  state: IcwnState;
  onNavigate: (page: AppPage) => void;
}

export const MonthlyReport: React.FC<MonthlyReportProps> = ({ state, onNavigate }) => {
  const [selectedMonth, setSelectedMonth] = useState<MonthKey>('2569-12');

  const reportData = useMemo(() => {
    const confirmedCases = state.cases.filter(
      (c) => c.monthKey === selectedMonth && c.status === 'confirmed'
    );

    const wardRows = WARDS.map((ward) => {
      const counts = IPC_INDICATORS.map(
        (ind) => confirmedCases.filter((c) => c.ward === ward && c.indicator === ind.key).length
      );
      const total = counts.reduce((a, b) => a + b, 0);

      // Month offset for historical demo months so Nov & Oct show realistic progression matching Stitch design
      const baseHh = state.wardHandHygiene[ward]?.decemberPct ?? 91.0;
      const hh =
        selectedMonth === '2569-12'
          ? baseHh
          : selectedMonth === '2569-11'
          ? Number((baseHh - 0.8).toFixed(1))
          : Number((baseHh - 1.5).toFixed(1));

      return {
        name: ward,
        counts,
        total,
        hh,
      };
    });

    const totalCases = wardRows.reduce((acc, w) => acc + w.total, 0);
    const zeroWards = wardRows.filter((w) => w.total === 0).length;
    const hhAvg = (wardRows.reduce((acc, w) => acc + w.hh, 0) / wardRows.length).toFixed(1);

    // Find top indicator(s)
    const indTotals = IPC_INDICATORS.map((ind, idx) => ({
      short: ind.key === 'เชื้อดื้อยา (MDRO)' ? 'MDRO' : ind.key,
      total: wardRows.reduce((sum, w) => sum + w.counts[idx], 0),
    }));
    const maxInd = Math.max(...indTotals.map((i) => i.total));
    const topIndicator =
      maxInd === 0
        ? 'ไม่พบติดเชื้อ'
        : indTotals
            .filter((i) => i.total === maxInd)
            .map((i) => i.short)
            .slice(0, 2)
            .join(' · ');

    return {
      periodLabel: `ประจำเดือน${MONTH_LABELS[selectedMonth]}`,
      totalCases: `${totalCases} ราย`,
      zeroWards: `${zeroWards} / ${WARDS.length}`,
      topIndicator,
      hhAvg: `${hhAvg}%`,
      wardRows,
    };
  }, [state.cases, state.wardHandHygiene, selectedMonth]);

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Breadcrumb & Month Filter Header */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>กลับหน้าแดชบอร์ด Real-time</span>
        </button>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <label htmlFor="report-month" className="font-label text-label-md text-light-on-surface-variant">
            เลือกเดือนรายงาน:
          </label>
          <select
            id="report-month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value as MonthKey)}
            className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg px-gutter-md py-gutter-xs focus:border-light-primary focus:ring-light-primary"
          >
            <option value="2569-12">ธันวาคม 2569</option>
            <option value="2569-11">พฤศจิกายน 2569</option>
            <option value="2569-10">ตุลาคม 2569</option>
          </select>
        </div>
      </div>

      {/* Report Hero Summary with 2D Chibi Mascot */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-9 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                summarize
              </span>
              <span>สรุปสถิติรายเดือนแยก 10 หน่วยงาน</span>
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">{reportData.periodLabel}</span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            รายงานสถิติการติดเชื้อรายเดือนแยกตามแผนก
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
            <div className="bg-light-tertiary-container/50 rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-tertiary-container">ยอดติดเชื้อรวม (IPC)</p>
              <p className="font-headline text-headline-lg text-light-tertiary tabular-nums">
                {reportData.totalCases}
              </p>
            </div>
            <div className="bg-success-container/50 rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-on-success-container">แผนกปลอดการติดเชื้อ</p>
              <p className="font-headline text-headline-lg text-success tabular-nums">{reportData.zeroWards}</p>
            </div>
            <div className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-surface-variant">ตัวชี้วัดที่พบสูงสุด</p>
              <p className="font-headline text-headline-md text-light-primary">{reportData.topIndicator}</p>
            </div>
            <div className="bg-light-secondary-container/40 rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-secondary-container">ล้างมือเฉลี่ยทั้ง รพ.</p>
              <p className="font-headline text-headline-lg text-light-secondary tabular-nums">{reportData.hhAvg}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col items-center justify-center bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant gap-gutter-xs">
          <ResilientImage
            src={CHIBI_ASSETS.icnChecklist}
            alt="ตัวการ์ตูนพยาบาล Chibi ตรวจสอบสถิติการติดเชื้อรายแผนก"
            className="w-36 h-36 object-cover rounded-md border border-light-outline-variant"
            fallbackTitle="ข้อมูลผ่านการยืนยัน IPC แล้ว"
          />
          <p className="font-label text-label-md text-light-primary text-center">ข้อมูลผ่านการยืนยัน IPC แล้ว</p>
        </div>
      </section>

      {/* 10-Department x 7-Indicator Matrix Table */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              ตารางเปรียบเทียบตัวชี้วัด 7 ด้าน แยกตาม 10 แผนก
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              เรียงลำดับตัวชี้วัดตามความสำคัญ: VAP, CLABSI, Phlebitis, SSI, แผลกดทับ 2+, CAUTI, เชื้อดื้อยา
            </p>
          </div>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              verified
            </span>
            <span>ยืนยันตามหลัก IPC</span>
          </span>
        </div>

        <div className="w-full overflow-x-auto border border-light-outline-variant rounded-md">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  แผนก (10 แผนก)
                </th>
                <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  1. VAP
                </th>
                <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  2. CLABSI
                </th>
                <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  3. Phlebitis
                </th>
                <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  4. SSI
                </th>
                <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  5. แผลกดทับ 2+
                </th>
                <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  6. CAUTI
                </th>
                <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  7. เชื้อดื้อยา
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  รวม (ราย)
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  สถานะแผนก
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {reportData.wardRows.map((w) => (
                <tr key={w.name} className="hover:bg-light-surface-container-low transition-colors duration-150">
                  <td className="px-gutter-md py-gutter-sm font-title text-title-md text-light-on-surface whitespace-nowrap">
                    {w.name}
                  </td>
                  {w.counts.map((n, idx) => (
                    <td key={idx} className="px-gutter-sm py-gutter-sm text-center tabular-nums">
                      {n > 0 ? (
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
                          {n}
                        </span>
                      ) : (
                        <span className="font-body text-body-md text-light-on-surface-variant">0</span>
                      )}
                    </td>
                  ))}
                  <td className="px-gutter-md py-gutter-sm text-center font-title text-title-md text-light-on-surface tabular-nums">
                    {w.total}
                  </td>
                  <td className="px-gutter-md py-gutter-sm">
                    {w.total === 0 ? (
                      <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md whitespace-nowrap">
                        ปลอดเชื้อ
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-warning-container text-on-warning-container font-label text-label-md whitespace-nowrap">
                        เฝ้าระวัง
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Visual Department Comparison (Hand Hygiene vs Target) */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              อัตราการล้างมือรายแผนก (%) เทียบกับเป้าหมาย IPC
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              แสดงผลทั้ง 10 หน่วยงานเพื่อติดตามความสม่ำเสมอในการป้องกันการแพร่กระจายเชื้อ
            </p>
          </div>
          <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
            เกณฑ์มาตรฐาน ≥ 85%
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {reportData.wardRows.map((w) => {
            const barColor = w.hh >= 93 ? 'bg-light-secondary' : 'bg-light-primary';
            return (
              <div
                key={w.name}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">{w.name}</span>
                  <span className="font-label text-label-lg text-light-primary tabular-nums">
                    {w.hh.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full h-3 bg-light-surface-container-highest rounded-full overflow-hidden">
                  <div className={`h-full ${barColor} rounded-full`} style={{ width: `${w.hh}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
