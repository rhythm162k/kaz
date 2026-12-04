import { demoPosts } from './demo-posts';

export type BlogSummary = {
  slug: string;
  title: string;
  summary: string;
  category?: string;
  author?: string;
  publishedAt?: string;
  cover?: { src: string; alt: string };
};

export type BlogPost = BlogSummary & {
  paragraphs: string[];
  sections?: { title: string; paragraphs: string[] }[];
};
export type ContactMessage = { email: string; message: string };

export function createSiteApi(baseUrl?: string, request: typeof fetch = fetch) {
  const base = baseUrl?.trim().replace(/\/+$/, '');

  return {
    async listPosts(signal?: AbortSignal): Promise<BlogSummary[]> {
      if (!base) return demoPosts.map(({ paragraphs: _paragraphs, sections: _sections, ...summary }) => summary);
      const response = await request(`${base}/blog/posts`, { signal });
      if (!response.ok) throw new Error('Could not load the blog.');
      return response.json();
    },

    async getPost(slug: string, signal?: AbortSignal): Promise<BlogPost | null> {
      if (!base) return demoPosts.find((post) => post.slug === slug) ?? null;
      const response = await request(`${base}/blog/posts/${encodeURIComponent(slug)}`, { signal });
      if (response.status === 404) return null;
      if (!response.ok) throw new Error('Could not load this article.');
      return response.json();
    },

    async sendContact(message: ContactMessage): Promise<'sent' | 'email-draft'> {
      if (!base) return 'email-draft';
      const response = await request(`${base}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
      });
      if (!response.ok) throw new Error('Could not send your message.');
      return 'sent';
    },
  };
}

export const siteApi = createSiteApi(import.meta.env.VITE_API_BASE_URL);
