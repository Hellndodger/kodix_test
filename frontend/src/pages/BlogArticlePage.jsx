import React from "react";
import GradientBackground from "../components/BlogPage/GradientBackground";
import Navbar from "../components/BlogPage/Navbar";
import FeaturedBadge from "../components/BlogPage/FeaturedBadge";
import ArticleHeader from "../components/BlogPage/ArticleHeader";
import FeaturedImage from "../components/BlogPage/FeaturedImage";
import ShareButtons from "../components/BlogPage/ShareButtons";
import RelatedArticles from "../components/BlogPage/RelatedArticles";

/**
 * BlogArticlePage
 *
 * Page that composes the main blog article listing / layout. Uses smaller components
 * such as PostLayout and RelatedArticles to present the article list and details.
 */
export default function BlogArticlePage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <GradientBackground />
      <div className="relative">
        <Navbar />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-1">
        <FeaturedBadge />

        <div className="bg-transparent max-w-6xl mx-auto text-center">
          <ArticleHeader />
        </div>

        <div className="max-w-4xl mx-auto mt-6">
          <FeaturedImage />
          <div className="mt-4 flex justify-center">
            <ShareButtons />
          </div>
        </div>

        <div className="mt-20">
          <RelatedArticles />
        </div>
      </main>
    </div>
  );
}
