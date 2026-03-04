import { create } from 'zustand';
import { postsApi, type Post } from '../api/posts';

interface ArchiveState {
  posts: Post[];
  activeCategory: string;
  sort: 'latest' | 'popular';
  page: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;

  setCategory: (category: string) => void;
  setSort: (sort: 'latest' | 'popular') => void;
  loadPage: (page: number) => Promise<void>;
  loadNextPage: () => Promise<void>;
  reset: () => void;
}

const LIMIT = 6;

export const useArchiveStore = create<ArchiveState>((set, get) => ({
  posts: [],
  activeCategory: 'all',
  sort: 'latest',
  page: 1,
  totalPages: 1,
  isLoading: false,
  error: null,

  setCategory: (category) => {
    set({ activeCategory: category, posts: [], page: 1, error: null });
    get().loadPage(1);
  },

  setSort: (sort) => {
    set({ sort, posts: [], page: 1, error: null });
    get().loadPage(1);
  },

  loadPage: async (page) => {
    const { activeCategory, sort } = get();
    set({ isLoading: true, error: null });
    try {
      const response = await postsApi.getPosts({
        page,
        limit: LIMIT,
        category: activeCategory === 'all' ? undefined : activeCategory,
        sort,
      });
      const fetched = response.posts ?? [];
      set((state) => ({
        posts: page === 1 ? fetched : [...state.posts, ...fetched],
        page,
        totalPages: response.pagination.pages,
        isLoading: false,
      }));
    } catch {
      set({ isLoading: false, error: '포스트를 불러오지 못했습니다.' });
    }
  },

  loadNextPage: () => {
    const { page, totalPages } = get();
    if (page < totalPages) {
      return get().loadPage(page + 1);
    }
    return Promise.resolve();
  },

  reset: () => {
    set({ posts: [], activeCategory: 'all', sort: 'latest', page: 1, totalPages: 1, isLoading: false, error: null });
  },
}));
