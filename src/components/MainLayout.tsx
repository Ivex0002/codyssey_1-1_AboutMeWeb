import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Background } from "./Background";
import { WhiteRoundBox } from "./RoundBox";
import { SmoothScroll } from "./common/SmoothScroll";
import { TopButton } from "./buttons/TopButton";
import { useState } from "react";

export function MainLayout() {
  const [scrollTarget, setScrollTarget] = useState<HTMLDivElement | null>(null);

  return (
    <div className="fixed inset-0 isolate">
      <Background />

      <SmoothScroll
        ref={setScrollTarget}
        className="relative h-full scrollbar-transparent"
      >
        <div className="mx-auto flex w-full flex-col px-4 pb-4 sm:px-6 md:px-8 lg:px-12 xl:max-w-7xl 2xl:max-w-[1600px]">
          <Header />

          <WhiteRoundBox>
            <Outlet />
          </WhiteRoundBox>

          <Footer />
        </div>
        <TopButton scrollTarget={scrollTarget} />
      </SmoothScroll>
    </div>
  );
}
