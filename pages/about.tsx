import Link from 'next/link';
import type { GetStaticProps } from 'next';

interface AboutProps {
  buildTime: string;
  version: string;
}

export default function About({ buildTime, version }: AboutProps) {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>About Page</h1>
      <p>Built at: {buildTime}</p>
      <p>Version: {version}</p>

      <Link href="/">← Back to Home</Link>
    </div>
  );
}

export const getStaticProps: GetStaticProps<AboutProps> = async () => {
  return {
    props: {
      buildTime: new Date().toISOString(),
      version: '1.0.0',
    },
  };
};
