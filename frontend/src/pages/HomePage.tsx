import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import type { Post } from '../types';

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<Post[]>('/posts')
      .then((res) => setPosts(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Latest Posts</h1>
      {posts.length === 0 && <p className="text-gray-500">No posts yet. Be the first to write one!</p>}
      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="border rounded-lg p-5 hover:shadow-md transition-shadow">
            <Link to={`/posts/${post.id}`}>
              <h2 className="text-xl font-semibold hover:text-blue-600">{post.title}</h2>
            </Link>
            <p className="text-gray-500 text-sm mt-1">
              by <span className="font-medium">{post.author.username}</span> &middot;{' '}
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
            <p className="text-gray-700 mt-2 line-clamp-2">{post.content}</p>
            <Link to={`/posts/${post.id}`} className="text-blue-500 text-sm mt-2 inline-block hover:underline">
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
