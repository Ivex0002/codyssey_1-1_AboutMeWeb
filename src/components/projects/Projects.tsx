import { useEffect, useState } from "react";
import { StoreMyGitRepo } from "../../store/StoreMyGitRepo";
import StateView from "../common/StateView";
import { PageButton } from "../buttons/PageButton";
import { useSearchParams } from "react-router-dom";
import { LanguagesDropdown } from "./LanguagesDropdown";

// todo : 언어별 필터링
// git api 요청 자체에서 언어별로 분류하면 응답 데이터 구조가 달라짐
// 따라서 간단하게 해당하는 언어만 시각적으로 강조시키는걸로 구현
export function Projects() {
  const { isLoading, error, repoData, fetchRepoData, currentPageLangs } =
    StoreMyGitRepo();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");

  function setPage(nextPage: number) {
    setSearchParams({ page: String(nextPage) });
  }

  useEffect(() => {
    fetchRepoData("ivex0002", page);
  }, [fetchRepoData, page]);

  if (isLoading) {
    return <StateView type="loading" />;
  }

  if (error) {
    return (
      <StateView
        type="error"
        description={error}
        onRetry={() => fetchRepoData("ivex0002", page)}
      />
    );
  }

  if (!repoData || repoData.length === 0) {
    return <StateView type="empty" />;
  }

  return (
    <>
      <LanguagesDropdown
        languages={["All", ...currentPageLangs]}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
      />
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {repoData.map((repo) => (
          <article
            key={repo.id}
            className={
              "rounded-xl border border-gray-200 p-5 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800" +
              emphasizeSelectedLan(selectedLanguage, repo.language)
            }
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

            <span className="flex items-center justify-between mb-2 gap-2 text-xs text-gray-500 dark:text-gray-400">
              languages : {repo.language}
            </span>

            <div className="flex items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
              <time dateTime={repo.updated_at}>
                updated_at :{" "}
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
      <PageButton currentPage={page} setPage={setPage} />
    </>
  );
}

function emphasizeSelectedLan(
  selectedLanguage: string,
  target: string | null,
): string {
  if (selectedLanguage.toLowerCase() === "all") return "";
  return selectedLanguage === target
    ? "border-violet-800 bg-violet-50 drop-shadow-lg hover:bg-violet-100 dark:border-violet-500 dark:bg-violet-950/30 dark:hover:bg-violet-950"
    : "";
}
