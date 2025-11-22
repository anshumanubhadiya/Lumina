import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

export const generateEventPlan = async (
  eventType: string,
  guestCount: string,
  vibe: string,
  additionalDetails: string
): Promise<string> => {
  if (!apiKey) {
    console.error("API Key is missing");
    return "Error: API Key is missing. Please ensure process.env.API_KEY is set.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      Act as a world-class professional event planner. 
      Create a brief, high-level event concept and itinerary for a ${eventType}.
      
      Details:
      - Guests: ${guestCount}
      - Vibe/Theme: ${vibe}
      - Notes: ${additionalDetails}
      
      Output Format:
      Please provide the response in clean Markdown. 
      Include:
      1. A Catchy Title for the Event
      2. Theme Description (2-3 sentences)
      3. Suggested Itinerary (Bullet points)
      4. Decor & Atmosphere suggestions
      5. Catering/Menu idea highlights
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate a plan. Please try again.";
  } catch (error) {
    console.error("Error generating event plan:", error);
    return "An error occurred while contacting the AI service. Please try again later.";
  }
};