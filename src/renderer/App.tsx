import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Layers,
  BookOpen,
  Shield,
  FileSearch,
  Database,
  LogOut,
  GraduationCap,
} from 'lucide-react';
import type { Language } from '@shared/types';
import { createTranslator, getDirection } from './i18n/translations';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { SetupWizard } from './components/SetupWizard';
import { LoginView } from './components/LoginView';
import { DashboardView } from './components/DashboardView';
import { AcademicView } from './components/AcademicView';
import { SubjectsView } from './components/SubjectsView';
import { StudentsView } from './components/StudentsView';
import { UsersRolesView } from './components/UsersRolesView';
import { AuditLogsView } from './components/AuditLogsView';
import { BackupsView } from './components/BackupsView';

type TabKey =
  | 'dashboard'
  | 'students'
  | 'academic'
  | 'subjects'
  | 'users'
  | 'audit'
  | 'backups';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [institution, setInstitution] = useState<any>(null);
  const [institutions, setInstitutions] = useState<any[]>([]);
  const [lang, setLang] = useState<Language>('ne');
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');

  const t = createTranslator(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = getDirection(lang);
  }, [lang]);

  const loadBootstrap = async () => {
    setLoading(true);
    const res = await window.myEms.system.bootstrap();
    if (res.ok) {
      setNeedsSetup(res.data.needsSetup);
      setUser(res.data.currentUser ?? null);
      setInstitution(res.data.activeInstitution ?? null);
      if (res.data.currentUser?.language) {
        setLang(res.data.currentUser.language);
      } else if (res.data.activeInstitution?.defaultLanguage) {
        setLang(res.data.activeInstitution.defaultLanguage);
      }
      if (res.data.currentUser) {
        const instRes = await window.myEms.institutions.list();
        if (instRes.ok) setInstitutions(instRes.data ?? []);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    void loadBootstrap();
  }, []);

  const handleLanguageChange = async (next: Language) => {
    setLang(next);
    if (user) {
      await window.myEms.auth.setLanguage(next);
    }
  };

  const handleLogout = async () => {
    await window.myEms.auth.logout();
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleSwitchInstitution = async (instId: number) => {
    const res = await window.myEms.institutions.switch(instId);
    if (res.ok) {
      setInstitution(res.data);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-100 text-sm text-slate-600">
        {t('loading')}
      </div>
    );
  }

  if (needsSetup) {
    return (
      <SetupWizard
        lang={lang}
        onChangeLang={handleLanguageChange}
        t={t}
        onComplete={(data) => {
          setNeedsSetup(false);
          setUser(data.user);
          setInstitution(data.institution);
          setInstitutions([data.institution]);
          setActiveTab('dashboard');
        }}
      />
    );
  }

  if (!user) {
    return (
      <LoginView
        lang={lang}
        onChangeLang={handleLanguageChange}
        t={t}
        onLogin={async (data) => {
          setUser(data.user);
          setInstitution(data.activeInstitution);
          if (data.user.language) setLang(data.user.language);
          const instRes = await window.myEms.institutions.list();
          if (instRes.ok) setInstitutions(instRes.data ?? []);
        }}
      />
    );
  }

  const navItems: { key: TabKey; label: string; Icon: any }[] = [
    { key: 'dashboard', label: t('navDashboard'), Icon: LayoutDashboard },
    { key: 'students', label: t('navStudents'), Icon: Users },
    { key: 'academic', label: t('navAcademic'), Icon: Layers },
    { key: 'subjects', label: t('navSubjects'), Icon: BookOpen },
    { key: 'users', label: t('navUsers'), Icon: Shield },
    { key: 'audit', label: t('navAudit'), Icon: FileSearch },
    { key: 'backups', label: t('navBackups'), Icon: Database },
  ];

  const instType = institution?.type ?? 'combined';

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      {/* Sidebar */}
      <aside className="no-print flex w-64 shrink-0 flex-col border-e border-slate-200 bg-slate-900 text-slate-100">
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold">{t('shortName')}</div>
            <div className="truncate text-[11px] text-slate-400">
              {institution?.name ?? t('appTagline')}
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-start text-sm font-medium transition ${
                activeTab === key
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-3">
          <div className="mb-2 px-2 text-xs">
            <div className="font-semibold text-white">{user.fullName}</div>
            <div className="text-slate-400">
              {lang === 'ne' ? user.roleNameNe : lang === 'ur' ? user.roleNameUr : user.roleNameEn}
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-red-700 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-bold text-slate-900">
              {navItems.find((i) => i.key === activeTab)?.label}
            </h1>
            {institutions.length > 1 && user.roleCode === 'super_admin' && (
              <select
                value={institution?.id ?? ''}
                onChange={(e) => void handleSwitchInstitution(Number(e.target.value))}
                className="rounded-lg border border-slate-300 px-2 py-1 text-xs"
              >
                {institutions.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <LanguageSwitcher value={lang} onChange={handleLanguageChange} />
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && <DashboardView t={t} institution={institution} />}
          {activeTab === 'students' && <StudentsView t={t} />}
          {activeTab === 'academic' && <AcademicView t={t} institutionType={instType} />}
          {activeTab === 'subjects' && <SubjectsView t={t} institutionType={instType} />}
          {activeTab === 'users' && <UsersRolesView t={t} lang={lang} />}
          {activeTab === 'audit' && <AuditLogsView t={t} />}
          {activeTab === 'backups' && <BackupsView t={t} />}
        </main>
      </div>
    </div>
  );
};
