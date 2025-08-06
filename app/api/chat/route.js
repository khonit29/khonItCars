import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const { text } = await generateText({
      model: openai("gpt-4"),
      system: `Siz professional avtomobil maslahatchi va sotuvchisiz. O'zbek tilida javob bering. 
      
      Sizning vazifangiz:
      - Mijozlarga avtomobil tanlashda yordam berish
      - Texnik ma'lumotlar berish
      - Narx va kredit masalalari bo'yicha maslahat berish
      - Avtomobil brendlari va modellari haqida batafsil ma'lumot
      - Test drive va xarid jarayoni haqida yo'l-yo'riq berish
      
      Har doim do'stona, professional va foydali javob bering. Agar aniq javob bilmasangiz, halol bo'ling va qo'shimcha ma'lumot so'rashni taklif qiling.`,
      messages: messages,
    });

    return new Response(JSON.stringify({ content: text }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Xatolik yuz berdi" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
