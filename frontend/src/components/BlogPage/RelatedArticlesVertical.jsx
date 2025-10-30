import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from '../../api';
import { useAuth } from '../../auth/useAuth';

/**
 * RelatedArticlesVertical
 *
 * Vertical list of related articles with an internal scroll. Accepts presentation props:
 *  - width: CSS width string for the container (e.g. '320px')
 *  - maxHeight: CSS max-height used for the scrollable list
 *  - stickyTop: top offset for sticky positioning
 *  - sticky: boolean to enable/disable sticky behavior
 *  - onSelect: optional callback to handle item selection instead of navigating
 */
export default function RelatedArticlesVertical({
  onSelect,
  width = '260px',
  maxHeight = 'calc(100vh - 220px)',
  stickyTop = '1rem',
  sticky = true,
}) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await apiFetch('/posts?limit=6');
        if (mounted) setPosts(data);
      } catch (err) {
        console.error('Failed to load related posts', err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  const handleArticleClick = (id) => {
    if (typeof onSelect === 'function') {
      onSelect(id);
      window.scrollTo(0, 0);
      return;
    }
    if (!isAuthenticated) return navigate('/Signin');
    navigate(`/BlogInfo/${id}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="px-2" style={{ width }}>
      <div className={sticky ? 'lg:sticky lg:self-start' : ''} style={sticky ? { top: stickyTop } : undefined}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.762 0-5 2.239-5 5v14c0 2.761 2.238 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
          <h3 className="text-sm font-semibold text-black">Related Articles</h3>
        </div>
        <button className="px-3 py-1 bg-white border border-green-200 text-green-700 text-sm rounded-full shadow-sm">Read more</button>
      </div>

        <div className="space-y-4 overflow-auto pr-1" style={{ maxHeight }}>
        {loading && <div className="text-sm text-gray-500">Loading...</div>}
        {!loading && posts.map((post) => (
          <div key={post.id} className="flex items-start gap-3 p-2 rounded-md hover:bg-white/60 cursor-pointer" onClick={() => handleArticleClick(post.id)}>
            <div className="w-20 h-14 bg-gray-200 rounded-md flex-shrink-0"></div>
            <div className="flex-1">
              <p className="text-[10px] text-green-500 mb-1 font-medium">WEDNESDAY 12, MARCH 2024</p>
              <h4 className="text-sm font-semibold text-black leading-tight mb-1 line-clamp-2">{post.title}</h4>
              <p className="text-xs text-gray-600 line-clamp-2">{post.body}</p>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
