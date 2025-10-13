import { openai } from '@/echo';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

const HOROSCOPE_API = 'https://horoscope-app-api.vercel.app/api/v1';

interface HoroscopeRequest {
  sign: string;
  period: 'daily' | 'weekly' | 'monthly';
}

export async function POST(req: Request) {
  try {
    const { sign, period }: HoroscopeRequest = await req.json();

    console.log('Horoscope request:', { sign, period });

    if (!sign || !period) {
      console.error('Missing parameters:', { sign, period });
      return new Response('Missing sign or period', { status: 400 });
    }

    // Capitalize the sign for the API (API expects "Aries" not "aries")
    const signCapitalized = sign.charAt(0).toUpperCase() + sign.slice(1);

    // Build the correct API URL based on period
    let apiUrl = `${HOROSCOPE_API}/get-horoscope/${period}?sign=${signCapitalized}`;
    
    // Daily horoscopes need a day parameter
    if (period === 'daily') {
      apiUrl += '&day=TODAY';
    }

    console.log('Fetching from:', apiUrl);

    // Fetch horoscope data from the API
    const horoscopeResponse = await fetch(apiUrl);

    if (!horoscopeResponse.ok) {
      const errorText = await horoscopeResponse.text();
      console.error('Horoscope API error:', horoscopeResponse.status, errorText);
      throw new Error(`Failed to fetch horoscope data: ${horoscopeResponse.status}`);
    }

    const horoscopeData = await horoscopeResponse.json();
    console.log('Horoscope data received:', JSON.stringify(horoscopeData, null, 2));

    // Extract the relevant data
    const data = horoscopeData.data;

    if (!data) {
      console.error('No data in response:', horoscopeData);
      throw new Error('Invalid horoscope data received');
    }

    // Create a prompt for the AI using the horoscope data
    const prompt = `You are a mystical and insightful astrologer. Based on the following ${period} horoscope data for ${signCapitalized}, provide a personalized, engaging, and thoughtful interpretation. Make it feel cosmic, inspiring, and tailored to the individual.

Horoscope Data:
${JSON.stringify(data, null, 2)}

Please provide:
1. A brief cosmic overview
2. Key insights and guidance based on the horoscope text
3. Areas to focus on (love, career, health, personal growth, etc.)
4. A motivational closing message

Use an enchanting and mystical tone, as if speaking directly to the person seeking guidance from the stars. Make it personal and uplifting.`;

    console.log('Generating AI response...');

    const result = streamText({
      model: openai('gpt-4o'),
      prompt,
      temperature: 0.8,
      maxTokens: 800,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Horoscope API error:', error);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    return new Response(
      JSON.stringify({ 
        error: 'Failed to generate horoscope',
        message: error instanceof Error ? error.message : 'Unknown error'
      }), 
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

