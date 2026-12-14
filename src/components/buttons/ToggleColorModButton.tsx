import { StoreColorMode } from "../../store/StoreColorMode";

export function ToggleColorModButton() {
  const { colorMode, toggleColorMode } = StoreColorMode();

  return (
    <button
      type="button"
      className="my-menu-item cursor-pointer"
      onClick={toggleColorMode}
    >
      <span>현재 컬러 모드 : {colorMode}</span>
    </button>
  );
}
