import { useEffect } from "react";
import { StoreMyGitRepo } from "../store/StoreMyGitRepo";

export function Init() {
  const { fetchRepoData } = StoreMyGitRepo();

  useEffect(() => {
    fetchRepoData("ivex0002");
  }, [fetchRepoData]);
  return null;
}
