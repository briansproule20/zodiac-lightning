'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Response } from '@/components/ai-elements/response';

const zodiacSigns = [
  { value: 'aries', label: 'Aries ♈', emoji: '♈' },
  { value: 'taurus', label: 'Taurus ♉', emoji: '♉' },
  { value: 'gemini', label: 'Gemini ♊', emoji: '♊' },
  { value: 'cancer', label: 'Cancer ♋', emoji: '♋' },
  { value: 'leo', label: 'Leo ♌', emoji: '♌' },
  { value: 'virgo', label: 'Virgo ♍', emoji: '♍' },
  { value: 'libra', label: 'Libra ♎', emoji: '♎' },
  { value: 'scorpio', label: 'Scorpio ♏', emoji: '♏' },
  { value: 'sagittarius', label: 'Sagittarius ♐', emoji: '♐' },
  { value: 'capricorn', label: 'Capricorn ♑', emoji: '♑' },
  { value: 'aquarius', label: 'Aquarius ♒', emoji: '♒' },
  { value: 'pisces', label: 'Pisces ♓', emoji: '♓' },
];

const periods = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

export default function HoroscopeClient() {
  const [selectedSign, setSelectedSign] = useState<string>('');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('daily');
  const [horoscope, setHoroscope] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const generateHoroscope = async () => {
    if (!selectedSign) {
      return;
    }

    setIsLoading(true);
    setHoroscope('');

    try {
      const response = await fetch('/api/horoscope', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sign: selectedSign,
          period: selectedPeriod,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate horoscope');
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
        setHoroscope(fullText);
      }
    } catch (error) {
      console.error('Error generating horoscope:', error);
      setHoroscope('Sorry, there was an error generating your horoscope. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedZodiac = zodiacSigns.find((z) => z.value === selectedSign);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-4 dark:from-purple-950 dark:via-indigo-950 dark:to-pink-950 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-purple-100 p-6 dark:bg-purple-900/50">
              <Sparkles className="h-16 w-16 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <h1 className="mb-4 font-serif font-bold text-4xl text-gray-900 dark:text-white md:text-5xl">
            Your Cosmic Reading
          </h1>
          <p className="text-gray-600 text-lg dark:text-gray-300">
            Discover what the stars have in store for you
          </p>
        </div>

        <Card className="border-purple-200 bg-white/80 backdrop-blur-sm dark:border-purple-800/30 dark:bg-purple-950/30">
          <CardHeader>
            <CardTitle className="font-serif text-2xl text-gray-900 dark:text-white">
              Select Your Sign
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Zodiac Sign
                </label>
                <Select value={selectedSign} onValueChange={setSelectedSign}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose your sign" />
                  </SelectTrigger>
                  <SelectContent>
                    {zodiacSigns.map((sign) => (
                      <SelectItem key={sign.value} value={sign.value}>
                        {sign.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Time Period
                </label>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {periods.map((period) => (
                      <SelectItem key={period.value} value={period.value}>
                        {period.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              onClick={generateHoroscope}
              disabled={!selectedSign || isLoading}
              className="w-full bg-purple-600 font-semibold hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Consulting the stars...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate My Horoscope
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {horoscope && (
          <Card className="border-purple-200 bg-white/80 backdrop-blur-sm dark:border-purple-800/30 dark:bg-purple-950/30">
            <CardHeader>
              <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
                {selectedZodiac && (
                  <span className="mr-3 text-3xl">{selectedZodiac.emoji}</span>
                )}
                Your {selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)}{' '}
                Horoscope
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-purple max-w-none dark:prose-invert">
                <Response>{horoscope}</Response>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

