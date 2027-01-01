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
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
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
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [history, setHistory] = useState<TabKey[]>(['dashboard']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = createTranslator(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = getDirection(lang);
  }, [lang]);

  const navigateTab = (next: TabKey) => {
    setMobileMenuOpen(false);
    if (next === activeTab) return;
    const sliced = history.slice(0, historyIndex + 1);
    const updated = [...sliced, next];
    setHistory(updated);
    setHistoryIndex(updated.length - 1);
    setActiveTab(next);
  };

  const goBack = () => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    setActiveTab(history[nextIdx]);
  };

  const goForward = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    setActiveTab(history[nextIdx]);
  };

  const loadBootstrap = async () => {
    setLoading(true);
    const res = await window.myEms.system.bootstrap();
    if (res.ok) {
      setNeedsSetup(res.data.needsSetup);
      setUser(res.data.currentUser ?? null);
      setInstitution(res.data.activeInstitution ?? null);
      if (res.data.currentUser?.language) {
        setLang(res.data.currentUser.language);
      } else if (res.data.activeInstitution?.type === 'madrasa') {
        setLang('ur');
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
    setHistory(['dashboard']);
    setHistoryIndex(0);
  };

  const handleSwitchInstitution = async (instId: number) => {
    const res = await window.myEms.institutions.switch(instId);
    if (res.ok) {
      setInstitution(res.data);
      if (res.data?.type === 'madrasa') setLang('ur');
    }
  };

  if (loading) {
    return (
      <div className="liquid-shell flex h-screen items-center justify-center">
        <div className="glass-strong rounded-2xl px-8 py-6 text-sm font-semibold text-pink-900">
          {t('loading')}
        </div>
      </div>
    );
  }

  if (needsSetup) {
    return (
      <div className="liquid-shell min-h-screen">
        <SetupWizard
          lang={lang}
          onChangeLang={handleLanguageChange}
          t={t}
          onComplete={(data) => {
            setNeedsSetup(false);
            setUser(data.user);
            setInstitution(data.institution);
            setInstitutions([data.institution]);
            if (data.institution?.type === 'madrasa') setLang('ur');
            setActiveTab('dashboard');
            setHistory(['dashboard']);
            setHistoryIndex(0);
          }}
        />
      </div>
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
          if (data.user.language) {
            setLang(data.user.language);
          } else if (data.activeInstitution?.type === 'madrasa') {
            setLang('ur');
          }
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

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-pink-200/70 px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="./my-ems-logo.png"
            alt="MY EMS"
            className="h-10 w-10 shrink-0 rounded-full bg-white object-contain p-0.5 shadow border border-blue-200"
          />
          <div className="min-w-0">
            <div className="truncate text-sm font-extrabold text-pink-950">
              {t('shortName')}
            </div>
            <div className="truncate text-[11px] font-medium text-pink-700">
              {institution?.name ?? t('appTagline')}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="glass-btn rounded-lg p-1.5 lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
        {navItems.map(({ key, label, Icon }) => {
          const active = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => navigateTab(key)}
              className={`flex w-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-start text-sm font-semibold transition ${
                active
                  ? 'pink-btn'
                  : 'text-pink-900 hover:bg-pink-100/80'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-pink-200/70 p-3">
        <div className="glass mb-2.5 rounded-2xl px-3 py-2 text-xs">
          <div className="truncate font-bold text-pink-950">{user.fullName}</div>
          <div className="truncate text-pink-700">
            {lang === 'ne' ? user.roleNameNe : lang === 'ur' ? user.roleNameUr : user.roleNameEn}
          </div>
        </div>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className="glass-btn flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold hover:bg-rose-600 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          {t('logout')}
        </button>
        <div className="mt-2.5 text-center text-[10px] font-medium text-pink-700/80">
          जाहागिर • +977 9800961009
        </div>
      </div>
    </div>
  );

  return (
    <div className="liquid-shell flex h-screen overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="no-print glass-sidebar hidden w-64 shrink-0 lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-pink-950/30 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="glass-sidebar relative z-10 w-64 max-w-[82vw]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print glass-header flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="glass-btn rounded-xl p-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={goBack}
                disabled={historyIndex <= 0}
                className="glass-btn rounded-xl p-1.5 disabled:opacity-40"
                title="Back"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goForward}
                disabled={historyIndex >= history.length - 1}
                className="glass-btn rounded-xl p-1.5 disabled:opacity-40"
                title="Forward"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <h1 className="truncate text-base font-extrabold text-pink-950">
              {navItems.find((i) => i.key === activeTab)?.label}
            </h1>

            {institutions.length > 1 && user.roleCode === 'super_admin' && (
              <select
                value={institution?.id ?? ''}
                onChange={(e) => void handleSwitchInstitution(Number(e.target.value))}
                className="glass-input rounded-xl px-2.5 py-1 text-xs font-semibold"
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

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            {activeTab === 'dashboard' && <DashboardView t={t} institution={institution} />}
            {activeTab === 'students' && <StudentsView t={t} />}
            {activeTab === 'academic' && <AcademicView t={t} institutionType={instType} />}
            {activeTab === 'subjects' && <SubjectsView t={t} institutionType={instType} />}
            {activeTab === 'users' && <UsersRolesView t={t} lang={lang} />}
            {activeTab === 'audit' && <AuditLogsView t={t} />}
            {activeTab === 'backups' && <BackupsView t={t} />}
          </div>
        </main>
      </div>
    </div>
  );
};
