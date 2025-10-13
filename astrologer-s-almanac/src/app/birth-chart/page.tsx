import { isSignedIn } from '@/echo';
import { redirect } from 'next/navigation';
import { Star } from 'lucide-react';

export default async function BirthChartPage() {
  const signedIn = await isSignedIn();

  if (!signedIn) {
    redirect('/');
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-4 dark:from-purple-950 dark:via-indigo-950 dark:to-pink-950">
      <div className="text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-indigo-100 p-6 dark:bg-indigo-900/50">
            <Star className="h-16 w-16 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
        <h1 className="mb-4 font-serif font-bold text-4xl text-gray-900 dark:text-white">
          Birth Chart
        </h1>
        <p className="text-gray-600 text-lg dark:text-gray-300">
          Coming soon...
        </p>
      </div>
    </div>
  );
}

