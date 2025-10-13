import { openai } from '@/echo';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

interface PersonInfo {
  name: string;
  birthDate: string;
  birthTime?: string;
  birthLocation?: string;
}

interface CompatibilityRequest {
  person1: PersonInfo;
  person2: PersonInfo;
}

// Calculate sun sign from birth date
function getSunSign(dateString: string): string {
  const date = new Date(dateString);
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

// Estimate moon sign based on date
function estimateMoonSign(dateString: string): string {
  const signs = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const date = new Date(dateString);
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
  const moonCycle = Math.floor((dayOfYear % 27.3) / 2.275);
  return signs[moonCycle % 12];
}

// Estimate rising sign based on birth time
function estimateRisingSign(timeString: string): string {
  const signs = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const [hours, minutes] = timeString.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes;
  const risingIndex = Math.floor(totalMinutes / 120) % 12;
  return signs[risingIndex];
}

export async function POST(req: Request) {
  try {
    const { person1, person2 }: CompatibilityRequest = await req.json();

    console.log('Compatibility request:', { person1, person2 });

    if (!person1.name || !person1.birthDate || !person2.name || !person2.birthDate) {
      console.error('Missing parameters');
      return new Response('Missing required information', { status: 400 });
    }

    // Calculate astrological placements for both people
    const person1Data = {
      name: person1.name,
      birthDate: new Date(person1.birthDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      birthTime: person1.birthTime || 'Not provided',
      birthLocation: person1.birthLocation || 'Not provided',
      sunSign: getSunSign(person1.birthDate),
      moonSign: estimateMoonSign(person1.birthDate),
      risingSign: person1.birthTime ? estimateRisingSign(person1.birthTime) : 'Unknown',
    };

    const person2Data = {
      name: person2.name,
      birthDate: new Date(person2.birthDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      birthTime: person2.birthTime || 'Not provided',
      birthLocation: person2.birthLocation || 'Not provided',
      sunSign: getSunSign(person2.birthDate),
      moonSign: estimateMoonSign(person2.birthDate),
      risingSign: person2.birthTime ? estimateRisingSign(person2.birthTime) : 'Unknown',
    };

    console.log('Calculated compatibility data:', { person1Data, person2Data });

    // Create comprehensive prompt for AI
    const prompt = `You are an expert astrologer specializing in relationship compatibility and synastry. Based on the astrological information provided for two individuals, create a comprehensive and insightful compatibility analysis.

**${person1Data.name}'s Chart:**
- Birth Date: ${person1Data.birthDate}
- Birth Time: ${person1Data.birthTime}
- Birth Location: ${person1Data.birthLocation}
- Sun Sign: ${person1Data.sunSign}
- Moon Sign: ${person1Data.moonSign}
- Rising Sign: ${person1Data.risingSign}

**${person2Data.name}'s Chart:**
- Birth Date: ${person2Data.birthDate}
- Birth Time: ${person2Data.birthTime}
- Birth Location: ${person2Data.birthLocation}
- Sun Sign: ${person2Data.sunSign}
- Moon Sign: ${person2Data.moonSign}
- Rising Sign: ${person2Data.risingSign}

Please provide a detailed compatibility analysis that includes:

1. **Overall Compatibility Score**: Give an intuitive sense of their cosmic connection (but avoid reducing it to just a number).

2. **Sun Sign Compatibility** (${person1Data.sunSign} & ${person2Data.sunSign}): How do their core identities, life purposes, and ego expressions interact? What attracts them to each other? What challenges might arise?

3. **Moon Sign Compatibility** (${person1Data.moonSign} & ${person2Data.moonSign}): How do their emotional natures mesh? Do they understand each other's feelings and needs? How do they nurture each other?

4. **Rising Sign Compatibility** (${person1Data.risingSign} & ${person2Data.risingSign}): How do their outward personalities and approaches to life complement or clash? What's their first impression of each other?

5. **Strengths of the Connection**: What are the natural gifts and positive dynamics of this pairing? Where do they uplift and inspire each other?

6. **Growth Opportunities**: What challenges or friction points might arise? How can they use these as opportunities for mutual growth?

7. **Communication Style**: How do they communicate? What should they be aware of in their interactions?

8. **Romantic & Emotional Connection**: What's the nature of their romantic chemistry and emotional bond?

9. **Long-Term Potential**: What does their astrological blueprint suggest about the sustainability and evolution of this relationship?

10. **Advice for Harmony**: Specific guidance on how to nurture and strengthen their cosmic connection.

Use a warm, insightful, and balanced tone. Be honest about both strengths and challenges, but always frame challenges as opportunities for growth. Make it feel personal and meaningful. Speak as if you're doing a sacred reading for these two souls.`;

    console.log('Generating AI compatibility analysis...');

    const result = streamText({
      model: openai('gpt-4o'),
      prompt,
      temperature: 0.85,
      maxTokens: 2500,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Compatibility API error:', error);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    return new Response(
      JSON.stringify({
        error: 'Failed to generate compatibility report',
        message: error instanceof Error ? error.message : 'Unknown error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

