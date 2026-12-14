import { ArrowUp } from "lucide-react";

interface TopButtonProps {
  scrollTarget: HTMLDivElement | null;
}

export function TopButton({ scrollTarget }: TopButtonProps) {
  return (
    <button
      type="button"
      onClick={() => scrollTarget?.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="맨 위로 이동"
      className="fixed bottom-6 right-6 z-50 flex size-12 cursor-pointer items-center justify-center rounded-full bg-violet-600 text-white shadow-lg transition-colors hover:bg-violet-700"
    >
      <ArrowUp size={24} />
    </button>
  );
}
