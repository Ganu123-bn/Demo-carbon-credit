
import { GoogleGenAI } from "@google/genai";
import { SiteType, SolarSiteData, TreeSiteData } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || 'YOUR_API_KEY_HERE' });

const createSolarPrompt = (data: SolarSiteData): string => `
  You are an IoT and renewable energy expert. Based on this real-time data from a small solar panel installation - Voltage: ${data.voltage.toFixed(2)}V, Current: ${data.current.toFixed(2)}A, Temperature: ${data.temperature.toFixed(1)}°C - provide one short, actionable tip for the user to maximize their solar energy generation or panel efficiency. The tip should be easy for a student to understand. Start the tip directly without any preamble like "Here is a tip:".
`;

const createTreePrompt = (data: TreeSiteData): string => `
  You are an environmental science expert. Based on this real-time data from a tree plantation monitoring system - Soil Moisture: ${data.soilMoisture.toFixed(1)}%, Ambient CO2: ${data.co2.toFixed(0)}ppm, Temperature: ${data.temperature.toFixed(1)}°C, Humidity: ${data.humidity.toFixed(1)}% - provide one short, actionable tip to improve the tree's health and carbon sequestration capacity. The tip should be practical for a small-scale project. Start the tip directly without any preamble.
`;

export const getAiInsight = async (
  siteType: SiteType,
  data: SolarSiteData | TreeSiteData
): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("API Key not configured. Please set the API_KEY environment variable.");
  }
  
  let prompt = '';
  if (siteType === SiteType.SOLAR) {
    prompt = createSolarPrompt(data as SolarSiteData);
  } else {
    prompt = createTreePrompt(data as TreeSiteData);
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get insight from AI model.");
  }
};
