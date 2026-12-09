import React from 'react';
import { FlaskConical, Settings, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import type { TranslationDict } from '../i18n';
import type { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onChangeTab: (tab: TabId) => void;
  t: TranslationDict;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab, t }) => {
  const items: { id: TabId; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
    { id: 'store', label: t.nav.store, icon: ShoppingBag },
    { id: 'betas', label: t.nav.betas, icon: FlaskConical },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  return (
    <nav
      aria-label="Navegação principal"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2"
    >
      <div
        className="pointer-events-auto grid w-full max-w-[360px] grid-cols-3 gap-1.5 rounded-[28px] border border-slate-900/[0.08] bg-white/75 p-1.5 shadow-[0_10px_32px_rgba(15,23,42,0.12)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/[0.10] dark:bg-[#141720]/75 dark:shadow-[0_14px_38px_rgba(0,0,0,0.55)]"
        role="tablist"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeTab(item.id)}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[22px] px-3 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isActive
                  ? 'text-blue-600 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavBubble"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-[22px] border border-blue-500/20 bg-blue-600/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:border-white/[0.14] dark:bg-blue-500/25 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                />
              )}
              <Icon
                className="relative z-10 h-[20px] w-[20px]"
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span className="relative z-10 whitespace-nowrap text-[11px] font-semibold tracking-tight leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
