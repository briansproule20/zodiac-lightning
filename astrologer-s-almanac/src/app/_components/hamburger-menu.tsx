'use client';

import { EchoAccount } from '@/components/echo-account-next';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import type { FC } from 'react';

interface HamburgerMenuProps {
  signedIn?: boolean;
}

const HamburgerMenu: FC<HamburgerMenuProps> = ({ signedIn = false }) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 hover:bg-purple-50 dark:hover:bg-purple-950/20"
        >
          <Menu className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80">
        <SheetHeader>
          <SheetTitle className="text-left font-serif text-2xl text-purple-900 dark:text-purple-100">
            Menu
          </SheetTitle>
        </SheetHeader>
        <div className="mt-8 flex flex-col space-y-6">
          <nav className="flex flex-col space-y-4">
            <a
              href="/"
              className="rounded-md px-3 py-2 font-medium text-gray-700 text-sm transition-colors hover:bg-purple-50 hover:text-purple-900 dark:text-gray-300 dark:hover:bg-purple-950/20 dark:hover:text-purple-100"
            >
              Home
            </a>
            <a
              href="/chat"
              className="rounded-md px-3 py-2 font-medium text-gray-700 text-sm transition-colors hover:bg-purple-50 hover:text-purple-900 dark:text-gray-300 dark:hover:bg-purple-950/20 dark:hover:text-purple-100"
            >
              Chat
            </a>
            <a
              href="/horoscope"
              className="rounded-md px-3 py-2 font-medium text-gray-700 text-sm transition-colors hover:bg-purple-50 hover:text-purple-900 dark:text-gray-300 dark:hover:bg-purple-950/20 dark:hover:text-purple-100"
            >
              Daily Horoscope
            </a>
            <a
              href="/birth-chart"
              className="rounded-md px-3 py-2 font-medium text-gray-700 text-sm transition-colors hover:bg-purple-50 hover:text-purple-900 dark:text-gray-300 dark:hover:bg-purple-950/20 dark:hover:text-purple-100"
            >
              Birth Chart
            </a>
            <a
              href="/compatibility"
              className="rounded-md px-3 py-2 font-medium text-gray-700 text-sm transition-colors hover:bg-purple-50 hover:text-purple-900 dark:text-gray-300 dark:hover:bg-purple-950/20 dark:hover:text-purple-100"
            >
              Compatibility
            </a>
            <a
              href="/moon-phases"
              className="rounded-md px-3 py-2 font-medium text-gray-700 text-sm transition-colors hover:bg-purple-50 hover:text-purple-900 dark:text-gray-300 dark:hover:bg-purple-950/20 dark:hover:text-purple-100"
            >
              Moon Phases
            </a>
          </nav>

          <div className="border-gray-200 border-t pt-6 dark:border-gray-700">
            <EchoAccount />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default HamburgerMenu;

