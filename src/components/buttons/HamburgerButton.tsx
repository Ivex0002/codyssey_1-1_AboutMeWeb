import { useState } from "react";
import { Menu, X } from "lucide-react";
import { routes } from "../../routes/route";
import { ToggleColorModButton } from "./ToggleColorModButton";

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
        <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border bg-white p-2 shadow-lg">
          <ToggleColorModButton />
          <nav>
            {routes.map((item) => (
              <MenuItem key={item.path} name={item.name} path={item.path} />
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

interface _MenuItem {
  name: string;
  path: string;
}

function MenuItem({ name, path }: _MenuItem) {
  return (
    <a href={path} className="block rounded-lg px-4 py-2 hover:bg-gray-100">
      {name}
    </a>
  );
}
