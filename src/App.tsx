/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppFooter } from './components/AppFooter';
import { AppHeader } from './components/AppHeader';
import { RoleAccessModal } from './components/RoleAccessModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import {
  CHIBI_ASSETS,
  getNowThaiTimestamp,
  loadIcwnState,
  saveIcwnState,
} from './data/icwnStore';
import { HandHygieneAudit } from './pages/HandHygieneAudit';
import { InfectionKpiEntry } from './pages/InfectionKpiEntry';
import { MonthlyReport } from './pages/MonthlyReport';
import { RealtimeDashboard } from './pages/RealtimeDashboard';
import { RoleAuthPortal } from './pages/RoleAuthPortal';
import {
  AppPage,
  CaseStatus,
  IcwnState,
  IndicatorKey,
  MonthKey,
  TrainingVideo,
  UserRole,
  WardKpiRow,
  WardName,
} from './types/icwn';

export default function App() {
  const [state, setState] = useState<IcwnState>(() => loadIcwnState());
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<TrainingVideo | null>(null);

  useEffect(() => {
    saveIcwnState(state);
  }, [state]);

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, role }));
    if (role !== 'PUBLIC' && currentPage === 'dashboard') {
      setCurrentPage('kpi-entry');
    } else if (role === 'PUBLIC' && currentPage === 'kpi-entry') {
      setCurrentPage('dashboard');
    }
  };

  const handleToggleStaffRole = () => {
    setState((prev) => ({
      ...prev,
      role: prev.role === 'ICN' ? 'ICWN' : 'ICN',
    }));
  };

  const handleSaveKpi = (month: MonthKey, ward: WardName, rows: WardKpiRow[]) => {
    setState((prev) => ({
      ...prev,
      lastUpdatedText: getNowThaiTimestamp(),
      kpiEntries: {
        ...prev.kpiEntries,
        [month]: {
          ...prev.kpiEntries[month],
          [ward]: rows,
        },
      },
    }));
  };

  const handleSubmitCase = (payload: {
    ward: WardName;
    indicator: IndicatorKey;
    pathogen: string;
    foundDate: string;
    treatDate: string;
    note?: string;
    monthKey: MonthKey;
  }) => {
    setState((prev) => ({
      ...prev,
      lastUpdatedText: getNowThaiTimestamp(),
      cases: [
        {
          id: Date.now(),
          ...payload,
          status: 'pending',
        },
        ...prev.cases,
      ],
    }));
  };

  const handleVerifyCase = (caseId: number, status: CaseStatus) => {
    setState((prev) => ({
      ...prev,
      lastUpdatedText: getNowThaiTimestamp(),
      cases: prev.cases.map((c) => (c.id === caseId ? { ...c, status } : c)),
    }));
  };

  const handleSubmitAudit = (payload: {
    ward: WardName;
    staffRole: 'พยาบาลวิชาชีพ' | 'ผู้ช่วยพยาบาล' | 'พนักงานช่วยเหลือผู้ป่วย';
    staffName: string;
    momentsPassed: number;
    stepsPassed: number;
  }) => {
    const scorePct = Number(
      (((payload.momentsPassed + payload.stepsPassed) / 12) * 100).toFixed(1)
    );

    setState((prev) => {
      const currentWard = prev.wardHandHygiene[payload.ward];
      const blend = (oldVal: number) => Number(((oldVal * 9 + scorePct) / 10).toFixed(1));

      const updatedWard = {
        ...currentWard,
        rnPct: payload.staffRole === 'พยาบาลวิชาชีพ' ? blend(currentWard.rnPct) : currentWard.rnPct,
        pnPct: payload.staffRole === 'ผู้ช่วยพยาบาล' ? blend(currentWard.pnPct) : currentWard.pnPct,
        naPct:
          payload.staffRole === 'พนักงานช่วยเหลือผู้ป่วย'
            ? blend(currentWard.naPct)
            : currentWard.naPct,
        decemberPct: blend(currentWard.decemberPct),
      };

      return {
        ...prev,
        lastUpdatedText: getNowThaiTimestamp(),
        wardHandHygiene: {
          ...prev.wardHandHygiene,
          [payload.ward]: updatedWard,
        },
        audits: [
          {
            id: Date.now(),
            ward: payload.ward,
            staffRole: payload.staffRole,
            staffName: payload.staffName,
            momentsPassed: payload.momentsPassed,
            stepsPassed: payload.stepsPassed,
            scorePct,
            createdAt: getNowThaiTimestamp(),
          },
          ...prev.audits,
        ],
      };
    });
  };

  const handleUploadVideo = (payload: {
    title: string;
    ward: string;
    videoUrl?: string;
    duration?: string;
  }) => {
    setState((prev) => ({
      ...prev,
      lastUpdatedText: getNowThaiTimestamp(),
      videos: [
        {
          id: `vid-${Date.now()}`,
          title: payload.title,
          ward: payload.ward,
          description: `อัปโหลดโดย ${payload.ward} · อัปเดตล่าสุด`,
          duration: payload.duration || '01:50',
          img: CHIBI_ASSETS.videoGuide,
          videoUrl: payload.videoUrl,
          uploadedAt: getNowThaiTimestamp(),
        },
        ...prev.videos,
      ],
    }));
  };

  const handleLogin = (payload: { role: UserRole; ward: WardName; username: string }) => {
    setState((prev) => ({
      ...prev,
      role: payload.role,
      activeUserWard: payload.ward,
      activeUserName: payload.username,
    }));
  };

  const handleUpdateStaffRole = (staffId: number, newRole: UserRole) => {
    setState((prev) => ({
      ...prev,
      staffRoles: prev.staffRoles.map((s) => (s.id === staffId ? { ...s, role: newRole } : s)),
    }));
  };

  const pendingCount = state.cases.filter((c) => c.status === 'pending').length;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader
        currentPage={currentPage}
        role={state.role}
        pendingCount={pendingCount}
        onNavigate={handleNavigate}
        onOpenRoleModal={() => setIsRoleModalOpen(true)}
        onToggleStaffRole={handleToggleStaffRole}
      />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg">
        {currentPage === 'dashboard' && (
          <RealtimeDashboard
            state={state}
            onNavigate={handleNavigate}
            onPlayVideo={(v) => setActiveVideo(v)}
          />
        )}

        {currentPage === 'kpi-entry' && (
          <InfectionKpiEntry
            state={state}
            onSetRole={handleSelectRole}
            onSaveKpi={handleSaveKpi}
            onSubmitCase={handleSubmitCase}
            onVerifyCase={handleVerifyCase}
          />
        )}

        {currentPage === 'hand-hygiene' && (
          <HandHygieneAudit
            state={state}
            onSubmitAudit={handleSubmitAudit}
            onUploadVideo={handleUploadVideo}
            onPlayVideo={(v) => setActiveVideo(v)}
          />
        )}

        {currentPage === 'monthly-report' && (
          <MonthlyReport state={state} onNavigate={handleNavigate} />
        )}

        {currentPage === 'auth' && (
          <RoleAuthPortal
            state={state}
            onLogin={handleLogin}
            onUpdateStaffRole={handleUpdateStaffRole}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <AppFooter />

      <RoleAccessModal
        isOpen={isRoleModalOpen}
        currentRole={state.role}
        onClose={() => setIsRoleModalOpen(false)}
        onSelectRole={handleSelectRole}
        onGoToAuth={() => handleNavigate('auth')}
      />

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
