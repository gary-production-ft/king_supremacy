import { create } from 'zustand';

interface AppState {
  isMobileMenuOpen: boolean;
  isScrolled: boolean;
  activeChapterId: string | null;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  setScrolled: (scrolled: boolean) => void;
  setActiveChapterId: (chapterId: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isMobileMenuOpen: false,
  isScrolled: false,
  activeChapterId: null,
  setMobileMenuOpen: (open) => {
    set({ isMobileMenuOpen: open });
  },
  toggleMobileMenu: () => {
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen }));
  },
  setScrolled: (scrolled) => {
    set({ isScrolled: scrolled });
  },
  setActiveChapterId: (chapterId) => {
    set({ activeChapterId: chapterId });
  },
}));
