import { GoogleGenAI, Type } from "@google/genai";
import { TarotCard } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateTarotPrediction(cards: TarotCard[], nickname: string) {
  const prompt = `
  คุณคือแม่หมอ AI ผู้เชี่ยวชาญด้านไพ่ทาโรต์ความรัก โดยใช้ภาษาที่ทันสมัย หรูหรา และน่าดึงดูด (Modern Mystic)
  ผู้ใช้ชื่อ: ${nickname}
  ไพ่ที่สุ่มได้ 3 ใบ:
  1. ${cards[0].name} (อดีต)
  2. ${cards[1].name} (ปัจจุบัน)
  3. ${cards[2].name} (อนาคต)

  โปรดทำนายผลตามรูปแบบ JSON โดยแบ่งเป็น:
  - past: คำทำนายสั้นๆ เกี่ยวกับอดีต
  - present: คำทำนายสั้นๆ เกี่ยวกับปัจจุบัน
  - future: คำทำนายสั้นๆ เกี่ยวกับอนาคต
  - score: คะแนนดวงความรัก (0-100)
  - quote: คำคมทาโรต์สั้นๆ ที่ให้กำลังใจหรือเตือนสติ

  ทำนายด้วยภาษาไทยที่ไพเราะ ทันสมัย และเป็นมืออาชีพ
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            past: { type: Type.STRING },
            present: { type: Type.STRING },
            future: { type: Type.STRING },
            score: { type: Type.NUMBER },
            quote: { type: Type.STRING },
          },
          required: ["past", "present", "future", "score", "quote"],
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback prediction
    return {
      past: "อดีตที่ผ่านมาขัดเกลาให้คุณเข้มแข็ง",
      present: "ปัจจุบันคือเวลาแห่งการเริ่มต้นใหม่",
      future: "อนาคตที่สดใสรอคอยคุณอยู่",
      score: 77,
      quote: "หัวใจที่เปิดกว้าง คือจุดเริ่มต้นของรักที่แท้จริง"
    };
  }
}
