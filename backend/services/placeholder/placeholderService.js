const BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * placeholderService
 *
 * Small wrapper around jsonplaceholder.typicode.com used for demo data.
 */
// Fetch all posts
async function getPosts() {
  const res = await fetch(`${BASE_URL}/posts`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  return await res.json();
}

// Fetch single post by id
/**
 * getPostById
 * @param {number} id
 */
async function getPostById(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}`);
  if (!res.ok) throw new Error("Failed to fetch post");
  return await res.json();
}

// Return posts sorted by id (ascending)
/**
 * getSortedPosts
 * @param {number} [limit]
 */
async function getSortedPosts(limit) {
  const posts = await getPosts();
  posts.sort((a, b) => a.id - b.id);
  if (typeof limit === "number") return posts.slice(0, limit);
  return posts;
}

// Fetch all comments or comments by postId
/**
 * getComments
 * @param {number} [postId]
 */
async function getComments(postId) {
  const url = postId
    ? `${BASE_URL}/posts/${postId}/comments`
    : `${BASE_URL}/comments`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch comments");
  return await res.json();
}

module.exports = { getPosts, getPostById, getSortedPosts, getComments };
