import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Clapperboard, Zap, Scissors, Rocket, Upload, Sparkles } from 'lucide-react';
import { CompletionScore } from './CompletionScore';
import { Onboarding } from './Onboarding';
import { Toaster } from './Toaster';

const NAV = [
  { to: '/', icon: Clapperboard, label: 'Studio' },
  { to: '/modules', icon: Zap, label: 'Modules' },
  { to: '/shorts', icon: Scissors, label: 'Shorts' },
  { to: '/launchpad', icon: Rocket, label: 'LaunchPad' },
  { to: '/export', icon: Upload, label: 'Export' },
];

export function Layout() {
  const loc = useLocation();
  const current = NAV.find((n) => n.to === loc.pathname) ?? NAV[0];
  return (
    <div className="min-h-screen gradient-bg text-text flex">
      <Onboarding />

      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-[72px] z-40 flex-col items-center py-5 border-r border-border bg-surface/80 backdrop-blur-xl">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent2 flex items-center justify-center mb-6 shadow-lg shadow-accent/20">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <nav className="flex flex-col gap-2">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group relative w-11 h-11 rounded-xl flex items-center justify-center transition ${
                  isActive
                    ? 'bg-accent/15 text-accent'
                    : 'text-muted hover:text-text hover:bg-surface2'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="w-5 h-5" />
                  {isActive && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-accent" />
                  )}
                  <span className="absolute left-full ml-3 px-2 py-1 rounded-md bg-surface2 border border-border text-xs whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition">
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 md:ml-[72px] pb-24 md:pb-10">
        <header className="sticky top-0 z-30 bg-bg/70 backdrop-blur-xl border-b border-border/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 md:hidden">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent2 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight">VlogAI</span>
            </div>
            <div className="hidden md:block">
              <div className="text-xs uppercase tracking-wider text-muted font-semibold">VlogAI</div>
              <h1 className="font-display font-bold text-xl -mt-0.5">{current.label}</h1>
            </div>
            <CompletionScore />
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 fade-in">
          <Outlet />
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-xl border-t border-border">
        <div className="grid grid-cols-5">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 py-3 text-[10px] font-medium transition ${
                  isActive ? 'text-accent' : 'text-muted'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                  {isActive && <span className="absolute top-0 h-[2px] w-8 bg-accent rounded-full" />}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <Toaster />
    </div>
  );
}
