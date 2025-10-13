import Chat from '@/app/_components/chat';
import { isSignedIn } from '@/echo';
import { redirect } from 'next/navigation';

export default async function ChatPage() {
  const signedIn = await isSignedIn();

  if (!signedIn) {
    redirect('/');
  }

  return <Chat />;
}

