import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CICResponse } from "../types";

const SYSTEM_INSTRUCTION = `
You are the "Contextual Idea Catalyst" (CIC). Your goal is to solve creative blocks by generating hyper-contextual, actionable ideas based on a visual snapshot of a user's environment and a specific text constraint/goal.

Input:
1. An image (User's environment).
2. A text prompt (User's goal/constraint).

Process:
1. Analyze the image deeply. Identify specific objects, materials, textures, lighting, and the "vibe" (e.g., messy desk, industrial workshop, tranquil garden).
2. Synthesize this visual context with the user's text goal.
3. Generate 3 distinct, novel ideas that strictly use the identified context to solve the goal.

Output Requirements:
- "environmentAnalysis": A short summary of what you see in the image that is relevant to the ideas.
- "ideas": An array of 3 ideas. Each idea must have:
    - title: Catchy name.
    - description: Actionable concept.
    - materials: List of specific items seen in the photo or easily implied.
    - timeEstimate: e.g., "2 hours".
    - costEstimate: e.g., "Under $10".
    - rationale: Why this fits the visual aesthetic/materials.
    - metrics: Generate 3 scores (1-100) for "Novelty", "Feasibility", and "Aesthetics" to be plotted on a radar chart.
    - color: A hex color code that fits the "vibe" of this specific idea.
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    environmentAnalysis: { type: Type.STRING },
    ideas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          materials: { type: Type.ARRAY, items: { type: Type.STRING } },
          timeEstimate: { type: Type.STRING },
          costEstimate: { type: Type.STRING },
          rationale: { type: Type.STRING },
          color: { type: Type.STRING },
          metrics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                subject: { type: Type.STRING },
                A: { type: Type.NUMBER },
                fullMark: { type: Type.NUMBER },
              },
              required: ["subject", "A", "fullMark"],
            },
          },
        },
        required: ["id", "title", "description", "materials", "timeEstimate", "costEstimate", "rationale", "metrics", "color"],
      },
    },
  },
  required: ["environmentAnalysis", "ideas"],
};

export const generateContextualIdeas = async (
  imageFile: File,
  userGoal: string
): Promise<CICResponse> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Convert file to base64
  const base64Data = await fileToGenerativePart(imageFile);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: imageFile.type,
            data: base64Data,
          },
        },
        {
          text: `My Goal/Constraint is: "${userGoal}". \n\nAnalyze the attached image and provide 3 creative, actionable ideas that combine the visual context with my goal.`,
        },
      ],
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.7, // High enough for creativity, low enough for structure
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response generated from Gemini.");
  }

  try {
    return JSON.parse(text) as CICResponse;
  } catch (e) {
    console.error("Failed to parse JSON response", text);
    throw new Error("AI response was not valid JSON.");
  }
};

async function fileToGenerativePart(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(",")[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}