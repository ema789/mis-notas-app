import type { FC, ReactNode } from 'react';
import { Navbar } from '@/components/Navbar/Navbar';

// Marcamos las props de Navbar como opcionales en MainLayout
interface MainLayoutProps {
  children: ReactNode;
  activeTab?: 'active' | 'archived' | 'categories';
  setActiveTab?: (tab: 'active' | 'archived' | 'categories') => void;
  onOpenCreateNote?: () => void;
}

export const MainLayout: FC<MainLayoutProps> = ({
  children,
  activeTab = 'active',
  setActiveTab = () => {},
  onOpenCreateNote = () => {},
}) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start bg-[var(--color-brand-bg)] text-[var(--color-brand-text)] transition-colors duration-200 pb-16 md:pb-0">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCreateNote={onOpenCreateNote}
      />

      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex-1">
        {children}
      </main>
    </div>
  );
};