import { StoreColorMode } from "../store/StoreColorMode";
import { NightBackground } from "./NightBackground";

export function Background() {
  const { colorMode } = StoreColorMode();
  return (
    <>
      <div className="absolute inset-0 bg-wave-gradient">
        {colorMode === "dark" && <NightBackground />}
      </div>
    </>
  );
}
