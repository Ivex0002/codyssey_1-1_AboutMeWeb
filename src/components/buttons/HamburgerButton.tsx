import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ToggleColorModButton } from "./ToggleColorModButton";
import { MyMenu } from "../common/MyMenu";

export function HamburgerButton() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="메뉴 열기"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <div className="absolute right-15 top-full z-50 mt-2 w-48 rounded-xl border bg-white p-2 shadow-lg">
          <ToggleColorModButton />
          <MyMenu />
        </div>
      )}
    </div>
  );
}
