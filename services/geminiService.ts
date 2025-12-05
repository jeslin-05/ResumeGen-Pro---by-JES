import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AtsAnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';

// Define the response schema for structured output
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    overallScore: { type: Type.NUMBER, description: "Overall ATS score from 0 to 100" },
    scores: {
      type: Type.OBJECT,
      properties: {
        skillsMatch: { type: Type.NUMBER, description: "Score for skills alignment (0-100)" },
        experienceMatch: { type: Type.NUMBER, description: "Score for experience relevance (0-100)" },
        formatting: { type: Type.NUMBER, description: "Score for formatting and structure (0-100)" },
        impact: { type: Type.NUMBER, description: "Score for measurable impact/achievements (0-100)" },
      },
      required: ["skillsMatch", "experienceMatch", "formatting", "impact"],
    },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of strong points in the resume",
    },
    weaknesses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of weak points or gaps",
    },
    missingKeywords: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Important keywords found in JD but missing in Resume",
    },
    actionableSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Specific steps to improve the resume",
    },
    rewrittenSummary: {
      type: Type.STRING,
      description: "An optimized professional summary tailored to the JD",
    },
    improvedResumeMarkdown: {
      type: Type.STRING,
      description: "The full content of the resume rewritten in Markdown, incorporating keywords and STAR method improvements.",
    },
  },
  required: ["overallScore", "scores", "strengths", "weaknesses", "missingKeywords", "actionableSteps", "rewrittenSummary", "improvedResumeMarkdown"],
};

export const analyzeResumeWithGemini = async (resumeText: string, jdText: string): Promise<AtsAnalysisResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are an expert Application Tracking System (ATS) scanner and professional Resume Writer.
    
    JOB DESCRIPTION:
    ${jdText}

    CANDIDATE RESUME:
    ${resumeText}

    Analyze the resume against the job description. 
    1. Calculate an ATS match score based on keyword overlap, skill match, and experience relevance.
    2. Identify specific strengths and weaknesses.
    3. Find missing keywords that are crucial for this role.
    4. Provide actionable improvement steps.
    5. Rewrite the Professional Summary to perfectly align with the JD.
    6. Rewrite the *entire* resume in Markdown format. In the rewritten version:
       - Use the STAR method (Situation, Task, Action, Result) for bullet points.
       - Quantify achievements where possible (add placeholder numbers if implied).
       - Naturaly integrate the missing keywords.
       - Ensure clean, ATS-friendly formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4, // Lower temperature for more analytical/consistent results
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from Gemini.");
    }

    return JSON.parse(text) as AtsAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};