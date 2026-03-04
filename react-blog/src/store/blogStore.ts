import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { postsApi, type Post } from '../api/posts';

export interface Comment {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: string;
  postId: string;
}

interface BlogState {
  posts: Post[];
  currentPost: Post | null;
  isLoading: boolean;
  searchQuery: string;
  selectedCategory: string;
  
  // Actions
  setPosts: (posts: Post[]) => void;
  loadPosts: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
  }) => Promise<void>;
  loadPost: (id: string) => Promise<void>;
  addPost: (post: {
    title: string;
    content: string;
    category: string;
    tags: string[];
  }) => Promise<void>;
  updatePost: (id: string, post: {
    title: string;
    content: string;
    category: string;
    tags: string[];
  }) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  setCurrentPost: (post: Post | null) => void;
  likePost: (id: string) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  
  // Computed
  filteredPosts: () => Post[];
}

export const useBlogStore = create<BlogState>()(
  persist(
    (set, get) => ({
      posts: [],
      currentPost: null,
      isLoading: false,
      searchQuery: '',
      selectedCategory: 'all',

      setPosts: (posts) => set({ posts }),

      loadPosts: async (params) => {
        set({ isLoading: true });
        try {
          const response = await postsApi.getPosts(params);
          const fetched = response.posts ?? [];
          if (fetched.length > 0) {
            set({ posts: fetched, isLoading: false });
          } else {
            set({ isLoading: false });
          }
        } catch (error) {
          console.error('Failed to load posts:', error);
          set({ isLoading: false });
        }
      },

      loadPost: async (id) => {
        set({ isLoading: true });
        try {
          const post = await postsApi.getPost(id);
          set({ currentPost: post, isLoading: false });
        } catch (error) {
          console.error('Failed to load post:', error);
          set({ isLoading: false });
        }
      },

      addPost: async (post) => {
        try {
          const newPost = await postsApi.createPost(post);
          set((state) => ({ posts: [newPost, ...state.posts] }));
        } catch (error) {
          console.error('Failed to create post:', error);
          throw error;
        }
      },

      updatePost: async (id, post) => {
        try {
          const updatedPost = await postsApi.updatePost(id, post);
          set((state) => ({
            posts: state.posts.map((p) => p.id === id ? updatedPost : p),
          }));
        } catch (error) {
          console.error('Failed to update post:', error);
          throw error;
        }
      },

      deletePost: async (id) => {
        try {
          await postsApi.deletePost(id);
          set((state) => ({
            posts: state.posts.filter((post) => post.id !== id),
          }));
        } catch (error) {
          console.error('Failed to delete post:', error);
        }
      },

      setCurrentPost: (post) => set({ currentPost: post }),

      likePost: async (id) => {
        try {
          const response = await postsApi.likePost(id);
          set((state) => ({
            posts: state.posts.map((post) =>
              post.id === id ? { ...post, likes: response.likes } : post
            ),
          }));
        } catch (error) {
          console.error('Failed to like post:', error);
        }
      },

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedCategory: (category) => set({ selectedCategory: category }),

      filteredPosts: () => {
        const { posts, searchQuery, selectedCategory } = get();
        return posts.filter((post) => {
          const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                               post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                               post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
          
          const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
          
          return matchesSearch && matchesCategory;
        });
      },
    }),
    {
      name: 'blog-storage',
      partialize: (state) => ({ 
        posts: state.posts,
        searchQuery: state.searchQuery,
        selectedCategory: state.selectedCategory
      }),
    }
  )
);