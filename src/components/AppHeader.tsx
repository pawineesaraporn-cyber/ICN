import React from 'react';
import { AppPage, UserRole } from '../types/icwn';

interface AppHeaderProps {
  currentPage: AppPage;
  role: UserRole;
  pendingCount: number;
  onNavigate: (page: AppPage) => void;
  onOpenRoleModal: () => void;
  onToggleStaffRole?: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentPage,
  role,
  pendingCount,
  onNavigate,
  onOpenRoleModal,
  onToggleStaffRole,
}) => {
  const getRoleBadge = () => {
    if (role === 'ICN') {
      return {
        label: 'สิทธิ์: ICN (ยืนยันได้)',
        icon: 'verified_user',
        className: 'bg-light-primary text-light-on-primary',
      };
    }
    if (role === 'ICWN') {
      return {
        label: 'สิทธิ์: ICWN (ลงข้อมูล)',
        icon: 'edit_document',
        className: 'bg-light-secondary-container text-light-on-secondary-container',
      };
    }
    return {
      label: 'สิทธิ์: บุคคลทั่วไป',
      icon: 'visibility',
      className: 'bg-light-secondary-container text-light-on-secondary-container',
    };
  };

  const badge = getRoleBadge();

  const navItems: { id: AppPage; label: string; icon: string; badgeCount?: number }[] = [
    { id: 'dashboard', label: 'แดชบอร์ด Real-time', icon: 'dashboard' },
    { id: 'kpi-entry', label: 'บันทึกตัวชี้วัด', icon: 'edit_note', badgeCount: role !== 'PUBLIC' ? pendingCount : undefined },
    { id: 'hand-hygiene', label: 'ล้างมือ & วิดีโอ', icon: 'clean_hands' },
    { id: 'monthly-report', label: 'รายงานรายเดือน', icon: 'bar_chart' },
  ];

  const handleNavClick = (target: AppPage) => {
    if (target === 'kpi-entry' && role === 'PUBLIC') {
      onOpenRoleModal();
      return;
    }
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
        {/* Brand & Hospital Identity */}
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md"
        >
          <div className="w-11 h-11 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-headline-md" aria-hidden="true">
              health_and_safety
            </span>
          </div>
          <div>
            <div className="flex items-center gap-gutter-sm flex-wrap">
              <span className="font-title text-title-lg text-light-on-surface whitespace-nowrap">
                ICWN Ratchathani
              </span>
              <span
                className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap ${badge.className}`}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {badge.icon}
                </span>
                <span>{badge.label}</span>
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              โรงพยาบาลราชธานีหนองแค · ระบบเฝ้าระวังการติดเชื้อ
            </p>
          </div>
        </button>

        {/* Primary Navigation (Desktop & Tablet) */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden lg:flex items-center gap-gutter-xs bg-light-surface-container-low p-gutter-xs rounded-full border border-light-outline-variant"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-title-md ${isActive ? 'material-symbols-filled' : ''}`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.badgeCount !== undefined && item.badgeCount > 0 && (
                  <span
                    className={`ml-gutter-xs px-1.5 py-0.5 rounded-full text-label-sm tabular-nums ${
                      isActive ? 'bg-light-on-primary text-light-primary' : 'bg-warning-container text-on-warning-container'
                    }`}
                  >
                    {item.badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Role Login / Switch Action */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {currentPage === 'kpi-entry' && onToggleStaffRole && role !== 'PUBLIC' ? (
            <button
              type="button"
              onClick={onToggleStaffRole}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md lg:px-gutter-lg py-gutter-sm rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg shadow-sm hover:bg-light-secondary-container hover:text-light-on-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                swap_horiz
              </span>
              <span>{role === 'ICN' ? 'สลับเป็นสิทธิ์ ICWN' : 'สลับเป็นสิทธิ์ ICN'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md lg:px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {role === 'PUBLIC' ? 'login' : 'manage_accounts'}
              </span>
              <span>{role === 'PUBLIC' ? 'เข้าสู่ระบบ ICWN / ICN' : 'จัดการสิทธิ์ / สลับผู้ใช้'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile & Tablet Compact Navigation Strip */}
      <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-xs overflow-x-auto">
        <div className="flex items-center gap-gutter-xs min-w-max">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
