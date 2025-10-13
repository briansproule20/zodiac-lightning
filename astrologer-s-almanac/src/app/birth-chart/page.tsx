import { isSignedIn } from '@/echo';
import { redirect } from 'next/navigation';
import BirthChartClient from './birth-chart-client';

export default async function BirthChartPage() {
  const signedIn = await isSignedIn();

  if (!signedIn) {
    redirect('/');
  }

  return <BirthChartClient />;
}

