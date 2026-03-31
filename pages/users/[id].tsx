import Link from 'next/link';
import { useRouter } from 'next/router';
import type { GetServerSideProps } from 'next';

interface User {
  id: string;
  name: string;
  email: string;
  timestamp: string;
}

interface UserPageProps {
  user: User;
}

export default function UserPage({ user }: UserPageProps) {
  const router = useRouter();

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>User Profile</h1>
      <div style={{ marginTop: '1rem' }}>
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Loaded at:</strong> {user.timestamp}</p>
      </div>

      <nav style={{ marginTop: '2rem' }}>
        <Link href="/">← Back to Home</Link>
        <span style={{ margin: '0 1rem' }}>|</span>
        <Link href="/users/1">User 1</Link>
        <span style={{ margin: '0 1rem' }}>|</span>
        <Link href="/users/2">User 2</Link>
        <span style={{ margin: '0 1rem' }}>|</span>
        <Link href="/users/3">User 3</Link>
      </nav>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<UserPageProps> = async (context) => {
  const { id } = context.params as { id: string };

  const user: User = {
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
    timestamp: new Date().toISOString(),
  };

  return {
    props: {
      user,
    },
  };
};
