import { Link } from "react-router-dom";
import { routes } from "../../routes/route";

interface MyMenuProps {
  onNavigate?: () => void;
}

export function MyMenu({ onNavigate }: MyMenuProps) {
  return (
    <nav>
      {routes.map((item) => (
        <MenuItem
          key={item.path}
          name={item.name}
          path={item.path}
          onClick={onNavigate}
        />
      ))}
    </nav>
  );
}

interface _MenuItem {
  name: string;
  path: string;
  onClick?: () => void;
}

function MenuItem({ name, path, onClick }: _MenuItem) {
  return (
    <Link to={path} className="my-menu-item" onClick={() => onClick?.()}>
      {name}
    </Link>
  );
}
