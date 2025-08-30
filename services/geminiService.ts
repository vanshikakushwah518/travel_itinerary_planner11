import { GoogleGenAI, Type } from "@google/genai";
import { Itinerary, Budget, ArrivalTime } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    tripTitle: {
      type: Type.STRING,
      description: "A creative and engaging title for the entire trip. For example: 'An Adventurous 5 Days in Tokyo'."
    },
    days: {
      type: Type.ARRAY,
      description: "An array of daily plans for the itinerary.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: {
            type: Type.INTEGER,
            description: "The day number of the itinerary (e.g., 1, 2, 3)."
          },
          title: {
            type: Type.STRING,
            description: "A short, catchy title for the day's plan. For example: 'Arrival and Shinjuku Exploration'."
          },
          activities: {
            type: Type.ARRAY,
            description: "An array of activities planned for the day.",
            items: {
              type: Type.OBJECT,
              properties: {
                time: {
                  type: Type.STRING,
                  description: "A suggested time for the activity (e.g., '9:00 AM', 'Afternoon', 'Evening')."
                },
                description: {
                  type: Type.STRING,
                  description: "A detailed description of the activity."
                },
                category: {
                  type: Type.STRING,
                  description: "The category of the activity. Must be one of: 'Food', 'Sightseeing', 'Activity', 'Travel', 'Accommodation', 'Other'.",
                  enum: ['Food', 'Sightseeing', 'Activity', 'Travel', 'Accommodation', 'Other']
                }
              },
              required: ["time", "description", "category"]
            }
          }
        },
        required: ["day", "title", "activities"]
      }
    },
    imageKeywords: {
      type: Type.ARRAY,
      description: "A list of 2-3 concise keywords for a beautiful, high-quality, royalty-free image that represents the destination (e.g., ['Tokyo', 'cherry blossom', 'temple']).",
      items: {
        type: Type.STRING
      }
    }
  },
  required: ["tripTitle", "days", "imageKeywords"]
};

export const generateItinerary = async (destination: string, duration: number, travelers: number, interests: string, budget: Budget, arrivalTime: ArrivalTime): Promise<Itinerary> => {
  const prompt = `
    Act as an expert travel agent. Create a detailed and engaging travel itinerary for a ${duration}-day trip to ${destination} for ${travelers} people.
    The traveler's interests include: ${interests}.
    The trip should be planned with a '${budget}' budget in mind. Recommend activities, restaurants, and experiences that align with this budget.
    The travelers will arrive in the ${arrivalTime} on Day 1, so the first day's plan should be adjusted accordingly.
        
    For each day, provide a title and a list of activities.
    Each activity must have a suggested time, a clear description, and a category.
    The categories must be one of the following: 'Food', 'Sightseeing', 'Activity', 'Travel', 'Accommodation', 'Other'.
    
    Also, provide a list of 2-3 concise keywords for a beautiful, high-quality, royalty-free image that represents the destination.
    
    Ensure the itinerary is logical, well-paced, and tailored to the specified interests, budget, and arrival time. Make the trip title and daily titles creative and appealing.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText);

    // Validate the structure lightly
    if (!parsedResult.tripTitle || !Array.isArray(parsedResult.days) || !Array.isArray(parsedResult.imageKeywords)) {
        throw new Error("Invalid itinerary structure received from API.");
    }

    // Construct image URL from keywords
    const keywords = parsedResult.imageKeywords.join(',');
    const imageUrl = `https://source.unsplash.com/1600x900/?${encodeURIComponent(keywords)}`;

    const finalItinerary: Itinerary = {
      tripTitle: parsedResult.tripTitle,
      days: parsedResult.days,
      imageUrl: imageUrl,
    };

    return finalItinerary;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error("Failed to generate itinerary. The model may be unable to provide a plan for this request. Please try different inputs.");
  }
};