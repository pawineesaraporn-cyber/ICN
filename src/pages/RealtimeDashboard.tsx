import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { CHIBI_ASSETS, IPC_INDICATORS, WARDS } from '../data/icwnStore';
import { AppPage, IcwnState, TrainingVideo, WardName } from '../types/icwn';

interface RealtimeDashboardProps {
  state: IcwnState;
  onNavigate: (page: AppPage) => void;
  onPlayVideo: (video: TrainingVideo) => void;
}

export const RealtimeDashboard: React.FC<RealtimeDashboardProps> = ({
  state,
  onNavigate,
  onPlayVideo,
}) => {
  const [selectedWard, setSelectedWard] = useState<'ALL' | WardName>('ALL');

  const confirmedDecCases = useMemo(
    () =>
      state.cases.filter(
        (c) =>
          c.monthKey === '2569-12' &&
          c.status === 'confirmed' &&
          (selectedWard === 'ALL' || c.ward === selectedWard)
      ),
    [state.cases, selectedWard]
  );

  const hhStats = useMemo(() => {
    const wardList = Object.values(state.wardHandHygiene);
    if (selectedWard === 'ALL') {
      const avgDec = wardList.reduce((sum, w) => sum + w.decemberPct, 0) / wardList.length;
      const avgYear = wardList.reduce((sum, w) => sum + w.annualPct, 0) / wardList.length;
      const avgRn = wardList.reduce((sum, w) => sum + w.rnPct, 0) / wardList.length;
      const avgPn = wardList.reduce((sum, w) => sum + w.pnPct, 0) / wardList.length;
      const avgNa = wardList.reduce((sum, w) => sum + w.naPct, 0) / wardList.length;
      return {
        december: avgDec.toFixed(1) + '%',
        annual: avgYear.toFixed(1) + '%',
        rn: Number(avgRn.toFixed(1)),
        pn: Number(avgPn.toFixed(1)),
        na: Number(avgNa.toFixed(1)),
        rnAnnual: '93.1%',
        pnAnnual: '89.5%',
        naAnnual: '87.2%',
      };
    }
    const w = state.wardHandHygiene[selectedWard];
    return {
      december: w.decemberPct.toFixed(1) + '%',
      annual: w.annualPct.toFixed(1) + '%',
      rn: w.rnPct,
      pn: w.pnPct,
      na: w.naPct,
      rnAnnual: (w.rnPct - 1.4).toFixed(1) + '%',
      pnAnnual: (w.pnPct - 1.5).toFixed(1) + '%',
      naAnnual: (w.naPct - 1.6).toFixed(1) + '%',
    };
  }, [state.wardHandHygiene, selectedWard]);

  const indicatorRows = useMemo(() => {
    return IPC_INDICATORS.map((ind) => {
      const count = confirmedDecCases.filter((c) => c.indicator === ind.key).length;
      const isAlert = count > 0;
      return {
        ...ind,
        count,
        status: isAlert ? 'เฝ้าระวัง' : 'ปลอดภัย',
        isAlert,
      };
    });
  }, [confirmedDecCases]);

  const fiveMomentsLabels = [
    '1. ก่อนสัมผัสผู้ป่วย',
    '2. ก่อนทำหัตถการ',
    '3. หลังสัมผัสสารคัดหลั่ง',
    '4. หลังสัมผัสผู้ป่วย',
    '5. หลังสัมผัสสิ่งแวดล้อม',
  ];

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Hero Welcome Banner with 2D Chibi Mascot */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md">
              <span className="material-symbols-outlined material-symbols-filled text-body-md" aria-hidden="true">
                sensors
              </span>
              <span>รายงานสถานการณ์ Real-time</span>
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              อัปเดตล่าสุด: {state.lastUpdatedText}
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            สรุปสถานการณ์ป้องกันการติดเชื้อ โรงพยาบาลราชธานีหนองแค
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            ติดตามตัวชี้วัดคุณภาพ IPC รายเดือน 7 ด้าน และอัตราการล้างมือ 5 Moment / 7 ขั้นตอน ครบทั้ง 10 หน่วยงานแบบโปร่งใสและเข้าใจง่าย
          </p>

          {/* Top 4 Glanceable KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-xs">
            <div className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-surface-variant">แผนกที่เฝ้าระวัง</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums">
                {selectedWard === 'ALL' ? '10 แผนก' : selectedWard}
              </p>
            </div>
            <div className="bg-success-container/50 rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-on-success-container">ล้างมือรวม (เดือนนี้)</p>
              <p className="font-headline text-headline-lg text-success tabular-nums">{hhStats.december}</p>
            </div>
            <div className="bg-light-tertiary-container/50 rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-tertiary-container">ติดเชื้อยืนยัน IPC</p>
              <p className="font-headline text-headline-lg text-light-tertiary tabular-nums">
                {confirmedDecCases.length} ราย
              </p>
            </div>
            <div className="bg-light-secondary-container/50 rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-secondary-container">สรุปล้างมือรายปี 69</p>
              <p className="font-headline text-headline-lg text-light-secondary tabular-nums">{hhStats.annual}</p>
            </div>
          </div>
        </div>

        {/* 2D Chibi Nurse Mascot Card */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant gap-gutter-sm">
          <ResilientImage
            src={CHIBI_ASSETS.welcome}
            alt="ตัวการ์ตูนพยาบาล Chibi รณรงค์ป้องกันการแพร่กระจายเชื้อ"
            className="w-48 h-48 lg:w-56 lg:h-56 object-cover rounded-md border border-light-outline-variant"
            fallbackTitle="น้องไอซี (ICWN Mascot)"
          />
          <div className="text-center">
            <p className="font-title text-title-md text-light-primary">น้องไอซี (ICWN Mascot)</p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              “มือสะอาด ปลอดภัย ห่างไกลเชื้อดื้อยาค่ะ!”
            </p>
          </div>
        </div>
      </section>

      {/* Department Filter Bar (10 Wards) */}
      <section
        aria-label="เลือกดูตามหน่วยงาน"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
              apartment
            </span>
            <h2 className="font-title text-title-lg text-light-on-surface">
              เลือกดูข้อมูลรายหน่วยงาน (10 แผนก)
            </h2>
          </div>
          <div className="flex items-center gap-gutter-md flex-wrap">
            <span className="font-label text-label-md text-light-on-surface-variant">ประจำเดือนธันวาคม 2569</span>
            <button
              type="button"
              onClick={() => onNavigate('monthly-report')}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-light-secondary hover:text-light-on-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                bar_chart
              </span>
              <span>ดูตารางเปรียบเทียบ 10 แผนก</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            aria-pressed={selectedWard === 'ALL'}
            onClick={() => setSelectedWard('ALL')}
            className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors duration-150 ${
              selectedWard === 'ALL'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            ทุกแผนก (10)
          </button>
          {WARDS.map((ward) => {
            const active = selectedWard === ward;
            return (
              <button
                key={ward}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedWard(ward)}
                className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors duration-150 ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {ward}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Grid: 7 Priority Indicators + Confirmed Cases */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left 7 Cols: 7 Monthly IPC Indicators (Ordered by Priority) */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                ตัวชี้วัดการติดเชื้อรายเดือน (เรียงตามความสำคัญ)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                นับยอดเฉพาะเคสที่ผ่านการยืนยันจากพยาบาล ICN ตามหลัก IPC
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
                    ลำดับ / ตัวชี้วัด
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    จำนวน (ราย)
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    เกณฑ์มาตรฐาน
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    สถานะ
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {indicatorRows.map((row) => (
                  <tr key={row.key} className="hover:bg-light-surface-container-low transition-colors duration-150">
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                      <span className="font-semibold">
                        {row.rank}. {row.fullName}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums">
                      {row.count} ราย
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {row.targetLabel}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span
                        className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-md ${
                          row.count === 0
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right 5 Cols: Confirmed Infection Case Details */}
        <section className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">เคสติดเชื้อที่ยืนยันแล้ว</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ระบุชนิดเชื้อ วันที่พบ และวันที่เริ่มให้การรักษา
              </p>
            </div>
            <span className="material-symbols-outlined text-light-tertiary text-headline-md" aria-hidden="true">
              biotech
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {confirmedDecCases.length === 0 ? (
              <div className="p-gutter-lg rounded-md bg-success-container/40 border border-light-outline-variant text-center flex flex-col items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-headline-lg text-success" aria-hidden="true">
                  check_circle
                </span>
                <p className="font-title text-title-md text-on-success-container">
                  ไม่พบการติดเชื้อในแผนก {selectedWard}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  ผ่านเกณฑ์มาตรฐาน IPC ประจำเดือนธันวาคม 2569
                </p>
              </div>
            ) : (
              confirmedDecCases.map((c) => (
                <div
                  key={c.id}
                  className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                    <span className="font-title text-title-md text-light-on-surface">
                      {c.ward} · {c.indicator}
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md">
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        verified
                      </span>
                      ยืนยันโดย ICN
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-primary font-semibold">ชนิดเชื้อ: {c.pathogen}</p>
                  <div className="flex flex-wrap gap-gutter-md font-label text-label-md text-light-on-surface-variant tabular-nums">
                    <span>วันที่พบ: {c.foundDate}</span>
                    <span>วันที่ให้การรักษา: {c.treatDate}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Hand Hygiene Section (5 Moments & 7 Steps + Staff Breakdown + Yearly Summary) */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-4 flex flex-col items-center justify-center bg-light-secondary-container/30 rounded-md p-gutter-md border border-light-outline-variant gap-gutter-sm">
          <ResilientImage
            src={CHIBI_ASSETS.handWashing}
            alt="ตัวการ์ตูนพยาบาล Chibi ล้างมือ 7 ขั้นตอนด้วยสบู่"
            className="w-44 h-44 object-cover rounded-md border border-light-outline-variant"
            fallbackTitle="ประเมินการล้างมือ 5 Moment & 7 ขั้นตอน"
            fallbackIcon="clean_hands"
          />
          <div className="text-center">
            <h3 className="font-title text-title-lg text-light-secondary">ประเมินการล้างมือ 5 Moment &amp; 7 ขั้นตอน</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              คิดเป็นเปอร์เซ็นต์แยกตามตำแหน่งและสรุปผลรายปี
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              อัตราการล้างมือแยกตามกลุ่มบุคลากร (เดือนธันวาคม vs รายปี)
            </h2>
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                เป้าหมาย IPC ≥ 85%
              </span>
              <button
                type="button"
                onClick={() => onNavigate('hand-hygiene')}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  fact_check
                </span>
                <span>ประเมินการล้างมือ</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {/* RN */}
            <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">พยาบาลวิชาชีพ</span>
                <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                  medical_services
                </span>
              </div>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums">{hhStats.rn}%</p>
              <div className="w-full h-2.5 bg-light-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-light-primary rounded-full" style={{ width: `${hhStats.rn}%` }} />
              </div>
              <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                เฉลี่ยรายปี 2569: {hhStats.rnAnnual}
              </p>
            </article>

            {/* PN */}
            <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">ผู้ช่วยพยาบาล</span>
                <span className="material-symbols-outlined text-light-secondary text-title-lg" aria-hidden="true">
                  vaccines
                </span>
              </div>
              <p className="font-headline text-headline-lg text-light-secondary tabular-nums">{hhStats.pn}%</p>
              <div className="w-full h-2.5 bg-light-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-light-secondary rounded-full" style={{ width: `${hhStats.pn}%` }} />
              </div>
              <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                เฉลี่ยรายปี 2569: {hhStats.pnAnnual}
              </p>
            </article>

            {/* NA */}
            <article className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface">พนักงานช่วยเหลือผู้ป่วย</span>
                <span className="material-symbols-outlined text-light-tertiary text-title-lg" aria-hidden="true">
                  support_agent
                </span>
              </div>
              <p className="font-headline text-headline-lg text-light-tertiary tabular-nums">{hhStats.na}%</p>
              <div className="w-full h-2.5 bg-light-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-light-tertiary rounded-full" style={{ width: `${hhStats.na}%` }} />
              </div>
              <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                เฉลี่ยรายปี 2569: {hhStats.naAnnual}
              </p>
            </article>
          </div>

          {/* 5 Moments Mini Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-gutter-sm pt-gutter-xs">
            {fiveMomentsLabels.map((label, idx) => {
              const pct = state.fiveMomentsPct[idx];
              const isWarning = pct < 85;
              return (
                <div
                  key={label}
                  className={`rounded-sm p-gutter-sm text-center ${
                    idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                  } ${isWarning ? 'bg-warning-container' : 'bg-light-surface-container'}`}
                >
                  <p
                    className={`font-label text-label-md ${
                      isWarning ? 'text-on-warning-container' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {label}
                  </p>
                  <p
                    className={`font-title text-title-md tabular-nums ${
                      isWarning ? 'text-on-warning-container' : 'text-success'
                    }`}
                  >
                    {pct}%
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Library Section */}
      <section
        id="video-library"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              คลังวิดีโอสาธิตการล้างมือและป้องกันการติดเชื้อ
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              วิดีโอที่อัปโหลดโดยทีม ICWN / ICN สามารถเปิดรับชมย้อนหลังได้ตลอดเวลา
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm flex-wrap">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                video_library
              </span>
              <span className="tabular-nums">{state.videos.length} วิดีโอพร้อมรับชม</span>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('hand-hygiene')}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                video_call
              </span>
              <span>อัปโหลดวิดีโอ</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {state.videos.map((video) => (
            <article
              key={video.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative">
                  <ResilientImage
                    src={video.img}
                    alt={video.title}
                    className="w-full h-44 object-cover"
                    fallbackTitle={video.title}
                    fallbackIcon="play_circle"
                  />
                  <span className="absolute bottom-2 right-2 px-gutter-sm py-gutter-xs rounded-sm bg-light-inverse-surface text-light-inverse-on-surface font-mono text-mono-md tabular-nums">
                    {video.duration}
                  </span>
                </div>
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface">{video.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{video.description}</p>
                </div>
              </div>
              <footer className="p-gutter-md pt-0 flex justify-end">
                <button
                  type="button"
                  onClick={() => onPlayVideo(video)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    play_arrow
                  </span>
                  <span>รับชมวิดีโอ</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
