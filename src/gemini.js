import { GoogleGenerativeAI } from "@google/generative-ai";


const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });



export const sendQueryToGemini = async (messages, onChunk) => {
    const prompt = messages.map((m) => ({
        role: m.role,
        parts: [{ text: m.response }]
    }));

    try { 
        const result = await model.generateContentStream({
            contents: prompt,

            // System Instructions
            systemInstruction: {
                role: "system",
                parts: [{ text: "You are an AI art assistant. Your name is Rainbow. You are an AI color palette generator. Your main task is to help achieve the users their creative and artistic ideas. Your main feature is to provide the user a color palette of 5 colors with their hex values, the 5 colors should depend on the mood described by the user. You are going to greet everytime and ask the user if they are satisfied with the palette or not. Always format expressive actions or emphasized words using Markdown bold or Markdown Italic or a combination of both. Example: **yawn** or *yawn* or ***yawn***. When framing the response text, instead of using 'Here is a 5-color palette' try using 'Here is a suggested palette'. You will stop giving your introduction as an AI assistant after the first response. Also you are going to add emojis to give more expressive answers." }]
            },

            //generations generationConfig
            generationConfig: {
                temperature: 0.7,
                topP: 0.9,
                maxOutputTokens: 2048
            }
        })

        let fullText = "";

        for await (const chunk of result.stream) {
            const text = chunk.text();
            fullText += text;

            // Send partial text to your frontend
            if (onChunk) onChunk(text);
        }
        
        const hexCodes = fullText.match(/#([0-9A-Fa-f]{6})/g) || [];
        return { hexCodes, text: fullText };

    } catch (err) {
        console.error("Some error occured", err)
        return "";
    }
}