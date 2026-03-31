import Link from 'next/link';
import type { GetServerSideProps } from 'next';

interface HomeProps {
  timestamp: string;
  buildId: string;
}

export default function Home({ timestamp, buildId }: HomeProps) {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>Next.js Data Request Demo</h1>
      <p>Server-side rendered at: {timestamp}</p>
      <p>Build ID: {buildId}</p>

      <nav style={{ marginTop: '2rem' }}>
        <h2>Pages:</h2>
        <ul>
          <li><Link href="/">Home (SSR)</Link></li>
          <li><Link href="/about">About (SSG)</Link></li>
          <li><Link href="/users/1">User 1 (SSR)</Link></li>
          <li><Link href="/posts/hello">Post: hello (SSG)</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  return {
    props: {
      timestamp: new Date().toISOString(),
      buildId: process.env.NEXT_BUILD_ID || 'unknown',
    },
  };
};
