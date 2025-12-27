import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { GoogleGenerativeAI } from "npm:@google/generative-ai";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text } = await req.json();

    const genAI = new GoogleGenerativeAI(
      Deno.env.get("AIzaSyDRmffQPZrXh6I74nFEE9xKKUxNNyJ9ZhQ")!
    );

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
Quyidagi matn bo‘yicha:
- qisqa
- punktli
- yodlashga qulay
xulosa yozing.

Matn:
${text}
`;

    const result = await model.generateContent(prompt);

    return new Response(
      JSON.stringify({ answer: result.response.text() }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: "Xatolik yuz berdi" }),
      { status: 500, headers: corsHeaders }
    );
  }
});
