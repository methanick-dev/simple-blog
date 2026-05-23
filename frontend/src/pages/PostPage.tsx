import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';
import type { Post } from '../types';
import { useAuth } from '../context/AuthContext';

export default function PostPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<Post>(`/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    navigate('/');
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!post) return null;

  const isAuthor = user?.id === post.author.id;

  return (
    <article>
      <Link to="/" className="text-blue-500 hover:underline text-sm">&larr; Back to posts</Link>
      <h1 className="text-3xl font-bold mt-4 mb-2">{post.title}</h1>
      <p className="text-gray-500 text-sm mb-6">
        by <span className="font-medium">{post.author.username}</span> &middot;{' '}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <div className="prose max-w-none whitespace-pre-wrap text-gray-800">{post.content}</div>
      {isAuthor && (
        <div className="flex gap-3 mt-8">
          <Link
            to={`/posts/${post.id}/edit`}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}
