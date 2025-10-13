import { isSignedIn } from '@/echo';
import { redirect } from 'next/navigation';
import CompatibilityClient from './compatibility-client';

export default async function CompatibilityPage() {
  const signedIn = await isSignedIn();

  if (!signedIn) {
    redirect('/');
  }

  return <CompatibilityClient />;
}

