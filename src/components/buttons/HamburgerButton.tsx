import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ToggleColorModButton } from "./ToggleColorModButton";
import { MyMenu } from "../common/MyMenu";

export function HamburgerButton() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="메뉴 열기"
        className="cursor-pointer"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          className="absolute left-2 top-full z-1000 mt-2 w-48 rounded-xl border bg-white dark:bg-gray-900 p-2 shadow-lg"
        >
          <ToggleColorModButton />
          <MyMenu />
        </div>
      )}
    </div>
  );
}
