import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

// Initialize Gemini AI with API key from environment variables
// This ensures the API key is never exposed to the client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    // Parse the request body to get the user's query
    const { query } = await request.json();

    // Validate that a query was provided
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return NextResponse.json(
        { error: 'Please provide a valid search query.' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Service temporarily unavailable. Please try again later.' },
        { status: 500 }
      );
    }

    // Get the generative model
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Create a specialized prompt for precious stones supply chain and logistics
    const prompt = `You are an expert in precious stones supply chain and logistics. Please provide a clear, informative answer (3-4 paragraphs maximum with each paragraph maximun of 75 words) about the following question related to precious stones, gems, mining, trading, certification, or logistics:

Question: ${query}

Please focus on practical, factual information about supply chains, sourcing, authentication, market trends, or logistics processes. Keep your response concise and easy to understand.
Do not return anthing in bold.
If the query is not about precious stones or their supply chain, respond with: 'Please input a query regarding precious stones or their supply chain.'`;

    // Generate content using Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Return the AI response
    return NextResponse.json({
      answer: text,
      query: query.trim()
    });

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    
    // Log more details for debugging
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    
    // Return a user-friendly error message without exposing internal details
    return NextResponse.json(
      { error: 'Something went wrong while processing your request. Please try again.' },
      { status: 500 }
    );
  }
}

// Only allow POST requests to this endpoint
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Please use POST.' },
    { status: 405 }
  );
}