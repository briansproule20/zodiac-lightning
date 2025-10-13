'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Moon, Star, Sun, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// Get current zodiac season based on date
function getCurrentZodiacSeason(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

// Get moon phase (simplified)
function getMoonPhase(date: Date): string {
  const phases = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
  const day = date.getDate();
  const phaseIndex = Math.floor((day % 28) / 3.5);
  return phases[phaseIndex];
}

// Planetary energies with descriptions (10 celestial bodies)
const planets = [
  { 
    name: 'Sun', 
    symbol: '☉', 
    governs: 'Identity & Ego',
    description: 'Your core self, vitality, and life force. Represents your conscious mind and willpower.',
    color: 'from-yellow-400 to-orange-500'
  },
  { 
    name: 'Moon', 
    symbol: '☽', 
    governs: 'Emotions & Instincts',
    description: 'Your emotional nature, instincts, and subconscious patterns. Governs comfort and security.',
    color: 'from-blue-300 to-indigo-400'
  },
  { 
    name: 'Mercury', 
    symbol: '☿', 
    governs: 'Communication & Mind',
    description: 'Your thinking, communication style, and how you process information. Rules intellect.',
    color: 'from-cyan-400 to-teal-500'
  },
  { 
    name: 'Venus', 
    symbol: '♀', 
    governs: 'Love & Beauty',
    description: 'Your approach to relationships, aesthetics, and what you value. Rules love and money.',
    color: 'from-pink-400 to-rose-500'
  },
  { 
    name: 'Mars', 
    symbol: '♂', 
    governs: 'Action & Drive',
    description: 'Your energy, passion, and how you assert yourself. Governs ambition and courage.',
    color: 'from-red-500 to-orange-600'
  },
  { 
    name: 'Jupiter', 
    symbol: '♃', 
    governs: 'Expansion & Luck',
    description: 'Your growth, optimism, and opportunities. Rules wisdom, abundance, and good fortune.',
    color: 'from-purple-400 to-violet-500'
  },
  { 
    name: 'Saturn', 
    symbol: '♄', 
    governs: 'Structure & Lessons',
    description: 'Your discipline, responsibilities, and life lessons. Governs maturity and boundaries.',
    color: 'from-gray-500 to-slate-600'
  },
  { 
    name: 'Uranus', 
    symbol: '♅', 
    governs: 'Revolution & Innovation',
    description: 'Your individuality, sudden changes, and breakthroughs. Rules rebellion, technology, and awakening.',
    color: 'from-cyan-500 to-sky-600'
  },
  { 
    name: 'Neptune', 
    symbol: '♆', 
    governs: 'Dreams & Spirituality',
    description: 'Your imagination, intuition, and connection to the divine. Rules mysticism, compassion, and illusion.',
    color: 'from-blue-500 to-indigo-600'
  },
  { 
    name: 'Pluto', 
    symbol: '♇', 
    governs: 'Transformation & Power',
    description: 'Your deepest changes, regeneration, and hidden power. Rules death, rebirth, and profound evolution.',
    color: 'from-purple-600 to-violet-700'
  },
];

export default function HomeClient() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return null;
  }

  const zodiacSeason = getCurrentZodiacSeason(currentTime);
  const moonPhase = getMoonPhase(currentTime);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-4 dark:from-purple-950 dark:via-indigo-950 dark:to-pink-950 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="mb-2 font-serif font-bold text-4xl text-gray-900 dark:text-white md:text-5xl">
            Astrologer&apos;s Almanac
          </h1>
          <p className="text-gray-600 text-lg dark:text-gray-300">
            Your real-time connection to the celestial sphere
          </p>
        </div>

        {/* Current Date & Time Card */}
        <Card className="border-purple-200 bg-white/80 backdrop-blur-sm dark:border-purple-800/30 dark:bg-purple-950/30">
          <CardHeader>
            <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
              <Clock className="mr-3 h-6 w-6 text-purple-600 dark:text-purple-400" />
              Current Moment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="flex flex-col items-center space-y-2 rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                <Calendar className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                <div className="text-center">
                  <div className="font-semibold text-gray-700 text-sm dark:text-gray-300">
                    Date
                  </div>
                  <div className="font-mono text-2xl text-gray-900 dark:text-white">
                    {currentTime.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2 rounded-lg bg-indigo-50 p-4 dark:bg-indigo-900/20">
                <Clock className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                <div className="text-center">
                  <div className="font-semibold text-gray-700 text-sm dark:text-gray-300">
                    Time
                  </div>
                  <div className="font-mono text-2xl text-gray-900 dark:text-white">
                    {currentTime.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2 rounded-lg bg-pink-50 p-4 dark:bg-pink-900/20">
                <Sun className="h-8 w-8 text-pink-600 dark:text-pink-400" />
                <div className="text-center">
                  <div className="font-semibold text-gray-700 text-sm dark:text-gray-300">
                    Season
                  </div>
                  <div className="font-serif text-2xl text-gray-900 dark:text-white">
                    {zodiacSeason}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Celestial Information Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Current Astrological Season */}
          <Card className="border-indigo-200 bg-white/80 backdrop-blur-sm dark:border-indigo-800/30 dark:bg-indigo-950/30">
            <CardHeader>
              <CardTitle className="flex items-center font-serif text-xl text-gray-900 dark:text-white">
                <Sun className="mr-3 h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                Astrological Season
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="mb-2 text-5xl">
                  {zodiacSeason === 'Aries' && '♈'}
                  {zodiacSeason === 'Taurus' && '♉'}
                  {zodiacSeason === 'Gemini' && '♊'}
                  {zodiacSeason === 'Cancer' && '♋'}
                  {zodiacSeason === 'Leo' && '♌'}
                  {zodiacSeason === 'Virgo' && '♍'}
                  {zodiacSeason === 'Libra' && '♎'}
                  {zodiacSeason === 'Scorpio' && '♏'}
                  {zodiacSeason === 'Sagittarius' && '♐'}
                  {zodiacSeason === 'Capricorn' && '♑'}
                  {zodiacSeason === 'Aquarius' && '♒'}
                  {zodiacSeason === 'Pisces' && '♓'}
                </div>
                <h3 className="mb-2 font-serif font-bold text-2xl text-gray-900 dark:text-white">
                  {zodiacSeason} Season
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  The Sun is currently transiting through {zodiacSeason}
                </p>
              </div>
              <Link href="/horoscope">
                <Badge className="w-full cursor-pointer justify-center bg-indigo-600 hover:bg-indigo-700">
                  Get Your Daily Horoscope →
                </Badge>
              </Link>
            </CardContent>
          </Card>

          {/* Moon Phase */}
          <Card className="border-blue-200 bg-white/80 backdrop-blur-sm dark:border-blue-800/30 dark:bg-blue-950/30">
            <CardHeader>
              <CardTitle className="flex items-center font-serif text-xl text-gray-900 dark:text-white">
                <Moon className="mr-3 h-6 w-6 text-blue-600 dark:text-blue-400" />
                Lunar Phase
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="mb-2 text-5xl">🌙</div>
                <h3 className="mb-2 font-serif font-bold text-2xl text-gray-900 dark:text-white">
                  {moonPhase}
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Current lunar cycle phase
                </p>
              </div>
              <Link href="/moon-phases">
                <Badge className="w-full cursor-pointer justify-center bg-blue-600 hover:bg-blue-700">
                  Explore Moon Phases →
                </Badge>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Planetary Energies - Explained */}
        <Card className="border-purple-200 bg-white/80 backdrop-blur-sm dark:border-purple-800/30 dark:bg-purple-950/30">
          <CardHeader>
            <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
              <Star className="mr-3 h-6 w-6 text-purple-600 dark:text-purple-400" />
              The 10 Celestial Bodies
            </CardTitle>
            <p className="mt-2 text-gray-600 text-sm dark:text-gray-400">
              Each celestial body represents different energies and aspects of your life. The 7 classical planets visible to ancient astrologers (Sun through Saturn) were joined by the outer planets (Uranus, Neptune, Pluto) discovered through modern astronomy.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {planets.map((planet) => (
                <div
                  key={planet.name}
                  className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800/50"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br opacity-5 transition-opacity group-hover:opacity-10 ${planet.color}`} />
                  <div className="relative">
                    <div className="mb-3 flex items-center space-x-3">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br text-2xl text-white shadow-md ${planet.color}`}>
                        {planet.symbol}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-lg dark:text-white">
                          {planet.name}
                        </div>
                        <div className="font-medium text-gray-600 text-xs dark:text-gray-400">
                          {planet.governs}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed dark:text-gray-400">
                      {planet.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Understanding Astrology - Educational Section */}
        <Card className="border-indigo-200 bg-white/80 backdrop-blur-sm dark:border-indigo-800/30 dark:bg-indigo-950/30">
          <CardHeader>
            <CardTitle className="font-serif text-2xl text-gray-900 dark:text-white">
              Understanding Astrology
            </CardTitle>
            <p className="mt-2 text-gray-600 text-sm dark:text-gray-400">
              Ancient wisdom meets modern insight. Explore the fundamentals of celestial influence.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Zodiac Signs */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 p-2">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg dark:text-white">
                    The 12 Zodiac Signs
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed dark:text-gray-400">
                  The zodiac is divided into 12 signs, each representing about 30 days. These signs reflect the Sun's position at your birth and reveal your core personality traits, strengths, and life purpose. Dating back to Babylonian astronomy around 2000 BCE, each sign carries unique elemental and modal qualities.
                </p>
              </div>

              {/* Houses */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 p-2">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg dark:text-white">
                    The 12 Houses
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed dark:text-gray-400">
                  The astrological houses divide your birth chart into 12 life areas: identity, finances, communication, home, creativity, health, partnerships, transformation, philosophy, career, community, and spirituality. Each house shows where planetary energies manifest in your life experience.
                </p>
              </div>

              {/* Horoscopes */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 p-2">
                    <Sun className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg dark:text-white">
                    What Are Horoscopes?
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed dark:text-gray-400">
                  Horoscopes are cosmic forecasts based on current planetary movements and their relationship to your zodiac sign. They provide guidance on daily, weekly, or monthly energies, helping you align with celestial rhythms and make informed decisions about timing and life direction.
                </p>
              </div>

              {/* Origins */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 p-2">
                    <Moon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg dark:text-white">
                    Ancient Origins
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed dark:text-gray-400">
                  Astrology emerged over 4,000 years ago in Mesopotamia. Ancient Babylonians mapped the stars, Greeks added zodiac mythology, and Eastern traditions developed unique systems. Today, astrology blends ancient wisdom with modern psychology for personal insight and growth.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-3">
          <Link href="/horoscope">
            <Card className="group cursor-pointer border-purple-200 bg-white/80 transition-all hover:scale-105 hover:border-purple-300 hover:shadow-lg backdrop-blur-sm dark:border-purple-800/30 dark:bg-purple-950/30">
              <CardContent className="flex flex-col items-center space-y-3 p-6 text-center">
                <div className="rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-4 transition-transform group-hover:scale-110">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-gray-900 dark:text-white">
                  Daily Horoscope
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Get your personalized cosmic forecast
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/birth-chart">
            <Card className="group cursor-pointer border-indigo-200 bg-white/80 transition-all hover:scale-105 hover:border-indigo-300 hover:shadow-lg backdrop-blur-sm dark:border-indigo-800/30 dark:bg-indigo-950/30">
              <CardContent className="flex flex-col items-center space-y-3 p-6 text-center">
                <div className="rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 p-4 transition-transform group-hover:scale-110">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-gray-900 dark:text-white">
                  Birth Chart
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Discover your unique celestial blueprint
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/chat">
            <Card className="group cursor-pointer border-pink-200 bg-white/80 transition-all hover:scale-105 hover:border-pink-300 hover:shadow-lg backdrop-blur-sm dark:border-pink-800/30 dark:bg-pink-950/30">
              <CardContent className="flex flex-col items-center space-y-3 p-6 text-center">
                <div className="rounded-full bg-gradient-to-br from-pink-500 to-rose-500 p-4 transition-transform group-hover:scale-110">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-gray-900 dark:text-white">
                  AI Astrologer
                </h3>
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Ask the cosmos anything you seek
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}

