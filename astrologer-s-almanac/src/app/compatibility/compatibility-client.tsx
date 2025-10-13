'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Compass, Loader2, Heart } from 'lucide-react';
import { useState } from 'react';
import { Response } from '@/components/ai-elements/response';

interface PersonInfo {
  name: string;
  birthDate: string;
  birthTime: string;
  birthLocation: string;
}

export default function CompatibilityClient() {
  const [person1, setPerson1] = useState<PersonInfo>({
    name: '',
    birthDate: '',
    birthTime: '',
    birthLocation: '',
  });
  
  const [person2, setPerson2] = useState<PersonInfo>({
    name: '',
    birthDate: '',
    birthTime: '',
    birthLocation: '',
  });

  const [compatibility, setCompatibility] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateCompatibility = async () => {
    if (!person1.name || !person1.birthDate || !person2.name || !person2.birthDate) {
      return;
    }

    setIsLoading(true);
    setCompatibility('');

    try {
      const response = await fetch('/api/compatibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          person1,
          person2,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate compatibility report');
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
        setCompatibility(fullText);
      }
    } catch (error) {
      console.error('Error generating compatibility:', error);
      setCompatibility(
        'Sorry, there was an error generating your compatibility report. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const updatePerson1 = (field: keyof PersonInfo, value: string) => {
    setPerson1({ ...person1, [field]: value });
  };

  const updatePerson2 = (field: keyof PersonInfo, value: string) => {
    setPerson2({ ...person2, [field]: value });
  };

  const isFormValid = person1.name && person1.birthDate && person2.name && person2.birthDate;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-4 dark:from-purple-950 dark:via-indigo-950 dark:to-pink-950 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-pink-100 p-6 dark:bg-pink-900/50">
              <Compass className="h-16 w-16 text-pink-600 dark:text-pink-400" />
            </div>
          </div>
          <h1 className="mb-4 font-serif font-bold text-4xl text-gray-900 dark:text-white md:text-5xl">
            Cosmic Compatibility
          </h1>
          <p className="text-gray-600 text-lg dark:text-gray-300">
            Explore your celestial connection
          </p>
        </div>

        {/* Input Forms */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Person 1 */}
          <Card className="border-pink-200 bg-white/80 backdrop-blur-sm dark:border-pink-800/30 dark:bg-pink-950/30">
            <CardHeader>
              <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
                <Heart className="mr-3 h-6 w-6 text-pink-600 dark:text-pink-400" />
                First Person
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Name
                </label>
                <Input
                  type="text"
                  value={person1.name}
                  onChange={(e) => updatePerson1('name', e.target.value)}
                  placeholder="Enter name"
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Date of Birth
                </label>
                <Input
                  type="date"
                  value={person1.birthDate}
                  onChange={(e) => updatePerson1('birthDate', e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Time of Birth <span className="text-gray-500">(optional)</span>
                </label>
                <Input
                  type="time"
                  value={person1.birthTime}
                  onChange={(e) => updatePerson1('birthTime', e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Place of Birth <span className="text-gray-500">(optional)</span>
                </label>
                <Input
                  type="text"
                  value={person1.birthLocation}
                  onChange={(e) => updatePerson1('birthLocation', e.target.value)}
                  placeholder="City, State, Country"
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* Person 2 */}
          <Card className="border-rose-200 bg-white/80 backdrop-blur-sm dark:border-rose-800/30 dark:bg-rose-950/30">
            <CardHeader>
              <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
                <Heart className="mr-3 h-6 w-6 text-rose-600 dark:text-rose-400" />
                Second Person
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Name
                </label>
                <Input
                  type="text"
                  value={person2.name}
                  onChange={(e) => updatePerson2('name', e.target.value)}
                  placeholder="Enter name"
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Date of Birth
                </label>
                <Input
                  type="date"
                  value={person2.birthDate}
                  onChange={(e) => updatePerson2('birthDate', e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Time of Birth <span className="text-gray-500">(optional)</span>
                </label>
                <Input
                  type="time"
                  value={person2.birthTime}
                  onChange={(e) => updatePerson2('birthTime', e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <label className="font-medium text-gray-700 text-sm dark:text-gray-300">
                  Place of Birth <span className="text-gray-500">(optional)</span>
                </label>
                <Input
                  type="text"
                  value={person2.birthLocation}
                  onChange={(e) => updatePerson2('birthLocation', e.target.value)}
                  placeholder="City, State, Country"
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Generate Button */}
        <Card className="border-purple-200 bg-white/80 backdrop-blur-sm dark:border-purple-800/30 dark:bg-purple-950/30">
          <CardContent className="p-6">
            <Button
              onClick={generateCompatibility}
              disabled={!isFormValid || isLoading}
              className="w-full bg-gradient-to-r from-pink-600 to-rose-600 font-semibold hover:from-pink-700 hover:to-rose-700 dark:from-pink-700 dark:to-rose-700 dark:hover:from-pink-600 dark:hover:to-rose-600"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing cosmic connection...
                </>
              ) : (
                <>
                  <Heart className="mr-2 h-4 w-4" />
                  Generate Compatibility Report
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Compatibility Report */}
        {compatibility && (
          <Card className="border-pink-200 bg-white/80 backdrop-blur-sm dark:border-pink-800/30 dark:bg-pink-950/30">
            <CardHeader>
              <CardTitle className="flex items-center font-serif text-2xl text-gray-900 dark:text-white">
                <Compass className="mr-3 h-6 w-6 text-pink-600 dark:text-pink-400" />
                Your Cosmic Connection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-pink max-w-none dark:prose-invert">
                <Response>{compatibility}</Response>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

