import { StoreMyGitRepo } from "../store/StoreMyGitRepo";

export function Init() {
  const { fetchRepoData } = StoreMyGitRepo();
  fetchRepoData("ivex0002");
  return <></>;
}
