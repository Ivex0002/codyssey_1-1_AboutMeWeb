import { StoreMyGitRepo } from "../../store/StoreMyGitRepo";
import StateView from "../common/StateView";

// 부드러운 스크롤
export function Projects() {
  const { isLoading, error, repoData, fetchRepoData } = StoreMyGitRepo();

  if (isLoading) {
    return <StateView type="loading" />;
  }

  if (error) {
    return (
      <StateView
        type="error"
        description={error}
        onRetry={() => fetchRepoData("ivex0002")}
      />
    );
  }

  if (!repoData || repoData.length === 0) {
    return <StateView type="empty" />;
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repoData.map((repo) => (
        <article
          key={repo.id}
          className="rounded-xl border border-gray-200 p-5 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="truncate font-semibold text-gray-900 dark:text-gray-100">
              {repo.name}
            </h3>
            <span className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
              ★ {repo.stargazers_count}
            </span>
          </div>

          <p className="mb-4 min-h-10 text-sm text-gray-600 dark:text-gray-400">
            {repo.description ?? "설명이 없습니다."}
          </p>

          <div className="flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
            <time dateTime={repo.updated_at}>
              {new Date(repo.updated_at).toLocaleDateString("ko-KR")}
            </time>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-violet-600 hover:underline dark:text-violet-400"
            >
              GitHub 방문
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
