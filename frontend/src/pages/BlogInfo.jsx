import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import GradientBackground from "../components/BlogPage/GradientBackground";
import Navbar from "../components/BlogPage/Navbar";
import ArticleHeader from "../components/BlogPage/ArticleHeader";
import RelatedArticlesVertical from "../components/BlogPage/RelatedArticlesVertical";
import { apiFetch } from "../api";
import "../index.css"; // щоб клас hide-scrollbar працював
import ShareButtons from "../components/BlogPage/ShareButtons";

/**
 * BlogInfo
 *
 * Detail page for a single blog post. Reads the post `id` from the route params,
 * loads post content and comments via `apiFetch`, and displays them in the left column.
 * The right column contains related articles (RelatedArticlesVertical).
 */
export default function BlogInfo() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    if (!id) return;
    setLoading(true);
    setError(null);
    (async () => {
      try {
        const data = await apiFetch(`/posts/${id}`);
        if (!mounted) return;
        setPost({ id: data.id, title: data.title, body: data.body });
        setComments(data.comments || []);
      } catch (err) {
        console.error("Failed to load post", err);
        if (err.status === 401) {
          navigate("/Signin");
          return;
        }
        setError(err.message || "Failed to load post");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, [id, navigate]);

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <GradientBackground />
      <div className="relative">
        <Navbar />
      </div>

      {/* Main Content Container - Two Column Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-2 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,_0.65fr)_minmax(260px,_0.35fr)] gap-10">
          
          {/* Left Column - Main Article */}
          <div className="w-full pr-2 max-h-[calc(100vh-140px)] overflow-y-auto hide-scrollbar">
            {loading && <div className="py-4">Loading...</div>}
            {error && <div className="py-4 text-red-500">{error}</div>}

            <div className="mt-4">
              <h2 className="text-2xl font-bold mb-4 whitespace-pre-line leading-tight">
                {post ? post.title : ""}
              </h2>
              <p className="text-gray-700 mb-6 text-[15px] leading-relaxed">
                {post ? post.body : ""}
              </p>
            </div>
            <div className="mt-4">
              <ShareButtons centered={false} />
            </div>
            <section className="mt-8">
              <h3 className="text-base font-semibold mb-4">Comments</h3>
              {comments.length === 0 && (
                <p className="text-sm text-gray-500">No comments</p>
              )}
              <div className="space-y-5">
                {comments.map((c) => (
                  <div key={c.id} className="p-4 bg-white border rounded-xl shadow-sm">
                    <div className="text-xs text-gray-500 mb-1">{c.email}</div>
                    <div className="text-sm font-semibold mb-1">{c.name}</div>
                    <div className="text-sm text-gray-700">{c.body}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Related Articles */}
          <div className="lg:sticky lg:top-16 self-start overflow-auto hide-scrollbar">
            <RelatedArticlesVertical
              width="300px"
              maxHeight="calc(100vh - 160px)"
              stickyTop="4rem"
              sticky
              hide-scriollbar
            />
          </div>

        </div>
      </div>
    </div>
  );
}
