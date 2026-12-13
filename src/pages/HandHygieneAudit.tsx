import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { CHIBI_ASSETS, WARDS } from '../data/icwnStore';
import { IcwnState, TrainingVideo, WardName } from '../types/icwn';

interface HandHygieneAuditProps {
  state: IcwnState;
  onSubmitAudit: (payload: {
    ward: WardName;
    staffRole: 'พยาบาลวิชาชีพ' | 'ผู้ช่วยพยาบาล' | 'พนักงานช่วยเหลือผู้ป่วย';
    staffName: string;
    momentsPassed: number;
    stepsPassed: number;
  }) => void;
  onUploadVideo: (payload: {
    title: string;
    ward: string;
    videoUrl?: string;
    duration?: string;
  }) => void;
  onPlayVideo: (video: TrainingVideo) => void;
}

const FIVE_MOMENTS = [
  '1. ก่อนสัมผัสผู้ป่วย',
  '2. ก่อนทำหัตถการสะอาด/ปลอดเชื้อ',
  '3. หลังสัมผัสสารคัดหลั่งผู้ป่วย',
  '4. หลังสัมผัสผู้ป่วย',
  '5. หลังสัมผัสสิ่งแวดล้อมรอบตัวผู้ป่วย',
];

const SEVEN_STEPS = [
  '1. ฝ่ามือถูกัน',
  '2. ฝ่ามือถูหลังมือและซอกนิ้ว',
  '3. ฝ่ามือถูฝ่ามือและซอกนิ้ว',
  '4. หลังนิ้วมือถูฝ่ามือ',
  '5. ถูนิ้วหัวแม่มือโดยรอบ',
  '6. ปลายนิ้วมือถูขวางฝ่ามือ',
  '7. ถูรอบข้อมือ',
];

export const HandHygieneAudit: React.FC<HandHygieneAuditProps> = ({
  state,
  onSubmitAudit,
  onUploadVideo,
  onPlayVideo,
}) => {
  const [auditWard, setAuditWard] = useState<WardName>('ICU');
  const [staffRole, setStaffRole] = useState<
    'พยาบาลวิชาชีพ' | 'ผู้ช่วยพยาบาล' | 'พนักงานช่วยเหลือผู้ป่วย'
  >('พยาบาลวิชาชีพ');
  const [staffName, setStaffName] = useState('พว. กมลชนก ใจดี');
  const [momentsChecked, setMomentsChecked] = useState<boolean[]>([true, true, true, true, true]);
  const [stepsChecked, setStepsChecked] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
    true,
    true,
  ]);
  const [auditToast, setAuditToast] = useState<string | null>(null);

  // Video upload state
  const [videoTitle, setVideoTitle] = useState('');
  const [videoWard, setVideoWard] = useState('ICN กลาง');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [videoToast, setVideoToast] = useState<string | null>(null);

  const summaryStats = useMemo(() => {
    const list = Object.values(state.wardHandHygiene);
    const rn = (list.reduce((s, w) => s + w.rnPct, 0) / list.length).toFixed(1);
    const pn = (list.reduce((s, w) => s + w.pnPct, 0) / list.length).toFixed(1);
    const na = (list.reduce((s, w) => s + w.naPct, 0) / list.length).toFixed(1);
    const annual = (list.reduce((s, w) => s + w.annualPct, 0) / list.length).toFixed(1);
    return { rn, pn, na, annual };
  }, [state.wardHandHygiene]);

  const sortedWards = useMemo(() => {
    return Object.values(state.wardHandHygiene).sort((a, b) => b.decemberPct - a.decemberPct);
  }, [state.wardHandHygiene]);

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffName.trim()) return;
    const momentsPassed = momentsChecked.filter(Boolean).length;
    const stepsPassed = stepsChecked.filter(Boolean).length;
    onSubmitAudit({
      ward: auditWard,
      staffRole,
      staffName: staffName.trim(),
      momentsPassed,
      stepsPassed,
    });
    const msg = `บันทึกผลประเมิน ${staffName.trim()} (${staffRole} · ${auditWard}) แล้ว`;
    setAuditToast(msg);
    window.setTimeout(() => {
      setAuditToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleVideoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = videoTitle.trim();
    if (!title) return;
    const videoUrl = selectedFile ? URL.createObjectURL(selectedFile) : undefined;
    onUploadVideo({
      title,
      ward: videoWard,
      videoUrl,
      duration: '01:50',
    });
    setVideoTitle('');
    setSelectedFile(null);
    const msg = `อัปโหลดวิดีโอ "${title}" เข้าคลังเรียบร้อยแล้ว`;
    setVideoToast(msg);
    window.setTimeout(() => {
      setVideoToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Hero Banner with 2D Chibi Hand Washing Mascot */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                soap
              </span>
              <span>ประเมินรายเดือน · 5 Moment &amp; 7 ขั้นตอน</span>
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">รอบเดือนธันวาคม 2569</span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            ประเมินการล้างมือเจ้าหน้าที่และคลังวิดีโอสาธิต
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            บันทึกผลการสังเกตการล้างมือของเจ้าหน้าที่ในหน่วยงาน แยกตามตำแหน่ง (พยาบาลวิชาชีพ ผู้ช่วยพยาบาล พนักงานช่วยเหลือผู้ป่วย) พร้อมคำนวณเปอร์เซ็นต์รายแผนก สรุปรายปี และอัปโหลดวิดีโอเก็บไว้รับชมย้อนหลัง
          </p>

          {/* Department & Yearly Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-surface-variant">พยาบาลวิชาชีพ (RN)</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums">{summaryStats.rn}%</p>
            </div>
            <div className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-surface-variant">ผู้ช่วยพยาบาล (PN)</p>
              <p className="font-headline text-headline-lg text-light-secondary tabular-nums">{summaryStats.pn}%</p>
            </div>
            <div className="bg-light-surface-container-low rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-light-on-surface-variant">พนักงานช่วยเหลือผู้ป่วย</p>
              <p className="font-headline text-headline-lg text-light-tertiary tabular-nums">{summaryStats.na}%</p>
            </div>
            <div className="bg-success-container/50 rounded-md p-gutter-md border border-light-outline-variant">
              <p className="font-label text-label-md text-on-success-container">สรุปรายปี 2569</p>
              <p className="font-headline text-headline-lg text-success tabular-nums">{summaryStats.annual}%</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col items-center justify-center bg-light-secondary-container/30 rounded-md p-gutter-md border border-light-outline-variant gap-gutter-sm">
          <ResilientImage
            src={CHIBI_ASSETS.handWashing}
            alt="ตัวการ์ตูนพยาบาล Chibi ล้างมือ 7 ขั้นตอนอย่างถูกวิธี"
            className="w-44 h-44 lg:w-48 lg:h-48 object-cover rounded-md border border-light-outline-variant"
            fallbackTitle="ล้างมือครบ 7 ขั้นตอน ลดเชื้อดื้อยา"
            fallbackIcon="clean_hands"
          />
          <p className="font-title text-title-md text-light-secondary text-center">
            ล้างมือครบ 7 ขั้นตอน ลดเชื้อดื้อยา
          </p>
        </div>
      </section>

      {/* Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left 7 Cols: Hand Hygiene Audit Form */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                1. แบบประเมินการล้างมือเจ้าหน้าที่ (รายเดือน)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                เลือกหน่วยงาน ตำแหน่งเจ้าหน้าที่ และติ๊กหัวข้อที่ปฏิบัติถูกต้อง
              </p>
            </div>
            {auditToast && (
              <div
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  check_circle
                </span>
                <span>{auditToast}</span>
              </div>
            )}
          </div>

          <form onSubmit={handleAuditSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="audit-ward" className="font-label text-label-md text-light-on-surface">
                  หน่วยงาน (10 แผนก)
                </label>
                <select
                  id="audit-ward"
                  value={auditWard}
                  onChange={(e) => setAuditWard(e.target.value as WardName)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-sm py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                >
                  {WARDS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="audit-role" className="font-label text-label-md text-light-on-surface">
                  ตำแหน่งเจ้าหน้าที่
                </label>
                <select
                  id="audit-role"
                  value={staffRole}
                  onChange={(e) =>
                    setStaffRole(
                      e.target.value as 'พยาบาลวิชาชีพ' | 'ผู้ช่วยพยาบาล' | 'พนักงานช่วยเหลือผู้ป่วย'
                    )
                  }
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-sm py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                >
                  <option value="พยาบาลวิชาชีพ">พยาบาลวิชาชีพ</option>
                  <option value="ผู้ช่วยพยาบาล">ผู้ช่วยพยาบาล</option>
                  <option value="พนักงานช่วยเหลือผู้ป่วย">พนักงานช่วยเหลือผู้ป่วย</option>
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="audit-staff" className="font-label text-label-md text-light-on-surface">
                  ชื่อเจ้าหน้าที่ที่รับการประเมิน
                </label>
                <input
                  id="audit-staff"
                  type="text"
                  required
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-sm py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                />
              </div>
            </div>

            {/* 5 Moments Checklist */}
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-primary">5 Moments for Hand Hygiene</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {FIVE_MOMENTS.map((label, idx) => (
                  <label
                    key={label}
                    className={`flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface cursor-pointer ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={momentsChecked[idx]}
                      onChange={(e) =>
                        setMomentsChecked((prev) =>
                          prev.map((val, i) => (i === idx ? e.target.checked : val))
                        )
                      }
                      className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 7 Steps Checklist */}
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-secondary">การล้างมือ 7 ขั้นตอน</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {SEVEN_STEPS.map((label, idx) => (
                  <label
                    key={label}
                    className={`flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface cursor-pointer ${
                      idx === 6 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={stepsChecked[idx]}
                      onChange={(e) =>
                        setStepsChecked((prev) =>
                          prev.map((val, i) => (i === idx ? e.target.checked : val))
                        )
                      }
                      className="rounded-sm border-light-outline text-light-secondary focus:ring-light-secondary"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  task_alt
                </span>
                <span>บันทึกผลประเมินการล้างมือ</span>
              </button>
            </div>
          </form>
        </section>

        {/* Right 5 Cols: Ward Percentage & Annual Summary */}
        <section className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                สรุปเปอร์เซ็นต์รายแผนก &amp; รายปี
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                คิดเป็นเปอร์เซ็นต์แยกหน่วยงานและเฉลี่ยรายปี 2569
              </p>
            </div>
            <span className="material-symbols-outlined text-light-secondary text-headline-md" aria-hidden="true">
              leaderboard
            </span>
          </div>

          <div className="border border-light-outline-variant rounded-md overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    แผนก
                  </th>
                  <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                    ธ.ค. 69
                  </th>
                  <th scope="col" className="px-gutter-sm py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                    เฉลี่ยทั้งปี
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {sortedWards.map((w) => (
                  <tr key={w.ward}>
                    <td className="px-gutter-sm py-gutter-xs font-body text-body-md">{w.ward}</td>
                    <td className="px-gutter-sm py-gutter-xs text-right font-body text-body-md text-success tabular-nums">
                      {w.decemberPct.toFixed(1)}%
                    </td>
                    <td className="px-gutter-sm py-gutter-xs text-right font-body text-body-md tabular-nums">
                      {w.annualPct.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Video Upload & Playback Library */}
      <section
        id="video-upload-section"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          {/* Upload Form */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  2. อัปโหลดวิดีโอลงแอป (เก็บไว้ดูย้อนหลังได้)
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  อัปโหลดคลิปสาธิตการล้างมือ 5 Moment หรือ 7 ขั้นตอนของหน่วยงานเพื่อเก็บไว้ในคลังวิดีโอ
                </p>
              </div>
              {videoToast && (
                <div
                  role="status"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>{videoToast}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleVideoSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="video-title" className="font-label text-label-md text-light-on-surface">
                    ชื่อวิดีโอ *
                  </label>
                  <input
                    id="video-title"
                    type="text"
                    required
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    placeholder="เช่น สาธิต 7 ขั้นตอน แผนก ER"
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="video-ward" className="font-label text-label-md text-light-on-surface">
                    หน่วยงานที่อัปโหลด
                  </label>
                  <select
                    id="video-ward"
                    value={videoWard}
                    onChange={(e) => setVideoWard(e.target.value)}
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                  >
                    <option value="ICN กลาง">ICN กลาง</option>
                    {WARDS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label
                htmlFor="video-file"
                className="border-2 border-dashed border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-low hover:border-light-primary transition-colors duration-150 cursor-pointer flex flex-col items-center justify-center gap-gutter-xs text-center"
              >
                <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
                  cloud_upload
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  {selectedFile
                    ? `เลือกไฟล์แล้ว: ${selectedFile.name}`
                    : 'คลิกเพื่อเลือกไฟล์วิดีโอ (.mp4, .mov)'}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  วิดีโอที่อัปโหลดจะถูกบันทึกและเปิดรับชมได้ทันทีด้านล่าง
                </span>
                <input
                  id="video-file"
                  type="file"
                  accept="video/*"
                  className="sr-only"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                />
              </label>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-150"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    upload
                  </span>
                  <span>อัปโหลดและบันทึกวิดีโอ</span>
                </button>
              </div>
            </form>
          </div>

          {/* 2D Chibi Video Guide Mascot */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-light-tertiary-container/30 rounded-md p-gutter-md border border-light-outline-variant gap-gutter-sm">
            <ResilientImage
              src={CHIBI_ASSETS.videoGuide}
              alt="ตัวการ์ตูนพยาบาล Chibi แนะนำการอัปโหลดและรับชมวิดีโอ"
              className="w-full max-w-sm h-48 object-cover rounded-md border border-light-outline-variant"
              fallbackTitle="บันทึกคลิปฝึกอบรมเก็บไว้ดูย้อนหลังได้ตลอด"
              fallbackIcon="video_library"
            />
            <p className="font-title text-title-md text-light-tertiary text-center">
              บันทึกคลิปฝึกอบรมเก็บไว้ดูย้อนหลังได้ตลอด
            </p>
          </div>
        </div>

        {/* Saved Video Grid */}
        <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-md">
          <h3 className="font-title text-title-lg text-light-on-surface">คลังวิดีโอที่อัปโหลดแล้ว</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {state.videos.map((v) => (
              <article
                key={v.id}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative">
                    <ResilientImage
                      src={v.img}
                      alt={v.title}
                      className="w-full h-40 object-cover"
                      fallbackTitle={v.title}
                      fallbackIcon="play_circle"
                    />
                    <span className="absolute bottom-2 right-2 px-gutter-sm py-gutter-xs rounded-sm bg-light-inverse-surface text-light-inverse-on-surface font-mono text-mono-md tabular-nums">
                      {v.duration}
                    </span>
                  </div>
                  <div className="p-gutter-md flex flex-col gap-gutter-xs">
                    <h4 className="font-title text-title-md text-light-on-surface">{v.title}</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">อัปโหลดโดย: {v.ward}</p>
                  </div>
                </div>
                <footer className="p-gutter-md pt-0 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onPlayVideo(v)}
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
        </div>
      </section>
    </div>
  );
};
