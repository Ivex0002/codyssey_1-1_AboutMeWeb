import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Background } from "./Background";
import { WhiteRoundBox } from "./WhiteRoundBox";

export function MainLayout() {
  return (
    <>
      <Background />
      <div className="absolute inset-0 overflow-x-hidden overflow-y-auto scrollbar-transparent">
        <div className="flex flex-col w-screen pb-4 px-50 min-w-400">
          <Header />
          <WhiteRoundBox>
            <Outlet />
          </WhiteRoundBox>
          <Footer />
        </div>
      </div>
    </>
  );
}
