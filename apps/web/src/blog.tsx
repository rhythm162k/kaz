import { useEffect, useState } from 'react';
import { SiteLayout } from './SiteLayout';
import { asset } from './assets';
import { demoPosts } from './demo-posts';
import { mountPage } from './mount-page';
import { siteApi, type BlogPost, type BlogSummary } from './api';
import './blog.css';

const routeSlug = document.body.dataset.blogSlug;
const slug = routeSlug ?? new URLSearchParams(window.location.search).get('post');
const siteRoot = routeSlug ? '../../' : '../';
const blogHome = siteRoot + 'blog/';
const staticSlugs = new Set(demoPosts.map((post) => post.slug));

type BlogState =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'list'; posts: BlogSummary[] }
  | { kind: 'article'; post: BlogPost | null; related: BlogSummary[] };

function articleHref(slug: string) {
  const encoded = encodeURIComponent(slug);
  return blogHome + (staticSlugs.has(slug) ? encoded + '/' : '?post=' + encoded);
}

function Cover({ cover, eager = false, decorative = false }: {
  cover?: BlogSummary['cover']; eager?: boolean; decorative?: boolean;
}) {
  if (!cover) return null;
  const src = asset(cover.src) ?? cover.src;
  return <img src={src} alt={decorative ? '' : cover.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

function PostMeta({ post }: { post: BlogSummary }) {
  const date = post.publishedAt ? new Date(post.publishedAt) : null;
  const dateLabel = date && Number.isFinite(date.valueOf())
    ? date.toLocaleDateString('en', { dateStyle: 'medium', timeZone: 'UTC' })
    : null;
  if (!post.category && !post.author && !dateLabel) return null;
  return <p className="blog-meta">
    {post.category && <span className="kicker">{post.category}</span>}
    {post.author && <span>{post.author}</span>}
    {dateLabel && <time dateTime={post.publishedAt}>{dateLabel}</time>}
  </p>;
}

function PostList({ posts, featured = false }: { posts: BlogSummary[]; featured?: boolean }) {
  const Heading = featured ? 'h2' : 'h3';
  return <ul className="blog-list" data-featured={featured || undefined}>
    {posts.map((post) => (
      <li key={post.slug}>
        <a className="blog-card" href={articleHref(post.slug)}>
          {post.cover && <div className="blog-card-photo"><Cover cover={post.cover} decorative /></div>}
          <div className="blog-card-copy">
            <PostMeta post={post} />
            <Heading>{post.title} <span className="link-arrow" aria-hidden="true">↗</span></Heading>
            <p>{post.summary}</p>
          </div>
        </a>
      </li>
    ))}
  </ul>;
}

function Blog() {
  const [state, setState] = useState<BlogState>({ kind: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      if (!slug) {
        const posts = await siteApi.listPosts(signal);
        if (!signal.aborted) setState({ kind: 'list', posts });
        return;
      }
      const [post, posts] = await Promise.all([
        siteApi.getPost(slug, signal),
        siteApi.listPosts(signal).catch(() => []),
      ]);
      if (signal.aborted) return;
      if (post) document.title = post.title + ' | Kaz Software';
      setState({ kind: 'article', post, related: posts.filter((item) => item.slug !== slug).slice(0, 2) });
    }
    load().catch(() => {
      if (!signal.aborted) setState({ kind: 'error' });
    });
    return () => controller.abort();
  }, []);

  return (
    <div className="wrap section blog-content">
      {slug ? (
        <a className="inline-link blog-return" href={blogHome}><span aria-hidden="true">←</span> All articles</a>
      ) : (
        <header className="blog-banner">
          <img src={asset('blog/engineering-insights.webp')} alt="" fetchPriority="high" />
          <h1>Engineering Insights</h1>
        </header>
      )}
      {state.kind === 'loading' && <p role="status">Loading…</p>}
      {state.kind === 'error' && <p role="alert">The blog could not be loaded. Please try again.</p>}
      {state.kind === 'list' && (
        <>
          {state.posts.length ? <PostList posts={state.posts} featured /> : <p>No articles have been published yet.</p>}
          <a className="inline-link blog-archive" href="https://www.kaz.com.bd/blog-kaz-software">Browse the original Kaz blog <span className="link-arrow" aria-hidden="true">↗</span></a>
        </>
      )}
      {state.kind === 'article' && (state.post ? (
        <>
          <article className="blog-article">
            <header className="blog-article-heading" data-cover={Boolean(state.post.cover) || undefined}>
              <Cover cover={state.post.cover} eager decorative />
              <PostMeta post={state.post} />
              <h1>{state.post.title}</h1>
            </header>
            <div className="blog-prose">
              <div className="blog-article-intro">
                <p className="blog-article-summary">{state.post.summary}</p>
                {state.post.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
              {state.post.sections?.map(({ title, paragraphs }) => (
                <section className="blog-article-section" key={title}>
                  <h2>{title}</h2>
                  <div>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
                </section>
              ))}
            </div>
          </article>
          {state.related.length > 0 && <section className="blog-related" aria-label="More articles">
            <h2>More articles</h2>
            <PostList posts={state.related} />
          </section>}
        </>
      ) : <h1>Article not found</h1>)}
    </div>
  );
}

mountPage(<SiteLayout siteRoot={siteRoot}><Blog /></SiteLayout>);
