import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../homepage/styles.css';
import wordmark from '../homepage/assets/kaz-wordmark.png';
import { siteApi, type BlogPost, type BlogSummary } from './api';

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
    <>
      <header className="site-header">
        <div className="wrap blog-header">
          <a className="wordmark" href="../" aria-label="Kaz Software home">
            <img src={wordmark} alt="" width={716} height={206} />
          </a>
          <a className="inline-link" href={slug ? './' : '../'}>{slug ? 'All articles' : 'Back to home'}</a>
        </div>
      </header>
      <main className="wrap section blog-content">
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
                  <h2><a href={`?post=${encodeURIComponent(post.slug)}`}>{post.title}</a></h2>
                  <p>{post.summary}</p>
                </li>
              ))}
            </ul>
          ) : <p>No articles have been published yet.</p>
        )}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Blog />);
