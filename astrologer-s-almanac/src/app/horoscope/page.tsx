import { isSignedIn } from '@/echo';
import { redirect } from 'next/navigation';
import HoroscopeClient from './horoscope-client';

export default async function HoroscopePage() {
  const signedIn = await isSignedIn();

  if (!signedIn) {
    redirect('/');
  }

  return <HoroscopeClient />;
}

