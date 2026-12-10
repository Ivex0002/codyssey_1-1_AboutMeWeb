import { useThemeStore } from "../../store/StoreColorMod";

export function ToggleColorModButton() {
  const { colorMode, toggleColorMode } = useThemeStore();

  return (
    <button type="button" onClick={toggleColorMode}>
      <span>현재 컬러 모드 : {colorMode}</span>
    </button>
  );
}
