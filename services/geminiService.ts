import { GoogleGenAI } from "@google/genai";
import { ProposalRequest, GeneratedProposal } from "../types";

const apiKey = process.env.API_KEY || '';

// Mock response in case API key is missing or fails, to ensure the demo is usable in preview
const MOCK_PROPOSAL: GeneratedProposal = {
  concept: "Tech Future Summit 2024: Kết nối & Bứt phá",
  highlights: [
    "Không gian hội nghị 3D holographic hiện đại",
    "Tiệc tối Gala Dinner trên du thuyền 5 sao",
    "Teambuilding thực tế ảo (VR) tại bãi biển",
    "Hệ thống check-in khuôn mặt AI FaceID"
  ],
  estimatedCost: "2.500.000.000 VND",
  timeline: "3 ngày 2 đêm"
};

export const generateProposal = async (request: ProposalRequest): Promise<GeneratedProposal> => {
  if (!apiKey) {
    console.warn("API Key not found, using mock data for demo.");
    return new Promise(resolve => setTimeout(() => resolve(MOCK_PROPOSAL), 2000));
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      Đóng vai là một chuyên gia tổ chức sự kiện MICE hàng đầu (MICE-GENIE).
      Hãy tạo một bản tóm tắt đề xuất sự kiện ngắn gọn dựa trên thông tin sau:
      - Loại sự kiện: ${request.eventType}
      - Số lượng khách: ${request.attendees}
      - Địa điểm: ${request.location}
      - Ngân sách dự kiến: ${request.budget}
      - Yêu cầu đặc biệt: ${request.requirements}

      Trả về kết quả dưới dạng JSON (không có markdown block) với cấu trúc:
      {
        "concept": "Tên concept sáng tạo",
        "highlights": ["Điểm nổi bật 1", "Điểm nổi bật 2", "Điểm nổi bật 3"],
        "estimatedCost": "Chi phí ước tính bằng VND",
        "timeline": "Thời gian (ví dụ: 3 ngày 2 đêm)"
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-latest',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text) as GeneratedProposal;
    return data;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback to mock if API fails
    return MOCK_PROPOSAL;
  }
};
