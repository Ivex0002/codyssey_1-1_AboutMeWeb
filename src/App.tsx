import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Init } from "./init/Init";
import { MainLayout } from "./components/MainLayout";
import { routes } from "./routes/route";

export function App() {
  return (
    <>
      <Init />
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            {routes.map(({ path, component: Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
