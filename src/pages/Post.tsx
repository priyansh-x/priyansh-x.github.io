import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { formatDate, posts } from "@/content";

const Post = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = post ? `${post.title} · Priyansh Joshi` : "Priyansh Joshi";
    return () => {
      document.title = "Priyansh Joshi";
    };
  }, [post]);

  if (!post) return <Navigate to="/" replace />;

  return (
    <Layout>
      <article className="post">
        <h2 className="post-title">{post.title}</h2>
        <p className="meta">{formatDate(post.date)}</p>
        {post.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        <p className="back">
          <Link to="/">&larr; back</Link>
        </p>
      </article>
    </Layout>
  );
};

export default Post;
