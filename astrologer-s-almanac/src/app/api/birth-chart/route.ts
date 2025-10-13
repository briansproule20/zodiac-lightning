import { openai } from '@/echo';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

interface BirthChartRequest {
  birthDate: string;
  birthTime: string;
  birthLocation: string;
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

// Estimate moon sign based on date (simplified, not astronomically accurate)
function estimateMoonSign(dateString: string): string {
  const signs = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const date = new Date(dateString);
  const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
  
  // Moon cycles through all signs roughly every 27.3 days
  // This is a simplified calculation
  const moonCycle = Math.floor((dayOfYear % 27.3) / 2.275);
  return signs[moonCycle % 12];
}

// Estimate rising sign based on birth time (simplified)
function estimateRisingSign(timeString: string): string {
  const signs = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const [hours, minutes] = timeString.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes;
  
  // Rising sign changes approximately every 2 hours (120 minutes)
  // This is a simplified calculation
  const risingIndex = Math.floor(totalMinutes / 120) % 12;
  return signs[risingIndex];
}

export async function POST(req: Request) {
  try {
    const { birthDate, birthTime, birthLocation }: BirthChartRequest = await req.json();

    console.log('Birth chart request:', { birthDate, birthTime, birthLocation });

    if (!birthDate || !birthTime || !birthLocation) {
      console.error('Missing parameters:', { birthDate, birthTime, birthLocation });
      return new Response('Missing birth information', { status: 400 });
    }

    // Calculate astrological placements
    const sunSign = getSunSign(birthDate);
    const moonSign = estimateMoonSign(birthDate);
    const risingSign = estimateRisingSign(birthTime);

    const birthInfo = {
      date: new Date(birthDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      time: birthTime,
      location: birthLocation,
      sunSign,
      moonSign,
      risingSign,
    };

    console.log('Calculated birth chart data:', birthInfo);

    // Create a comprehensive prompt for the AI
    const prompt = `You are an expert astrologer with deep knowledge of natal chart interpretation. Based on the following birth information, provide a comprehensive and personalized birth chart analysis.

Birth Information:
- Date of Birth: ${birthInfo.date}
- Time of Birth: ${birthInfo.time}
- Place of Birth: ${birthInfo.location}

Astrological Placements:
- Sun Sign: ${birthInfo.sunSign} (Core identity, ego, life purpose)
- Moon Sign: ${birthInfo.moonSign} (Emotions, inner self, subconscious)
- Rising Sign (Ascendant): ${birthInfo.risingSign} (Outer personality, first impressions, how you approach life)

Please provide a detailed birth chart interpretation that includes:

1. **Overview**: A cosmic introduction to their unique astrological blueprint

2. **Sun in ${birthInfo.sunSign}**: Deep dive into their core identity, life purpose, and ego expression. What makes them shine? What are they here to accomplish?

3. **Moon in ${birthInfo.moonSign}**: Exploration of their emotional landscape, inner needs, comfort zones, and how they process feelings. What do they need to feel secure?

4. **Rising Sign in ${birthInfo.risingSign}**: How they present themselves to the world, their natural approach to new situations, and the mask they wear in public. How do others perceive them?

5. **The Big Three Synthesis**: How these three major placements work together to create their unique personality. Are there harmonies or tensions between them?

6. **Life Path Insights**: Based on these placements, what are their natural strengths, potential challenges, and areas for growth?

7. **Relationships & Connections**: How these placements influence their approach to love, friendship, and partnerships.

8. **Career & Purpose**: What fields or life paths might align with their cosmic blueprint?

9. **Spiritual Message**: An uplifting cosmic message about their soul's journey and highest potential.

Use a mystical, insightful, and empowering tone. Make it feel deeply personal and transformative. Speak directly to the individual as if you're having a sacred one-on-one reading with them. Be specific about the interplay between their sun, moon, and rising signs.`;

    console.log('Generating AI birth chart analysis...');

    const result = streamText({
      model: openai('gpt-4o'),
      prompt,
      temperature: 0.85,
      maxTokens: 2000,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Birth chart API error:', error);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    return new Response(
      JSON.stringify({
        error: 'Failed to generate birth chart',
        message: error instanceof Error ? error.message : 'Unknown error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

