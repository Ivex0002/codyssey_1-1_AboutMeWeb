import { create } from "zustand";
import { persist } from "zustand/middleware";

type ColorMode = "light" | "dark";

interface ThemeState {
  colorMode: ColorMode;
  toggleColorMode: () => void;
  setColorMode: (mode: ColorMode) => void;
}

const applyThemeToDOM = (mode: ColorMode) => {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", mode === "dark");
  }
};

export const StoreColorMode = create<ThemeState>()(
  persist(
    (set, get) => ({
      colorMode: "light",

      toggleColorMode: () => {
        const nextMode = get().colorMode === "light" ? "dark" : "light";
        applyThemeToDOM(nextMode);
        set({ colorMode: nextMode });
      },

      setColorMode: (mode) => {
        applyThemeToDOM(mode);
        set({ colorMode: mode });
      },
    }),
    {
      name: "portfolio-color-mode",
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDOM(state.colorMode);
        }
      },
    },
  ),
);
