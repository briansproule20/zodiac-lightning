import SignInButton from '@/app/_components/echo/sign-in-button';
import HomeClient from '@/app/home-client';
import { isSignedIn } from '@/echo';
import Image from 'next/image';

export default async function Home() {
  const signedIn = await isSignedIn();

  if (!signedIn) {
    return (
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 dark:from-purple-950 dark:via-indigo-950 dark:to-pink-950">
        <div className="flex flex-1 items-center justify-center p-4">
          <div className="w-full max-w-4xl space-y-12 text-center">
            <div className="flex flex-col items-center space-y-6">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse rounded-full bg-purple-400 opacity-20 blur-xl" />
                <Image
                  src="/icon.png"
                  alt="Astrologer's Almanac"
                  width={120}
                  height={120}
                  className="relative rounded-full shadow-lg"
                />
              </div>
              <h1 className="font-serif font-bold text-5xl text-gray-900 tracking-tight dark:text-white md:text-6xl">
                Astrologer&apos;s Almanac
              </h1>
              <p className="text-gray-600 text-xl dark:text-gray-300">
                Your personal guide to the stars
              </p>
              <p className="max-w-2xl text-gray-500 text-base dark:text-gray-400">
                Unlock personalized astrological insights powered by AI. Discover
                your cosmic path with daily horoscopes, birth chart analysis, and
                celestial guidance.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <SignInButton />
              <div className="text-gray-500 text-xs dark:text-gray-400">
                Secure authentication with cosmic billing
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <HomeClient />;
}
