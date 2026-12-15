import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { MainLayout } from "./components/MainLayout";
import { routes } from "./routes/route";

export function App() {
  return (
    <BrowserRouter basename="/codyssey_1-1_AboutMeWeb">
      <Routes>
        <Route element={<MainLayout />}>
          {routes.map(({ path, component: Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
