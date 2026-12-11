import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Background } from "./Background";
import { WhiteRoundBox } from "./WhiteRoundBox";

export function MainLayout() {
  return (
    <div className="fixed inset-0 isolate">
      <Background />

      <div className="relative h-full overflow-x-hidden overflow-y-auto scrollbar-transparent">
        <div className="flex flex-col w-full min-w-[1600px] px-50 pb-4">
          <Header />

          <WhiteRoundBox>
            <Outlet />
          </WhiteRoundBox>

          <Footer />
        </div>
      </div>
    </div>
  );
}
