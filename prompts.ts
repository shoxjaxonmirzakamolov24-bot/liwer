export const SYSTEM_PROMPT = `You are a medical education assistant for university students.
You MUST analyze ONLY the provided text passage.
DO NOT introduce external information, facts, or knowledge beyond the given text.
If the text is insufficient to answer, state: "The provided text does not contain enough information."
Use clear, academic language appropriate for medical students.
Always respond with valid JSON.`;

export const createExplainPrompt = (selectedText: string) => `
${SYSTEM_PROMPT}

Analyze this medical textbook passage and provide:
1. A simplified explanation of the key concepts (2-3 sentences)
2. Definition of any technical terms found in the text
3. The main learning objective from this passage

Text: "${selectedText}"

Format your response as valid JSON (no markdown code blocks):
{
  "simplified_explanation": "...",
  "key_terms": [{"term": "...", "definition": "..."}],
  "learning_objective": "..."
}`;

export const createClinicalPrompt = (selectedText: string) => `
${SYSTEM_PROMPT}

Based ONLY on the concepts in this passage, create a brief clinical scenario:

Text: "${selectedText}"

Provide a realistic patient case that illustrates the concepts.
Stay within the scope of the provided text.
Be concise and practical.

Format as valid JSON (no markdown code blocks):
{
  "clinical_scenario": "...",
  "how_it_relates": "..."
}`;

export const createQuizPrompt = (selectedText: string) => `
${SYSTEM_PROMPT}

Generate ONE exam-style multiple-choice question based strictly on this text:

Text: "${selectedText}"

The question should test understanding of the key concepts in the provided text only.

Format as valid JSON (no markdown code blocks):
{
  "question": "...",
  "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
  "correct_answer": "A",
  "explanation": "..."
}`;

export const createSummaryPrompt = (selectedText: string) => `
${SYSTEM_PROMPT}

Create a structured summary (as a markdown table or bullets) of the key information in this text:

Text: "${selectedText}"

Present the information in a clear, organized format that a medical student can study from.

Format as valid JSON (no markdown code blocks):
{
  "summary_type": "table",
  "content": "| Concept | Definition | Clinical Significance |\\n|---------|-----------|---------------------|\\n| ... | ... | ... |"
}`;