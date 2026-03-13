import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export type Platform = 'twitter' | 'linkedin' | 'instagram';
export type PostStatus = 'pending' | 'approved' | 'rejected' | 'published';

export interface Post {
  id: string;
  user_id: string;
  content: string;
  platform: Platform;
  status: PostStatus;
  is_ai_generated: boolean;
  created_at: string;
  updated_at: string;
  profiles?: {
    full_name: string;
  };
}

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isManager } = useAuth();

  const fetchPosts = useCallback(async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          profiles (
            full_name
          )
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setPosts(data as Post[]);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchPosts();
    }
  }, [user, fetchPosts]);

  const addPost = async (
    content: string,
    platform: Platform,
    isAiGenerated: boolean
  ) => {
    if (!user) return;

    try {
      const { error } = await supabase.from('posts').insert({
        user_id: user.id,
        content,
        platform,
        status: 'pending' as PostStatus,
        is_ai_generated: isAiGenerated,
      });

      if (error) throw error;
      await fetchPosts();
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  };

  const updatePostStatus = async (postId: string, status: PostStatus) => {
    try {
      const { error } = await supabase
        .from('posts')
        .update({ status })
        .eq('id', postId);

      if (error) throw error;
      await fetchPosts();
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  };

  const getMyPosts = () => {
    if (!user) return [];
    return posts.filter((post) => post.user_id === user.id);
  };

  const getPendingPosts = () => {
    return posts.filter((post) => post.status === 'pending');
  };

  const getVisiblePosts = () => {
    if (isManager) return posts;
    return getMyPosts();
  };

  return {
    posts,
    loading,
    addPost,
    updatePostStatus,
    getMyPosts,
    getPendingPosts,
    getVisiblePosts,
    refetch: fetchPosts,
  };
}
