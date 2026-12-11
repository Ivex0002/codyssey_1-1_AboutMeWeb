import { create } from "zustand";
import axios from "axios";

export interface RepoItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  updated_at: string;
}
interface MyGitRepo {
  repoData: RepoItem[];
  isLoading: boolean;
  error: string | null;
  fetchRepoData: (username: string) => Promise<void>;
}

export const StoreMyGitRepo = create<MyGitRepo>((set) => ({
  repoData: [],
  isLoading: false,
  error: null,

  fetchRepoData: async (username) => {
    set({ isLoading: true, error: null });

    try {
      const response = await axios.get<RepoItem[]>(
        `https://api.github.com/users/${username}/repos`,
        {
          params: {
            sort: "updated",
            per_page: 15,
          },
        },
      );
      set({ repoData: response.data, isLoading: false });
    } catch (err) {
      set({
        error: `저장소 목록을 불러오는 데 실패했습니다:${err}`,
        isLoading: false,
      });
    }
  },
}));
