import React from 'react';
import { UserRole } from '../types/icwn';

interface RoleAccessModalProps {
  isOpen: boolean;
  currentRole: UserRole;
  onClose: () => void;
  onSelectRole: (role: UserRole) => void;
  onGoToAuth: () => void;
}

export const RoleAccessModal: React.FC<RoleAccessModalProps> = ({
  isOpen,
  currentRole,
  onClose,
  onSelectRole,
  onGoToAuth,
}) => {
  if (!isOpen) return null;

  const roles: {
    id: UserRole;
    title: string;
    desc: string;
    badge: string;
  }[] = [
    {
      id: 'PUBLIC',
      title: '1. บุคคลทั่วไป (Public)',
      desc: 'ดูหน้าแดชบอร์ด Real-time และรับชมวิดีโอความรู้การล้างมือ',
      badge: 'ไม่ต้องใช้รหัสผ่าน',
    },
    {
      id: 'ICWN',
      title: '2. ICWN (ตัวแทนหน่วยงาน 10 แผนก)',
      desc: 'ดูแดชบอร์ด + ลงข้อมูลตัวชี้วัด KPI รายเดือน + ลงข้อมูลล้างมือ + แจ้งเคสติดเชื้อ + อัปโหลดวิดีโอ',
      badge: 'ลงข้อมูลแผนก',
    },
    {
      id: 'ICN',
      title: '3. ICN (พยาบาลควบคุมการติดเชื้อ)',
      desc: 'สิทธิ์ครบทุกส่วน + ตรวจสอบและยืนยันการติดเชื้อจริงตามหลัก IPC',
      badge: 'สิทธิ์สูงสุด',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-lg w-full p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h3 id="role-modal-title" className="font-headline text-headline-md text-light-on-surface">
            ระดับสิทธิ์การเข้าถึงระบบ
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant">
          เลือกบทบาทที่ต้องการเพื่อทดลองสลับสิทธิ์ทันที หรือไปหน้าเข้าสู่ระบบและจัดการสิทธิ์ 3 ระดับ
        </p>

        <div className="flex flex-col gap-gutter-sm">
          {roles.map((r) => {
            const active = currentRole === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  onSelectRole(r.id);
                  onClose();
                }}
                className={`text-left p-gutter-md rounded-md border transition-colors ${
                  active
                    ? 'bg-light-secondary-container/40 border-2 border-light-secondary'
                    : 'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <p className="font-title text-title-md text-light-on-surface">
                    {r.title} {active ? '(กำลังใช้งาน)' : ''}
                  </p>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm shrink-0">
                    {r.badge}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">{r.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToAuth();
            }}
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors"
          >
            ไปหน้าเข้าสู่ระบบเต็มรูปแบบ
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            เข้าใจแล้ว
          </button>
        </div>
      </div>
    </div>
  );
};
