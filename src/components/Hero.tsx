import { MyMenu } from "./common/MyMenu";
import { useTypewriter } from "./common/useTypewriter";

export function Hero() {
  const title = useTypewriter("안녕하세요, 김가람입니다.", 120);

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="space-y-3">
        <p className="text-sm font-medium tracking-widest text-violet-500">
          나를 소개하는 웹 페이지 프로젝트 입니다
        </p>

        <h1 className="text-4xl font-bold text-gray-900 sm:text-6xl dark:text-white">
          {title}
          <span className="ml-1 inline-block h-[0.85em] w-0.5 translate-y-[-0.1em] animate-[blink_1s_step-end_infinite] bg-black align-middle" />
        </h1>

        <p className="mx-auto max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-400">
          새로운 기술을 배우고 직접 구현하는 과정을 즐깁니다.
          <br />
          지금까지 진행한 프로젝트와 개발 기록을 소개합니다.
        </p>
      </div>

      {/* 디자인 없음 > 추후에 추가 */}
      <MyMenu />
    </section>
  );
}
