import { isSignedIn } from '@/echo';
import { redirect } from 'next/navigation';
import MoonPhasesClient from './moon-phases-client';

export default async function MoonPhasesPage() {
  const signedIn = await isSignedIn();

  if (!signedIn) {
    redirect('/');
  }

  return <MoonPhasesClient />;
}

