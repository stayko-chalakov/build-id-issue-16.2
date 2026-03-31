import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps } from 'next';

interface Post {
  slug: string;
  title: string;
  content: string;
  buildTime: string;
}

interface PostPageProps {
  post: Post;
}

export default function PostPage({ post }: PostPageProps) {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>{post.title}</h1>
      <p style={{ color: '#666', fontSize: '0.9rem' }}>Built at: {post.buildTime}</p>
      <div style={{ marginTop: '1rem' }}>
        <p>{post.content}</p>
      </div>

      <nav style={{ marginTop: '2rem' }}>
        <Link href="/">← Back to Home</Link>
        <span style={{ margin: '0 1rem' }}>|</span>
        <Link href="/posts/hello">Post: hello</Link>
        <span style={{ margin: '0 1rem' }}>|</span>
        <Link href="/posts/world">Post: world</Link>
        <span style={{ margin: '0 1rem' }}>|</span>
        <Link href="/posts/nextjs">Post: nextjs</Link>
      </nav>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [
      { params: { slug: 'hello' } },
      { params: { slug: 'world' } },
      { params: { slug: 'nextjs' } },
    ],
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PostPageProps> = async (context) => {
  const { slug } = context.params as { slug: string };

  const posts: Record<string, { title: string; content: string }> = {
    hello: {
      title: 'Hello Post',
      content: 'This is a statically generated post with slug "hello".',
    },
    world: {
      title: 'World Post',
      content: 'This is a statically generated post with slug "world".',
    },
    nextjs: {
      title: 'Next.js Post',
      content: 'This is a statically generated post about Next.js.',
    },
  };

  const postData = posts[slug] || { title: 'Not Found', content: 'Post not found.' };

  const post: Post = {
    slug,
    title: postData.title,
    content: postData.content,
    buildTime: new Date().toISOString(),
  };

  return {
    props: {
      post,
    },
  };
};
