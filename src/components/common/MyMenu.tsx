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
    <a href={path} className="block rounded-lg px-4 py-2 hover:bg-gray-100">
      {name}
    </a>
  );
}
