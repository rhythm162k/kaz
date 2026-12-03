import { useEffect, useState } from 'react';
import { SiteLayout } from './SiteLayout';
import { mountPage } from './mount-page';
import { siteApi, type BlogPost, type BlogSummary } from './api';
import './blog.css';

const slug = new URLSearchParams(window.location.search).get('post');

type BlogState =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'list'; posts: BlogSummary[] }
  | { kind: 'article'; post: BlogPost | null };

function Blog() {
  const [state, setState] = useState<BlogState>({ kind: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const load = slug
      ? siteApi.getPost(slug, signal).then((post) => setState({ kind: 'article', post }))
      : siteApi.listPosts(signal).then((posts) => setState({ kind: 'list', posts }));
    load.catch(() => {
      if (!signal.aborted) setState({ kind: 'error' });
    });
    return () => controller.abort();
  }, []);

  const article = state.kind === 'article' ? state.post : null;

  return (
    <div className="wrap section blog-content">
      {slug && <a className="inline-link" href="./"><span aria-hidden="true">←</span> All articles</a>}
      <h1>{article?.title ?? 'Engineering Insights'}</h1>
      {state.kind === 'loading' && <p role="status">Loading…</p>}
      {state.kind === 'error' && <p role="alert">The blog could not be loaded. Please try again.</p>}
      {state.kind === 'article' && !article && <p>This article could not be found.</p>}
      {article && (
        <article className="rich-text">
          <p className="lead">{article.summary}</p>
          {article.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </article>
      )}
      {state.kind === 'list' && (
        state.posts.length ? (
          <ul className="blog-list">
            {state.posts.map((post) => (
              <li key={post.slug}>
                <h2><a href={`?post=${encodeURIComponent(post.slug)}`}>{post.title} <span className="link-arrow" aria-hidden="true">↗</span></a></h2>
                <p>{post.summary}</p>
              </li>
            ))}
          </ul>
        ) : <p>No articles have been published yet.</p>
      )}
    </div>
  );
}

mountPage(<SiteLayout siteRoot="../"><Blog /></SiteLayout>);
