'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Star, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Response } from '@/components/ai-elements/response';

export default function BirthChartClient() {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthLocation, setBirthLocation] = useState('');
  const [birthChart, setBirthChart] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateBirthChart = async () => {
    if (!birthDate || !birthTime || !birthLocation) {
      return;
    }

    setIsLoading(true);
    setBirthChart('');

    try {
      const response = await fetch('/api/birth-chart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          birthDate,
          birthTime,
          birthLocation,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate birth chart');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No reader available');
      }

      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setBirthChart(fullText);
      }
    } catch (error) {
      console.error('Error generating birth chart:', error);
      setBirthChart(
        'Sorry, there was an error generating your birth chart. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-4 dark:from-purple-950 dark:via-indigo-950 dark:to-pink-950 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-indigo-100 p-6 dark:bg-indigo-900/50">
              <Star className="h-16 w-16 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <h1 className="mb-4 font-serif font-bold text-4xl text-gray-900 dark:text-white md:text-5xl">
            Your Birth Chart
          </h1>
          <p className="text-gray-600 text-lg dark:text-gray-300">
            Discover your celestial blueprint
          </p>
        </div>

        <Card className="border-indigo-200 bg-white/80 backdrop-blur-sm dark:border-indigo-800/30 dark:bg-indigo-950/30">
          <CardHeader>
            <CardTitle className="font-serif text-2xl text-gray-900 dark:text-white">
              Enter Your Birth Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Date of Birth
                </label>
                <Input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Time of Birth
                </label>
                <Input
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full"
                  required
                />
                <p className="text-gray-500 text-xs dark:text-gray-400">
                  The more accurate your birth time, the more precise your chart
                </p>
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Place of Birth
                </label>
                <Input
                  type="text"
                  value={birthLocation}
                  onChange={(e) => setBirthLocation(e.target.value)}
                  placeholder="City, State, Country"
                  className="w-full"
                  required
                />
                <p className="text-gray-500 text-xs dark:text-gray-400">
                  Example: Los Angeles, CA, USA
                </p>
              </div>
            </div>

            <Button
              onClick={generateBirthChart}
              disabled={!birthDate || !birthTime || !birthLocation || isLoading}
              className="w-full bg-indigo-600 font-semibold hover:bg-indigo-700 dark:bg-indigo-700 dark:hover:bg-indigo-600"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Mapping the cosmos...
                </>
              ) : (
                <>
                  <Star className="mr-2 h-4 w-4" />
                  Generate My Birth Chart
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {birthChart && (
          <Card className="border-indigo-200 bg-white/80 backdrop-blur-sm dark:border-indigo-800/30 dark:bg-indigo-950/30">
            <CardHeader>
              <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
                <Star className="mr-3 h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                Your Celestial Blueprint
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-indigo max-w-none dark:prose-invert">
                <Response>{birthChart}</Response>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

