const { GoogleGenAI }  = require("@google/genai")
require("dotenv").config()
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

async function main(db) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: db,
  });
  return response.text
}

module.exports = main