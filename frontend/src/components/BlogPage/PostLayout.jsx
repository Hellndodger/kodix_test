import React from 'react';
import RelatedArticlesVertical from './RelatedArticlesVertical';

/**
 * PostLayout
 *
 * Reusable two-column layout for showing a post (left) and related content (right).
 * Props:
 *  - post: the post object to render
 *  - comments: array of comments to display below the post
 *  - loading: boolean loading indicator
 *  - error: optional error message
 */
export default function PostLayout({ post, comments = [], loading, error }) {
  return (
    <div className="relative z-10 max-w-6xl mx-auto px-3 pt-6 pb-0 h-[calc(100vh-88px)] overflow-hidden">
      <div className="grid grid-cols-[1fr,300px] gap-6 h-full">
        <div className="max-w-3xl h-full overflow-auto pr-4">
          {loading && <div className="py-8">Loading post...</div>}
          {error && <div className="py-8 text-red-500">{error}</div>}
          {!loading && post && (
            <article className="pb-8">
              <p className="text-xs text-gray-500 mb-2">Post #{post.id}</p>
              <h1 className="text-xl lg:text-2xl font-bold text-black mb-3">{post.title}</h1>
              <p className="text-gray-700 mb-6">{post.body}</p>

              <section className="mt-6">
                <h3 className="text-sm font-semibold mb-3">Comments</h3>
                {comments.length === 0 && <p className="text-sm text-gray-500">No comments</p>}
                <div className="space-y-4">
                  {comments.map((c) => (
                    <div key={c.id} className="p-4 bg-white border rounded-md">
                      <div className="text-xs text-gray-500 mb-1">{c.email}</div>
                      <div className="text-sm font-semibold mb-1">{c.name}</div>
                      <div className="text-sm text-gray-700">{c.body}</div>
                    </div>
                  ))}
                </div>
              </section>
            </article>
          )}
        </div>

        <div className="h-full ">
          <div className="sticky top-6 h-[calc(100vh-120px)] overflow-auto ">
            <RelatedArticlesVertical />
          </div>
        </div>
      </div>
    </div>
  );
}
