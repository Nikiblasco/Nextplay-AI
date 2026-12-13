import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ToastProvider } from '@/components/ui/Toast';
import { RouteFallback } from '@/pages/RouteFallback';

const Landing = lazy(() => import('@/pages/Landing'));
const SignIn = lazy(() => import('@/pages/SignIn'));
const Onboarding = lazy(() => import('@/pages/Onboarding'));
const Home = lazy(() => import('@/pages/Home'));
const Matches = lazy(() => import('@/pages/Matches'));
const MatchAnalysis = lazy(() => import('@/pages/MatchAnalysis'));
const MomentCompare = lazy(() => import('@/pages/MomentCompare'));
const Upload = lazy(() => import('@/pages/Upload'));
const Processing = lazy(() => import('@/pages/Processing'));
const Training = lazy(() => import('@/pages/Training'));
const Progress = lazy(() => import('@/pages/Progress'));
const Profile = lazy(() => import('@/pages/Profile'));
const Settings = lazy(() => import('@/pages/Settings'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/app" element={<AppShell />}>
              <Route index element={<Home />} />
              <Route path="matches" element={<Matches />} />
              <Route path="matches/:matchId" element={<MatchAnalysis />} />
              <Route path="matches/:matchId/moments/:momentId" element={<MomentCompare />} />
              <Route path="upload" element={<Upload />} />
              <Route path="processing/:matchId" element={<Processing />} />
              <Route path="training" element={<Training />} />
              <Route path="progress" element={<Progress />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="*" element={<NotFound standalone />} />
          </Routes>
        </Suspense>
      </ToastProvider>
    </BrowserRouter>
  );
}
