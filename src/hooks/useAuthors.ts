import { useState, useEffect } from 'react';
import { supabase, Author } from '../lib/supabase';

export function useAuthors() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAuthors = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('authors')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAuthors(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createAuthor = async (authorData: Omit<Author, 'id' | 'created_at' | 'updated_at' | 'story_count' | 'total_reads' | 'total_comments' | 'is_featured'>) => {
    try {
      const { data, error } = await supabase
        .from('authors')
        .insert([authorData])
        .select()
        .single();

      if (error) throw error;
      await fetchAuthors(); // Refresh the list
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'An error occurred' };
    }
  };

  const updateAuthor = async (id: string, updates: Partial<Author>) => {
    try {
      const { data, error } = await supabase
        .from('authors')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      await fetchAuthors(); // Refresh the list
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'An error occurred' };
    }
  };

  const deleteAuthor = async (id: string) => {
    try {
      const { error } = await supabase
        .from('authors')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchAuthors(); // Refresh the list
      return { error: null };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'An error occurred' };
    }
  };

  const getAuthorByUsername = (username: string): Author | undefined => {
    return authors.find(author => author.username === username);
  };

  const getFeaturedAuthors = (): Author[] => {
    return authors.filter(author => author.is_featured).slice(0, 8);
  };

  // Function to refresh author statistics
  const refreshAuthorStats = async () => {
    try {
      // Call the function to update all author statistics
      await supabase.rpc('update_all_author_statistics');
      // Refresh the authors list
      await fetchAuthors();
    } catch (err) {
      console.error('Error refreshing author stats:', err);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  return {
    authors,
    loading,
    error,
    fetchAuthors,
    createAuthor,
    updateAuthor,
    deleteAuthor,
    getAuthorByUsername,
    getFeaturedAuthors,
    refreshAuthorStats,
  };
}