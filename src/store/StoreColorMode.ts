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
      // 첫 진입시에만 작동
      // 토글 버튼으로 장기 저장시 getSystemColorMode 는 적용 x
      colorMode: getSystemColorMode(),

      toggleColorMode: () => {
        get().setColorMode(get().colorMode === "light" ? "dark" : "light");
      },

      setColorMode: (mode) => {
        applyThemeToDOM(mode);
        set({ colorMode: mode });
      },
    }),
    // getSystemColorMode 테스트 : name 변경하여 스토리지 주소 이동
    {
      name: "about-me-color-mode",
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDOM(state.colorMode);
        }
      },
    },
  ),
);

function getSystemColorMode(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
