import { supabase } from './supabase';
import { withRevision } from './blogRevisions';

// Helper: fetch view counts for a list of blog IDs
async function fetchViewCounts(blogIds) {
  if (!blogIds || blogIds.length === 0) return {};
  try {
    const { data, error } = await client()
      .from('blog_views')
      .select('blog_id')
      .in('blog_id', blogIds);
    if (error || !data) return {};
    const counts = {};
    data.forEach(v => {
      counts[v.blog_id] = (counts[v.blog_id] || 0) + 1;
    });
    return counts;
  } catch {
    return {};
  }
}

const client = () => {
  if (!supabase) throw new Error('Supabase is not configured');
  return supabase;
};

export const blogService = {
  // Fetch all published blogs with optional filtering & search
  async getBlogs({ category, tag, search, limit = 10, page = 1 } = {}) {
    try {
      let query = client()
        .from('blogs')
        .select(`
          id, slug, title, excerpt, cover_image_url, reading_time_minutes, published_at, updated_at,
          category:blog_categories!category_id(name, slug),
          author:blog_authors(full_name, avatar_url)
        `, { count: 'exact' })
        .eq('status', 'published')
        .order('published_at', { ascending: false });

      if (category && category !== 'all') {
        query = query.eq('category_slug', category);
      }

      const from = (page - 1) * limit;
      // Search runs on the revised titles below, so fetch every match of the category first.
      query = search ? query.range(0, 199) : query.range(from, from + limit - 1);

      const { data, error, count } = await query;
      if (error) throw error;

      // Fetch view counts and merge
      const blogIds = (data || []).map(b => b.id);
      const viewCounts = await fetchViewCounts(blogIds);
      const dataWithViews = (data || []).map(b => ({
        ...withRevision(b),
        view_count: viewCounts[b.id] || 0,
      }));

      if (search) {
        const words = search.toLowerCase().split(/\s+/).filter(Boolean);
        const found = dataWithViews.filter((b) => {
          const text = `${b.title} ${b.excerpt}`.toLowerCase();
          return words.every((word) => text.includes(word));
        });
        return { data: found.slice(from, from + limit), count: found.length, error: null };
      }

      return { data: dataWithViews, count, error: null };
    } catch (error) {
      console.error('Error fetching blogs:', error.message);
      return { data: [], count: 0, error: error.message };
    }
  },

  // Fetch featured blogs
  async getFeaturedBlogs(limit = 3) {
    try {
      const { data, error } = await client()
        .from('blogs')
        .select(`
          id, slug, title, excerpt, cover_image_url, reading_time_minutes, published_at, updated_at,
          category:blog_categories!category_id(name, slug),
          author:blog_authors(full_name, avatar_url)
        `)
        .eq('status', 'published')
        .eq('is_featured', true)
        .order('published_at', { ascending: false })
        .limit(limit);
      if (error) throw error;

      // Fetch view counts and merge
      const blogIds = (data || []).map(b => b.id);
      const viewCounts = await fetchViewCounts(blogIds);
      const dataWithViews = (data || []).map(b => ({
        ...withRevision(b),
        view_count: viewCounts[b.id] || 0,
      }));

      return { data: dataWithViews, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  // Fetch single blog by slug
  async getBlogBySlug(slug) {
    try {
      const { data, error } = await client()
        .from('blogs')
        .select(`
          *,
          category:blog_categories!category_id(name, slug),
          author:blog_authors(full_name, avatar_url, bio, twitter_handle, github_handle)
        `)
        .eq('slug', slug)
        .eq('status', 'published')
        .single();
      if (error) throw error;

      // Fetch current view count
      const { count: viewCount } = await client()
        .from('blog_views')
        .select('*', { count: 'exact', head: true })
        .eq('blog_id', data.id);

      // Fetch current like count
      const { count: likeCount } = await client()
        .from('blog_likes')
        .select('*', { count: 'exact', head: true })
        .eq('blog_id', data.id);

      return { 
        data: { 
          ...withRevision(data),
          view_count: viewCount || 0,
          like_count: likeCount || 0
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Record a unique view
  async recordView(blogId, deviceId) {
    try {
      // Check if this device already viewed this blog in the database (optional fallback to localStorage)
      const { count } = await client()
        .from('blog_views')
        .select('*', { count: 'exact', head: true })
        .eq('blog_id', blogId)
        .eq('ip_address', deviceId); // Re-using ip_address column for device_id
        
      if (count === 0) {
        await client().from('blog_views').insert([{ blog_id: blogId, ip_address: deviceId }]);
        return true; // New view recorded
      }
      return false; // Already viewed
    } catch (error) {
      console.error('Error recording view:', error);
      return false;
    }
  },

  // Toggle Like status
  async toggleLike(blogId, deviceId) {
    try {
      // Check if already liked
      const { data: existingLike } = await client()
        .from('blog_likes')
        .select('id')
        .eq('blog_id', blogId)
        // Note: Using a generic 'device_id' string column instead of auth-restricted 'user_id'
        .eq('user_id', deviceId) 
        .single();

      if (existingLike) {
        // Unlike
        await client().from('blog_likes').delete().eq('id', existingLike.id);
        return { liked: false };
      } else {
        // Like
        await client().from('blog_likes').insert([{ blog_id: blogId, user_id: deviceId }]);
        return { liked: true };
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      return { error: error.message };
    }
  },

  // Check if current device has liked the blog
  async hasLiked(blogId, deviceId) {
    try {
      const { count } = await client()
        .from('blog_likes')
        .select('*', { count: 'exact', head: true })
        .eq('blog_id', blogId)
        .eq('user_id', deviceId);
      return count > 0;
    } catch (error) {
      return false;
    }
  },

  // Fetch related posts by same category
  async getRelatedBlogs(categorySlug, currentSlug, limit = 3) {
    try {
      const { data, error } = await client()
        .from('blogs')
        .select(`id, slug, title, excerpt, cover_image_url, reading_time_minutes, published_at, updated_at, category:blog_categories!category_id(name, slug)`)
        .eq('status', 'published')
        .eq('category_slug', categorySlug)
        .neq('slug', currentSlug)
        .limit(limit);
      if (error) throw error;

      // Fetch view counts and merge
      const blogIds = (data || []).map(b => b.id);
      const viewCounts = await fetchViewCounts(blogIds);
      const dataWithViews = (data || []).map(b => ({
        ...withRevision(b),
        view_count: viewCounts[b.id] || 0,
      }));

      return { data: dataWithViews, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  // Fetch all categories
  async getCategories() {
    try {
      const { data, error } = await client()
        .from('blog_categories')
        .select('id, name, slug')
        .order('name');
      if (error) throw error;
      return { data: data || [], error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },
};

// Paginate so search discovery does not stop at the Data API response limit.
export async function getAllBlogSlugs() {
  try {
    const posts = [];
    let from = 0;
    while (true) {
      const { data, error } = await client()
        .from('blogs')
        .select('slug, published_at, updated_at')
        .eq('status', 'published')
        .order('slug', { ascending: true })
        .range(from, from + 999);
      if (error) throw error;
      if (!data?.length) break;
      posts.push(...data.map(withRevision));
      // Advance by actual rows returned: projects can configure a limit below 1,000.
      from += data.length;
    }
    return posts;
  } catch {
    return [];
  }
}
