import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from '../../api';
import { useAuth } from '../../auth/useAuth';

/**
 * RelatedArticles
 *
 * Horizontal cards list used on the blog index page. Fetches a small set of posts
 * and navigates to the detailed view when an item is clicked (requires auth).
 */
export default function RelatedArticles() {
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
        console.error('Failed to load posts', err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  const handleArticleClick = (id) => {
    if (!isAuthenticated) return navigate('/Signin');
    navigate(`/BlogInfo/${id}`);
  };

  if (loading) return <div className="py-8">Loading...</div>;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-6 min-w-max">
          {posts.map((post) => (
            <div
              key={post.id}
              onClick={() => handleArticleClick(post.id)}
              className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer w-[240px] shrink-0"
            >
              <div className="bg-gray-200 h-28"></div>
              <div className="p-4">
                <p className="text-[10px] text-gray-500 mb-1">Post #{post.id}</p>
                <h3 className="text-sm font-semibold text-black mb-1">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {post.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
