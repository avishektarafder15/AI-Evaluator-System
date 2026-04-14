
import { GoogleGenAI, Type } from "@google/genai";
import { RubricItem, EvaluationResult } from "../types";

// Removed global API_KEY constant to comply with direct process.env.API_KEY usage guideline

export const evaluateAssignment = async (
  content: string,
  rubric: RubricItem[],
  assignmentDetails: { assignmentId: string; enrollmentNo: string }
): Promise<EvaluationResult> => {
  // Initialize GoogleGenAI using process.env.API_KEY directly
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const rubricDescription = rubric.map(r => 
    `- ${r.criterion} (Weight: ${r.weight}%): ${r.description}`
  ).join("\n");

  const systemInstruction = `
    You are an expert academic evaluator. 
    Your task is to rigorously evaluate an assignment submitted by a student.
    
    Assignment ID: ${assignmentDetails.assignmentId}
    Student Enrollment: ${assignmentDetails.enrollmentNo}
    
    Evaluation Criteria (Rubric):
    ${rubricDescription}
    
    Instructions:
    1. Read the provided assignment content thoroughly.
    2. Analyze the content against each rubric criterion.
    3. Assign a score (0-100) for each criterion.
    4. Calculate the weighted total score (0-100).
    5. Provide constructive, qualitative feedback.
    6. Return the results in the specified JSON format.
    
    Be objective, fair, and professional in your feedback.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Assignment Content to Evaluate:\n\n${content}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          totalScore: { type: Type.NUMBER, description: "The final weighted score out of 100." },
          maxScore: { type: Type.NUMBER, description: "The maximum possible score (usually 100)." },
          qualitativeFeedback: { type: Type.STRING, description: "Overall summary feedback for the student." },
          breakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                criterion: { type: Type.STRING },
                score: { type: Type.NUMBER },
                comment: { type: Type.STRING }
              },
              required: ["criterion", "score", "comment"]
            }
          }
        },
        required: ["totalScore", "maxScore", "qualitativeFeedback", "breakdown"]
      }
    }
  });

  // Extract text property directly as per latest SDK guidelines
  const resultText = response.text;
  if (!resultText) {
    throw new Error("AI generated an empty response.");
  }

  try {
    const parsed = JSON.parse(resultText);
    return {
      ...parsed,
      evaluatedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    throw new Error("AI generated an invalid response format.");
  }
};
