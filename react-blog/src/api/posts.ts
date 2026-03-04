import api from './axios';

export interface Post {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  coverImage?: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  views: number;
  likes: number;
  createdAt: string;
  updatedAt: string;
  comments?: Comment[];
}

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

export interface PostsResponse {
  posts: Post[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface CommentsResponse {
  comments: Comment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export const postsApi = {
  getPosts: async (params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    author?: string;
    sort?: 'latest' | 'popular';
  }): Promise<PostsResponse> => {
    const response = await api.get('/posts', { params });
    return response.data;
  },

  getPost: async (id: string): Promise<Post> => {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },

  createPost: async (post: {
    title: string;
    content: string;
    category: string;
    tags: string[];
  }): Promise<Post> => {
    const response = await api.post('/posts', post);
    return response.data;
  },

  updatePost: async (id: string, post: {
    title: string;
    content: string;
    category: string;
    tags: string[];
  }): Promise<Post> => {
    const response = await api.put(`/posts/${id}`, post);
    return response.data;
  },

  deletePost: async (id: string): Promise<void> => {
    await api.delete(`/posts/${id}`);
  },

  likePost: async (id: string): Promise<{ likes: number }> => {
    const response = await api.post(`/posts/${id}/like`);
    return response.data;
  },

  getComments: async (postId: string, params?: {
    page?: number;
    limit?: number;
  }): Promise<CommentsResponse> => {
    const response = await api.get(`/comments/post/${postId}`, { params });
    return response.data;
  },

  createComment: async (comment: {
    content: string;
    postId: string;
  }): Promise<Comment> => {
    const response = await api.post('/comments', comment);
    return response.data;
  },

  updateComment: async (id: string, content: string): Promise<Comment> => {
    const response = await api.put(`/comments/${id}`, { content });
    return response.data;
  },

  deleteComment: async (id: string): Promise<void> => {
    await api.delete(`/comments/${id}`);
  },
};