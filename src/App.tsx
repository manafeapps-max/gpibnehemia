/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BottomNav, PublicDesktopHeader } from './components/ChurchUI';
import { PageTransition } from './components/MotionPrimitives';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ChurchDataProvider, useChurchData } from './context/ChurchDataContext';
import { BerandaPage } from './pages/BerandaPage';
import { LainnyaView, PostItem, PublicTab } from './types/church';

const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const JadwalPage = lazy(() =>
  import('./pages/JadwalPage').then((m) => ({ default: m.JadwalPage }))
);
const WartaPage = lazy(() =>
  import('./pages/WartaPage').then((m) => ({ default: m.WartaPage }))
);
const RenunganPage = lazy(() =>
  import('./pages/RenunganPage').then((m) => ({ default: m.RenunganPage }))
);
const LainnyaPage = lazy(() =>
  import('./pages/LainnyaPage').then((m) => ({ default: m.LainnyaPage }))
);

interface RouteState {
  mode: 'public' | 'admin';
  activeTab: PublicTab;
  lainnyaView: LainnyaView;
  postId: string | null;
}

const VALID_TABS: PublicTab[] = ['beranda', 'ibadah', 'warta', 'renungan', 'lainnya'];
const VALID_LAINNYA: LainnyaView[] = ['menu', 'pelayan', 'sejarah', 'doa', 'sekretariat'];

function parseHashRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { mode: 'public', activeTab: 'beranda', lainnyaView: 'menu', postId: null };
  }
  const [segment, sub] = cleaned.split('/');
  if (segment === 'admin') {
    return { mode: 'admin', activeTab: 'beranda', lainnyaView: 'menu', postId: null };
  }
  if (VALID_TABS.includes(segment as PublicTab)) {
    const tab = segment as PublicTab;
    if (tab === 'lainnya' && sub && VALID_LAINNYA.includes(sub as LainnyaView)) {
      return { mode: 'public', activeTab: 'lainnya', lainnyaView: sub as LainnyaView, postId: null };
    }
    if (tab === 'warta' && sub) {
      return { mode: 'public', activeTab: 'warta', lainnyaView: 'menu', postId: decodeURIComponent(sub) };
    }
    return { mode: 'public', activeTab: tab, lainnyaView: 'menu', postId: null };
  }
  return { mode: 'public', activeTab: 'beranda', lainnyaView: 'menu', postId: null };
}

function buildHashFromState(state: RouteState): string {
  if (state.mode === 'admin') return '#/admin';
  if (state.activeTab === 'beranda') return '#/beranda';
  if (state.activeTab === 'warta' && state.postId) {
    return `#/warta/${encodeURIComponent(state.postId)}`;
  }
  if (state.activeTab === 'lainnya' && state.lainnyaView !== 'menu') {
    return `#/lainnya/${state.lainnyaView}`;
  }
  return `#/${state.activeTab}`;
}

const PageLoader: React.FC = () => (
  <div className="max-w-6xl mx-auto px-5 py-16 text-center text-[#615A50]">
    <p className="font-display text-[20px]">Memuat halaman...</p>
  </div>
);

function AppShell() {
  const { posts } = useChurchData();
  const initialRoute = parseHashRoute(window.location.hash);

  const [mode, setMode] = useState<'public' | 'admin'>(initialRoute.mode);
  const [activeTab, setActiveTab] = useState<PublicTab>(initialRoute.activeTab);
  const [lainnyaView, setLainnyaView] = useState<LainnyaView>(initialRoute.lainnyaView);
  const [selectedPost, setSelectedPost] = useState<PostItem | null>(() =>
    initialRoute.postId ? posts.find((p) => p.id === initialRoute.postId) || null : null
  );

  const syncHash = useCallback((next: RouteState) => {
    const targetHash = buildHashFromState(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setMode(parsed.mode);
      setActiveTab(parsed.activeTab);
      setLainnyaView(parsed.lainnyaView);
      setSelectedPost(parsed.postId ? posts.find((p) => p.id === parsed.postId) || null : null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [posts]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [mode, activeTab, lainnyaView]);

  const handleSelectTab = (tab: PublicTab) => {
    const nextLainnya = tab === 'lainnya' ? lainnyaView : 'menu';
    const nextPost = tab === 'warta' ? selectedPost : null;
    setMode('public');
    setActiveTab(tab);
    setLainnyaView(nextLainnya);
    setSelectedPost(nextPost);
    syncHash({
      mode: 'public',
      activeTab: tab,
      lainnyaView: nextLainnya,
      postId: nextPost?.id || null,
    });
  };

  const handleChangeLainnya = (view: LainnyaView) => {
    setMode('public');
    setActiveTab('lainnya');
    setLainnyaView(view);
    syncHash({
      mode: 'public',
      activeTab: 'lainnya',
      lainnyaView: view,
      postId: null,
    });
  };

  const handleOpenPost = (post: PostItem) => {
    setMode('public');
    setSelectedPost(post);
    setActiveTab('warta');
    syncHash({
      mode: 'public',
      activeTab: 'warta',
      lainnyaView: 'menu',
      postId: post.id,
    });
  };

  const handleOpenAdmin = () => {
    setMode('admin');
    syncHash({
      mode: 'admin',
      activeTab,
      lainnyaView,
      postId: null,
    });
  };

  const handleExitAdmin = () => {
    setMode('public');
    syncHash({
      mode: 'public',
      activeTab,
      lainnyaView,
      postId: selectedPost?.id || null,
    });
  };

  if (mode === 'admin') {
    return (
      <>
        <OfflineIndicator />
        <Suspense fallback={<PageLoader />}>
          <AdminPage onExitAdmin={handleExitAdmin} />
        </Suspense>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3EEE4] text-[#1C1A17] flex flex-col">
      <OfflineIndicator />

      <PublicDesktopHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenAdmin={handleOpenAdmin}
      />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <PageTransition routeKey={`${activeTab}-${lainnyaView}`}>
            {activeTab === 'beranda' && (
            <BerandaPage
              onNavigateTab={handleSelectTab}
              onNavigateLainnya={handleChangeLainnya}
              onOpenPost={handleOpenPost}
              onOpenAdmin={handleOpenAdmin}
            />
          )}

          {activeTab === 'ibadah' && (
            <JadwalPage onBack={() => handleSelectTab('beranda')} />
          )}

          {activeTab === 'warta' && (
            <WartaPage
              onBack={() => handleSelectTab('beranda')}
              initialPost={selectedPost}
              onClearInitialPost={() => {
                setSelectedPost(null);
                syncHash({
                  mode: 'public',
                  activeTab: 'warta',
                  lainnyaView: 'menu',
                  postId: null,
                });
              }}
            />
          )}

          {activeTab === 'renungan' && (
            <RenunganPage onBack={() => handleSelectTab('beranda')} />
          )}

          {activeTab === 'lainnya' && (
            <LainnyaPage
              subView={lainnyaView}
              onChangeSubView={handleChangeLainnya}
              onBackHome={() => handleSelectTab('beranda')}
              onOpenAdmin={handleOpenAdmin}
            />
          )}
          </PageTransition>
        </Suspense>
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ChurchDataProvider>
        <AppShell />
      </ChurchDataProvider>
    </MotionConfig>
  );
}
