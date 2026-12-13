import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { CHIBI_ASSETS, WARDS } from '../data/icwnStore';
import { AppPage, IcwnState, UserRole, WardName } from '../types/icwn';

interface RoleAuthPortalProps {
  state: IcwnState;
  onLogin: (payload: { role: UserRole; ward: WardName; username: string }) => void;
  onUpdateStaffRole: (staffId: number, newRole: UserRole) => void;
  onNavigate: (page: AppPage) => void;
}

export const RoleAuthPortal: React.FC<RoleAuthPortalProps> = ({
  state,
  onLogin,
  onUpdateStaffRole,
  onNavigate,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(
    state.role === 'PUBLIC' ? 'ICN' : state.role
  );
  const [selectedWard, setSelectedWard] = useState<WardName>(state.activeUserWard || 'ICU');
  const [username, setUsername] = useState(
    state.role === 'ICWN' ? 'icwn.icu' : state.role === 'PUBLIC' ? 'icn.ratchathani' : 'icn.ratchathani'
  );
  const [password, setPassword] = useState('••••••••');
  const [showPwd, setShowPwd] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState<string | null>(null);

  const handleSelectRoleCard = (role: UserRole) => {
    setSelectedRole(role);
    setLoginFeedback(null);
    if (role === 'PUBLIC') {
      setUsername('guest.public');
    } else if (role === 'ICWN') {
      setUsername(`icwn.${selectedWard.toLowerCase().replace(/[^a-z0-9]/g, '')}`);
    } else {
      setUsername('icn.ratchathani');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      role: selectedRole,
      ward: selectedWard,
      username: username.trim() || 'staff.icwn',
    });
    setLoginFeedback(`เข้าสู่ระบบด้วยสิทธิ์ ${selectedRole} เรียบร้อยแล้ว`);
    window.setTimeout(() => {
      onNavigate(selectedRole === 'PUBLIC' ? 'dashboard' : 'kpi-entry');
    }, 600);
  };

  const getLoginCardTitle = () => {
    if (selectedRole === 'PUBLIC') return 'เข้าชมในฐานะบุคคลทั่วไป';
    if (selectedRole === 'ICWN') return 'เข้าสู่ระบบ (สิทธิ์ ICWN)';
    return 'เข้าสู่ระบบ (สิทธิ์ ICN)';
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Top Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left 7 Cols: 3-Level Access Cards & Chibi Mascot */}
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col sm:flex-row items-center gap-gutter-md">
            <ResilientImage
              src={CHIBI_ASSETS.welcome}
              alt="ตัวการ์ตูนพยาบาล Chibi ต้อนรับเข้าสู่ระบบ ICWN โรงพยาบาลราชธานีหนองแค"
              className="w-32 h-32 object-cover rounded-md border border-light-outline-variant shrink-0"
              fallbackTitle="ICWN Ratchathani"
            />
            <div className="flex flex-col gap-gutter-xs text-center sm:text-left">
              <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
                ยินดีต้อนรับสู่ระบบ ICWN โรงพยาบาลราชธานีหนองแค
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                เลือกบทบาทผู้ใช้งานเพื่อเข้าถึงข้อมูลและเครื่องมือตามสิทธิ์ที่กำหนดไว้ทั้ง 3 ระดับอย่างปลอดภัย
              </p>
            </div>
          </div>

          {/* 3 Interactive Role Cards */}
          <div className="grid grid-cols-1 gap-gutter-sm">
            {/* Level 1: Public */}
            <button
              type="button"
              onClick={() => handleSelectRoleCard('PUBLIC')}
              className={`text-left bg-light-surface-container-lowest rounded-md p-gutter-md transition-colors duration-150 flex items-start justify-between gap-gutter-md ${
                selectedRole === 'PUBLIC'
                  ? 'border-2 border-light-secondary'
                  : 'border border-light-outline-variant hover:border-light-secondary'
              }`}
            >
              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    public
                  </span>
                </div>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">1. บุคคลทั่วไป (Public)</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ดูข้อมูลหน้าแดชบอร์ด Real-time และรับชมวิดีโอความรู้การล้างมือได้ทันที
                  </p>
                </div>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md shrink-0">
                ไม่ต้องใช้รหัสผ่าน
              </span>
            </button>

            {/* Level 2: ICWN */}
            <button
              type="button"
              onClick={() => handleSelectRoleCard('ICWN')}
              className={`text-left bg-light-surface-container-lowest rounded-md p-gutter-md transition-colors duration-150 flex items-start justify-between gap-gutter-md ${
                selectedRole === 'ICWN'
                  ? 'border-2 border-light-primary'
                  : 'border border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-light-primary-container/20 text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    edit_document
                  </span>
                </div>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    2. ICWN (พยาบาล/ตัวแทนหน่วยงาน 10 แผนก)
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ดูแดชบอร์ด ลงข้อมูลตัวชี้วัด KPI ลงข้อมูลการล้างมือ อัปโหลดวิดีโอ และแจ้งพบการติดเชื้อ
                  </p>
                </div>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md shrink-0">
                ลงข้อมูลแผนก
              </span>
            </button>

            {/* Level 3: ICN */}
            <button
              type="button"
              onClick={() => handleSelectRoleCard('ICN')}
              className={`text-left bg-light-surface-container-lowest rounded-md p-gutter-md transition-colors duration-150 flex items-start justify-between gap-gutter-md ${
                selectedRole === 'ICN'
                  ? 'border-2 border-light-primary'
                  : 'border border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    verified_user
                  </span>
                </div>
                <div>
                  <p className="font-title text-title-md text-light-primary">3. ICN (พยาบาลควบคุมการติดเชื้อ)</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    สิทธิ์ครบทุกส่วน + ยืนยันว่าผู้ป่วยติดเชื้อจริงตามหลัก IPC และจัดการสิทธิ์ผู้ใช้
                  </p>
                </div>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-md shrink-0">
                สิทธิ์สูงสุด
              </span>
            </button>
          </div>
        </section>

        {/* Right 5 Cols: Sign-In Form Card */}
        <section className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">{getLoginCardTitle()}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                กรอกรหัสผู้ใช้งานของโรงพยาบาลราชธานีหนองแค
              </p>
            </div>
            <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
              lock_person
            </span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            {selectedRole === 'ICWN' && (
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="login-ward" className="font-label text-label-md text-light-on-surface">
                  หน่วยงานประจำ (สำหรับ ICWN)
                </label>
                <select
                  id="login-ward"
                  value={selectedWard}
                  onChange={(e) => setSelectedWard(e.target.value as WardName)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
                >
                  {WARDS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="login-username" className="font-label text-label-md text-light-on-surface">
                ชื่อผู้ใช้งาน / รหัสพนักงาน
              </label>
              <input
                id="login-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary focus:ring-light-primary"
              />
            </div>

            {selectedRole !== 'PUBLIC' && (
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="login-password" className="font-label text-label-md text-light-on-surface">
                  รหัสผ่าน
                </label>
                <div className="relative flex items-center">
                  <input
                    id="login-password"
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md px-gutter-md py-gutter-sm pr-12 focus:border-light-primary focus:ring-light-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((p) => !p)}
                    aria-label="แสดงหรือซ่อนรหัสผ่าน"
                    className="absolute right-2 p-gutter-xs text-light-on-surface-variant hover:text-light-on-surface"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {showPwd ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {loginFeedback && (
              <div
                role="status"
                className="p-gutter-sm rounded-md bg-success-container text-on-success-container font-label text-label-md flex items-center gap-gutter-xs"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  check_circle
                </span>
                <span>{loginFeedback}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                login
              </span>
              <span>เข้าสู่ระบบ</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onLogin({ role: 'PUBLIC', ward: 'ICU', username: 'ผู้เยี่ยมชมทั่วไป' });
                onNavigate('dashboard');
              }}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                dashboard
              </span>
              <span>ดูแดชบอร์ดในฐานะบุคคลทั่วไป</span>
            </button>
          </form>
        </section>
      </div>

      {/* Role Permissions Matrix & Staff Management */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              ตารางเปรียบเทียบและจัดการสิทธิ์ 3 ระดับ
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              พยาบาล ICN สามารถปรับเปลี่ยนสิทธิ์ผู้ใช้งานของแต่ละหน่วยงานได้โดยตรง
            </p>
          </div>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary/10 text-light-primary font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              admin_panel_settings
            </span>
            <span>จัดการสิทธิ์โดย ICN</span>
          </span>
        </div>

        <div className="w-full overflow-x-auto border border-light-outline-variant rounded-md">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  ผู้ใช้งาน / หน่วยงาน
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  ดูแดชบอร์ด
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  ลง KPI / ล้างมือ / ติดเชื้อ
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-center">
                  ยืนยันติดเชื้อ (IPC)
                </th>
                <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  ระดับสิทธิ์ปัจจุบัน
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {state.staffRoles.map((u) => {
                const canEnter = u.role === 'ICWN' || u.role === 'ICN';
                const canConfirm = u.role === 'ICN';
                return (
                  <tr key={u.id} className="hover:bg-light-surface-container-low transition-colors duration-150">
                    <td className="px-gutter-md py-gutter-sm">
                      <p className="font-title text-title-md text-light-on-surface">{u.name}</p>
                      <p className="font-body text-body-md text-light-on-surface-variant">{u.ward}</p>
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-center">
                      <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                        check_circle
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-center">
                      {canEnter ? (
                        <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                          check_circle
                        </span>
                      ) : (
                        <span className="material-symbols-outlined text-light-on-surface-variant text-title-md" aria-hidden="true">
                          remove
                        </span>
                      )}
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-center">
                      {canConfirm ? (
                        <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
                          check_circle
                        </span>
                      ) : (
                        <span className="material-symbols-outlined text-light-on-surface-variant text-title-md" aria-hidden="true">
                          remove
                        </span>
                      )}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <select
                        aria-label={`เปลี่ยนสิทธิ์ ${u.name}`}
                        value={u.role}
                        onChange={(e) => onUpdateStaffRole(u.id, e.target.value as UserRole)}
                        className="rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-md px-gutter-md py-gutter-xs focus:border-light-primary focus:ring-light-primary"
                      >
                        <option value="PUBLIC">1. บุคคลทั่วไป</option>
                        <option value="ICWN">2. ICWN</option>
                        <option value="ICN">3. ICN</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
