import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { X, AlertOctagon } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useTheme } from '../../context/ThemeContext';
import { useModal } from '../../context/ModalContext';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { ContextInspector } from './ContextInspector';
import { MobileNav } from './MobileNav';
import { Breadcrumb } from './Breadcrumb';
import { ReadingProgressBar } from '../common/ReadingProgressBar';
import { FloatingReadingDock } from '../common/FloatingReadingDock';
import { Modal } from '../common/Modal';
import { LearnHome } from '../learn/LearnHome';
import { SearchPalette } from '../learn/SearchPalette';
import { SiteFooter } from './SiteFooter';
import { SaludMark } from '../brand/SaludLogo';
import { useDialogFocus } from '../../hooks/useDialogFocus';
import { pageTitle } from '../../config/pageTitle';
// v6.13: tips render below the main content, so they no longer ride in the entry bundle.
const QuickTips = lazy(() => import('../learn/QuickTips').then(m => ({ default: m.QuickTips })));
const TrackView = lazy(() => import('../learn/TrackView').then(m => ({ default: m.TrackView })));
const FourPillarsClinicalMatrix = lazy(() => import('../knowledge/FourPillarsClinicalMatrix').then(m => ({ default: m.FourPillarsClinicalMatrix })));

// v4.0: every topic hub is lazy-loaded. The learning home is the entry point, so a
// first visit should not download all nine specialist hubs and their data up front.
const DietaryPatternsHub = lazy(() => import('../pillars/DietaryPatternsHub').then((m) => ({ default: m.DietaryPatternsHub })));
const ExerciseHub = lazy(() => import('../pillars/ExerciseHub').then((m) => ({ default: m.ExerciseHub })));
const SleepHub = lazy(() => import('../pillars/SleepHub').then((m) => ({ default: m.SleepHub })));
const SupplementsHub = lazy(() => import('../pillars/SupplementsHub').then((m) => ({ default: m.SupplementsHub })));
const MentalHealthHub = lazy(() => import('../pillars/MentalHealthHub').then((m) => ({ default: m.MentalHealthHub })));
const ChapterLanding = lazy(() => import('../knowledge/ChapterLanding').then((m) => ({ default: m.ChapterLanding })));
const KnowledgePage = lazy(() => import('../knowledge/KnowledgePage').then((m) => ({ default: m.KnowledgePage })));
const HumanSystemsHub = lazy(() => import('../systems/HumanSystemsHub').then((m) => ({ default: m.HumanSystemsHub })));
const UltraHealthHub = lazy(() => import('../ultrahealth/UltraHealthHub').then((m) => ({ default: m.UltraHealthHub })));
const ObesityHub = lazy(() => import('../pillars/ObesityHub').then((m) => ({ default: m.ObesityHub })));
const LongevityHub = lazy(() => import('../pillars/LongevityHub').then((m) => ({ default: m.LongevityHub })));
const CardiometabolicHub = lazy(() => import('../pillars/CardiometabolicHub').then((m) => ({ default: m.CardiometabolicHub })));
const SpineHub = lazy(() => import('../pillars/SpineHub').then((m) => ({ default: m.SpineHub })));
const GastroHub = lazy(() => import('../pillars/GastroHub').then((m) => ({ default: m.GastroHub })));
const OncologyHub = lazy(() => import('../pillars/OncologyHub').then((m) => ({ default: m.OncologyHub })));
const MindBodyHub = lazy(() => import('../pillars/MindBodyHub').then((m) => ({ default: m.MindBodyHub })));
const HepBHub = lazy(() => import('../pillars/HepBHub').then((m) => ({ default: m.HepBHub })));
const ClinicHub = lazy(() => import('../pillars/ClinicHub').then((m) => ({ default: m.ClinicHub })));
const LtcHub = lazy(() => import('../pillars/LtcHub').then((m) => ({ default: m.LtcHub })));
const StrengthHub = lazy(() => import('../pillars/StrengthHub').then((m) => ({ default: m.StrengthHub })));

// Lazy-loaded secondary pages and dialogs
const EmergencyModal = lazy(() => import('../common/EmergencyModal').then((m) => ({ default: m.EmergencyModal })));
const AuditCModal = lazy(() => import('../common/AuditCModal').then((m) => ({ default: m.AuditCModal })));
const CardiometabolicHubModal = lazy(() =>
  import('../hub/CardiometabolicHubModal').then((m) => ({ default: m.CardiometabolicHubModal }))
);
const KnowledgeGraph = lazy(() => import('../knowledge/KnowledgeGraph').then((m) => ({ default: m.KnowledgeGraph })));
const CrossPillarSynergy = lazy(() => import('../hub/CrossPillarSynergy').then((m) => ({ default: m.CrossPillarSynergy })));
const AboutGovernancePage = lazy(() => import('../meta/AboutGovernancePage').then((m) => ({ default: m.AboutGovernancePage })));
const EvidenceLibraryPage = lazy(() => import('../meta/EvidenceLibraryPage').then((m) => ({ default: m.EvidenceLibraryPage })));
const KnowledgeExplorerPage = lazy(() =>
  import('../knowledge/KnowledgeExplorerPage').then((m) => ({ default: m.KnowledgeExplorerPage }))
);
const EvidenceUpdatesPage = lazy(() => import('../learn/EvidenceUpdatesPage').then((m) => ({ default: m.EvidenceUpdatesPage })));
const CheckupGuide = lazy(() => import('../learn/CheckupGuide').then((m) => ({ default: m.CheckupGuide })));
const StarterPlanPage = lazy(() => import('../learn/StarterPlanPage').then((m) => ({ default: m.StarterPlanPage })));
const GlossaryPage = lazy(() => import('../learn/GlossaryPage').then((m) => ({ default: m.GlossaryPage })));
const SkillsHub = lazy(() => import('../skills/SkillsHub').then((m) => ({ default: m.SkillsHub })));
const SimulatorsModal = lazy(() => import('../common/SimulatorsModal').then((m) => ({ default: m.SimulatorsModal })));
const LearningBackpackModal = lazy(() => import('../common/LearningBackpackModal').then((m) => ({ default: m.LearningBackpackModal })));

const Loading: React.FC = () => (
  <div className="py-16 text-center text-sm text-slate-500" role="status">
    <SaludMark size={44} animated className="mx-auto mb-3" />
    <span className="fresh-loading-text">載入中…</span>
  </div>
);

export function AppShell() {
  const {
    activePillar,
    learnTrackId,
    learnLessonId,
    dietView,
    viewMode,
    activePageId,
    currentChapterId,
    isSynergyView,
    metaView,
    highlightedPillar,
    exerciseSubTab,
    isMobileSidebarOpen,
    currentChapter,
    chaptersLoading,
    chapterLoadError,
    pagesForCurrent,
    currentPage,
    selectPillar,
    selectChapter,
    selectPage,
    toggleMobileSidebar,
    setIsMobileSidebarOpen,
  } = useNavigation();

  const { isDark, toggleTheme } = useTheme();
  const { openModal, closeModal, isOpen } = useModal();
  const isHome = highlightedPillar === 'home';
  const mainRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  useDialogFocus(drawerRef, isMobileSidebarOpen);

  // 「立即上手」tips for the section on screen, rendered after the hub content. Body systems
  // render their own card (it follows the selected system); learner pages place it inside
  // their layout.
  const onHealthPage = !metaView && !isSynergyView;
  const tipKey: string | null = !onHealthPage
    ? null
    : activePillar === 'diet'
    ? dietView === 'chapter'
      ? `diet:${currentChapterId}`
      : 'diet'
    : activePillar === 'exercise'
    ? `exercise:${exerciseSubTab}`
    : (['sleep', 'mental', 'cardiometabolic', 'obesity', 'longevity', 'ultrahealth', 'supplements', 'spine', 'gastro', 'oncology', 'hepb', 'mindbody', 'ltc', 'strength'] as string[]).includes(activePillar)
    ? activePillar
    : null;

  // Every page change starts at the top — including Back/Forward — so a lesson never
  // opens halfway down because the previous page was scrolled.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activePillar, learnTrackId, learnLessonId, dietView, viewMode, activePageId, metaView, isSynergyView, exerciseSubTab]);

  // v6.4: each page names itself in the tab, history and bookmarks.
  const chapterReading = activePillar === 'diet' && dietView === 'chapter';
  const title = pageTitle({
    activePillar,
    metaView,
    isSynergyView,
    learnTrackId,
    learnLessonId,
    exerciseSubTab,
    chapterTitle: chapterReading ? currentChapter?.title_zh : undefined,
    chapterPageTitle: chapterReading && viewMode === 'page' ? currentPage?.title_zh : undefined,
  });
  useEffect(() => {
    document.title = title;
  }, [title]);

  // Close the drawer with Escape and lock background scroll while it is open.
  useEffect(() => {
    if (!isMobileSidebarOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMobileSidebarOpen(false);
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileSidebarOpen(false);
    };
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', closeOnDesktop);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', closeOnDesktop);
      document.body.style.overflow = prev;
    };
  }, [isMobileSidebarOpen, setIsMobileSidebarOpen]);

  const learnerPage = activePillar === 'home' || activePillar === 'start' || activePillar === 'learn' || activePillar === 'updates' || activePillar === 'checkup' || activePillar === 'glossary';

  return (
    <div className="app-wash min-h-screen flex flex-col text-salud-light-text dark:text-salud-dark-text transition-colors">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded-xl focus:bg-emerald-700 focus:text-white focus:px-4 focus:py-2"
      >
        跳到主要內容
      </a>
      <ReadingProgressBar />

      <Header
        activePillar={highlightedPillar}
        onSelectPillar={selectPillar}
      />

      <div className="flex-1 max-w-7xl w-full mx-auto flex overflow-x-clip">
        {/* Desktop Sidebar */}
        {!isHome && <div className="hidden lg:block"><Sidebar /></div>}

        {/* Mobile drawer */}
        {isMobileSidebarOpen && (
          <div ref={drawerRef} tabIndex={-1} className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="全部主題">
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-fade-in" onClick={() => toggleMobileSidebar()} />
            <div className="relative w-[85vw] max-w-xs h-full bg-white dark:bg-salud-dark-surface overflow-y-auto border-r border-slate-200 dark:border-slate-800 px-3 pb-8 animate-slide-in-left">
              <div className="sticky top-0 z-10 -mx-3 px-4 py-2 flex justify-between items-center bg-white/95 dark:bg-salud-dark-surface/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
                <span className="inline-flex items-center gap-2 font-display font-bold text-slate-900 dark:text-white"><SaludMark size={28} />全部主題</span>
                <button
                  onClick={() => toggleMobileSidebar()}
                  className="grid min-h-11 min-w-11 place-items-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  aria-label="關閉選單"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={() => {
                  setIsMobileSidebarOpen(false);
                  openModal('emergency');
                }}
                className="mt-3 w-full flex items-center gap-2 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 px-3 py-2.5 text-sm font-semibold text-red-800 dark:text-red-300"
              >
                <AlertOctagon className="w-4 h-4" aria-hidden="true" />
                危險警訊：何時要立刻就醫
              </button>
              <Sidebar variant="drawer" />
            </div>
          </div>
        )}

        {/* Main content */}
        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="flex-1 min-w-0 px-3.5 sm:px-8 pt-4 pb-32 sm:pt-6 lg:pb-12 focus:outline-none"
        >
          {activePillar !== 'home' && (
            <div className="max-w-5xl mx-auto">
              <Breadcrumb />
            </div>
          )}

          <div className={isHome ? 'max-w-[72rem] mx-auto' : learnerPage ? 'max-w-5xl mx-auto' : undefined}>
            {metaView ? (
              <Suspense fallback={<Loading />}>
                {metaView === 'about' ? <AboutGovernancePage /> : metaView === 'explore' ? <KnowledgeExplorerPage /> : <EvidenceLibraryPage />}
              </Suspense>
            ) : isSynergyView ? (
              <Suspense fallback={<Loading />}>
                <CrossPillarSynergy />
              </Suspense>
            ) : (
              <Suspense fallback={<Loading />}>
                {activePillar === 'home' && <LearnHome />}
                {activePillar === 'start' && <StarterPlanPage />}
                {activePillar === 'learn' && <TrackView />}
                {activePillar === 'updates' && <EvidenceUpdatesPage />}
                {activePillar === 'checkup' && <CheckupGuide />}
                {activePillar === 'glossary' && <GlossaryPage />}
                {activePillar === 'skills' && <SkillsHub />}
                {activePillar === 'systems' && <HumanSystemsHub />}
                {activePillar === 'ultrahealth' && <UltraHealthHub />}
                {activePillar === 'obesity' && <ObesityHub />}
                {activePillar === 'longevity' && <LongevityHub />}
                {activePillar === 'cardiometabolic' && <CardiometabolicHub />}
                {activePillar === 'diet' && (
                  <>
                    {chapterLoadError ? (
                      <div role="alert" className="py-12 text-center space-y-4"><p>章節暫時無法載入，請檢查連線後再試一次。</p><button type="button" className="discovery-primary" onClick={() => window.location.reload()}>重新載入</button></div>
                    ) : chaptersLoading ? <Loading /> : dietView === 'patterns' ? (
                      <DietaryPatternsHub onSelectChapter={selectChapter} />
                    ) : viewMode === 'landing' && currentChapter ? (
                      <ChapterLanding chapter={currentChapter} pages={pagesForCurrent} onStartReading={selectPage} onSelectPage={selectPage} />
                    ) : currentPage ? (
                      <KnowledgePage page={currentPage} onNavigatePage={selectPage} />
                    ) : null}
                  </>
                )}
                {activePillar === 'exercise' && <ExerciseHub key={exerciseSubTab} initialSubTab={exerciseSubTab} />}
                {activePillar === 'sleep' && <SleepHub />}
                {activePillar === 'supplements' && <SupplementsHub />}
                {activePillar === 'mental' && <MentalHealthHub />}
                {activePillar === 'spine' && <SpineHub />}
                {activePillar === 'gastro' && <GastroHub />}
                {activePillar === 'oncology' && <OncologyHub />}
                {activePillar === 'hepb' && <HepBHub />}
                {activePillar === 'mindbody' && <MindBodyHub />}
                {activePillar === 'ltc' && <LtcHub />}
                {activePillar === 'strength' && <StrengthHub />}
                {activePillar === 'clinic' && <ClinicHub />}
              </Suspense>
            )}
          </div>
          {/* Lifestyle and system hubs conclude with the 4-pillar summary and quick tips;
              CourseShell clinical hubs already include their own chapter synthesis and RelatedNext. */}
          {onHealthPage && !(activePillar === 'diet' && dietView === 'chapter' && viewMode === 'page') && (
            <div className="max-w-5xl mx-auto mt-10">
              <Suspense fallback={<Loading />}>
              {activePillar === 'diet' ? (
                <FourPillarsClinicalMatrix
                  key={`fp-${currentChapterId || 'O'}`}
                  pageIdOrTopic={dietView === 'chapter' && currentChapterId ? currentChapterId : 'O'}
                />
              ) : (
                ['exercise', 'sleep', 'mental', 'cardiometabolic', 'obesity', 'longevity', 'ultrahealth', 'supplements', 'systems'].includes(
                  activePillar
                ) && <FourPillarsClinicalMatrix key={`fp-${activePillar}`} pageIdOrTopic={activePillar} />
              )}
              </Suspense>
            </div>
          )}
          {tipKey && (
            <div className="max-w-5xl mx-auto">
              <Suspense fallback={null}><QuickTips key={tipKey} sectionKey={tipKey} className="mt-10" /></Suspense>
            </div>
          )}
          <SiteFooter />
        </main>

        {/* Desktop Context Inspector */}
        {!metaView && !isSynergyView && activePillar === 'diet' && dietView === 'chapter' && viewMode === 'page' && currentPage && (
          <div className="hidden xl:block">
            <ContextInspector
              page={currentPage}
              onSelectKP={(kpId) => {
                document.getElementById(`kp-${kpId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            />
          </div>
        )}
      </div>

      <MobileNav activePillar={highlightedPillar} onSelectPillar={selectPillar} onOpenMenu={toggleMobileSidebar} />

      <SearchPalette />

      <Suspense fallback={null}>
        {isOpen('emergency') && <EmergencyModal isOpen={true} onClose={() => closeModal('emergency')} />}
        {isOpen('auditC') && <AuditCModal isOpen={true} onClose={() => closeModal('auditC')} />}
        {isOpen('cardioHub') && <CardiometabolicHubModal isOpen={true} onClose={() => closeModal('cardioHub')} />}
        {isOpen('simulators') && <SimulatorsModal isOpen={true} onClose={() => closeModal('simulators')} />}
        {isOpen('backpack') && <LearningBackpackModal isOpen={true} onClose={() => closeModal('backpack')} />}
        {isOpen('graph') && currentChapter && (
          <Modal
            isOpen={true}
            onClose={() => closeModal('graph')}
            title={`Chapter ${currentChapter.id} 知識路徑探索圖`}
            subtitle="點擊任一知識節點直接跳轉閱讀"
            maxWidth="4xl"
          >
            <KnowledgeGraph
              pages={pagesForCurrent}
              activePageId={activePageId}
              onSelectPage={(id) => {
                selectPage(id);
                closeModal('graph');
              }}
            />
          </Modal>
        )}
      </Suspense>

      <FloatingReadingDock isDark={isDark} onToggleTheme={toggleTheme} />
    </div>
  );
}
