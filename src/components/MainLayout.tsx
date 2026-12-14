import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Background } from "./Background";
import { WhiteRoundBox } from "./WhiteRoundBox";
import { SmoothScroll } from "./common/SmoothScroll";

export function MainLayout() {
  return (
    <div className="fixed inset-0 isolate">
      <Background />

      <SmoothScroll className="relative h-full scrollbar-transparent">
        <div className="flex flex-col w-full min-w-[1600px] px-50 pb-4">
          <Header />

          <WhiteRoundBox>
            <Outlet />
          </WhiteRoundBox>

          <Footer />
        </div>
      </SmoothScroll>
    </div>
  );
}
