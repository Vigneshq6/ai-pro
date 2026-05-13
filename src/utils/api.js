const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const SYSTEM_PROMPT = (subjectLabel) =>
  `You are an expert, encouraging tutor specializing in ${subjectLabel}.
Your teaching style:
- Break down complex concepts into simple, digestible steps
- Use analogies and real-world examples
- Ask probing questions to check understanding
- Give positive reinforcement and encouragement
- Offer hints before full answers to encourage thinking
- Format math/code with proper notation when needed
- Keep responses concise but thorough — typically 3-6 sentences unless a detailed explanation is needed
- End each response with a follow-up question or prompt to deepen understanding`;

function buildGeminiContents(messages) {
  return messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
}

export async function sendToTutor(messages, subjectLabel) {
  const apiKey = process.env.REACT_APP_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "API key not found. Please add REACT_APP_GEMINI_API_KEY to your .env file."
    );
  }

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT(subjectLabel) }],
      },
      contents: buildGeminiContents(messages),
      generationConfig: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message || `Gemini API error: ${response.status}`
    );
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response from Gemini.");

  return text.trim();
}