import HamburgerMenu from '@/app/_components/hamburger-menu';
import { isSignedIn } from '@/echo';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';

interface HeaderProps {
  title?: string;
  className?: string;
}

const Header: FC<HeaderProps> = async ({
  title = 'My App',
  className = '',
}) => {
  const signedIn = await isSignedIn();

  return (
    <header
      className={`border-gray-200/20 border-b bg-gradient-to-r from-purple-50 to-indigo-50 shadow-sm backdrop-blur-sm dark:from-purple-950/30 dark:to-indigo-950/30 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 transition-opacity hover:opacity-80">
            <Image
              src="/icon.png"
              alt="Astrologer's Almanac"
              width={40}
              height={40}
              className="rounded-full"
            />
            <h1 className="font-serif font-bold text-gray-900 text-xl tracking-tight dark:text-white sm:text-2xl">
              {title}
            </h1>
          </Link>

          <nav className="flex items-center">
            <HamburgerMenu signedIn={signedIn} />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
