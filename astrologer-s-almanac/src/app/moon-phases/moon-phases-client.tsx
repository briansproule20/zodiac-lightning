'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Moon, Star, Sparkles, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MoonPhaseInfo {
  name: string;
  emoji: string;
  percentage: number;
  description: string;
  energy: string;
  bestFor: string[];
  zodiacSign: string;
}

// Calculate current moon phase
function calculateMoonPhase(date: Date): MoonPhaseInfo {
  // Known new moon date (Jan 1, 2000)
  const knownNewMoon = new Date(2000, 0, 6, 18, 14);
  const synodicMonth = 29.53058867; // Moon cycle in days
  
  const diff = date.getTime() - knownNewMoon.getTime();
  const days = diff / (1000 * 60 * 60 * 24);
  const phase = (days % synodicMonth) / synodicMonth;
  
  // Calculate zodiac sign the moon is in (simplified)
  const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  const moonSignIndex = Math.floor((phase * 12)) % 12;
  const zodiacSign = zodiacSigns[moonSignIndex];
  
  // Determine moon phase based on percentage
  if (phase < 0.033 || phase >= 0.967) {
    return {
      name: 'New Moon',
      emoji: '🌑',
      percentage: Math.round(phase * 100),
      description: 'The moon is hidden from view, marking the beginning of a new lunar cycle. This is a time of new beginnings and fresh starts.',
      energy: 'Introspective, Renewing, Initiating',
      bestFor: ['Setting intentions', 'Starting new projects', 'Planting seeds (literal and metaphorical)', 'Rest and reflection'],
      zodiacSign
    };
  } else if (phase < 0.217) {
    return {
      name: 'Waxing Crescent',
      emoji: '🌒',
      percentage: Math.round(phase * 100),
      description: 'A sliver of light appears as the moon begins to grow. This phase represents hope, optimism, and the first steps of manifestation.',
      energy: 'Growing, Building, Planning',
      bestFor: ['Taking action on intentions', 'Building momentum', 'Learning new skills', 'Creative brainstorming'],
      zodiacSign
    };
  } else if (phase < 0.283) {
    return {
      name: 'First Quarter',
      emoji: '🌓',
      percentage: Math.round(phase * 100),
      description: 'Half the moon is illuminated. This is a time of decision-making and overcoming obstacles. Take decisive action.',
      energy: 'Action-oriented, Challenging, Decisive',
      bestFor: ['Making important decisions', 'Overcoming challenges', 'Taking bold action', 'Committing to goals'],
      zodiacSign
    };
  } else if (phase < 0.467) {
    return {
      name: 'Waxing Gibbous',
      emoji: '🌔',
      percentage: Math.round(phase * 100),
      description: 'The moon is nearly full, building anticipation. This phase encourages refinement and preparation before culmination.',
      energy: 'Refining, Adjusting, Preparing',
      bestFor: ['Fine-tuning plans', 'Editing and revising', 'Building skills', 'Patience and persistence'],
      zodiacSign
    };
  } else if (phase < 0.533) {
    return {
      name: 'Full Moon',
      emoji: '🌕',
      percentage: Math.round(phase * 100),
      description: 'The moon is fully illuminated, radiating maximum energy. This is a time of culmination, celebration, and heightened emotions.',
      energy: 'Powerful, Emotional, Revealing',
      bestFor: ['Celebrating achievements', 'Releasing what no longer serves', 'Emotional healing', 'Gratitude practices'],
      zodiacSign
    };
  } else if (phase < 0.717) {
    return {
      name: 'Waning Gibbous',
      emoji: '🌖',
      percentage: Math.round(phase * 100),
      description: 'The moon begins to decrease after fullness. This is a time of gratitude, sharing wisdom, and giving back.',
      energy: 'Sharing, Teaching, Grateful',
      bestFor: ['Sharing knowledge', 'Mentoring others', 'Expressing gratitude', 'Community service'],
      zodiacSign
    };
  } else if (phase < 0.783) {
    return {
      name: 'Last Quarter',
      emoji: '🌗',
      percentage: Math.round(phase * 100),
      description: 'Half the moon remains lit as we move toward darkness. This phase encourages letting go and breaking old patterns.',
      energy: 'Releasing, Breaking patterns, Forgiving',
      bestFor: ['Letting go of the past', 'Breaking bad habits', 'Forgiveness work', 'Clearing clutter'],
      zodiacSign
    };
  } else {
    return {
      name: 'Waning Crescent',
      emoji: '🌘',
      percentage: Math.round(phase * 100),
      description: 'A thin crescent remains before the new moon. This is a time of surrender, rest, and spiritual connection.',
      energy: 'Restful, Spiritual, Surrendering',
      bestFor: ['Rest and recuperation', 'Meditation and prayer', 'Spiritual practices', 'Tying up loose ends'],
      zodiacSign
    };
  }
}

// Get the next moon phases
function getUpcomingPhases(currentDate: Date): Array<{phase: string; date: string; daysAway: number}> {
  const synodicMonth = 29.53058867;
  const phases = ['New Moon', 'First Quarter', 'Full Moon', 'Last Quarter'];
  const upcoming: Array<{phase: string; date: string; daysAway: number}> = [];
  
  for (let i = 0; i < 4; i++) {
    const daysToAdd = (i + 1) * (synodicMonth / 4);
    const phaseDate = new Date(currentDate.getTime() + daysToAdd * 24 * 60 * 60 * 1000);
    const daysAway = Math.round(daysToAdd);
    upcoming.push({
      phase: phases[i],
      date: phaseDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      daysAway
    });
  }
  
  return upcoming;
}

export default function MoonPhasesClient() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000 * 60); // Update every minute

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return null;
  }

  const moonPhase = calculateMoonPhase(currentTime);
  const upcomingPhases = getUpcomingPhases(currentTime);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-4 dark:from-purple-950 dark:via-indigo-950 dark:to-pink-950 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-blue-100 p-6 dark:bg-blue-900/50">
              <Moon className="h-16 w-16 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="mb-4 font-serif font-bold text-4xl text-gray-900 dark:text-white md:text-5xl">
            Lunar Phases
          </h1>
          <p className="text-gray-600 text-lg dark:text-gray-300">
            Track the moon&apos;s journey and align with its energy
          </p>
        </div>

        {/* Current Moon Phase - Hero Card */}
        <Card className="border-blue-200 bg-white/80 backdrop-blur-sm dark:border-blue-800/30 dark:bg-blue-950/30">
          <CardHeader>
            <CardTitle className="flex items-center justify-center font-serif text-2xl text-gray-900 dark:text-white">
              <Moon className="mr-3 h-6 w-6 text-blue-600 dark:text-blue-400" />
              Current Moon Phase
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Moon Phase Display */}
              <div className="text-center">
                <div className="mb-4 text-8xl">{moonPhase.emoji}</div>
                <h2 className="mb-2 font-serif font-bold text-3xl text-gray-900 dark:text-white">
                  {moonPhase.name}
                </h2>
                <Badge className="mb-4 bg-blue-600 hover:bg-blue-700">
                  Moon in {moonPhase.zodiacSign}
                </Badge>
                <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-400">
                  {moonPhase.description}
                </p>
              </div>

              {/* Energy & Best For Grid */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-5 dark:border-blue-800/20 dark:bg-blue-900/20">
                  <div className="mb-3 flex items-center space-x-2">
                    <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Energy
                    </h3>
                  </div>
                  <p className="text-gray-700 text-sm dark:text-gray-300">
                    {moonPhase.energy}
                  </p>
                </div>

                <div className="rounded-lg border border-indigo-100 bg-indigo-50/50 p-5 dark:border-indigo-800/20 dark:bg-indigo-900/20">
                  <div className="mb-3 flex items-center space-x-2">
                    <Star className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Best Activities
                    </h3>
                  </div>
                  <ul className="space-y-1 text-gray-700 text-sm dark:text-gray-300">
                    {moonPhase.bestFor.map((activity, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Moon Phases */}
        <Card className="border-indigo-200 bg-white/80 backdrop-blur-sm dark:border-indigo-800/30 dark:bg-indigo-950/30">
          <CardHeader>
            <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
              <Calendar className="mr-3 h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              Upcoming Lunar Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {upcomingPhases.map((phase, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-4 dark:border-indigo-800/20 dark:from-indigo-900/20 dark:to-purple-900/20"
                >
                  <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                    {phase.phase}
                  </h3>
                  <p className="mb-1 text-gray-600 text-sm dark:text-gray-400">
                    {phase.date}
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    In {phase.daysAway} days
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Moon Phase Guide */}
        <Card className="border-purple-200 bg-white/80 backdrop-blur-sm dark:border-purple-800/30 dark:bg-purple-950/30">
          <CardHeader>
            <CardTitle className="font-serif text-2xl text-gray-900 dark:text-white">
              Understanding the Lunar Cycle
            </CardTitle>
            <p className="mt-2 text-gray-600 text-sm dark:text-gray-400">
              The moon completes its cycle approximately every 29.5 days. Each phase carries unique energy and wisdom.
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'New Moon 🌑', description: 'New beginnings, setting intentions, planting seeds for the cycle ahead.' },
                { name: 'Waxing Crescent 🌒', description: 'Taking action, building momentum, faith in the process.' },
                { name: 'First Quarter 🌓', description: 'Challenges arise, decisions needed, commitment to goals.' },
                { name: 'Waxing Gibbous 🌔', description: 'Refinement, patience, trust in the unfolding.' },
                { name: 'Full Moon 🌕', description: 'Culmination, celebration, release, heightened emotions and clarity.' },
                { name: 'Waning Gibbous 🌖', description: 'Gratitude, sharing wisdom, teaching what you\'ve learned.' },
                { name: 'Last Quarter 🌗', description: 'Letting go, breaking patterns, forgiveness and release.' },
                { name: 'Waning Crescent 🌘', description: 'Rest, reflection, spiritual connection, completion.' },
              ].map((phase, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-purple-100 bg-purple-50/30 p-4 dark:border-purple-800/20 dark:bg-purple-900/10"
                >
                  <h3 className="mb-1 font-semibold text-gray-900 dark:text-white">
                    {phase.name}
                  </h3>
                  <p className="text-gray-600 text-sm dark:text-gray-400">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

