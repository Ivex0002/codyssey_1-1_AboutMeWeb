import { Link } from "react-router-dom";
import { routes } from "../../routes/route";

export function MyMenu() {
  return (
    <nav>
      {routes.map((item) => (
        <MenuItem key={item.path} name={item.name} path={item.path} />
      ))}
    </nav>
  );
}

interface _MenuItem {
  name: string;
  path: string;
}

function MenuItem({ name, path }: _MenuItem) {
  return (
    <Link to={path} className="my-menu-item">
      {name}
    </Link>
  );
}
