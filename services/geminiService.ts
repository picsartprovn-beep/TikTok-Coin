import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTransactionMessage = async (username: string, coins: number, price: number, lang: string = 'vi'): Promise<string> => {
  if (!process.env.API_KEY) {
    if (lang === 'en') return "Transaction successful! Thank you for using our service.";
    if (lang === 'zh') return "交易成功！感谢您的使用。";
    return "Giao dịch thành công! Cảm ơn bạn đã sử dụng dịch vụ.";
  }

  try {
    let languageName = 'Vietnamese';
    if (lang === 'en') languageName = 'English';
    if (lang === 'zh') languageName = 'Chinese';

    const prompt = `
      Act as a friendly and humorous TikTok customer support agent.
      Write a short transaction confirmation message (under 50 words) in ${languageName} for user "${username}".
      They just successfully topped up ${coins} coins for ${price.toLocaleString('vi-VN')} VND.
      Use fun emojis, encourage them to use coins to gift their idols.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || (lang === 'en' ? "Transaction successful!" : lang === 'zh' ? "交易成功！" : "Giao dịch thành công!");
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (lang === 'en') return "Transaction successful! (AI Connection Error)";
    if (lang === 'zh') return "交易成功！（AI 连接错误）";
    return "Giao dịch thành công! (Lỗi kết nối AI)";
  }
};

export const askSupport = async (question: string): Promise<string> => {
  if (!process.env.API_KEY) return "Hệ thống AI đang bảo trì. Vui lòng thử lại sau.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Bạn là trợ lý ảo hỗ trợ nạp xu TikTok. Hãy trả lời câu hỏi sau của người dùng một cách ngắn gọn, súc tích bằng Tiếng Việt: "${question}"`,
    });
    return response.text || "Tôi không thể trả lời ngay lúc này.";
  } catch (error) {
    console.error("Support Error:", error);
    return "Đã có lỗi xảy ra khi kết nối với trợ lý ảo.";
  }
};