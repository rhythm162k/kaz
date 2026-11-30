import { expect, test, vi } from 'vitest';
import { createSiteApi } from './api';

test('the static demo serves three articles and keeps contact local', async () => {
  const request = vi.fn<typeof fetch>();
  const api = createSiteApi(undefined, request);
  const posts = await api.listPosts();
  expect(posts).toHaveLength(3);
  expect(await api.getPost(posts[0].slug)).toMatchObject(posts[0]);
  expect(await api.getPost('missing')).toBeNull();
  expect(await api.sendContact({ email: 'demo@example.com', message: 'Hello' })).toBe('email-draft');
  expect(request).not.toHaveBeenCalled();
});

test('a configured API serves the blog and receives contact submissions', async () => {
  const post = { slug: 'demo', title: 'Demo', summary: 'Example', paragraphs: ['Article body'] };
  const message = { email: 'demo@example.com', message: 'Hello' };
  const request = vi.fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json([post]))
    .mockResolvedValueOnce(Response.json(post))
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  const api = createSiteApi('/api/', request);

  expect(await api.listPosts()).toHaveLength(1);
  expect(await api.getPost(post.slug)).toEqual(post);
  expect(await api.sendContact(message)).toBe('sent');
  expect(request).toHaveBeenNthCalledWith(1, '/api/blog/posts', { signal: undefined });
  expect(request).toHaveBeenNthCalledWith(2, '/api/blog/posts/demo', { signal: undefined });
  expect(request).toHaveBeenNthCalledWith(3, '/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });
});

test('a server failure is reported and does not fall back to sending an email draft', async () => {
  const request = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 }));
  const api = createSiteApi('/api', request);
  await expect(api.sendContact({ email: 'demo@example.com', message: 'Hello' })).rejects.toThrow('Could not send');
});
