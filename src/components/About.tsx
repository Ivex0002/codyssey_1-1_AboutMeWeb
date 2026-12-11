export function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-4xl space-y-8 px-6 py-20"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium tracking-widest text-violet-500">
          ABOUT ME
        </p>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          저를 소개합니다.
        </h2>
      </div>

      <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">
        <p>
          웹 기술을 활용해 아이디어를 실제 동작하는 서비스로 구현하는 데 관심이
          있습니다.
        </p>
        <p>
          단순히 기능을 구현하는 것에 그치지 않고, 코드의 구조와 재사용성,
          사용자 경험까지 고려하며 개발하려고 노력합니다.
        </p>
        <p>
          새로운 기술과 도구를 직접 실험하고, 그 과정에서 얻은 경험을 프로젝트에
          적용하며 꾸준히 성장하고 있습니다.
        </p>
      </div>
    </section>
  );
}
