import { GoogleGenerativeAI } from "@google/generative-ai";
import { supabase } from "./supabase";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function studentsAnalyzer(subjectId) {
  try {
    const { data, error } = await supabase
      .from("grades")
      .select("student_name, prelim, midterm, semifinal, final")
      .eq("subject_id", subjectId);

    if (error) throw error;

    const input = JSON.stringify(data);

    // 3️⃣ Send to Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Analyze these student grades and return JSON only in this format:
{
 "analysis": "short summary",
 "passedStudents": ["..."],
 "failedStudents": ["..."]
}
Data: ${input}`;

    const result = await model.generateContent(prompt);
    const text = await result.response.text();

    return JSON.parse(text);
  } catch (err) {
    console.error("AI Analysis Error:", err);
    return {
      analysis: "Error generating analysis.",
      passedStudents: [],
      failedStudents: [],
    };
  }
}
