export const runtime = 'nodejs';

/**
 * API route handler for the chat functionality.
 * Receives a user message, calls the Google Gemini API, and returns the AI's response.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const userMessage = body.message;
    
    // --- SECURITY WARNING --- 
    // The API key is now read from environment variables. Ensure GEMINI_API_KEY is set in your deployment environment.
    // NEVER commit API keys directly into source code.
    // ------------------------
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY; // Read from environment variable
    
    if (!GEMINI_API_KEY) {
      console.error('Error: GEMINI_API_KEY environment variable is not set.');
      return new Response(JSON.stringify({ 
        error: 'Server configuration error: Missing API key.',
        response: "I'm sorry, the chat service is not configured correctly. Please contact the administrator."
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const MODEL = 'gemini-1.5-flash'; // Using a model with free tier quota
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    // Construct the request payload for the Gemini API.
    // Includes the system prompt defining the chatbot's persona and the user's message.
    // Also includes configuration for generation and safety settings.
    const geminiRequestBody = {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: "You are Campus Companion, a dedicated personal assistant focused on all aspects of campus life at IIE MSA. When responding to questions, please be friendly, professional, and provide accurate information about the campus. Here's the user's question: " + userMessage
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        topK: 64,
        maxOutputTokens: 2048
      },
      safetySettings: [
        {
          category: "HARM_CATEGORY_HARASSMENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_HATE_SPEECH",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_DANGEROUS_CONTENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        }
      ]
    };

    console.log('Calling Gemini API...');
    const geminiResponse = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(geminiRequestBody)
    });

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      // Throw an error if the Gemini API call was not successful
      throw new Error(`Gemini API error (${geminiResponse.status}): ${errorText}`);
    }

    const geminiData = await geminiResponse.json();
    console.log('Gemini API response received');

    // Extract the response text from the Gemini API's JSON structure.
    // Provides a default message if the expected structure is not found.
    let responseText = "Sorry, I couldn't generate a response";
    
    if (geminiData.candidates && geminiData.candidates.length > 0) {
      const candidate = geminiData.candidates[0];
      if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
        responseText = candidate.content.parts[0].text;
      }
    }

    return new Response(JSON.stringify({ response: responseText }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error in chat API route:', error);
    // Return a generic error response to the client in case of failure.
    return new Response(JSON.stringify({ 
      error: `Error: ${error.message}`,
      response: "I'm sorry, there was an error processing your request. Please try again later."
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
} 