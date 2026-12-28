import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { blogRevisions } from '@/data/blogRevisions';

// Server only: adds the article text from content/blog/<slug>.md to a revised post.
export async function withRevisedContent(post) {
  const revision = post && blogRevisions[post.slug];
  if (!revision || post.updated_at !== revision.updated_at) return post;
  const content = await readFile(path.join(process.cwd(), 'content', 'blog', `${post.slug}.md`), 'utf8');
  return { ...post, content };
}
