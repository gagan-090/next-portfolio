import { blogRevisions } from '@/data/blogRevisions';

// The rewritten text is used until the post is edited in Supabase after the revision date.
export const isRevised = (post) => {
  const revision = post && blogRevisions[post.slug];
  return Boolean(revision) && !(new Date(post.updated_at) > new Date(revision.updated_at));
};

export const withRevision = (post) => (isRevised(post) ? { ...post, ...blogRevisions[post.slug] } : post);
