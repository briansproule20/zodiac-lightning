import SignInButton from '@/app/_components/echo/sign-in-button';
import { isSignedIn } from '@/echo';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Moon, Star, Compass } from 'lucide-react';

export default async function Home() {
  const signedIn = await isSignedIn();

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

          {!signedIn ? (
            <div className="space-y-4 pt-4">
              <SignInButton />
              <div className="text-gray-500 text-xs dark:text-gray-400">
                Secure authentication with cosmic billing
              </div>
            </div>
          ) : (
            <div className="grid gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/horoscope"
                className="group flex flex-col items-center space-y-4 rounded-xl border border-purple-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-purple-300 hover:shadow-md dark:border-purple-800/30 dark:bg-purple-950/30 dark:hover:border-purple-700"
              >
                <div className="rounded-full bg-purple-100 p-4 dark:bg-purple-900/50">
                  <Sparkles className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-serif font-semibold text-gray-900 text-lg dark:text-white">
                  Daily Horoscope
                </h3>
                <p className="text-center text-gray-600 text-sm dark:text-gray-400">
                  Your daily cosmic forecast
                </p>
              </Link>

              <Link
                href="/birth-chart"
                className="group flex flex-col items-center space-y-4 rounded-xl border border-indigo-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-indigo-300 hover:shadow-md dark:border-indigo-800/30 dark:bg-indigo-950/30 dark:hover:border-indigo-700"
              >
                <div className="rounded-full bg-indigo-100 p-4 dark:bg-indigo-900/50">
                  <Star className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="font-serif font-semibold text-gray-900 text-lg dark:text-white">
                  Birth Chart
                </h3>
                <p className="text-center text-gray-600 text-sm dark:text-gray-400">
                  Discover your celestial blueprint
                </p>
              </Link>

              <Link
                href="/compatibility"
                className="group flex flex-col items-center space-y-4 rounded-xl border border-pink-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-pink-300 hover:shadow-md dark:border-pink-800/30 dark:bg-pink-950/30 dark:hover:border-pink-700"
              >
                <div className="rounded-full bg-pink-100 p-4 dark:bg-pink-900/50">
                  <Compass className="h-8 w-8 text-pink-600 dark:text-pink-400" />
                </div>
                <h3 className="font-serif font-semibold text-gray-900 text-lg dark:text-white">
                  Compatibility
                </h3>
                <p className="text-center text-gray-600 text-sm dark:text-gray-400">
                  Explore cosmic connections
                </p>
              </Link>

              <Link
                href="/moon-phases"
                className="group flex flex-col items-center space-y-4 rounded-xl border border-blue-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-blue-300 hover:shadow-md dark:border-blue-800/30 dark:bg-blue-950/30 dark:hover:border-blue-700"
              >
                <div className="rounded-full bg-blue-100 p-4 dark:bg-blue-900/50">
                  <Moon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-serif font-semibold text-gray-900 text-lg dark:text-white">
                  Moon Phases
                </h3>
                <p className="text-center text-gray-600 text-sm dark:text-gray-400">
                  Track lunar cycles
                </p>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
