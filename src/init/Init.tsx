import { useEffect } from "react";
import { StoreMyGitRepo } from "../store/StoreMyGitRepo";

export function Init() {
  const { fetchRepoData, repoData } = StoreMyGitRepo();

  useEffect(() => {
    if (repoData.length > 0) return;
    fetchRepoData("ivex0002");
  }, [fetchRepoData]);
  return null;
}
